import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, CreditCard, Fingerprint, FileText, List, Plus, Users, IdCard, Search, Upload, ScanLine, Download, Camera, FileUp, Check, X, FileSpreadsheet, ArrowRight, ChevronsUpDown, FileImage, UserCircle2, PersonStanding, User, Building2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Separator } from './ui/separator';
import { CashCustomer } from './CashCustomer';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { countriesData } from './master/CountryMaster';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import Select2, { SingleValue } from 'react-select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Calendar } from './ui/calendar';


import { TransactionListing } from './TransactionListing';


import { apiService } from '@/services/api';
import { CorporateCustomerDetailsView } from './reports/CorporateCustomerDetailsView';
import { CustomerDetailsView } from './reports/CustomerDetailsView';
import { PaymentDetailsModal } from './PaymentDetailsView';

import categoryService from '@/services/categoryServices';
import userService from '@/services/userServices';
import remitService from '@/services/remitServices';
import screeningService from '@/services/screeningServices';

import { toast } from 'sonner';
import Swal from 'sweetalert2';

import Select from 'react-select';
import AsyncSelect from 'react-select/async';

import { useGlobal } from '@/hooks/useGlobal';
import { getPermissionByModule } from '@/lib/utils'
import { PermissionView } from '@/components/PermissionView'


import { formatNumber, formatMoney, stripMoneyFormat, formatMoneyInput, formatRateInput } from '../utils/numberUtils';
import { formatDateFull, formatDateShort } from '../utils/dateUtils';

type CustomerOption = {
  value: string;
  label: string;
  data: {
    id: number;
    typ: 0 | 1;
    name: string;
    customer_code?: string;
    ic?: string;
    mobile_no?: string;
    nationality?: string;
    address1?: string;
    address2?: string;
    postal_code?: string;
    country?: string;
  };
};


interface Beneficiary {
  id: number|null; // optional until saved
  cash_customer_id: string; // link to parent customer
  name: string;
  mobile_no: string;
  country: string;
  address: string;
  postalCode: string;
  bankName: string;
  swiftCode: string;
  bankBranch: string;
  bankAccountNumber: string;
  relationship: string;
  sourceOfFund: string;
  screeningType: string;
}

interface Transaction {
  id: string;
  post: string;
  tranDate: string;
  receiptNo: string;
  fromAccount: string;
  payee: string;
  currency: string;
  localAmount: number;
  foreignAmount: number;
  rate: string;
  serviceFee: number;
  totalAmount: number;
  paidStatus: string;
}


interface RemitProps {
  initialView?: 'scan' | 'upload' | null;
}
export function Remit({ initialView = null }: RemitProps) {
  const { state } = useGlobal();
  const remitPermissions = getPermissionByModule(state?.user?.permissions, 'remit');

  const baseCurrency = localStorage.getItem('base_currency') || 'SGD';

  const [activeTab, setActiveTab] = useState<'listing' | 'create' | 'mass-create'>('create');
  const [listingSubTab, setListingSubTab] = useState<'unpost' | 'post'>('unpost');
  const [showScanDialog, setShowScanDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [scanningActive, setScanningActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scannedData, setScannedData] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [showDocumentDialog, setShowDocumentDialog] = useState(false);
  const [showBeneficiaryHistoryDialog, setShowBeneficiaryHistoryDialog] = useState(false);
//  const [selectedUnpostTransactions, setSelectedUnpostTransactions] = useState<string[]>([]);

  const [assignAgentData, setAssignAgentData] = useState({
    assignType: '', 
    agentCode: '',
    stock: '',
    currency: '',
    rates: '',
    serviceFee: ''
  });
  const [uploadedDocuments, setUploadedDocuments] = useState<{
    nricFront: string | null;
    nricBack: string | null;
    customerFace: string | null;
    addressProof: string | null;
    momDoc: string | null;
    additionalDoc: string | null;
  }>({
    nricFront: null,
    nricBack: null,
    customerFace: null,
    addressProof: null,
    momDoc: null,
    additionalDoc: null,
  });

  const [purposeOptions, setPurposeOptions] = useState([]);
  const [relationshipOptions, setRelationshipOptions] = useState([]);
  const [sourceOfFundOptions, setSourceOfFundOptions] = useState([]);

  const [rateExhange, setRateExchange] = useState<number | null>(null);
  const [rateConversion, setRateConversion] = useState<number | null>(null);

  const loadCustomerOptions = async (inputValue: string): Promise<CustomerOption[]> => {
    if (inputValue.trim().length < 2) return [];

    try {
      const response = await apiService.get('/customer/multisearch', {
        params: { query: inputValue },
      });

      const rows = Array.isArray(response.data) ? response.data : (response.data?.data ?? []);

      return rows.map((cust: any) => ({
        value: `${cust.typ}-${cust.id}`,
        label: cust.typ === 0 ? `[CASH] ${cust.name}` : `[CORP] ${cust.name}`,
        data: cust,
      }));
    } catch (error) {
      console.error('Error loading customers:', error);
      return [];
    }
  };


  // Beneficiary history data - populated from previous transactions/rebates
  const [beneficiaryHistory] = useState([
    {
      id: 1,
      name: 'MARIA SANTOS',
      bankName: 'BDO Unibank',
      accountNo: '001234567890',
      country: 'Philippines',
      swiftCode: 'BNORPHMM',
      lastUsed: '25-10-2025',
      timesUsed: 12,
      telephone: '+63 917 123 4567',
      address: '123 Manila Street, Quezon City',
      relation: 'Spouse'
    },
    {
      id: 2,
      name: 'JOHN KUMAR',
      bankName: 'State Bank of India',
      accountNo: '98765432101',
      country: 'India',
      swiftCode: 'SBININBB',
      lastUsed: '20-10-2025',
      timesUsed: 8,
      telephone: '+91 98765 43210',
      address: '456 Delhi Road, Mumbai',
      relation: 'Sibling'
    },
    {
      id: 3,
      name: 'CHEN WEI',
      bankName: 'Bank of China',
      accountNo: '6217001234567890',
      country: 'China',
      swiftCode: 'BKCHCNBJ',
      lastUsed: '15-10-2025',
      timesUsed: 5,
      telephone: '+86 138 0000 1234',
      address: '789 Beijing Avenue, Shanghai',
      relation: 'Parent'
    },
    {
      id: 4,
      name: 'NGUYEN THI LAN',
      bankName: 'Vietcombank',
      accountNo: '0011004567890',
      country: 'Vietnam',
      swiftCode: 'BFTVVNVX',
      lastUsed: '10-10-2025',
      timesUsed: 15,
      telephone: '+84 90 123 4567',
      address: '321 Ho Chi Minh Street, Hanoi',
      relation: 'Friend'
    }
  ]);
  
  // Mass Create states
  const [senderType, setSenderType] = useState('individual');
  const [massCreateFile, setMassCreateFile] = useState<File | null>(null);
  
  const [remitType, setRemitType] = useState('0');

  // const [baseAmount, setBaseAmount] = useState(false);
  
  //make date static, so no timezone shift
  const formatDateToLocal = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };


  // Search filters for Listing tab
  const today = formatDateToLocal(new Date());

  const [searchFilters, setSearchFilters] = useState({
    keyword: '',
    fromDate: today,
    toDate: today,
    currency: '',
    amount: '',
    user: '',
    ServiceFeeType: '',
    screeningUnapproved: ''
  });

  // Sample transactions data
  // const [transactions, setTransactions] = useState<Transaction[]>([
  //   {
  //     id: '1',
  //     post: 'Post',
  //     tranDate: '29/10/2025',
  //     receiptNo: '125637',
  //     fromAccount: 'SUGIATI BT SADIKN SUROSO CASH IDR',
  //     payee: 'SUGIATI BANK RAKYAT INDONESIA 5710010444423539',
  //     currency: 'SGD',
  //     localAmount: 200.00,
  //     foreignAmount: 2560000.00,
  //     rate: 'IDR Ex.Rate :0.00007813 Conv.Rate:12,800.00',
  //     serviceFee: 10.00,
  //     totalAmount: 210.00,
  //     paidStatus: 'Received'
  //   }
  // ]);

  // Rebate state
  const [rebateType, setRebateType] = useState('');
  const [rebateRecipients, setRebateRecipients] = useState<Array<{
    id: string;
    rebateTo: string;
    sharesAmount: string;
    shareType: 'amount' | 'percentage'; // For Point & Margin toggle
    currency: string;
  }>>([]);
  

  // Handle initial view - open scan or upload dialog
  useEffect(() => {
    if (initialView === 'scan') {
      setTimeout(() => setShowScanDialog(true), 100);
    } else if (initialView === 'upload') {
      setTimeout(() => setShowUploadDialog(true), 100);
    }
  }, [initialView]);

  // Auto-add recipient when rebate type is selected
  // useEffect(() => {
  //   if (rebateType && rebateRecipients.length === 0) {
  //     setRebateRecipients([{
  //       id: Date.now().toString(),
  //       rebateTo: '',
  //       sharesAmount: '',
  //       currency: ''
  //     }]);
  //   }
  // }, [rebateType]);
  

  const defaultFormData = {
    collectionType: 0,

    customerType: 0,
    customerId: 0,
    customerCode: 'CASH',
    customerName: '',
    customerIC: '',
    customerMobile: '',
    customerNationality: '',
    customerNationalityId: 0,
    customerNationalityCode: '',
    customerCountry: '',
    customerCountryCode: '',
    customerCountryId: 0,
    customerAddress: '',

    refNo: '',
    receiptNo: '',
    appDate: '',
    printDate: '',

    transactionRemarks: '',
    currency: '',
    currency_id: '',

    useBase: 0,
    exRate: 0,
    convRate: 0,

    amount: 0,
    baseAmount: 0,

    serviceType: null,
    serviceFee: 0,
    total: 0,

    beneficiaryId: 0,
    beneficiaryName: '',
    beneficiaryAddress: '',
    beneficiaryPostalCode: '',
    beneficiaryTelephone: '',

    beneficiaryCountry: '',
    beneficiaryCountryId: 0,
    beneficiaryCountryCode: '',

    swiftCodeId: 0,
    swiftCode: '',

    bankName: '',
    bankBranch: '',
    bankAccountNumber: '',

    currencyCode: '',
    currencyId: 0,

    purposeId: null,
    purpose: '',

    screeningTypeId: null,
    screeningType: '',

    relationshipId: null,
    relationship: '',

    sourcefundId: null,
    sourcefund: '',
  };

  const [formData, setFormData] = useState(defaultFormData);


  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toNumber = (value: any) => {
    if (value === '' || value === null || value === undefined) return 0;

    const numericValue = typeof value === 'string'
      ? parseFloat(stripMoneyFormat(value))
      : Number(value);

    return Number.isFinite(numericValue) ? numericValue : 0;
  };

  const round2 = (value: any) => {
    const numericValue = toNumber(value);
    return Number(numericValue.toFixed(2));
  };

  const recalcFormData = (data: any) => {
    const useBase = toNumber(data.useBase);
    const exRate = toNumber(data.exRate);
    const convRate = toNumber(data.convRate);
    const serviceFee = toNumber(data.serviceFee);

    let amount = toNumber(data.amount);
    let baseAmount = toNumber(data.baseAmount);

    if (useBase === 1) {
      // User keys in baseAmount, system calculates foreign amount
      amount = baseAmount * convRate;
    } else {
      // User keys in foreign amount, system calculates baseAmount
      baseAmount = amount * exRate;
    }

    // const total = baseAmount + serviceFee;
    // return {
    //   ...data,
    //   // Keep the actively-typed field as-is so decimal dot and thousand separator are not destroyed
    //   amount: useBase === 1 ? round2(amount) : data.amount,
    //   baseAmount: useBase === 1 ? data.baseAmount : round2(baseAmount),
    //   total: round2(total),
    // };

    const baseRounded = round2(baseAmount);
    const feeRounded = round2(serviceFee);
    
    const total = baseRounded + feeRounded;

    return {
      ...data,
      amount: useBase === 1 ? round2(amount) : data.amount,
      baseAmount: useBase === 1 ? data.baseAmount : baseRounded,
      total: round2(total),
    };
  };

  const updateForm = (field: string, value: any) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      return recalcFormData(updated);
    });
  };

  const updateFormNumber = (field: string, value: any) => {
    updateForm(field, toNumber(value));
  };

  const handleInputChangeNumber = (field: string, value: any) => {
    // Keep old helper for non-calculation fields
    const numericValue = toNumber(value);
    setFormData((prev) => ({ ...prev, [field]: numericValue }));
  };

  const handleSearchFilterChange = (field: string, value: any) => {
    setSearchFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleScan = () => {
    setShowScanDialog(true);
  };

  const handleStartScanning = () => {
    setScanningActive(true);
    // Simulate scanning after 2 seconds
    setTimeout(() => {
      const mockScannedData = {
        name: 'JOHN DOE',
        pNoNric: 'S1234567A',
        birthDate: '01-01-1990',
        nationality: 'singaporean',
        address1: '123 MAIN STREET',
        phoneNo: '+65 9123 4567'
      };
      setScannedData(mockScannedData);
      setPendingData(mockScannedData);
      setScanningActive(false);
      setShowScanDialog(false);
      setShowConfirmDialog(true);
    }, 2000);
  };

  const handleUpload = () => {
    setShowUploadDialog(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate file processing
      setTimeout(() => {
        const mockUploadedData = {
          name: 'JANE SMITH',
          pNoNric: 'S7654321B',
          birthDate: '15-05-1985',
          nationality: 'singaporean',
          address1: '456 ORCHARD ROAD',
          phoneNo: '+65 8765 4321',
          customerType: 'individual'
        };
        setPendingData(mockUploadedData);
        setShowUploadDialog(false);
        setShowConfirmDialog(true);
      }, 1500);
    }
  };

  const handleDownloadTemplate = () => {
    // Create a simple CSV template
    const template = 'Name,NRIC,Birth Date,Nationality,Address,Phone No,Customer Type\n';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KYC_Form_Template.csv';
    a.click();
  };

  const handleConfirmData = () => {
    // Populate the form with scanned/uploaded data
    if (pendingData) {
      setFormData(prev => ({ ...prev, ...pendingData }));
      setShowConfirmDialog(false);
      setActiveTab('create');
      setPendingData(null);
    }
  };

  const handleCancelConfirm = () => {
    setShowConfirmDialog(false);
    setPendingData(null);
  };


  const handleSaveTransaction = async () => {

    const screeningLabel =
      screeningTypeOptions.find(opt => String(opt.value) === String(formData.screeningTypeId))?.label || '';

    const relationshipLabel =
      relationshipOptions.find(opt => String(opt.value) === String(formData.relationshipId))?.label || '';

    const sourceFundLabel =
      sourceOfFundOptions.find(opt => String(opt.value) === String(formData.sourcefundId))?.label || '';
          
    const transactionData = {
      
      trans_origin : "TS",  //TS Shop, TA App, TW = Web
      
      remit_type : remitType, //0 outward 1 inward
      collection_type : formData.collectionType,

      customer_id: formData.customerId,
      customer_type : formData.customerType,
      customer_code: formData.customerCode,
      customer_name: formData.customerName.toUpperCase(),
      customer_nric : formData.customerIC.toUpperCase(),
      customer_mobile : formData.customerMobile,
      customer_nationality : formData.customerType === 1 ? formData.customerCountry.toUpperCase() : formData.customerNationality.toUpperCase(),
      customer_nationality_id : formData.customerType === 1 ? formData.customerCountryId : formData.customerNationalityId,
      customer_nationality_code : formData.customerType === 1 ? formData.customerCountryCode : formData.customerNationalityCode,
      customer_address : formData.customerAddress.toUpperCase(),

      // buy_curr_id : 0,
      currency_id: formData.currencyId,

      use_base : formData.useBase,
      rate_exchange : formData.exRate,
      rate_conversion : formData.convRate,

      amount: toNumber(formData.amount),
      amount_base: toNumber(formData.baseAmount),

      service_type: formData.serviceType  !== '' ? Number(formData.serviceType) : null,
      service_fee: toNumber(formData.serviceFee),

      total: toNumber(formData.total),

      beneficiary_id: formData.beneficiaryId,
      beneficiary_name: formData.beneficiaryName.toUpperCase(),

      beneficiary_address : formData.beneficiaryAddress.toUpperCase(),
      beneficiary_postcode : formData.beneficiaryPostalCode,
      beneficiary_phone : formData.beneficiaryTelephone,

      beneficiary_country: String(formData.beneficiaryCountry || '').toUpperCase(),
      beneficiary_country_id: formData.beneficiaryCountryId,
      beneficiary_country_code: formData.beneficiaryCountryCode,

      swiftCodeId: formData.swiftCodeId,
      swiftCode: formData.swiftCode.toUpperCase(),

      bank_name: formData.bankName.toUpperCase(),
      bank_branch: formData.bankBranch.toUpperCase(),
      bank_account_number: formData.bankAccountNumber,

      purpose_id: formData.purposeId,
      purpose: String(formData.purpose || '').toUpperCase(),

      screening_id : formData.screeningTypeId,
      screening : screeningLabel.toUpperCase(),

      relationship_id: formData.relationshipId,
      relationship: relationshipLabel.toUpperCase(),

      source_fund_id: formData.sourcefundId,
      source_fund: sourceFundLabel.toUpperCase(),

      remark : formData.transactionRemarks,

      // Add any other relevant fields
    };

    //console.log(transactionData);

    try {
      // Send data to the backend (Laravel will validate the data)
      const response = await remitService.create(transactionData);

      toast.success("Transaction created successfully!");

      //future, if need maintain currency selected, remove below, rain
      setCustomer(null);

      //keep these 4 below only, if need maintain customer and currency after submission, so resst only bene! rain
      setFormData(defaultFormData); 
      setSelectedBeneficiary(null);
      setSelectedSwiftOption(null);
      setSelectedCountryOption(null);

      //future, if need maintain currency selected, remove 2 lines below yah! rain
      setSelectedCurrencyOption(null);
      setCurrencyName('');

      setBeneficiaries([]);

      setActiveTab('listing');

    } catch (error) {

      const errors = error.response?.data?.errors;      
      let message = error.response?.data?.message || 'An error occurred while saving the transaction.';

      if (errors) {
        message = Object.values(errors)
          .flat()
          .join('<br>');
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      }

      Swal.fire({
        title: 'Error',
        html: message,
        icon: 'error',
      });
            
    }
        
  };

  // const handleSelectUnpostTransaction = (id: string) => {
  //   setSelectedUnpostTransactions(prev => 
  //     prev.includes(id) 
  //       ? prev.filter(tid => tid !== id)
  //       : [...prev, id]
  //   );
  // };



  const handleConfirmAssignAgent = () => {
    // Validate required fields
    if (!assignAgentData.agentCode || !assignAgentData.currency || !assignAgentData.rates || !assignAgentData.serviceFee) {
      alert('Please fill in all required fields');
      return;
    }

    // Process the selected transactions
    console.log('Converting transactions to post:', {
      transactionIds: selectedUnpostTransactions,
      agentData: assignAgentData
    });

    // In a real system, these transactions would be moved to the Posted tab
    // For now, we'll just clear the selection and close the dialog
    setSelectedUnpostTransactions([]);
    setShowAssignAgentDialog(false);
    setAssignAgentData({
      assignType:'',
      agentCode: '',
      stock: '',
      currency: '',
      rates: '',
      serviceFee: ''
    });

    alert(`Successfully converted ${selectedUnpostTransactions.length} transaction(s) to Posted`);
  };

  //Service Type options
  const serviceTypeOptions = [
    { value: '', label: '- Select -' },
    { value: '0', label: 'Normal' },
    { value: '1', label: 'Express' },
    { value: '2', label: 'Wallet' },
  ];


  //Screening Type options
  const screeningTypeOptions = [
    { value: null, label: '- SELECT SCREENING TYPE -' },
    { value: 0, label: 'Individual' },
    { value: 1, label: 'Corporate' },
  ];

  useEffect(() => {
    loadCategoryOptions('PURPOSE', setPurposeOptions);
    loadCategoryOptions('RELATIONSHIP', setRelationshipOptions);
    loadCategoryOptions('SOURCE OF INCOME', setSourceOfFundOptions); 
    loadCountries();     
    loadNationalities();     
    loadCurrencies(); 
    loadUserOptions();    
  }, []);

  const loadCategoryOptions = async (category, setter) => {
    try {
      const response = await categoryService.getOptions(category);
      const rows = Array.isArray(response.data) ? response.data : [];
      setter(rows);
    } catch (error) {
      console.error(`Error loading ${category} options:`, error);
      setter([]);
    }
  };


  const loadNationalities = async () => {
    try {
      const response = await categoryService.getOptions('NATIONALITY');
      const rows = Array.isArray(response.data) ? response.data : [];

      setNationalities(
        rows.map((row: any) => ({
          id: Number(row.value),
          name: row.label,
          code: row.code,
        }))
      );
    } catch (error) {
      console.error('Error loading nationalities:', error);
      setNationalities([]);
    }
  };

  const loadCountries = async () => {
    try {
      const response = await categoryService.getOptions('COUNTRY');
      const rows = Array.isArray(response.data) ? response.data : [];

      setCountries(
        rows.map((row: any) => ({
          id: Number(row.value),
          name: row.label,
          code: row.code,
        }))
      );
    } catch (error) {
      console.error('Error loading countries:', error);
      setCountries([]);
    }
  };


  const loadCurrencies = async () => {
    try {
      const response = await categoryService.getOptions('CURRENCY');
      const rows = Array.isArray(response.data) ? response.data : [];

      setCurrencies(
        rows.map((row: any) => ({
          id: Number(row.value),
          code: row.code,
          name: row.label,
        }))
      );
    } catch (error) {
      console.error('Error loading currencies:', error);
      setCurrencies([]);
    }
  };


  const [currencies, setCurrencies] = React.useState<Currency[]>([]);
  const [countries, setCountries] = React.useState<Country[]>([]);
  const [nationalities, setNationalities] = React.useState<any[]>([]);


  const [filterCurrencies, setFilterCurrencies] = useState<FilterCurrencyOption[]>([]);

  // Country type to fetch API
  type Country = {
    id: number;
    code: string;
    name: string;
  };

  const countryOptions = countries.map(c => ({
    value: c.id,
    label: c.name.toUpperCase(),
    code: c.code.toUpperCase(), 
  }));

  const nationalityOptions = nationalities.map(n => ({
    value: n.id,
    label: n.name,
    code: n.code.toUpperCase(), 
  }));

  // Currency options - fetched from API
  type Currency = {
    id: number;
    code: string;
    name: string;
  };

  const currencyOptions = [
    {
      value: '',
      label: '- All Currencies -',
      name: '',
      searchText: 'all currencies',
    },
    ...currencies.map(c => ({
      value: c.id,
      label: c.code,
      name: c.name,
      searchText: `${c.code} ${c.name}`,
    })),
  ];  
  // const currencyOptions = currencies.map(c => ({
  //   value: c.id,
  //   label: c.code,      // shown
  //   name: c.name,
  //   searchText: `${c.code} ${c.name}`, // for searching
  // }));

  const collectionTypeLabel = {
    0: 'Bank Transfer',
    1: 'Cash Pickup',
    2: 'Wallet'
  };

  const filterCurrencyOptions = [
    { value: 'all', label: 'All Currencies' },
    ...filterCurrencies.map((c) => ({ value: c.id, label: c.name })),
  ];



  const currencyMap = React.useMemo(() => {
    const m = new Map<number, string>();
    currencies.forEach((c) => m.set(c.id, c.name));
    return m;
  }, [currencies]);  



  //Customer search and selection states
  const [customer, setCustomer] = React.useState<any | null>(null);
  const [beneficiaries, setBeneficiaries] = React.useState<any[]>([]);
  const [selectedBeneficiary, setSelectedBeneficiary] = React.useState<any | null>(null);

  React.useEffect(() => {
    if (customer) {

      (async () => {
        try {
          handleBeneficiarySelect(null);
          setSelectedBeneficiary(null); 
          setSelectedSwiftOption(null);
          setSelectedCountryOption(null);          

          const beneResponse = await apiService.get(
            `/customer/${customer.id}/beneficiaries`,
            { params: { type: customer.typ } }
          );

          const rows = Array.isArray(beneResponse.data)
            ? beneResponse.data
             : (beneResponse.data?.data ?? []);

          // setSelectedBeneficiary(null); 
          // handleBeneficiarySelect(null);
          setBeneficiaries(rows);
          //setBeneficiaries(updatedBeneficiaries);
          //setSelectedBeneficiary(null);
          //setBeneficiaries(beneResponse.data || []);

        } catch (err) {
          setBeneficiaries([]);
          setSelectedBeneficiary(null);
          setSelectedSwiftOption(null);
          setSelectedCountryOption(null);          
          setSelectedCurrencyOption(null);          
        }
      })();
    } else {
      // reset beneficiaries when customer is cleared
      setBeneficiaries([]);
      setSelectedBeneficiary(null);
      setSelectedSwiftOption(null);
      setSelectedCountryOption(null);
      setSelectedCurrencyOption(null);          

    }
  }, [customer]);

  // const handleBeneficiarySelect = (beneId: string) => {
  //   const bene = beneficiaries.find(b => b.id === beneId);
  //   setSelectedBeneficiary(bene || null);
  // };

  const handleBeneficiarySelect = (beneId: number | string | null) => {
    if (!beneId) {
      //setSelectedBeneficiary(null);

      setSelectedBeneficiary(null);
      setSelectedSwiftOption(null);
      setSelectedCountryOption(null);      

      // Reset other input fields
      handleInputChange('beneficiaryName', '');
      handleInputChange('beneficiaryTelephone', '');
      handleInputChange('beneficiaryAddress', '');
      handleInputChange('beneficiaryPostalCode', '');
      handleInputChange('swiftCode', '');
      handleInputChangeNumber('swiftCodeId', '');
      handleInputChange('bankName', '');
      handleInputChange('bankBranch', '');
      handleInputChange('bankAccountNumber', '');

      handleInputChange('screeningTypeId', null);
      handleInputChange('screeningType', '');
      handleInputChangeNumber('relationshipId', 0); 
      handleInputChangeNumber('relationship', '');  
      handleInputChangeNumber('sourcefundId', 0);
      handleInputChange('sourcefund', '');

      handleInputChange('beneficiaryCountry', '');      
      handleInputChangeNumber('beneficiaryCountryId', 0);      
      handleInputChange('beneficiaryCountryCode', '');      
      return;
    }

    const bene = beneficiaries.find(b => String(b.id) === String(beneId));
    setSelectedBeneficiary(bene || null);

    if (bene) {

      const countryOption =
        countryOptions.find(opt => String(opt.value) === String(bene.country)) || null;
        // countryOptions.find(opt => String(opt.value) === String(bene.country))?.label || '';
      
      const countryLabel = countryOption?.label || '';
      const countryCode = countryOption?.code || ''; 

      handleInputChange('beneficiaryName', bene.name || '');
      handleInputChange('beneficiaryTelephone', bene.mobile_no || '');
      handleInputChange('beneficiaryAddress', bene.address || '');
      handleInputChange('beneficiaryPostalCode', bene.postalCode || '');
      handleInputChange('swiftCode', bene.swiftCode || '');
      handleInputChange('bankName', bene.bankName || '');
      handleInputChange('bankBranch', bene.bankBranch || '');
      handleInputChange('bankAccountNumber', bene.bankAccountNumber || '');

      handleInputChange('screeningTypeId', bene.screeningType ?? '');
      handleInputChangeNumber('relationshipId', bene.relationship || '');
      handleInputChange('sourcefundId', bene.sourceOfFund || '');

      handleInputChange('beneficiaryCountry', countryLabel);
      handleInputChangeNumber('beneficiaryCountryId', bene.country || 0);
      handleInputChange('beneficiaryCountryCode', countryCode);

      setSelectedSwiftOption(bene.swiftCode);

      // setSelectedSwiftOption(
      //   bene.swiftCode
      //     ? { value: bene.swiftCode, label: bene.swiftCode + (bene.bankName ? ` - ${bene.bankName}` : '') }
      //     : null
      // );

      setSelectedCountryOption(
        bene.country
          ? countryOptions.find((opt) => String(opt.value) === String(bene.country)) || null
          : null
      );      
    }else{
      setSelectedSwiftOption(null);
      setSelectedCountryOption(null);      
    }
  };

  interface CashCustomer {
    id: string;
    customer_code: string;
    ic: string;
    name: string;
    dob: string;
    nationality: string;
    id_type: string;
    doe: string;
    country: string;
    address: string;
    address_2: string;
    postal_code: string;
    unit: string;
    telephone_no: string;
    mobile_no: string;
    MASType: string;
    pendingRemarks: string;
    employmentType: string;
    sourceOfIncome: string;
    occupation: string;
    monthlyIncome: string;
    companyName: string;
    creditLimit: string;
    employmentAddress: string;
    active: boolean;
    location: string;
  }

  interface CorporateCustomer {
    id: string;

    // General
    customer_code: string;
    agent: boolean;
    bank: boolean;
    tradingType: string;
    masCustomerType: string;

    // Company
    name: string;
    register_no: string;
    type: string;
    incorporateDate: string;
    mc_license_no: string;
    issuingAuthority: string;
    validFrom: string;
    validTill: string;
    country: string;
    address: string;
    address_2: string;
    postal_code: string;
    unit: string;
    notApplicableUnit: boolean;
    phone1: string;
    phone2: string;
    mobile_no: string;
    fax: string;
    email: string;
    remarks: string;

    // Company Representative
    repName: string;
    repIc: string;
    repNationality: string;
    repDob: string;
    repIdentifierType: string;
    repDoe: string;
    repPosition: string;
    repCountry: string;
    repAddress1: string;
    repAddress2: string;
    repPostalCode: string;
    repUnitNo: string;
    repNotApplicable: boolean;
    repPhoneNumber: string;
    repFax: string;
    repEmail: string;

    // File uploads
    acraCopyFile: File | null;
    companyMemorandumFile: File | null;
    licenseCopyFile: File | null;
    active: boolean;
  };

  const cashFormDefaultValue: CashCustomer = {
    id: '',
    customer_code: 'CASH',
    ic: '',
    name: '',
    dob: '',
    nationality: '',
    id_type: '',
    doe: '',
    country: '',
    address: '',
    address_2: '',
    postal_code: '',
    unit: '',
    telephone_no: '',
    mobile_no: '',
    MASType: 'Local Individual',
    pendingRemarks: '',
    employmentType: '',
    sourceOfIncome: '',
    occupation: '',
    monthlyIncome: '0.00',
    companyName: '',
    creditLimit: '0.00',
    employmentAddress: '',
    active: true,
    location: '',
  };

  const corporateFormDefaultValue: CorporateCustomer = {
    id: '',
    customer_code: 'CORP',
    agent: false,
    bank: false,
    tradingType: '',
    masCustomerType: '',

    name: '',
    register_no: '',
    type: 'Private Limited',
    incorporateDate: '',
    mc_license_no: '',
    issuingAuthority: '',
    validFrom: '',
    validTill: '',
    country: 'SINGAPORE',
    address: '',
    address_2: '',
    postal_code: '',
    unit: '',
    notApplicableUnit: false,
    phone1: '',
    phone2: '',
    mobile_no: '',
    fax: '',
    email: '',
    remarks: '',

    repName: '',
    repIc: '',
    repNationality: '',
    repDob: '',
    repIdentifierType: '',
    repDoe: '',
    repPosition: '',
    repCountry: '',
    repAddress1: '',
    repAddress2: '',
    repPostalCode: '',
    repUnitNo: '',
    repNotApplicable: false,
    repPhoneNumber: '',
    repFax: '',
    repEmail: '',

    acraCopyFile: null,
    companyMemorandumFile: null,
    licenseCopyFile: null,
    active: true,
  };
  
  // Customer type selection for create form (Add Customer button)
  const [customerType, setCustomerType] = useState<'none' | 'individual' | 'corporate'>('none');

  // Download template state
  const handleDownload = () => {
    // Determine path based on state
    const fileName = senderType === 'corporate' 
      ? 'corporate_sender_template.xlsx' 
      : 'individual_sender_template.xlsx';
    
    const filePath = `/templates/${fileName}`;

    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  //for mass create on Individual/Corporate toggle
  const [selectedType, setSelectedType] = useState<'individual' | 'corporate'>('individual');
  // Dynamic rows for Mass Create form on currency, rate, and fee inputs
  const [rows, setRows] = useState([
    { currency: "", rate: "", amountFilter: "", fee: "" }, // start with one row
  ]);
 
  type Row = { currency: string; rate: string; amountFilter: string; fee: string };
  type RowKey = keyof Row; // "currency" | "rate" | "amountFilter" | "fee"

  const handleRowChange = (index: number, field: RowKey, value: string) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const addRow = () => {
    setRows([...rows, { currency: "", rate: "", amountFilter: "", fee: "" }]);
  };

  const removeRow = (index: number) => {
    const updated = [...rows];
    updated.splice(index, 1);   // remove one row at position index
    setRows(updated);
  };

  // State for selected corporate customer in mass-create
  const [selectedCorporate, setSelectedCorporate] = useState<any | null>(null);

  //Listing tab - Payment status
  const [showPaymentDetailsModal, setShowPaymentDetailsModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  // Convert post
  const assignTypeOptions = [
    { value: "", label : "- Select Type -"},
    { value: "byAgent", label: "By Agent" },
    { value: "byStock", label: "By Stock" },
  ];

  const agentCodeOptions = [
    { value: "AG001", label: "Agent 001" },
    { value: "AG002", label: "Agent 002" },
    { value: "AG003", label: "Agent 003" },
    // add more as needed
  ];

  // const stockOptions = [
  //   { value: "STOCK-001", label: "STOCK-001 - Main Stock SGD" },
  //   { value: "STOCK-002", label: "STOCK-002 - Main Stock USD" },
  //   { value: "STOCK-004", label: "STOCK-004 - Secondary Stock SGD" },
  //   { value: "STOCK-005", label: "STOCK-005 - Agent Stock IDR" },
  // ];
  

  const [selectedSwiftOption, setSelectedSwiftOption] = useState<any | null>(null);
  const [selectedCountryOption, setSelectedCountryOption] = useState<any | null>(null);  
  const [selectedCurrencyOption, setSelectedCurrencyOption] = useState<any | null>(null);  
  const [currencyName, setCurrencyName] = useState('');

  const loadSwiftOptions = async (inputValue: string) => {
    if (inputValue.trim().length < 2) return [];

    try {
      const response = await apiService.get('/swift/search', {
        params: { query: inputValue },
      });

      const rows = Array.isArray(response.data)
        ? response.data
        : (response.data?.data ?? []);

      return rows.map((row: any) => ({
        value: row.code,
        label: row.code,
        data: row,
      }));
    } catch (error) {
      console.error('Error loading swift codes:', error);
      return [];
    }
  };


  useEffect(() => {
    if (formData.currency && currencyOptions.length > 0) {
      const found =
        currencyOptions.find(
          (opt) => String(opt.value) === String(formData.currency)
        ) || null;

      setSelectedCurrencyOption(found);
    } else {
      setSelectedCurrencyOption(null);
    }
  }, [formData.currency, currencies]);

  //GET RATE WHEN SELECTED
  const fetchCurrencyRate = async (currencyId: number | undefined) => {
    if (!currencyId) return;

    try {
      const response = await apiService.get('/getCurrencyRates', {
        params: { currencyId },
      });

      if (response.data) {
        let nextExRate = 0;
        let nextConvRate = 0;

        nextExRate = toNumber(response.data.rateExchange);
        nextConvRate = toNumber(response.data.rateConversion);

        // if (response.data.mathType === 0) {
        //   // currency bigger than SGD
        //   nextExRate = toNumber(response.data.rateConversion);
        //   nextConvRate = toNumber(response.data.rateExchange);
        // } else {
        //   nextExRate = toNumber(response.data.rateExchange);
        //   nextConvRate = toNumber(response.data.rateConversion);
        // }

        setRateExchange(nextExRate);
        setRateConversion(nextConvRate);

        setFormData((prev) => {
          const updated = {
            ...prev,
            exRate: nextExRate,
            convRate: nextConvRate,
          };

          return recalcFormData(updated);
        });
      }
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
    }
  };

  // Recalculate current form when user presses Enter inside amount/rate fields
  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setFormData((prev) => recalcFormData(prev));
    }
  };


  //COMMISSION
  const handleServiceTypeChange = async (selected: any) => {
    const selectedServiceType = selected ? selected.value : null;

    // Keep null as null, because 0 is a valid service type for Normal
    updateForm('serviceType', selectedServiceType);
  };

  // Fetch the commission rate based on the service type and customer ID
  const fetchCommissionRate = async (customerID: number, customerType: number, serviceType: number, currencyID: number) => {
    try {
      const response = await remitService.getCommissionRate(customerID, customerType, serviceType, currencyID);
      updateFormNumber("serviceFee", response.data.value);
    } catch (error) {
      console.error('Error fetching commission rate:', error);
      //setFormData(prev => ({ ...prev, serviceFee: 0 }));
      updateFormNumber("serviceFee", 0);
    }
  };  

  //to trigger service charge when have changes on other inoput
  useEffect(() => {
    if (
      formData.customerId > 0 &&
      formData.serviceType !== null &&
      formData.currencyId > 0
    ) {
      fetchCommissionRate(
        formData.customerId,
        formData.customerType,
        formData.serviceType,
        formData.currencyId
      );
    }
  }, [
    formData.customerId,
    formData.customerType,
    formData.currencyId,   // trigger when currency changes
    formData.serviceType,  // trigger when service type changes
  ]);


  // *** LISTING PART **********************************/
  const [transactions, setTransactions] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(50);
  const [meta, setMeta] = useState<any>(null);

  const [loadingListing, setLoadingListing] = useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState<Date>(new Date());
  const [selectedToDate, setSelectedToDate] = useState<Date>(new Date());
  const [isCalendarFromOpen, setCalendarFromOpen] = useState(false);
  const [isCalendarToOpen, setCalendarToOpen] = useState(false);

  const [posted, setPosted] = useState(0); // 0 = To Post, 1 = Posted
  const [summary, setSummary] = useState<any>(null);

  const [paymentModalReadonly, setPaymentModalReadonly] = useState(false);

  const screeningOptions = [
    { value: 'all', label: 'All' },
    { value: '0', label: 'UnApproved' },
    { value: '1', label: 'Approved' },
  ];

  useEffect(() => {
    if (activeTab === 'listing') {
      loadTransactions(1, perPage, 0);
    }
  }, [activeTab]);

  
  const loadTransactions = async (pageNo = page, pageSize = perPage, posted = 0) => {

    try {
      setLoadingListing(true);

      const payload = {
        page: pageNo,
        per_page: pageSize,
        posted: posted,

        //search filters here
        keyword: searchFilters.keyword || '',
        currency: searchFilters.currency || '',
        amount: searchFilters.amount || '',
        service_type: searchFilters.ServiceFeeType || '',
        screening:
          searchFilters.screeningUnapproved === 'all'
            ? ''
            : searchFilters.screeningUnapproved || '',
        user: searchFilters.user || '',
        from_date: searchFilters.fromDate || '',
        to_date: searchFilters.toDate || '',
      };

      const res = await remitService.getAll(payload);      
      
      const response = res as any;
      //console.log('SUMMARY:', response.summary);

      setTransactions(res.data || []);
      setMeta(res.meta || null);

      setSummary(response.summary || {});

      setPage(pageNo);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingListing(false);
    }

  };




  const handleFromDateChange = (newDate: Date | undefined) => {
    if (!newDate) return;

    setSelectedFromDate(newDate); 
    setCalendarFromOpen(false);

    handleSearchFilterChange('fromDate', formatDateToLocal(newDate));

  };

  const handleToDateChange = (newDate: Date | undefined) => {
    if (!newDate) return;

    setSelectedToDate(newDate); 
    setCalendarToOpen(false);

    handleSearchFilterChange('toDate', formatDateToLocal(newDate));

  };


  const handleSearch = () => {
    loadTransactions(1, perPage, posted);
  };

  const [userOptions, setUserOptions] = useState([]);

  const loadUserOptions = async () => {
    try {
      const res = await userService.getAll({
        per_page: 999,
        active: 1,
      });

      const rows = res.data || [];

      setUserOptions([
        { value: '', label: 'All Users' },
        ...rows.map((user: any) => ({
          value: user.id,
          label: user.username || user.name,
        })),
      ]);
    } catch (error) {
      console.error('Error loading users:', error);
      setUserOptions([{ value: '', label: 'All Users' }]);
    }
  };


  //control modal open edit mode or not
  const openPaymentModal = (transaction: any) => {
    const status = Number(transaction.payment?.status ?? 0);

    setPaymentModalReadonly(status === 2); //only done, then read only!
    setSelectedTransaction(transaction);
    setShowPaymentDetailsModal(true);
  };


  const compactSelectStyles = {
    control: (base: any) => ({
      ...base,
      minHeight: '32px',
      height: '32px',
      fontSize: '12px',
    }),
    valueContainer: (base: any) => ({
      ...base,
      height: '32px',
      padding: '0 8px',
    }),
    input: (base: any) => ({
      ...base,
      margin: 0,
      padding: 0,
    }),
    indicatorsContainer: (base: any) => ({
      ...base,
      height: '32px',
    }),
    dropdownIndicator: (base: any) => ({
      ...base,
      padding: '4px',
    }),
  };


  //SCREENING 
  const [showScreeningDialog, setShowScreeningDialog] = useState(false);
  const [selectedScreening, setSelectedScreening] = useState<any>(null);
  const [screeningRemarks, setScreeningRemarks] = useState('');
  const isReviewed = selectedScreening?.status === 1 || selectedScreening?.status === 2;

  const openScreeningDialog = async (
      type: 'customer' | 'beneficiary', 
      transaction: any
    ) => {

    setScreeningRemarks('');
    
    const isBeneficiary = type === 'customer' ? 0 : 1;

    setSelectedScreening({
      type,
      remit_code : transaction.remit_code,
      created_at : transaction.created_at,
      name: type === 'customer'
        ? transaction.customer?.name
        : transaction.beneficiary?.name,
      status: type === 'customer'
        ? transaction.customer?.screening
        : transaction.beneficiary?.screening,
      screeningId: type === 'customer'
        ? transaction.customer_screening_result_id
        : transaction.beneficiary_screening_result_id,
      score: 0,
      screening_id : 0,
      remit_id : 0,
    });

    try {
      const res = await screeningService.getByRemit(
        transaction.id,
        isBeneficiary
      );

      const data = res.data.data;

      let remark = "";
      if (data.is_manual){
        remark = data.result_text;
        setScreeningRemarks(remark);
      }

      setSelectedScreening((prev: any) => ({
        ...prev,
        ...data,
        score: Math.round(Number(data?.score_match ?? 0)),
        screening_id: data?.id,
        remit_id : data?.remit_id,
      }));

    } catch (err) {
      console.error('Error fetching screening:', err);
    }
    
    setShowScreeningDialog(true);
  };

  const handleScreeningApprove = async () => {
    if (!screeningRemarks || screeningRemarks.trim() === '') {
      Swal.fire({
        title: 'Error',
        html: 'Approval remark is required',
        icon: 'error',
      });
      return;
    }

    const isBene = selectedScreening.is_bene ? 1 : 0;

    try {
      await screeningService.approve(
        selectedScreening.id,
        selectedScreening.remit_id,
        isBene,
        screeningRemarks
      );

      updateScreeningRowStatus(selectedScreening.remit_id, isBene, 1);

      setSelectedScreening((prev: any) => ({
        ...prev,
        status: 1,
        approved_status: 1,
      }));
  
      setShowScreeningDialog(false);
      setScreeningRemarks('');
      toast.success('Screening approved');
    } catch (error: any) {
      Swal.fire({
        title: 'Error',
        html: error.response?.data?.message || 'Failed to approve screening',
        icon: 'error',
        stopKeydownPropagation: true,
        didOpen: () => {
          const container = document.querySelector('.swal2-container');
          container?.addEventListener('click', (e) => {
            e.stopPropagation();
          });
        },         
      });
    }

  };


  const handleScreeningReject = async () => {
    const remark = screeningRemarks?.trim();

    if (!remark || remark.length < 3) {
      Swal.fire({
        title: 'Error',
        html: 'Rejection remark must be at least 3 characters',
        icon: 'error',
      });
      return;
    }

    const isBene = selectedScreening.is_bene ? 1 : 0;

    try {
      await screeningService.reject(
        selectedScreening.id,
        selectedScreening.remit_id,
        isBene,
        remark
      );

      updateScreeningRowStatus(selectedScreening.remit_id, isBene, 2);

      setSelectedScreening((prev: any) => ({
        ...prev,
        status: 2,
        approved_status: 2,
      }));

      setShowScreeningDialog(false);
      setScreeningRemarks('');
      toast.success('Screening rejected');

    } catch (error: any) {
      Swal.fire({
        title: 'Error',
        html: error.response?.data?.message || 'Failed to reject screening',
        icon: 'error',
        stopKeydownPropagation: true,
        didOpen: () => {
          const container = document.querySelector('.swal2-container');
          container?.addEventListener('click', (e) => {
            e.stopPropagation();
          });
        },
      });
    }
  };


  const handleScreeningNow = async () => {
    try {
      await screeningService.screenNow(
        selectedScreening.remit_id,
        selectedScreening.is_bene ? 1 : 0
      );

      // set UI to processing
      setSelectedScreening((prev: any) => ({
        ...prev,
        status: 5,
      }));

    } catch (err) {
      console.error(err);
    }
  };


  const updateScreeningRowStatus = (remitId: number, isBene: number, status: number) => {
    setTransactions((prev) =>
      prev.map((transaction) => {
        if (Number(transaction.id) !== Number(remitId)) return transaction;

        if (Number(isBene) === 1) {
          return {
            ...transaction,
            beneficiary: {
              ...transaction.beneficiary,
              screening: status,
            },
          };
        }

        return {
          ...transaction,
          customer: {
            ...transaction.customer,
            screening: status,
          },
        };
      })
    );
  };  
  
  //POST /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  const [selectedUnpostTransactions, setSelectedUnpostTransactions] = useState<any[]>([]);
  const [showAssignAgentDialog, setShowAssignAgentDialog] = useState(false);
  const [postTransactions, setPostTransactions] = useState<any[]>([]);
  const [postSummary, setPostSummary] = useState({
    count: 0,
    lcAmount: 0,
    fcAmount: 0,
    remitBuyCurrencyId: null,
    remitBuyCurrencyCode: '',
    remitSellCurrencyId: null,
    remitSellCurrencyCode: '',
  });


  const handleSelectUnpostTransaction = (transaction: any) => {
    const customer = Number(transaction.customer?.screening ?? transaction.customer_screening ?? 0);
    const bene = Number(transaction.beneficiary?.screening ?? transaction.beneficiary_screening ?? 0);

    // ❌ block if not approved
    if (customer !== 1 || bene !== 1) {
      Swal.fire({
        icon: 'warning',
        title: 'Cannot Select',
        html: `
          Transaction <b>${transaction.remit_code}</b><br/>
          is not fully approved.<br/><br/>
          Only APPROVED screening can be selected.
        `,
      });
      return;
    }

    // ✅ normal toggle
    setSelectedUnpostTransactions(prev => {
      const exists = prev.some(t => String(t.id) === String(transaction.id));

      if (exists) {
        return prev.filter(t => String(t.id) !== String(transaction.id));
      }

      return [...prev, transaction];
    });
  };

  // const handleSelectUnpostTransaction = (transaction: any) => {
  //   setSelectedUnpostTransactions(prev => {
  //     const exists = prev.some(t => String(t.id) === String(transaction.id));

  //     if (exists) {
  //       return prev.filter(t => String(t.id) !== String(transaction.id));
  //     }

  //     return [...prev, transaction];
  //   });
  // };  

  const handleSelectAllUnpost = () => {
    if (selectedUnpostTransactions.length === transactions.length) {
      setSelectedUnpostTransactions([]);
    } else {
      setSelectedUnpostTransactions(transactions); 
    }
  };

  const handlePostMass = () => {
    if (selectedUnpostTransactions.length === 0) return;

    if (!validateScreeningBeforePost(selectedUnpostTransactions)) return;
    if (!validateSameSellCurrencyBeforePost(selectedUnpostTransactions)) return;

    openPostDialog(selectedUnpostTransactions);
  };

  const handlePostSingle = (transaction: any) => {
    if (!validateScreeningBeforePost([transaction])) return;
    if (!validateSameSellCurrencyBeforePost([transaction])) return;

    openPostDialog([transaction]);
  };

  const openPostDialog = (rows: any[]) => {
    const lcAmount = rows.reduce((sum, t) => sum + Number(t.buy?.amount ?? 0), 0);
    const fcAmount = rows.reduce((sum, t) => sum + Number(t.sell?.amount ?? 0), 0);

    const firstRow = rows[0];

    setPostTransactions(rows);
    setPostSummary({
      count: rows.length,
      lcAmount,
      fcAmount,
      remitBuyCurrencyId: firstRow?.buy?.id ?? firstRow?.buy_curr ?? null,
      remitBuyCurrencyCode: firstRow?.buy?.code ?? '',

      remitSellCurrencyId: firstRow?.sell?.id ?? firstRow?.sell_curr ?? null,
      remitSellCurrencyCode: firstRow?.sell?.code ?? '',
    });

    setShowAssignAgentDialog(true);
  };  


  const validateScreeningBeforePost = (rows: any[]) => {
    const invalidRows = rows.filter(t => {
      const customer = Number(t.customer?.screening ?? t.customer_screening ?? 0);
      const bene = Number(t.beneficiary?.screening ?? t.beneficiary_screening ?? 0);

      return customer !== 1 || bene !== 1;
    });

    if (invalidRows.length > 0) {
      const list = invalidRows
        .map(t => `<b>${t.remit_code}</b>`)
        .join('<br/>');

      Swal.fire({
        icon: 'warning',
        title: 'Screening Not Approved',
        html: `
          The following transactions are not approved:<br/><br/>
          ${list}<br/><br/>
          Only APPROVED screening can be posted.
        `,
      });

      return false;
    }

    return true;
  };


  const validateSameSellCurrencyBeforePost = (rows: any[]) => {
    const currencies = [...new Set(rows.map(t => t.sell?.code ?? t.sell?.name ?? ''))];

    if (currencies.length > 1) {
      Swal.fire({
        icon: 'warning',
        title: 'Different Sell Currency',
        html: `
          Selected transactions must have the same sell currency.<br/><br/>
          Selected: <b>${currencies.join(', ')}</b>
        `,
      });
      return false;
    }

    return true;
  };

  const [stockOptions, setStockOptions] = useState<any[]>([]);
  const loadStockOptions = async () => {
    try {
      const res = await apiService.get('/stocks', {
        params: {
          status: 1,
          with_balance: 1,
          // reverse matching
          sell_currency: postSummary.remitBuyCurrencyId || '',
          buy_currency: postSummary.remitSellCurrencyId || '',

          itemsPerPage: 200,
        },
      });

      const rows = res.data?.data ?? [];

      setStockOptions(
        rows.map((s: any) => ({
          value: s.id,
          label: `${s.stock_code} | Balance: ${formatNumber(s.balance, 2)}`,
          data: s,
        }))
      );
    } catch (err) {
      console.error(err);
      setStockOptions([]);
    }
  };

  return (
    <div className="p-8 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="mb-1 text-2xl font-semibold">
              {activeTab === 'listing' ? 'Transactions' : activeTab === 'mass-create' ? 'Mass Create' : 'DD/TT Entry'}
            </h1>
            <div className="flex gap-2">
              <Button 
                variant={activeTab === 'create' ? 'default' : 'link'}
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('create')}
              >
                Create
              </Button>
              <span className="text-muted-foreground">|</span>
              <Button 
                variant={activeTab === 'listing' ? 'default' : 'link'} 
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('listing')}
              >
                Listing
              </Button>
              <span className="text-muted-foreground">|</span>
              <Button 
                variant={activeTab === 'mass-create' ? 'default' : 'link'}
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('mass-create')}
              >
                Mass Create
              </Button>
            </div>
          </div>

          {activeTab === 'create' && (
            <p className="text-muted-foreground">Initiate a new remittance individual telegraphic transfer or demand draft entry.</p>
          )}
          {activeTab === 'listing' && (
            <p className="text-muted-foreground">Listing of all DD/TT transaction entries with key details.</p>
          )}
          {activeTab === 'mass-create' && (
            <p className="text-muted-foreground">Generate multiple transaction records quickly in bulk.</p>
          )}

        </div>
      </div>

      {/* Listing Tab */}
      {activeTab === 'listing' && (
        <Tabs 
          value={listingSubTab} 
          onValueChange={(val) => {
            setListingSubTab(val);
            const p = val === 'post' ? 1 : 0;
            setPosted(p);
          }}
          className="w-full"
        >
          <TabsList className="grid w-fit grid-cols-2 mb-2">
            <TabsTrigger value="unpost">To Post</TabsTrigger>
            <TabsTrigger value="post">Posted</TabsTrigger>
          </TabsList>

          {/* Unpost (Remit) Tab Content */}
          <TabsContent value="unpost" className="mt-0">
            {/* Search Filters */}
            <Card className="p-4 mb-4 gap-2">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Row 1 */}
              <div>
                <Label htmlFor="searchReceiptNo" className="text-sm">Trans/Receipt/Customer/Bene/Name/Mobile/Bank/NRIC</Label>
                <Input
                  id="searchKeyword"
                  autoComplete='off'
                  value={searchFilters.keyword}
                  onChange={(e) => handleSearchFilterChange('keyword', e.target.value)}
                  placeholder="Keyword(s)"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="fromDate" className="text-sm">From Date</Label>

                <Popover open={isCalendarFromOpen} onOpenChange={setCalendarFromOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="mt-1 w-full h-9 justify-start text-left font-normal px-3 py-0 text-[12px]"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedFromDate ? selectedFromDate.toLocaleDateString('en-SG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      }) : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedFromDate}
                      onSelect={handleFromDateChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover> 

              </div>
              <div>
                <Label htmlFor="toDate" className="text-sm">To Date</Label>

                <Popover open={isCalendarToOpen} onOpenChange={setCalendarToOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="mt-1 w-full h-9 justify-start text-left font-normal px-3 py-0 text-[12px]"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedToDate ? selectedToDate.toLocaleDateString('en-SG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      }) : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedToDate}
                      onSelect={handleToDateChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>                                

              </div>
              <div className="">
                <div>
                  <Label htmlFor="user" className="text-sm">User</Label>
                  <Select
                    className="mt-1"
                    classNamePrefix="select"
                    options={userOptions}
                    value={
                      userOptions.find(
                        (opt) => String(opt.value) === String(searchFilters.user)
                      ) || userOptions[0]
                    }
                    onChange={(selected) =>
                      handleSearchFilterChange('user', selected ? selected.value : '')
                    }
                    styles={compactSelectStyles}
                  />               
                </div>

              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Row 2 */}
              <div>
                <Label htmlFor="currency" className="text-sm">Currency</Label>
                <Select2
                  id="currency"
                  className="mt-1"
                  options={currencyOptions}
                  placeholder="Currency Code"
                  value={
                    currencyOptions.find(
                      (opt) => String(opt.value) === String(searchFilters.currency)
                    ) || null
                  }
                  onChange={(selected) =>
                    handleSearchFilterChange(
                      'currency',
                      selected ? selected.value : ''
                    )
                  }
                  filterOption={(option, inputValue) =>
                    (option.data.searchText || '')
                      .toLowerCase()
                      .includes(inputValue.toLowerCase())
                  }
                  styles={compactSelectStyles}
                />                

              </div>
              <div>
                <Label htmlFor="amountx" className="text-sm">Amount (equal or more)</Label>
                <Input
                  id="amountx"
                  type='text'
                  value={formatMoneyInput(searchFilters.amount)}
                  onChange={(e) => handleSearchFilterChange('amount', stripMoneyFormat(e.target.value))}
                  placeholder="Amount/LAmount"
                  className="mt-1"
                />                

              </div>
              <div>
                <Label className="text-sm">Service Fee Type</Label>
                <Select
                  className="mt-1"
                  classNamePrefix="select"
                  options={serviceTypeOptions}
                  value={
                    serviceTypeOptions.find(
                      opt => opt.value === searchFilters.ServiceFeeType
                    ) || serviceTypeOptions[0]
                  }
                  onChange={(selected) =>
                    handleSearchFilterChange(
                      'ServiceFeeType',
                      selected ? selected.value : null
                    )
                  }
                  styles={compactSelectStyles}
                />               

              </div>
              <div>
                <Label className="text-sm">Screening</Label>

                <Select
                  className="select h10 mt-1"
                  options={screeningOptions}
                  value={
                    screeningOptions.find(
                      opt => opt.value === searchFilters.screeningUnapproved
                    ) || screeningOptions[0]
                  }
                  onChange={(selected) =>
                    handleSearchFilterChange(
                      'screeningUnapproved',
                      selected ? selected.value : 'all'
                    )
                  }
                  placeholder="All"
                  styles={compactSelectStyles}
                />

              </div>
            </div>



            {/* Checkbox and Buttons */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-2">
              </div>
              
              <div className="flex gap-3">

                <Button className="bg-blue-600 hover:bg-blue-700"
                  onClick={handleSearch}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Export
                </Button>
              </div>
            </div>
          </Card>
          
          {/* Summary Statistics */}
          {/* <Card className="p-4 mb-4 gap-2"> */}

            {/* <div className="">
              <h3 className="text-md font-semibold">Transaction Summary</h3>
            </div> */}

            {/* Transaction Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-4">

              {/* Cash */}
              <div className="rounded-xl bg-orange-50 p-2">
                <div className="text-xs text-orange-700">Cash</div>
                <div className="text-lg font-semibold text-orange-700"><span>{formatMoney(summary?.cash_amount ?? 0, 2)}</span></div>
              </div>

              {/* Bank */}
              <div className="rounded-xl bg-purple-50 p-2">
                <div className="text-xs text-purple-700">Bank</div>
                <div className="text-lg font-semibold text-purple-700"><span>{formatMoney(summary?.bank_amount ?? 0, 2)}</span></div>
              </div>

              {/* Total Transaction */}
              <div className="rounded-xl bg-slate-50 p-2">
                <div className="text-xs text-muted-foreground">Total Transaction</div>
                <div className="text-xl font-semibold"><span>{summary?.total_transaction ?? 0}</span></div>
              </div>

              {/* Total Amount */}
              <div className="rounded-xl bg-green-50 p-2">
                <div className="text-xs text-green-700">Total Amount</div>
                <div className="text-xl font-semibold text-green-700"><span>{formatMoney(summary?.total_amount ?? 0, 2)}</span></div>
              </div>

              {/* Paid Amount */}
              <div className="rounded-xl bg-blue-50 p-2">
                <div className="text-xs text-blue-700">Paid Amount</div>
                <div className="text-xl font-semibold text-blue-700"><span>{formatMoney(summary?.total_paid ?? 0, 2)}</span></div>
              </div>

              {/* Not Paid */}
              <div className="rounded-xl bg-red-50 p-2">
                <div className="text-xs text-red-700">Not Paid</div>
                <div className="text-xl font-semibold text-red-700"><span>{formatMoney(summary?.total_not_paid ?? 0, 2)}</span></div>
              </div>

            </div>

          {/* </Card> */}
          

          {/* Transactions Table */}
            {selectedUnpostTransactions.length > 0 && (
              <Button 
                onClick={handlePostMass}
                className="bg-green-600 hover:bg-green-700 mb-2"
              >
                Convert Post ({selectedUnpostTransactions.length})
              </Button>
            )}
          <Card>            
            <Table>
              <TableHeader>
                <TableRow className='sticky top-0 bg-gradient-to-r from-[#0077B6] to-[#1E88E5] text-white z-10'>
                  <TableHead className="w-10">
                    <Checkbox 
                      checked={selectedUnpostTransactions.length === transactions.length && transactions.length > 0}
                      onCheckedChange={handleSelectAllUnpost}
                    />
                  </TableHead>
                  <TableHead className='text-white' style={{ width: '50px', minWidth: '50px' }}>Post</TableHead>
                  <TableHead className='text-white' style={{ width: '140px', minWidth: '140px' }}>Trans</TableHead>
                  <TableHead className='text-white' style={{ width: '140px', minWidth: '140px' }}>Payment</TableHead>
                  <TableHead className='text-white'>From Account</TableHead>
                  <TableHead className='text-white'>Payee</TableHead>
                  <TableHead className='text-white text-right' style={{ width: '180px', minWidth: '180px' }}>LAmount/FAmount</TableHead>
                  <TableHead className='text-white text-right' style={{ width: '120px', minWidth: '120px' }}>Rate</TableHead>
                  <TableHead className='text-white text-right' style={{ width: '80px', minWidth: '80px' }}>Service Fee</TableHead>
                  <TableHead className='text-white text-right' style={{ width: '120px', minWidth: '120px' }}>Total Amount</TableHead>
                  <TableHead className='text-white text-center' style={{ width: '75px', minWidth: '75px' }}>Paid Status</TableHead>
                  <TableHead className='text-white text-center' style={{ width: '100px', minWidth: '100px' }}>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      {/* <Checkbox 
                        checked={selectedUnpostTransactions.includes(transaction.id)}
                        onCheckedChange={() => handleSelectUnpostTransaction(transaction.id)}
                      /> */}
                    <Checkbox 
                      checked={selectedUnpostTransactions.some(t => String(t.id) === String(transaction.id))}
                      onCheckedChange={() => handleSelectUnpostTransaction(transaction)}
                    />    

                    </TableCell>

                     {/* POST */}
                    <TableCell>
                      {transaction.posted === 0 ? (
                      <Button variant="link" className="h-auto p-0 text-sm text-blue-600"
                        onClick={() => handlePostSingle(transaction)}>
                        Post
                      </Button>
                      ) : (
                        <span className="text-green-600 text-sm">Done</span>
                      )}                      
                    </TableCell>

                    {/* DATE */}
                    <TableCell className='align-top'>
                      <div>{formatDateFull(transaction.created_at)}</div>
                      <div className="">{transaction.remit_code}</div>
                      <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        {transaction.created_name?.toUpperCase()}
                      </div>
                    </TableCell>

                    {/* PAYMENT */}
                    <TableCell className='align-top'>
                      {transaction.payment?.status === 0 ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-red-600 text-sm">NOT PAID</span>

                          <Button
                            size="sm"
                            className="self-start h-5 px-2 text-[10px] bg-blue-600 hover:bg-blue-700"
                            onClick={() => openPaymentModal(transaction)}
                          >
                            Pay Now
                          </Button>
                        </div>
                      ) : transaction.payment?.status === 1 ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-red-600 text-sm">PARTIAL</span>

                          <Button
                            size="sm"
                            className="self-start h-5 px-2 text-[10px] bg-blue-600 hover:bg-blue-700"
                            onClick={() => openPaymentModal(transaction)}
                          >
                            Pay Now
                          </Button>
                        </div>                          
                      ) : (
                        <div>
                          <div>{transaction.payment?.date}</div>
                          <div 
                            className="text-blue-600 cursor-pointer hover:underline"
                            onClick={() => openPaymentModal(transaction)}                       
                            >{transaction.payment?.code}
                          </div>
                          <div className="text-xs mt-1">{transaction.payment?.received_name?.toUpperCase()}</div>
                        </div>
                      )}                       
                    </TableCell>

                     {/* FROM ACCOUNT */}
                    <TableCell className="max-w-[200px] align-top">
                      <div className="text-xs text-[10px] ">{transaction.customer?.name}</div>
                      <div className="text-xs text-[10px] ">{transaction.customer?.code}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {transaction.buy?.name}
                        </Badge>
                        {transaction.customer?.screening === 1 ? (
                          <Check className="w-5 h-5 text-green-600" onClick={() => openScreeningDialog('customer', transaction)} />
                        ) : (
                          <X className="w-5 h-5 text-red-600" onClick={() => openScreeningDialog('customer', transaction)} />
                        )}
                        
                      </div>
                    </TableCell>

                    {/* PAYEE */}
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs text-[10px] text-left">{transaction.beneficiary?.name}</div>
                      <div className="text-xs text-[10px] text-left">{transaction.beneficiary?.bank_name}</div>
                      <div className="text-xs text-[10px] text-left">{transaction.beneficiary?.bank_account_number}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs bg-green-50">
                          {transaction.sell?.name}
                        </Badge>
                        {transaction.beneficiary?.screening === 1 ? (
                          <Check className="w-5 h-5 text-green-600" onClick={() => openScreeningDialog('beneficiary', transaction)} />
                        ) : (
                          <X className="w-5 h-5 text-red-600" onClick={() => openScreeningDialog('beneficiary', transaction)} />
                        )}                        
                        
                      </div>
                    </TableCell>

                    {/* AMOUNT */}
                    <TableCell className='align-top'>
                      <div className="text-sm">
                        <div className="text-right">{transaction.buy?.name} {formatMoney(transaction.buy?.amount, 2)}</div>
                        <div className="mt-1 text-right">{transaction.sell?.name} {formatMoney(transaction.sell?.amount, 2)}</div>
                      </div>
                    </TableCell>

                    {/* RATE */}
                    <TableCell className="text-sm text-right align-top">
                        {Number(transaction.use_base) === 0
                          ? formatMoney(transaction.rate_exchange,10)
                          : formatMoney(transaction.rate_conversion, 10)}
                    </TableCell>

                     {/* SERVICE FEE */}
                    <TableCell className='align-top'>
                      <div className="text-sm text-right">{formatMoney(transaction.service_fee, 2)}</div>
                    </TableCell>

                    {/* TOTAL */}
                    <TableCell className='align-top'>
                      <div className="text-sm text-right">{formatMoney(transaction.total_amount, 2)}</div>
                    </TableCell>

                    {/* STATUS */}
                    <TableCell className='text-center align-top'>
                      <Badge 
                        className={`cursor-pointer ${
                          transaction.payment?.status === 2 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : transaction.payment?.status === 1
                            ? 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                            : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        }`}
                        onClick={() => openPaymentModal(transaction)}
                      >
                        {transaction.payment?.label}
                      </Badge>
                      {/* Payment Details Modal */}
                      {showPaymentDetailsModal && selectedTransaction && (
                        <PaymentDetailsModal
                          transaction={{
                            id: selectedTransaction.id,
                            total_amount: Number(
                              selectedTransaction.total_amount ?? selectedTransaction.total_amount ?? 0
                            ),
                            payment: selectedTransaction.payment,
                          }}
                          readonly={paymentModalReadonly}
                          onClose={() => {
                            setShowPaymentDetailsModal(false);
                            setSelectedTransaction(null);
                            setPaymentModalReadonly(false);
                          }}
                          onUpdate={() => {
                            loadTransactions(page, perPage, posted);
                          }}
                        />
                      )}
                    </TableCell>

                    {/* ACTION */}
                    <TableCell className='align-top'>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          title="View Receipt"
                          onClick={() => {
                            window.open(`/pdf/remit-receipt/${transaction.id}`, '_blank');
                          }}                          
                        >
                          <FileText className="w-4 h-4 text-red-600" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          title="View Document"
                        >
                          <div className="text-blue-600">📄</div>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          title="Take Photo"
                        >
                          <Camera className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          title="Upload File"
                        >
                          <FileUp className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 text-sm p-2">
              <div className="text-muted-foreground">
                Showing {meta?.from ?? 0} to {meta?.to ?? 0} of {meta?.total ?? 0} entries
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta || page <= 1}
                  onClick={() => loadTransactions(page - 1, perPage)}
                >
                  ‹
                </Button>

                {Array.from({ length: meta?.last_page ?? 1 }, (_, i) => i + 1)
                  .filter((p) => {
                    if (!meta) return false;
                    return (
                      p === 1 ||
                      p === meta.last_page ||
                      Math.abs(p - page) <= 2
                    );
                  })
                  .map((p) => (
                    <Button
                      key={p}
                      size="sm"
                      variant={p === page ? "default" : "outline"}
                      onClick={() => loadTransactions(p, perPage)}
                    >
                      {p}
                    </Button>
                  ))}

                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta || page >= meta.last_page}
                  onClick={() => loadTransactions(page + 1, perPage)}
                >
                  ›
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Items per page:</span>
                {/* select here */}
                <select
                  value={perPage}
                  onChange={(e) => {
                    const nextPerPage = Number(e.target.value);
                    setPerPage(nextPerPage);
                    loadTransactions(1, nextPerPage);
                  }}
                  className="h-9 rounded-md border px-2 text-sm"
                >
                  <option value={100}>100</option>
                  <option value={250}>250</option>
                  <option value={500}>500</option>
                </select>

              </div>
            </div>

          </Card>
          </TabsContent>

          {/* Post (Remittance) Tab Content */}
          <TabsContent value="post" className="mt-0">
            <TransactionListing />
          </TabsContent>
        </Tabs>
      )}

      {/* Create Tab */}
      {activeTab === 'create' && (
        <>
          {/* Remit Type */}
          <Card className="p-4 mb-4" style={{ background: "rgb(247 245 245)" }}>
            <div className="flex gap-6 items-center">
              <RadioGroup
                value={remitType}
                onValueChange={setRemitType}
                className="flex flex-row gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="0" id="outward" />
                  <Label htmlFor="outward" className="cursor-pointer text-lg font-medium">
                    Outward
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="inward" />
                  <Label htmlFor="inward" className="cursor-pointer text-lg font-medium">
                    Inward
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Customer Section */}
            <Card className="p-4 w-full gap-4">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5" /> Customer
                </h2>
                <Select2
                  id="addCustomerSelect"
                  classNamePrefix="select"
                  options={[
                    { value: 'individual', label: 'Individual Customer' },
                    { value: 'corporate', label: 'Corporate Customer' },
                  ]}
                  placeholder="Add Customer"
                  className="w-50 "
                  isSearchable={false}
                  components={{
                    // Custom placeholder with icon
                    Placeholder: (props) => (
                      <div className="flex items-center gap-2 text-white">
                        <User className="w-4 h-4" />
                        <span>{props.children}</span>
                      </div>
                    ),
                    // Custom selected value with icon
                    SingleValue: (props) => (
                      <div className="flex items-center gap-2 text-white">
                        <User className="w-4 h-4" />
                        <span>{props.children}</span>
                      </div>
                    ),
                  }}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(to right, #42A5F5, #1E88E5)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      boxShadow: state.isFocused
                        ? '0 4px 10px rgba(0,0,0,0.2)'
                        : '0 2px 6px rgba(0,0,0,0.15)',
                      transition: 'all 0.2s',
                      cursor: 'pointer',
                      minHeight: '40px',
                      padding: '0 12px',
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: 'white',
                      fontWeight: 500,
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: 'white',
                      fontWeight: 500,
                    }),
                    dropdownIndicator: (base) => ({
                      ...base,
                      color: 'white',
                      padding: 0,
                      marginLeft: '8px',
                    }),
                    indicatorSeparator: () => ({
                      display: 'none',
                    }),
                  }}
                  value={
                    customerType === 'none'
                      ? null
                      : {
                          value: customerType,
                          label: customerType === 'individual'
                            ? 'Individual Customer'
                            : 'Corporate Customer',
                        }
                  }
                  onChange={(selected) => {
                    if (selected) {
                      setCustomerType(selected.value as 'individual' | 'corporate');
                    } else {
                      setCustomerType('none');
                    }
                  }}
                />
                {customerType === 'individual' && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-background rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                      <div className="flex items-center justify-between p-6 border-b">
                        <h2 className="text-2xl font-semibold">Add Customer Details</h2>
                        <Button variant="ghost" size="icon" onClick={() => setCustomerType('none')}>
                          <X className="w-5 h-5" />
                        </Button>
                      </div>
                      <CustomerDetailsView
                        customer={cashFormDefaultValue}
                        editState={false as any}
                        uploadedFiles={[]}
                        onUpload={() => {}}
                        onUploadDialog={() => {}}
                        onSave={() => {}}
                        onDelete={() => {}}
                        onClose={() => setCustomerType('none')}
                      />
                    </div>
                  </div>
                )}

                {customerType === 'corporate' && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-background rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                      <div className="flex items-center justify-between p-6 border-b">
                        <h2 className="text-2xl font-semibold">Add Customer Details</h2>
                        <Button variant="ghost" size="icon" onClick={() => setCustomerType('none')}>
                          <X className="w-5 h-5" />
                        </Button>
                      </div>
                      <CorporateCustomerDetailsView
                        customer={corporateFormDefaultValue}
                        editState={false as any}
                        uploadedFiles={[]}
                        onUpload={() => {}}
                        onUploadDialog={() => {}}
                        onSave={() => {}}
                        onDelete={() => {}}
                        onClose={() => setCustomerType('none')}
                        onKYCForm={() => {}}
                        onSaveBeneficiary={() => {}}
                        onDeleteBeneficiary={() => {}}
                      />
                    </div>
                  </div>
                )}
              </div>
              <table className="min-w-[800px] w-full text-sm">
                <tbody>
                  <tr>
                    <td>
                      <Label htmlFor="custCodeNric" style={{ fontSize: "14px!important" }}>
                        Customer Code / NRIC No.
                      </Label>
                    </td>
                    <td>
                      <div className="relative w-full min-w-[300px]">

                        <AsyncSelect<CustomerOption, false>
                          inputId="custCodeNric"
                          className="w-full"
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions={false}
                          loadOptions={loadCustomerOptions}
                          placeholder="e.g., CORP0001 or S1234567A"
                          isClearable
                          value={
                            customer
                              ? {
                                  value: `${customer.typ}-${customer.id}`,
                                  label: customer.typ === 0 ? `[CASH] ${customer.name}` : `[CORP] ${customer.name}`,
                                  data: customer,
                                }
                              : null
                          }
                          onChange={(selected) => {
                            if (selected && selected.data) {
                              setCustomer(selected.data);
                              // console.log(selected.data);
                              handleInputChange('customerId', selected.data.id);
                              handleInputChange('customerType', selected.data.typ);
                              handleInputChange('customerCode', selected.data.customer_code);

                              let address = [
                                selected.data.address1,
                                selected.data.address2,
                                selected.data.postal_code,
                                selected.data.country
                              ]
                              .filter((v) => {
                                const text = String(v ?? '').trim().toLowerCase();
                                return text !== '' && text !== 'null';
                              })
                              .join(', ');

                              const countryOption = countryOptions.find(
                                opt => String(opt.value) === String(selected.data.country)
                              ) || null;

                              const nationalityOption = nationalityOptions.find(
                                opt => String(opt.value) === String(selected.data.nationality)
                              ) || null;

                              const countryLabel = countryOption?.label || '';
                              const nationalityLabel = nationalityOption?.label || '';

                              const countryCode = countryOption?.code || '';
                              const nationalityCode = nationalityOption?.code || '';

                              handleInputChange('customerIC', selected.data.ic);
                              handleInputChange('customerName', selected.data.name);
                              handleInputChange('customerMobile', selected.data.mobile_no);
                              
                              //handleInputChange('customerNationality', selected.data.nationality);
                              //handleInputChange('customerCountry', selected.data.country);
                              
                              handleInputChange('customerCountry', countryLabel);
                              handleInputChange('customerCountryId', selected.data.country);
                              handleInputChange('customerCountryCode', countryCode); 

                              handleInputChange('customerNationality', nationalityLabel);
                              handleInputChange('customerNationalityId', selected.data.nationality);
                              handleInputChange('customerNationalityCode', nationalityCode);
                              
                              handleInputChange('customerAddress', address);
                              

                            } else {
                              setCustomer(null);
                              handleInputChangeNumber('customerId', 0);
                              handleInputChangeNumber('customerType', 0);
                              handleInputChange('customerCode', '');

                              handleInputChange('customerIC', '');
                              handleInputChange('customerName', '');
                              handleInputChange('customerMobile', '');
                              handleInputChange('customerNationality', '');
                              handleInputChange('customerCountry', '');
                              handleInputChange('customerNationalityId', 0);
                              handleInputChange('customerCountryId', 0);
                              handleInputChange('customerAddress', '');

                            }
                          }}
                          noOptionsMessage={({ inputValue }) =>
                            inputValue.length < 2 ? 'At least 2 chars by Name, IC, Mobile and Code' : 'No customer found'
                          }
                          loadingMessage={() => 'Searching...'}
                          styles={{
                            container: (base) => ({
                              ...base,
                              width: '100%',
                            }),
                            control: (base, state) => ({
                              ...base,
                              width: '100%',
                              minWidth: '300px',
                              minHeight: '40px',
                              fontSize: '14px',
                              borderColor: state.isFocused ? '#3b82f6' : base.borderColor,
                              boxShadow: state.isFocused ? '0 0 0 1px #3b82f6' : base.boxShadow,
                              '&:hover': {
                                borderColor: '#3b82f6',
                              },
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              width: '100%',
                              minWidth: 0,
                              paddingLeft: '8px',
                              paddingRight: '8px',
                            }),
                            input: (base) => ({
                              ...base,
                              width: '100% !important',
                              minWidth: '2px',
                              margin: 0,
                              padding: 0,
                            }),
                            indicatorsContainer: (base) => ({
                              ...base,
                              flexShrink: 0,
                            }),
                            menu: (base) => ({
                              ...base,
                              zIndex: 9999,
                            }),
                          }}
                        />

                      </div>
                    </td>
                  </tr>

                  {/* Display essential details (read-only) */}
                  {customer && (
                    <>
                      <tr>
                        <td className='pt-6'><Label>Code</Label></td>
                        <td className='pt-6'>
                          <Input 
                            className="mt-2"
                            value={customer.customer_code} readOnly />
                        </td>
                      </tr>
                      <tr>
                        <td><Label>Name</Label></td>
                        <td>
                          <Input
                            className="mt-2"
                            value={customer.name} readOnly
                          />
                        </td>
                      </tr>
                      <tr>
                        <td><Label>NRIC</Label></td>
                        <td>
                          <Input
                            className="mt-2"
                            value={customer.ic}
                            readOnly
                          />
                        </td>
                      </tr>
                      <tr>
                        <td><Label>Mobile</Label></td>
                        <td>
                          <Input
                            className="mt-2"
                            value={customer.mobile_no || ''}
                            readOnly
                          />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {customer?.typ === 1 ? (
                          <Label>Country</Label>
                          ) : (
                          <Label>Nationality</Label>
                          )}
                        </td>
                        <td>
                          {customer?.typ === 1 ? (
                          <Input
                            className="mt-2"
                            value={formData.customerCountry}
                            readOnly
                          />
                          ) : (
                          <Input
                            className="mt-2"
                            value={formData.customerNationality}
                            readOnly
                          />
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td><Label>Address</Label></td>
                        <td>
                          <Textarea
                            value={[customer.address1, customer.address2, customer.postal_code, customer.country]
                              .filter((v) => {
                                const text = String(v ?? '').trim();
                                return text !== '' && text.toLowerCase() !== 'null';
                              })
                              .join(', ')}
                            readOnly
                            className="mt-2 w-full resize-y"
                            rows={3}
                          />
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>

            </Card>

            {/* Beneficiary Section */}
            <Card className="p-4 max-w-[800px] gap-4" style={{width: '100%', maxWidth: '800px'}}>
              <div className="flex items-center justify-between mb-1">
                <div>
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Beneficiary
                  </h2>
                </div> 
                {/* <Button 
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    title="Add New Beneficiary"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Add Beneficiary
                </Button> */}
                </div>
                <table className="min-w-[800px] w-full text-sm">
                  <tbody>
                    <tr>
                      <td colSpan={2}>
                        <Select2
                          id="beneficiarySelect"
                          classNamePrefix="select"
                          options={beneficiaries.map((b) => ({ value: b.id, label: b.name }))}
                          placeholder="Select Beneficiary"
                          className="w-full"
                          value={
                            selectedBeneficiary
                              ? { value: selectedBeneficiary.id, label: selectedBeneficiary.name }
                              : null
                          }
                                                    
                          onChange={(selected) => {
                            const val = selected ? selected.value : null;

                            handleBeneficiarySelect(val);
                            handleInputChangeNumber("beneficiaryId", val);

                            // handleBeneficiarySelect(selected ? selected.value : null)
                            // handleInputChangeNumber("beneficiaryId", selected ? selected.value : null);
                          }}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Label className="text-sm mt-4">Beneficiary Name</Label>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2}>
                        <Input
                          id="beneName"
                          type="text"
                          inputMode="text"
                          value={formData.beneficiaryName}
                          onChange={(e) => handleInputChange('beneficiaryName', e.target.value.toUpperCase())}
                          placeholder="Full Name"
                          className="w-full"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Label className="text-sm mt-2">
                          Bank Details<span className="text-red-500">*</span>
                        </Label>
                      </td>
                    </tr>
                    <tr>
                      <td className="pr-2">
                        <AsyncSelect
                          inputId="swiftCode"
                          className="w-full"
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions={false}
                          loadOptions={loadSwiftOptions}
                          placeholder="Select Swift Code"
                          value={selectedSwiftOption}
                          onChange={(selected) => {
                            setSelectedSwiftOption(selected || null);
                            handleInputChangeNumber('swiftCodeId', selected ? selected.value : '');
                            handleInputChange('swiftCode', selected ? selected.label : '');
                            handleInputChange('bankName', selected?.data?.bank_name || '');
                            handleInputChange('bankBranch', selected?.data?.bank_branch || '');

                            //Below part is autro select country
                            if (selected?.data?.country_id && !selectedCountryOption) {
                              const found = countryOptions.find(
                                (c) => Number(c.value) === Number(selected.data.country_id)
                              );

                              if (found) {
                                setSelectedCountryOption(found);
                                handleInputChange('beneficiaryCountry', found.label);
                                handleInputChangeNumber('beneficiaryCountryId', found.value);   // id (e.g. 132)
                              }
                            }
                                                        
                          }}
                        />
                      </td>
                      <td>

                        <Select2
                          id="bene_country"
                          className=""
                          classNamePrefix="select"
                          options={countryOptions}
                          placeholder="Select Country"
                          value={selectedCountryOption}
                          onChange={(selected) => {
                            setSelectedCountryOption(selected || null);
                            handleInputChange('beneficiaryCountry', selected ? selected.label : '');
                            handleInputChangeNumber('beneficiaryCountryId', selected ? selected.value : '');
                            handleInputChange('beneficiaryCountryCode', selected ? selected.code : '');
                          }}
                        />


                      </td>
                    </tr>
                    <tr>
                      <td className="pr-2">

                        <Input
                          id="bankName"
                          className="mt-2"
                          type="text"
                          inputMode="text"
                          autoComplete='off'
                          value={formData.bankName}
                          onChange={(e) => handleInputChange('bankName', e.target.value.toLocaleUpperCase())}
                          placeholder="Bank Name"
                        />

                      </td>
                      <td>

                        <Input
                          id="bankAccountNumber"
                          className="mt-2"
                          type="text"
                          inputMode="numeric"
                          autoComplete='off'
                          value={formData.bankAccountNumber}
                          onChange={(e) => handleInputChange('bankAccountNumber', e.target.value.toLocaleUpperCase())}
                          placeholder="Bank Account Number"
                        />


                      </td>
                    </tr>
                    
                    <tr>
                      <td colSpan={2}>

                        <Input
                          id="bankBranch"
                          className="mt-2"
                          type="text"
                          inputMode="text"
                          autoComplete='off'
                          value={formData.bankBranch}
                          onChange={(e) => handleInputChange('bankBranch', e.target.value.toLocaleUpperCase())}
                          placeholder="Bank Branch"
                        />


                      </td>

                    </tr>

                    <tr>
                      <td>
                        <Label className="text-sm mt-2">
                          Contact Details
                        </Label>
                      </td>
                    </tr>
                    <tr>
                    <td className="" colSpan={2}>

                        <Input
                          id="bene-address"
                          className="w-full"
                          type="text"
                          inputMode="text"
                          autoComplete='off'
                          value={formData.beneficiaryAddress}
                          onChange={(e) => handleInputChange('beneficiaryAddress', e.target.value.toUpperCase())}
                          placeholder="Address"
                        />
                      </td>
                    </tr>
                    
                    <tr className="w-full">
                      <td className="pr-2">
                       <Input
                          id="mobile_no"
                          type="tel"
                          inputMode="tel"
                          autoComplete='off'
                          value={formData.beneficiaryTelephone}
                          onChange={(e) => handleInputChange('beneficiaryTelephone', e.target.value)}
                          placeholder="Mobile Number"
                          className="mt-2 w-full"
                        />
                      </td>
                      <td>
                      <Input
                        id="bene-postalCode"
                        type="text"
                        inputMode="decimal"
                        autoComplete='off'
                        value={formData.beneficiaryPostalCode}
                        onChange={(e) => handleInputChange('beneficiaryPostalCode', e.target.value)}
                        placeholder="Postal Code"
                        className="mt-2"
                      />
                    </td>
                    </tr>
                    <tr>
                      <td>
                        <Label className="text-sm mt-2">
                          Other Details<span className="text-red-500">*</span>
                        </Label>
                      </td>
                    </tr>
                    <tr>
                      <td className="pr-2"> 
                        <Select2
                        id="screeningType"
                        classNamePrefix="select"
                        options={screeningTypeOptions}
                        placeholder="Select Screening Type"
                        className="w-full"
                        value={
                          screeningTypeOptions.find(
                            opt => String(opt.value) === String(formData.screeningTypeId)
                          ) || null
                        }
                          onChange={(selected) => {
                            handleInputChangeNumber('screeningTypeId', selected ? selected.value : '');
                            handleInputChange('screeningType', selected ? selected.label : '')
                          }}
                        styles={{
                          option: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                          singleValue: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                        }}                          
                      />
                      </td>
                      <td >
                        <Select2
                        id="beneRelationship"
                        classNamePrefix="select"
                        className=""
                        placeholder="SELECT RELATIONSHIP"
                        options={relationshipOptions}
                        value={
                          relationshipOptions.find(
                            opt => String(opt.value) === String(formData.relationshipId)
                          ) || null
                        }
                        onChange={(selected) => {
                          handleInputChangeNumber('relationshipId', selected ? selected.value : '')
                          handleInputChange('relationship', selected ? selected.label : '')
                        }}   
                        styles={{
                          option: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                          singleValue: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                        }}                        
                      />
                      </td>
                    </tr>
                    <tr>
                      <td className="pr-2">
                        <Select2
                        id="beneSourceOfFund"
                        classNamePrefix="select"
                        className="mt-2"
                        placeholder="SELECT SOURCE OF FUND"
                        options={sourceOfFundOptions}
                        value={
                          sourceOfFundOptions.find(
                            opt => String(opt.value) === String(formData.sourcefundId)
                          ) || null
                        }
                        onChange={(selected) => {
                          handleInputChangeNumber('sourcefundId', selected ? selected.value : '')
                          handleInputChange('sourcefund', selected ? selected.label : '')
                        }}
                        styles={{
                          option: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                          singleValue: (provided) => ({
                            ...provided,
                            textTransform: 'uppercase',
                          }),
                        }}                        

                      />
                      </td>
                    </tr>
                  </tbody>
                </table>
            </Card>

            {/* Transactions Section */}
            <Card className="p-4 max-w-[500px] gap-4" style={{width: '100%', maxWidth: '550px'}}>
              <div>
                <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Transaction Details
                </h2>
              </div> 
              <div className="xoverflow-x-auto">
                <table className="min-w-[800px] w-full text-sm">
                  <tbody>
                    <tr>
                      <td className="w-[120px] min-w-[120px]">
                        <Label htmlFor="purpose" className="text-sm mb-4">
                          Collection Type<span className="text-red-500">*</span></Label>
                      </td>

                      <td>
                        <RadioGroup
                          value={String(formData.collectionType)}
                          onValueChange={(val) => handleInputChangeNumber('collectionType', Number(val))}
                          className="flex gap-4 mb-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="0" id="bankTransfer" />
                            <Label htmlFor="bankTransfer">Bank Transfer</Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="1" id="cashPickup" />
                            <Label htmlFor="cashPickup">Cash Pickup</Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="2" id="wallet" />
                            <Label htmlFor="wallet">Wallet</Label>
                          </div>
                        </RadioGroup>                        
                      </td>                      
                    </tr>

                    <tr>
                      <td className="w-[120px] min-w-[120px]">
                        <Label htmlFor="purpose" className="text-sm">
                          Purpose<span className="text-red-500">*</span></Label>
                      </td>
                      <td>
                        <Select2
                          className="mt-2 w-full"
                          classNamePrefix="select"
                          name="purpose"
                          options={purposeOptions}
                          value={purposeOptions.find(opt => opt.value === formData.purposeId) || null}
                          onChange={(selected) => {
                            handleInputChange('purpose', selected ? selected.label : '')
                            handleInputChangeNumber('purposeId', selected ? selected.value : '')
                          }}
                          placeholder="SELECT PURPOSE"
                          styles={{
                            option: (provided) => ({
                              ...provided,
                              textTransform: 'uppercase',
                            }),
                            singleValue: (provided) => ({
                              ...provided,
                              textTransform: 'uppercase',
                            }),
                          }}  
                        />
                      </td>
                    </tr>


                    <tr>
                      <td>
                        <Label className="text-sm">Currency</Label>
                      </td>
                      <td className="flex gap-2">
                        {/* Short code dropdown (1/3 width) */}
                        <Select2
                          id="currencyCode"
                          className="mt-2 w-[110px] min-w-[110px]"
                          classNamePrefix="select"
                          options={currencyOptions}
                          placeholder="CODE"
                          value={selectedCurrencyOption}
                          onChange={(selected) => {
                            setSelectedCurrencyOption(selected || null);
                            handleInputChange('currencyCode', selected ? selected.label : '');
                            updateFormNumber('currencyId', selected ? selected.value : 0);
  
                            const selectedCurrency = currencyOptions.find(
                              (opt) => String(opt.value) === String(selected?.value)
                            );

                            if (selectedCurrency) {
                              setCurrencyName(selectedCurrency.name);  // Set the currency name
                              handleInputChange('currencyName', selectedCurrency.name);

                              // Fetch the latest exchange rate and conversion rate based on the selected currency
                              fetchCurrencyRate(selectedCurrency?.value);                            

                            } else {
                              setCurrencyName('');
                            }                            

                          }}
                          
                          filterOption={(option, inputValue) =>
                            (option.data.searchText || '')
                              .toLowerCase()
                              .includes(inputValue.toLowerCase())
                          }                          
                        />

                        <Input
                          id="currencyName"
                          className="mt-2 w-full"
                          value={currencyName}
                          readOnly
                        />
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="exRate" className="text-sm">
                          Ex.Rate<span className="text-red-500">*</span>
                        </Label>
                      </td>
                      <td>
                        <Input
                          id="exRate"
                          type="text"
                          autoComplete="off"
                          value={formData.exRate}
                          onChange={(e) => {
                            const formatted = formatRateInput(e.target.value);

                            setFormData(prev => {
                              const updated = {
                                ...prev,
                                exRate: formatted,
                              };

                              return recalcFormData(updated);
                            });
                          }}
                          placeholder="0.000000000"
                          className="rate-input mt-2 text-right "
                        />
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="convRate" className="text-sm">
                          Conv.Rate<span className="text-red-500">*</span>
                        </Label>
                      </td>
                      <td>
                        <Input
                          id="convRate"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={formatMoneyInput(formData.convRate)}
                          onChange={(e) => {
                            const formatted = formatRateInput(e.target.value);

                            setFormData(prev => {
                              const updated = {
                                ...prev,
                                convRate: formatted,
                              };

                              return recalcFormData(updated);
                            });
                          }}
                          placeholder="0.00"
                          className="rate-input mt-2 text-right"
                        />
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="amount" className="text-sm">
                          Amount <span className="text-red-500">*</span>
                        </Label>
                      </td>
                      <td className="flex items-center gap-2">
                        {/* Input takes 2/3 */}
                        <Input
                          id="amount"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={formatMoneyInput(formData.amount)}
                          onChange={(e) => {
                            const formatted = formatMoneyInput(e.target.value);

                            setFormData(prev => {
                              const updated = {
                                ...prev,
                                amount: formatted,
                              };

                              return recalcFormData(updated);
                            });
                          }}
                          placeholder="0.00"
                          className="mt-2 flex-1 text-right"
                        />


                        {/* Radio takes 1/3, aligned with input */}
                        <div className="flex items-center whitespace-nowrap">
                          <Checkbox
                            id="useBase"
                            className="border-gray-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 text-white"
                            checked={formData.useBase === 1}
                            onCheckedChange={(checked) => {
                              //console.log(formData.useBase);
                              updateFormNumber('useBase', checked === true ? 1 : 0);
                            }}
                          />

                          <Label htmlFor="useBase" className="cursor-pointer text-sm ml-2">
                            Use {baseCurrency}
                          </Label>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="baseAmount" className="text-sm">
                          {baseCurrency} Amount<span className="text-red-500">*</span>
                        </Label>
                      </td>
                      <td>
                        <Input
                          id="baseAmount"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={formatMoneyInput(formData.baseAmount)}
                          onChange={(e) => {
                            const formatted = formatMoneyInput(e.target.value);

                            setFormData(prev => {
                              const updated = {
                                ...prev,
                                baseAmount: formatted,
                              };

                              return recalcFormData(updated);
                            });
                          }}
                          placeholder="0.00"
                          className="mt-2 text-right"
                        />

                      </td>
                    </tr>


                    <tr>
                      <td>
                        <Label className="text-sm">Service Type</Label>
                      </td>
                      <td>
                        <Select2
                          className="mt-2 w-full"
                          classNamePrefix="select"
                          name="serviceType"
                          cacheOptions
                          options={serviceTypeOptions}
                          placeholder="Select Service Type"  
                          value={serviceTypeOptions.find(option => option.value === formData.serviceType) || -1}
                          onChange={handleServiceTypeChange}              
                        />

                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="serviceFee" className="text-sm">
                          Service Fee<span className="text-red-500">*</span>
                        </Label>
                      </td>
                      <td>
                        <Input
                          id="serviceFee"
                          type="text"
                          inputMode="decimal"
                          value={formData.serviceFee}
                          placeholder="Amount"
                          onChange={(e) => {
                            const formatted = formatMoneyInput(e.target.value);

                            setFormData(prev => {
                              const updated = {
                                ...prev,
                                serviceFee: formatted,
                              };

                              return recalcFormData(updated);
                            });
                          }}
                          className="mt-2 text-right"
                        />
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <Label htmlFor="total" className="text-sm">
                          Total {baseCurrency}
                        </Label>
                      </td>
                      <td>
                        <Input
                          id="total"
                          type="text"
                          value={formatMoneyInput(formData.total)}
                          // onChange={(e) => handleInputChange('total', e.target.value)}
                          placeholder="Total"
                          className="mt-2 text-right"
                          readOnly
                        />
                      </td>
                    </tr>

                    <tr>
                      <td className='align-top'>
                        <Label htmlFor="transactionRemarks" className="text-sm mt-2">Remarks</Label>
                      </td>
                      <td>
                        <Textarea
                          id="transactionRemarks"
                          value={formData.transactionRemarks}
                          onChange={(e) => handleInputChange('transactionRemarks', e.target.value)}
                          placeholder="REMARKS"
                          className="mt-2 min-h-[50px]"
                          style={{height: "64px"}}
                        />
                        <p className="text-xs text-muted-foreground mt-1 text-right">
                          Remaining characters: {100 - formData.transactionRemarks.length}
                        </p>
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </Card>

          </div>
          {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
              <PermissionView permission="create" permissions={remitPermissions}>
              <Button 
                type="button" 
                variant="outline"
                title="Cancel Transaction"
              >
                Cancel
              </Button>
              <Button 
                type="button" 
                onClick={handleSaveTransaction}
                title="Save Transaction"
              >
                Save Transaction
              </Button>
              </PermissionView>
            </div>
        </>
      )}

      {/* Mass Create Tab */}
      {activeTab === 'mass-create' && (
        <div className="space-y-6">

          {/* Step 1: Download Template */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                <span>1</span>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="mb-2">Download Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Select the appropriate template based on your Sender type and download it to get started.
                  </p>
                </div>
                
                <Separator />
                
                <div className="flex items-center gap-3">
                  <div className="flex-1 max-w-md">
                    <Label htmlFor="senderType" className="text-sm mb-2 block">Sender Type</Label>
                    <select 
                      id="senderType"
                      value={senderType}
                      onChange={(e) => setSenderType(e.target.value)}
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="individual">Individual Senders</option>
                      <option value="corporate">Corporate Senders</option>
                    </select>
                  </div>
                  
                  <div className="flex items-end mt-6">
                    <Button
                      onClick={handleDownload} // Added the click handler here
                      className="gap-2 h-11 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                      title={`Download ${senderType} Template`}
                    >
                      <Download className="w-4 h-4" />
                      Download Template
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Step 2: Upload Template */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                <span>2</span>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="mb-2">Upload Completed Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Fill out the downloaded template with customer information and upload it here. Only one file can be processed at a time.
                  </p>
                </div>
                <div className="flex flex-col space-y-3 mb-8">
                  <label className="text-xs font-bold uppercase text-gray-500">Sender Type</label>
                  
                  <div className="flex gap-4">
                    {/* Customer Option */}
                    <label className={`
                      relative px-3 py-2 cursor-pointer transition-all
                      ${selectedType === 'individual' 
                        ? 'bg-blue-50/50 ring-1 ring-blue-600' 
                        : 'bg-white'}
                    `}>
                      <input 
                        type="radio" 
                        name="category" 
                        value="individual"
                        className="sr-only" // Hides the default radio button
                        onChange={() => setSelectedType('individual')}
                        checked={selectedType === 'individual'}
                      />
                      <div className="flex gap-3 items-center">
                        {/* Custom Radio Circle Replacement */}
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedType === 'individual' ? 'border-blue-600' : 'border-gray-300'}`}>
                          {selectedType === 'individual' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`font-semibold ${selectedType === 'individual' ? 'text-blue-700' : 'text-gray-600'}`}>
                            Individual
                          </span>
                        </div>
                      </div>
                    </label>

                    {/* Corporate Option */}
                    <label className={`
                      relative px-3 py-2 cursor-pointer transition-all
                      ${selectedType === 'corporate' 
                        ? 'bg-blue-50/50 ring-1 ring-blue-600' 
                        : 'bg-white'}
                    `}>
                      <input 
                        type="radio" 
                        name="category" 
                        value="corporate"
                        className="sr-only"
                        onChange={() => setSelectedType('corporate')}
                        checked={selectedType === 'corporate'}
                      />
                      <div className="flex gap-3 items-center ">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedType === 'corporate' ? 'border-blue-600' : 'border-gray-300'}`}>
                          {selectedType === 'corporate' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`font-semibold ${selectedType === 'corporate' ? 'text-blue-700' : 'text-gray-600'}`}>
                            Corporate
                          </span>
                        </div>
                      </div>
                    </label>
                  </div>
                  {/* CONDITIONAL DROPDOWN: Shows only when Corporate is selected */}
                  {selectedType === 'corporate' && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="max-w-md">
                      <Select2
                        classNamePrefix="select"
                        options={customer} // This should be your list from the database
                        value={customer ? { value: customer.customer_id, label: `${customer.customer_code} - ${customer.name}`, data: customer } : null}
                        onChange={(selected) => setSelectedCorporate(selected)}
                        placeholder="Search for corporate customer..."
                        isSearchable
                        styles={{
                          control: (base) => ({
                            ...base,
                            minHeight: '40px',
                            borderRadius: '8px'
                          })
                        }}
                      />
                      </div>
                      <p className="text-[8px] text-muted-foreground italic">
                        * Uploaded templates will be linked to this specific corporate account.
                      </p>
                    </div>
                  )}
                </div>
                <div className="space-y-4">
                  {rows.map((row, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end border-b pb-4 md:border-0 md:pb-0"
                    >
                      {/* 1. Currency */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500">Currency</label>
                        <Select2
                          classNamePrefix="select"
                          options={currencyOptions}
                          value={currencyOptions.find(opt => opt.label === row.currency) || null}
                          onChange={(selected) => handleRowChange(index, "currency", selected?.label || "")}
                          placeholder="Select"
                        />
                      </div>

                      {/* 2. Rates */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500">Rates</label>
                        <Input
                          type="text"
                          inputMode="decimal"
                          placeholder="0.0000000"
                          value={row.rate}
                          onChange={(e) => handleRowChange(index, "rate", e.target.value)}
                        />
                      </div>

                      {/* 3. Amount Filter (NEW) */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500">Amount Filter</label>
                        <div className="relative">
                          <Input
                            type="text"
                            placeholder="<1000"
                            value={row.amountFilter}
                            onChange={(e) => handleRowChange(index, "amountFilter", e.target.value)}
                          />
                        </div>
                      </div>

                      {/* 4. Service Fee */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-gray-500">Service Fee</label>
                        <Input
                          type="text"
                          inputMode="decimal"
                          placeholder="0.00"
                          value={row.fee}
                          onChange={(e) => handleRowChange(index, "fee", e.target.value)}
                        />
                      </div>

                      {/* 5. Actions */}
                      <div className="flex items-center gap-2 pb-[2px]">
                        {rows.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 text-gray-400 hover:text-red-500 hover:bg-red-50 border border-gray-200"
                            onClick={() => removeRow(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                        
                        {index === rows.length - 1 && (
                          <Button
                            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                            onClick={addRow}
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            <span className="text-xs">Add Row</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    massCreateFile 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50'
                  }`}
                >
                  {!massCreateFile ? (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="p-4 bg-white rounded-full shadow-sm">
                          <Upload className="w-8 h-8 text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <p className="mb-2">
                          Drag and drop your file here or click to browse
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Accepted formats: .xls, .xlsx • Maximum size: 1MB
                        </p>
                      </div>
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = '.xls,.xlsx';
                          input.onchange = (e: any) => {
                            const file = e.target?.files?.[0];
                            if (file) {
                              if (file.size > 1024 * 1024) {
                                alert('File size must be less than 1MB');
                                return;
                              }
                              setMassCreateFile(file);
                            }
                          };
                          input.click();
                        }}
                        title="Choose Excel File"
                      >
                        <FileUp className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="p-4 bg-blue-600 rounded-full">
                          <Check className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div>
                        <p className="mb-1">File ready for upload</p>
                        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                          <FileSpreadsheet className="w-4 h-4" />
                          {massCreateFile.name}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setMassCreateFile(null)}
                        className="border-blue-600 text-blue-600 hover:bg-blue-50"
                        title="Remove Selected File"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove File
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Submit Section */}
          <Card className="p-6 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="mb-1">Ready to process?</h3>
                <p className="text-sm text-muted-foreground">
                  {massCreateFile 
                    ? `Your file "${massCreateFile.name}" will be processed and customers will be created in bulk.`
                    : 'Upload a completed template to proceed with bulk customer creation.'
                  }
                </p>
              </div>
              <Button 
                className="px-8 gap-2 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                disabled={!massCreateFile}
                onClick={() => {
                  if (massCreateFile) {
                    console.log('Submitting file:', massCreateFile.name);
                    // Handle bulk upload logic here
                    alert(`Processing ${massCreateFile.name} for bulk customer creation`);
                  }
                }}
                title="Process Bulk Upload"
              >
                Process Upload
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Scan Dialog */}
      <Dialog open={showScanDialog} onOpenChange={setShowScanDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Scan NRIC / Barcode</DialogTitle>
            <DialogDescription>
              Scan customer identification document or barcode
            </DialogDescription>
          </DialogHeader>
          <div className="py-8">
            {!scanningActive ? (
              <div className="text-center">
                <div className="mb-6">
                  <Camera className="w-24 h-24 mx-auto text-blue-600 mb-4" />
                  <p className="text-muted-foreground">
                    Position the NRIC or barcode within the camera frame
                  </p>
                </div>
                <Button onClick={handleStartScanning} className="bg-blue-600 hover:bg-blue-700">
                  <ScanLine className="w-4 h-4 mr-2" />
                  Start Scanning
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="border-4 border-blue-600 border-t-transparent rounded-full w-16 h-16 animate-spin"></div>
                  </div>
                  <p className="text-muted-foreground">Scanning in progress...</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScanDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upload KYC Form</DialogTitle>
            <DialogDescription>
              Upload customer KYC documentation for verification
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-6">
            {/* Template Download Section */}
            <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 bg-blue-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-medium">KYC Form Template</p>
                    <p className="text-sm text-muted-foreground">Download the template to fill in customer details</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleDownloadTemplate}
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="mb-2">Drop your file here or click to browse</p>
              <p className="text-sm text-muted-foreground mb-4">Supported formats: CSV, XLSX, PDF</p>
              <input
                type="file"
                id="fileUpload"
                className="hidden"
                accept=".csv,.xlsx,.pdf"
                onChange={handleFileUpload}
              />
              <Button 
                onClick={() => document.getElementById('fileUpload')?.click()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Choose File
              </Button>
            </div>

            {uploadedFile && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <Check className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">File uploaded successfully</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Confirm Data - Review Before Saving</DialogTitle>
            <DialogDescription>
              Review and confirm transaction details before submission
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <p className="text-sm text-muted-foreground mb-4">
              Please review the captured information below. You can edit any field before confirming.
            </p>
            
            {pendingData && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm">Name</Label>
                  <Input
                    value={pendingData.name || ''}
                    onChange={(e) => setPendingData({...pendingData, name: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">NRIC / Passport No</Label>
                  <Input
                    value={pendingData.pNoNric || ''}
                    onChange={(e) => setPendingData({...pendingData, pNoNric: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Birth Date</Label>
                  <Input
                    value={pendingData.birthDate || ''}
                    onChange={(e) => setPendingData({...pendingData, birthDate: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Nationality</Label>
                  <Input
                    value={pendingData.nationality || ''}
                    onChange={(e) => setPendingData({...pendingData, nationality: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div className="col-span-2">
                  <Label className="text-sm">Address</Label>
                  <Input
                    value={pendingData.address1 || ''}
                    onChange={(e) => setPendingData({...pendingData, address1: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Phone No</Label>
                  <Input
                    value={pendingData.phoneNo || ''}
                    onChange={(e) => setPendingData({...pendingData, phoneNo: e.target.value})}
                    className="mt-1"
                  />
                </div>
                {pendingData.customerType && (
                  <div>
                    <Label className="text-sm">Customer Type</Label>
                    <Input
                      value={pendingData.customerType || ''}
                      onChange={(e) => setPendingData({...pendingData, customerType: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancelConfirm}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleConfirmData} className="bg-green-600 hover:bg-green-700">
              <Check className="w-4 h-4 mr-2" />
              Confirm & Add to Create Form
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Document Viewer/Upload Modal */}
      {showDocumentDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDocumentDialog(false)}
          />
          
          {/* Modal Container */}
          <div className="relative z-50 w-[90%] max-w-5xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-sidebar-foreground">View IC</h2>
              <button
                onClick={() => setShowDocumentDialog(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-3 gap-6">
                {/* NRIC Front */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600">Nric front :</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.nricFront ? (
                      <img src={uploadedDocuments.nricFront} alt="NRIC Front" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, nricFront: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* NRIC Back */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600">Nric back :</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.nricBack ? (
                      <img src={uploadedDocuments.nricBack} alt="NRIC Back" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, nricBack: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* Customer Face */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600">Customer face :</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.customerFace ? (
                      <img src={uploadedDocuments.customerFace} alt="Customer Face" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, customerFace: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* Address Proof */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600 uppercase">ADDRESSPROOF DOC:</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.addressProof ? (
                      <img src={uploadedDocuments.addressProof} alt="Address Proof" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, addressProof: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* MOM Doc */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600 uppercase">MOM DOC:</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.momDoc ? (
                      <img src={uploadedDocuments.momDoc} alt="MOM Document" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, momDoc: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* Additional Doc */}
                <div className="space-y-2">
                  <Label className="text-sm text-gray-600 uppercase">ADDITIONAL DOC:</Label>
                  <div className="relative aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group">
                    {uploadedDocuments.additionalDoc ? (
                      <img src={uploadedDocuments.additionalDoc} alt="Additional Document" className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle2 className="w-20 h-20 text-gray-400" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setUploadedDocuments(prev => ({ ...prev, additionalDoc: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t bg-gray-50">
              <Button 
                variant="outline"
                onClick={() => setShowDocumentDialog(false)}
              >
                Cancel
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  // Save documents logic here
                  setShowDocumentDialog(false);
                }}
              >
                Save Documents
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Large Centered Modal */}
      {showCustomerDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCustomerDialog(false)}
          />
          
          {/* Modal Container - 80% width and height, centered */}
          <div className="relative z-50 w-[80%] h-[80%] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col">
            {/* Close Button */}
            <button
              onClick={() => setShowCustomerDialog(false)}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors border border-gray-200"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
            
            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-8">
              <CashCustomer 
                initialView="form" 
                onClose={() => setShowCustomerDialog(false)}
                onScan={handleScan}
                onUpload={handleUpload}
                scannedData={scannedData}
              />
            </div>
          </div>
        </div>
      )}

      {/* Assign Agent Dialog */}
      <Dialog open={showAssignAgentDialog} onOpenChange={setShowAssignAgentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Convert to Post</DialogTitle>
            {/* <DialogDescription>
              Assign details to convert {postSummary.count} transaction(s) to Posted
            </DialogDescription> */}
          </DialogHeader>
          
          <div className="space-y-2 py-2">
            {/* Selected Transactions Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="space-y-2">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-blue-900">
                    <FileText className="w-4 h-4" />
                    <span className="font-medium">
                      {postSummary.count} Transaction{selectedUnpostTransactions.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <span className="text-lg font-semibold text-blue-900">
                    {postSummary.currencyCode} {formatMoney(postSummary.fcAmount, 2)}
                  </span>
                </div>

                <div className="flex items-center justify-end">
                  <span className="text-sm font-semibold text-red-900">
                    {baseCurrency} {formatMoney(postSummary.lcAmount, 2)}
                  </span><br />                  
                </div>

              </div>
            </div>

            {/* Assign Type Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="assignType" className="text-sm font-medium">
                Assign Type <span className="text-red-500">*</span>
              </Label>
              <Select2
                classNamePrefix="select"
                name="assignType"
                options={assignTypeOptions}
                value={
                  assignTypeOptions.find(
                    (opt) => opt.value === assignAgentData.assignType
                  ) || null
                }
                onChange={async (selected: any) => {
                  const value = selected?.value || '';

                  setAssignAgentData(prev => ({
                    ...prev,
                    assignType: value,
                    agentCode: '',
                    stock: '',
                    currency: '',
                    rates: '',
                    serviceFee: '',
                  }));

                  if (value === 'byStock') {
                    await loadStockOptions();
                  }
                }}
                placeholder="Select Assign Type"
              />


            </div>

            {assignAgentData.assignType === 'byAgent' && (
              <Select2
                classNamePrefix="select"
                options={agentOptions}
                value={agentOptions.find(opt => opt.value === assignAgentData.agentCode) || null}
                onChange={(selected: any) =>
                  setAssignAgentData(prev => ({
                    ...prev,
                    agentCode: selected?.value || '',
                  }))
                }
                placeholder="Select Agent"
              />
            )}

            {assignAgentData.assignType === 'byStock' && (
              <Select2
                classNamePrefix="select"
                options={stockOptions}
                value={stockOptions.find(opt => opt.value === assignAgentData.stock) || null}
                onChange={(selected: any) => {
                  const s = selected?.data;

                  setAssignAgentData(prev => ({
                    ...prev,
                    stock: selected?.value || '',
                    agentCode: s?.agent_id || '',     // auto fill
                    currency: s?.buy_curr || '',
                    rates: s?.rate_conversion || '',
                  }));
                }}
                placeholder="Select Stock"
              />
            )}

            {assignAgentData.assignType && (
              <div className="grid grid-cols-2 gap-4 mt-3">

                {/* Rate */}
                <div>
                  <Label>Rate</Label>
                  <Input
                    className='mt-2'
                    value={assignAgentData.rates}
                    onChange={(e) =>
                      setAssignAgentData(prev => ({
                        ...prev,
                        rates: e.target.value,
                      }))
                    }
                    placeholder="Enter Rate"
                  />
                </div>

                {/* Service Fee */}
                <div>
                  <Label>Service Fee / Transaction</Label>
                  <Input
                    className='mt-2'
                    value={assignAgentData.serviceFee}
                    onChange={(e) =>
                      setAssignAgentData(prev => ({
                        ...prev,
                        serviceFee: e.target.value,
                      }))
                    }
                    placeholder="Enter Service Fee"
                  />
                </div>

              </div>
            )}



            {/* By Agent Form */}
            {/* {assignAgentData.assignType === 'byAgent' && (
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label htmlFor="assignAgentCode" className="text-sm font-medium">
                    Agent Code <span className="text-red-500">*</span>
                  </Label>
                  <Select2
                    classNamePrefix="select"
                    name="assignAgentCode"
                    options={agentCodeOptions}
                    value={
                      agentCodeOptions.find(
                        (opt) => opt.value === assignAgentData.agentCode
                      ) || null
                    }
                    onChange={(selected) => {
                      if (selected) {
                        setAssignAgentData((prev) => ({
                          ...prev,
                          agentCode: selected.value,
                        }));
                      }
                    }}
                    placeholder="Select Agent Code"
                    className="h-10 w-full rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

              <div className="space-y-2">
                <Label htmlFor="assignCurrency" className="text-sm font-medium">
                  Currency <span className="text-red-500">*</span>
                </Label>
                <Select2
                  classNamePrefix="select"
                  name="assignCurrency"
                  options={currencyOptions}
                  value={currencyOptions.find(opt => opt.value === Number(formData.currency)) || null}
                  onChange={(selected) => {
                    handleInputChange('currency', selected ? String(selected.label) : '');     // code
                  }}
                  placeholder="Select Currency"
                  className="h-10 w-full rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignRates" className="text-sm font-medium">
                  Rates <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assignRates"
                  type="number"
                  step="0.0001"
                  placeholder="0.0000"
                  value={assignAgentData.rates}
                  onChange={(e) => setAssignAgentData(prev => ({ ...prev, rates: e.target.value }))}
                  className="h-10"
                />
              </div>

                <div className="space-y-2">
                  <Label htmlFor="assignComm" className="text-sm font-medium">
                    Service Fee <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="assignComm"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={assignAgentData.serviceFee}
                    onChange={(e) => setAssignAgentData(prev => ({ ...prev, comm: e.target.value }))}
                    className="h-10"
                  />
                </div>
              </div>
            )} */}

            {/* By Stock Form */}
            {/* {assignAgentData.assignType === 'byStock' && (
              <div>
                <div className="space-y-2">
                  <Label htmlFor="assignStock" className="text-sm font-medium">
                    Stock <span className="text-red-500">*</span>
                  </Label>
                  <Select2
                    classNamePrefix="select"
                    name="assignStock"
                    options={stockOptions}
                    value={
                      stockOptions.find(
                        (opt) => opt.value === assignAgentData.stock
                      ) || null
                    }
                    onChange={(selected) => {
                      if (selected) {
                        setAssignAgentData((prev) => ({
                          ...prev,
                          stock: selected.value,
                        }));
                      }
                    }}
                    placeholder="Select Stock"
                    className="h-10 w-full rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="assignRates" className="text-sm font-medium">
                      Rates <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="assignRates"
                      type="number"
                      step="0.0001"
                      placeholder="0.0000"
                      value={assignAgentData.rates}
                      onChange={(e) => setAssignAgentData(prev => ({ ...prev, rates: e.target.value }))}
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="assignServiceFee" className="text-sm font-medium">
                      Service Fee <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="assignServiceFee"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={assignAgentData.serviceFee}
                      onChange={(e) => setAssignAgentData(prev => ({ ...prev, serviceFee: e.target.value }))}
                      className="h-10"
                    />
                  </div>
                </div>
              </div>
            )} */}

            {/* Info Message */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-sm text-amber-900">
                <span className="font-medium">Note:</span> These details will be applied to all selected transactions before converting them to Posted status.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowAssignAgentDialog(false);
                setAssignAgentData({
                  assignType: '',
                  agentCode: '',
                  stock: '',
                  currency: '',
                  rates: '',
                  serviceFee: ''
                });
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAssignAgent}
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
              disabled={
                !assignAgentData.assignType ||
                (assignAgentData.assignType === 'byAgent'
                  ? !assignAgentData.agentCode || !assignAgentData.currency || !assignAgentData.rates || !assignAgentData.serviceFee
                  : !assignAgentData.stock || !assignAgentData.serviceFee)
              }
            >
              <Check className="w-4 h-4 mr-2" />
              Confirm Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Beneficiary History Dialog */}
      <Dialog open={showBeneficiaryHistoryDialog} onOpenChange={setShowBeneficiaryHistoryDialog}>
        <DialogContent className="max-w-5xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Beneficiary History</DialogTitle>
            <DialogDescription>
              Select a previously used beneficiary to auto-fill the form
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Bank Name</TableHead>
                  <TableHead>Account No</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Swift Code</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead className="text-center">Times Used</TableHead>
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {beneficiaryHistory.map((beneficiary) => (
                  <TableRow key={beneficiary.id} className="hover:bg-gray-50">
                    <TableCell>{beneficiary.name}</TableCell>
                    <TableCell>{beneficiary.bankName}</TableCell>
                    <TableCell className="font-mono text-sm">{beneficiary.accountNo}</TableCell>
                    <TableCell>{beneficiary.country}</TableCell>
                    <TableCell className="font-mono text-sm">{beneficiary.swiftCode}</TableCell>
                    <TableCell>{beneficiary.lastUsed}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{beneficiary.timesUsed}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={() => {
                          // Auto-fill beneficiary information
                          handleInputChange('beneficiaryName', beneficiary.name);
                          handleInputChange('beneficiaryTelephone', beneficiary.telephone);
                          handleInputChange('beneficiaryAddress', beneficiary.address);
                          handleInputChange('beneficiaryRelation', beneficiary.relation.toLowerCase());
                          handleInputChange('beneficiaryCountry', beneficiary.country);
                          handleInputChange('swiftCode', beneficiary.swiftCode);
                          handleInputChange('bankName', beneficiary.bankName);
                          handleInputChange('beneficiaryAccountNo', beneficiary.accountNo);
                          setShowBeneficiaryHistoryDialog(false);
                        }}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Select
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {beneficiaryHistory.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-muted-foreground">No beneficiary history found for this customer</p>
                <p className="text-sm text-muted-foreground mt-2">Beneficiaries will appear here after completing transactions</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBeneficiaryHistoryDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


      <Dialog open={showScreeningDialog} onOpenChange={setShowScreeningDialog}>
        <DialogContent style={{ width: '900px', maxWidth: '90vw' }}
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}        
        >
          <DialogHeader>
            <DialogTitle>Screening Details</DialogTitle>
          </DialogHeader>

          {selectedScreening && (

            <div className="space-y-4">

              <table className='w-full' style={{ "border-bottom" : "1px solid #ccc" }}>
                <tbody>
                <tr>

                  <td valign='top' style={{width: '80px'}}>
                    <div style={{ "padding" : "10px", "margin" : "10px;", "border" : "1px solid #ccc", "border-radius" : "10px", "height" : "115px" }}>
                      <div className='text-center font-bold' style={{ "font-size" : '18px' }}>SCORE</div>
                      { selectedScreening.score < 85 ? (
                      <div className="font-bold text-blue-600 text-center mb-4" style={{ 'font-size' : '50px', "position" : "relative", "margin-top" : "-9px" }}>
                        {selectedScreening?.score ?? 0}
                      </div>
                      ) : (
                      <div className="font-bold text-red-600 text-center mb-4" style={{ 'font-size' : '50px', "position" : "relative", "margin-top" : "-9px" }}>
                        {selectedScreening?.score ?? 0}
                      </div>
                      )}
                    </div>
                  </td>  
                  
                  <td>&nbsp;</td>


                  <td valign="top">
                    <table>
                      <tr><td style={{ "width" : "120px" }}><b>Name</b></td><td>{selectedScreening.name?.toUpperCase()}</td></tr>
                      <tr><td><b>Type</b></td><td>{selectedScreening.type?.toUpperCase()}</td></tr>
                      <tr><td><b>Trans ID</b></td><td>{selectedScreening.remit_code?.toUpperCase()}</td></tr>
                      <tr><td><b>Screening Time</b></td><td>{selectedScreening.created_at}</td></tr>
                    </table>

                  </td>  
                  

                  <td valign='top' style={{width: '330px'}}>
                    <div className="col-span-2">
                      <Textarea
                        className="w-full h-[120px] resize-none"
                        placeholder="Approval/Rejection Remarks..."
                        style={{ "height" : "80px" }}
                        value={screeningRemarks}
                         onChange={(e) => setScreeningRemarks(e.target.value)}
                      />
                    </div>
                    <div className='flex justify-between'>

                      {!isReviewed ? (
                        <>
                          {/* LEFT: Screen Now */}
                          <div className="mt-2 mb-4">
                            <Button
                              className="bg-green-600 hover:bg-green-700"
                              onClick={handleScreeningNow}
                            >
                              Screen Now
                            </Button>
                          </div>

                          {/* RIGHT: Approve / Reject */}
                          <div className="flex gap-2 mt-2 mb-4">
                            <Button
                              className="bg-red-600 hover:bg-red-700"
                              onClick={handleScreeningReject}
                            >
                              Reject
                            </Button>

                            <Button
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={handleScreeningApprove}
                            >
                              Approve
                            </Button>
                          </div>
                        </>
                      ) : (
                        //Show status instead of empty space
                        <div className="w-full text-right mt-2 mb-4 font-semibold">
                          {selectedScreening.approved_status === 1 && (
                            <span className="text-green-600">APPROVED</span>
                          )}
                          {selectedScreening.approved_status === 2 && (
                            <span className="text-red-600">REJECTED</span>
                          )}
                        </div>
                      )}
                      
                    </div>
                  </td>  
                </tr>    
                </tbody>           
              </table>

              <Label className="text-md text-red-700">No Records Found</Label>



            </div>

          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}
