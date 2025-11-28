import React, { useState, useEffect } from 'react';
import { CreditCard, Fingerprint, FileText, List, Plus, Users, IdCard, Search, Upload, ScanLine, Download, Camera, FileUp, Check, X, FileSpreadsheet, ArrowRight, ChevronsUpDown, FileImage, UserCircle2 } from 'lucide-react';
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
import { TransactionListing } from './TransactionListing';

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
  comm: number;
  totalAmount: number;
  paidStatus: string;
}

interface RemitProps {
  initialView?: 'scan' | 'upload' | null;
}
export function Remit({ initialView = null }: RemitProps) {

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
  const [selectedUnpostTransactions, setSelectedUnpostTransactions] = useState<string[]>([]);
  const [showAssignAgentDialog, setShowAssignAgentDialog] = useState(false);
  const [assignAgentData, setAssignAgentData] = useState({
    agentCode: '',
    currency: '',
    rates: '',
    comm: ''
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
  const [receiverType, setReceiverType] = useState('individual');
  const [massCreateFile, setMassCreateFile] = useState<File | null>(null);
  
  const [transactionType, setTransactionType] = useState('outward');
  const [notApplicable, setNotApplicable] = useState(false);
  const [collectPayment, setCollectPayment] = useState('bank');
  const [beneficiaryScreening, setBeneficiaryScreening] = useState(false);
  const [beneficiaryType, setBeneficiaryType] = useState<'individual' | 'corporate'>('individual');
  const [originatorScreening, setOriginatorScreening] = useState(false);
  const [originatorSameAsCustomer, setOriginatorSameAsCustomer] = useState(false);
  const [provideIntermediateBank, setProvideIntermediateBank] = useState(false);
  const [sgdAmount, setSgdAmount] = useState(false);
  
  // Search filters for Listing tab
  const [searchFilters, setSearchFilters] = useState({
    receiptNo: '',
    fromDate: '29-10-2025',
    toDate: '29-10-2025',
    currency: '',
    custCode: '',
    cashNricNo: '',
    user: '',
    commissionMode: 'All',
    amount: '',
    benName: '',
    beneBank: '',
    includeDate: true,
    screeningUnapproved: false
  });

  // Sample transactions data
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      post: 'Post',
      tranDate: '29/10/2025',
      receiptNo: '125637',
      fromAccount: 'SUGIATI BT SADIKN SUROSO CASH IDR',
      payee: 'SUGIATI BANK RAKYAT INDONESIA 5710010444423539',
      currency: 'SGD',
      localAmount: 200.00,
      foreignAmount: 2560000.00,
      rate: 'IDR Ex.Rate :0.00007813 Conv.Rate:12,800.00',
      comm: 10.00,
      totalAmount: 210.00,
      paidStatus: 'Express'
    }
  ]);
  // Rebate state
  const [rebateToUpline, setRebateToUpline] = useState('No');
  const [rebateType, setRebateType] = useState('');
  const [rebateRecipients, setRebateRecipients] = useState<Array<{
    id: string;
    rebateTo: string;
    sharesAmount: string;
    shareType: 'amount' | 'percentage'; // For Point & Margin toggle
    currency: string;
  }>>([]);
  
  // Mock customer data for searchable dropdown
  const allCustomers = [
    // Cash Customers
    { id: 'CASH-001', name: 'Robert Martinez', type: 'Cash' },
    { id: 'CASH-002', name: 'Linda Chen', type: 'Cash' },
    { id: 'CASH-003', name: 'James Wilson', type: 'Cash' },
    { id: 'CASH-004', name: 'Patricia Brown', type: 'Cash' },
    { id: 'CASH-005', name: 'Michael Davis', type: 'Cash' },
    { id: 'CASH-006', name: 'Sarah Johnson', type: 'Cash' },
    { id: 'CASH-007', name: 'David Lee', type: 'Cash' },
    { id: 'CASH-008', name: 'Jennifer Garcia', type: 'Cash' },
    // Corporate Customers
    { id: 'CORP-001', name: 'KAKA MONEY CHANGER', type: 'Corporate' },
    { id: 'CORP-002', name: 'GLOBAL REMIT PTE LTD', type: 'Corporate' },
    { id: 'CORP-003', name: 'FAST TRANSFER SERVICES', type: 'Corporate' },
    { id: 'CORP-004', name: 'ASIA PACIFIC EXCHANGE', type: 'Corporate' },
    { id: 'CORP-005', name: 'SINGAPORE MONEY SERVICES', type: 'Corporate' },
    { id: 'CORP-006', name: 'EASTERN REMITTANCE CO', type: 'Corporate' },
  ];

  // Handle initial view - open scan or upload dialog
  useEffect(() => {
    console.log(initialView);
    if (initialView === 'scan') {
      setTimeout(() => setShowScanDialog(true), 100);
    } else if (initialView === 'upload') {
      setTimeout(() => setShowUploadDialog(true), 100);
    }
  }, [initialView]);

  // Auto-add recipient when rebate type is selected
  useEffect(() => {
    if (rebateType && rebateRecipients.length === 0) {
      setRebateRecipients([{
        id: Date.now().toString(),
        rebateTo: '',
        sharesAmount: '',
        currency: ''
      }]);
    }
  }, [rebateType]);
  
  const [formData, setFormData] = useState({
    refNo: '',
    receiptNo: '124637',
    appDate: '29-10-2025',
    printDate: '29-10-2025',
    customerCode: 'CASH',
    name: '',
    pNoNric: '',
    birthDate: '',
    nationality: '',
    identifierType: '',
    doe: '',
    contacts: '',
    remarks: '',
    country: '',
    postalCode: '',
    address1: '',
    address2: '',
    unitNo: '',
    phoneNo: '',
    customerType: '',
    threshold: '',
    // Beneficiary Information
    beneficiaryName: '',
    beneficiaryTelephone: '',
    beneficiaryAddress: '',
    beneficiaryRelation: '',
    sourceOfFund: '',
    beneficiaryCountry: '',
    swiftCode: '',
    bank: '',
    branch: '',
    accountNo: '',
    ttClearingCode: '',
    originator: '',
    beneficiaryRemarks: '',
    // Transaction Details
    purpose: '',
    purposeReason: '',
    transactionRemarks: '',
    currency: '',
    amount: '',
    exRate: '',
    convRate: '',
    sgdAmountValue: '',
    comm: '5.00',
    total: '',
    commissionMode: 'Normal',
    // Agent Details
    agentCode: '',
    agentName: '',
    agentType: '',
    agentDetailsCode: '',
    agentDetailsName: '',
    agentCurrency: '',
    agentAmount: '',
    agentDetailsName2: '',
    agentAddress1: '',
    agentAddress2: '',
    agentAddress3: '',
    agentBank: '',
    agentAccount: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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

  const validateRebateConfiguration = (): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (rebateToUpline === 'Yes') {
      // Check if rebate type is selected
      if (!rebateType) {
        errors.push('Please select a rebate type');
      }
      
      // Check if at least one recipient is configured
      if (rebateRecipients.length === 0) {
        errors.push('Please add at least one rebate recipient');
      }
      
      // Validate each recipient
      rebateRecipients.forEach((recipient, index) => {
        if (!recipient.rebateTo) {
          errors.push(`Recipient ${index + 1}: Please select a recipient`);
        }
        if (!recipient.sharesAmount || parseFloat(recipient.sharesAmount) <= 0) {
          errors.push(`Recipient ${index + 1}: Please enter a valid share amount`);
        }
        if (!recipient.currency) {
          errors.push(`Recipient ${index + 1}: Please select a currency`);
        }
        
        // Validate percentage values
        if (rebateType === 'point_margin' && recipient.shareType === 'percentage') {
          const percentage = parseFloat(recipient.sharesAmount);
          if (percentage > 100) {
            errors.push(`Recipient ${index + 1}: Percentage cannot exceed 100%`);
          }
        }
      });
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  };

  const handleSaveTransaction = () => {
    // Validate rebate configuration if applicable
    const rebateValidation = validateRebateConfiguration();
    
    if (!rebateValidation.valid) {
      alert('Rebate Configuration Errors:\n' + rebateValidation.errors.join('\n'));
      return;
    }
    
    // Create new transaction from form data
    const newTransaction: Transaction = {
      id: String(transactions.length + 1),
      post: 'Post',
      tranDate: formData.appDate,
      receiptNo: formData.receiptNo,
      fromAccount: `${formData.name} ${formData.customerCode}`,
      payee: `${formData.beneficiaryName} ${formData.bank}`,
      currency: formData.currency || 'SGD',
      localAmount: parseFloat(formData.amount) || 0,
      foreignAmount: parseFloat(formData.sgdAmountValue) || 0,
      rate: `Ex.Rate: ${formData.exRate} Conv.Rate: ${formData.convRate}`,
      comm: parseFloat(formData.comm) || 0,
      totalAmount: parseFloat(formData.total) || 0,
      paidStatus: 'Express'
    };
    
    // If rebate is configured, log it for processing
    if (rebateToUpline === 'Yes' && rebateRecipients.length > 0) {
      console.log('Transaction Rebate Configuration:', {
        transactionId: newTransaction.id,
        rebateType,
        recipients: rebateRecipients,
        baseAmount: newTransaction.totalAmount,
        timestamp: new Date().toISOString()
      });
      
      // In a real system, this would be saved to the database
      // and linked to the transaction record
    }
    
    setTransactions(prev => [newTransaction, ...prev]);
    setActiveTab('listing');
    
    // Show success message
    if (rebateToUpline === 'Yes') {
      alert(`Transaction saved successfully!\nRebate configured for ${rebateRecipients.length} recipient(s)`);
    }
    
    // Optionally reset form
    // setFormData({ ... initial values ... });
  };

  const handleSelectUnpostTransaction = (id: string) => {
    setSelectedUnpostTransactions(prev => 
      prev.includes(id) 
        ? prev.filter(tid => tid !== id)
        : [...prev, id]
    );
  };

  const handleSelectAllUnpost = () => {
    if (selectedUnpostTransactions.length === transactions.length) {
      setSelectedUnpostTransactions([]);
    } else {
      setSelectedUnpostTransactions(transactions.map(t => t.id));
    }
  };

  const handleConvertPost = () => {
    if (selectedUnpostTransactions.length > 0) {
      setShowAssignAgentDialog(true);
    }
  };

  const handleConfirmAssignAgent = () => {
    // Validate required fields
    if (!assignAgentData.agentCode || !assignAgentData.currency || !assignAgentData.rates || !assignAgentData.comm) {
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
      agentCode: '',
      currency: '',
      rates: '',
      comm: ''
    });

    alert(`Successfully converted ${selectedUnpostTransactions.length} transaction(s) to Posted`);
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="mb-1 text-2xl font-semibold">
              {activeTab === 'listing' ? 'Transactions' : 'DD/TT Entry'}
            </h1>
            <div className="flex gap-2">
              <Button 
                variant={activeTab === 'listing' ? 'default' : 'link'} 
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('listing')}
              >
                Listing
              </Button>
              <span className="text-muted-foreground">|</span>
              <Button 
                variant={activeTab === 'create' ? 'default' : 'link'}
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('create')}
              >
                Create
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
        </div>
        
        {/* Scan, Upload, and Add Customer buttons */}
        {activeTab === 'create' && (
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowCustomerDialog(true)} 
              className="bg-green-600 hover:bg-green-700"
              title="Add New Customer"
            >
              <Users className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
            <Button 
              onClick={handleScan} 
              className="bg-blue-600 hover:bg-blue-700"
              title="Scan IC/Document"
            >
              <ScanLine className="w-4 h-4 mr-2" />
              Scan
            </Button>
            <Button 
              onClick={handleUpload} 
              className="bg-blue-600 hover:bg-blue-700"
              title="Upload IC/KYC Documents"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>
        )}
      </div>

      {/* Listing Tab */}
      {activeTab === 'listing' && (
        <Tabs value={listingSubTab} onValueChange={(value: any) => setListingSubTab(value)} className="w-full">
          <TabsList className="grid w-fit grid-cols-2 mb-6">
            <TabsTrigger value="unpost">To Post</TabsTrigger>
            <TabsTrigger value="post">Posted</TabsTrigger>
          </TabsList>

          {/* Unpost (Remit) Tab Content */}
          <TabsContent value="unpost" className="mt-0">
            {/* Search Filters */}
            <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 1 */}
              <div>
                <Label htmlFor="searchReceiptNo" className="text-sm">Receipt No</Label>
                <Input
                  id="searchReceiptNo"
                  value={searchFilters.receiptNo}
                  onChange={(e) => handleSearchFilterChange('receiptNo', e.target.value)}
                  placeholder="Unpost Rec No"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="fromDate" className="text-sm">From Date</Label>
                <Input
                  id="fromDate"
                  value={searchFilters.fromDate}
                  onChange={(e) => handleSearchFilterChange('fromDate', e.target.value)}
                  placeholder="29-10-2025"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="toDate" className="text-sm">To Date</Label>
                <Input
                  id="toDate"
                  value={searchFilters.toDate}
                  onChange={(e) => handleSearchFilterChange('toDate', e.target.value)}
                  placeholder="29-10-2025"
                  className="mt-1"
                />
              </div>
              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="includeDate" 
                    checked={searchFilters.includeDate}
                    onCheckedChange={(checked) => handleSearchFilterChange('includeDate', checked)}
                  />
                  <Label htmlFor="includeDate" className="cursor-pointer text-sm">
                    Include Date
                  </Label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 2 */}
              <div>
                <Label htmlFor="currency" className="text-sm">Currency</Label>
                <Input
                  id="currency"
                  value={searchFilters.currency}
                  onChange={(e) => handleSearchFilterChange('currency', e.target.value)}
                  placeholder="Currency Code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="custCode" className="text-sm">Cust Code</Label>
                <Input
                  id="custCode"
                  value={searchFilters.custCode}
                  onChange={(e) => handleSearchFilterChange('custCode', e.target.value)}
                  placeholder="Customer Code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cashNricNo" className="text-sm">Cash-NRIC No</Label>
                <Input
                  id="cashNricNo"
                  value={searchFilters.cashNricNo}
                  onChange={(e) => handleSearchFilterChange('cashNricNo', e.target.value)}
                  placeholder="Cash/NRIC/ID"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="benName" className="text-sm">Ben Name</Label>
                <Input
                  id="benName"
                  value={searchFilters.benName}
                  onChange={(e) => handleSearchFilterChange('benName', e.target.value)}
                  placeholder="Ben Name"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 3 */}
              <div>
                <Label htmlFor="user" className="text-sm">User</Label>
                <select
                  id="user"
                  value={searchFilters.user}
                  onChange={(e) => handleSearchFilterChange('user', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select User</option>
                  <option value="admin">Admin</option>
                  <option value="user1">User 1</option>
                  <option value="user2">User 2</option>
                </select>
              </div>
              <div>
                <Label htmlFor="commissionMode" className="text-sm">Commission Mode</Label>
                <Input
                  id="commissionMode"
                  value={searchFilters.commissionMode}
                  onChange={(e) => handleSearchFilterChange('commissionMode', e.target.value)}
                  placeholder="All"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="amount" className="text-sm">Amount</Label>
                <Input
                  id="amount"
                  value={searchFilters.amount}
                  onChange={(e) => handleSearchFilterChange('amount', e.target.value)}
                  placeholder="Amount/LAmount"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="beneBank" className="text-sm">Bene Bank</Label>
                <Input
                  id="beneBank"
                  value={searchFilters.beneBank}
                  onChange={(e) => handleSearchFilterChange('beneBank', e.target.value)}
                  placeholder="Bene Bank"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Checkbox and Buttons */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="screeningUnapproved" 
                  checked={searchFilters.screeningUnapproved}
                  onCheckedChange={(checked) => handleSearchFilterChange('screeningUnapproved', checked)}
                />
                <Label htmlFor="screeningUnapproved" className="cursor-pointer text-sm">
                  Screening UnApproved
                </Label>
              </div>
              
              <div className="flex gap-3">
                {selectedUnpostTransactions.length > 0 && (
                  <Button 
                    onClick={handleConvertPost}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Convert Post ({selectedUnpostTransactions.length})
                  </Button>
                )}
                <Button className="bg-blue-600 hover:bg-blue-700">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">Total Transaction : </span>
                <span>36</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Transaction Amount : </span>
                <span>107,270.62</span>
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">Total Transaction Amount Paid : </span>
                <span>106,810.62</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Transaction Amount Not Paid : </span>
                <span>460.00</span>
              </div>
            </div>
          </div>

          <div className="flex gap-6 text-sm mb-6">
            <div>
              <span className="text-muted-foreground">CASH : </span>
              <span>9,339.00</span>
            </div>
            <div>
              <span className="text-muted-foreground">BANK : </span>
              <span>97,471.62</span>
            </div>
          </div>

          {/* Transactions Table */}
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">
                    <Checkbox 
                      checked={selectedUnpostTransactions.length === transactions.length && transactions.length > 0}
                      onCheckedChange={handleSelectAllUnpost}
                    />
                  </TableHead>
                  <TableHead>Post</TableHead>
                  <TableHead>Tran Date</TableHead>
                  <TableHead>Receipt No</TableHead>
                  <TableHead>From Account</TableHead>
                  <TableHead>Payee</TableHead>
                  <TableHead>LAmount/FAmount</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Comm</TableHead>
                  <TableHead>Total Amount</TableHead>
                  <TableHead>Paid Status</TableHead>
                  <TableHead>Receipt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <Checkbox 
                        checked={selectedUnpostTransactions.includes(transaction.id)}
                        onCheckedChange={() => handleSelectUnpostTransaction(transaction.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Button variant="link" className="h-auto p-0 text-sm text-blue-600">
                        {transaction.post}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div>{transaction.tranDate}</div>
                      <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <Check className="w-3 h-3" />
                        <Check className="w-3 h-3" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-blue-600">{transaction.receiptNo}</div>
                      <div className="text-xs mt-1">MAX</div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs">{transaction.fromAccount}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {transaction.currency}
                        </Badge>
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs text-[10px] text-left">{transaction.payee}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs bg-green-50">
                          {transaction.currency}
                        </Badge>
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">
                        <div>{transaction.currency}</div>
                        <div>{transaction.localAmount.toFixed(2)}</div>
                        <div className="mt-1">{transaction.currency}</div>
                        <div>{transaction.foreignAmount.toLocaleString()}.00</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {transaction.rate}
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">{transaction.comm.toFixed(2)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">{transaction.totalAmount.toFixed(2)}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                        {transaction.paidStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          title="View Receipt"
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
          {/* Top Section with RefNo, Receipt No, Dates, and Radio Buttons */}
          <Card className="p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
          <div>
            <Label htmlFor="refNo" className="text-sm">RefNo</Label>
            <Input
              id="refNo"
              value={formData.refNo}
              onChange={(e) => handleInputChange('refNo', e.target.value)}
              placeholder="ENTER REF NO"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="receiptNo" className="text-sm">Receipt No</Label>
            <Input
              id="receiptNo"
              value={formData.receiptNo}
              onChange={(e) => handleInputChange('receiptNo', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="appDate" className="text-sm">App Date</Label>
            <Input
              id="appDate"
              value={formData.appDate}
              onChange={(e) => handleInputChange('appDate', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="printDate" className="text-sm">Print Date</Label>
            <Input
              id="printDate"
              value={formData.printDate}
              onChange={(e) => handleInputChange('printDate', e.target.value)}
              className="mt-1"
            />
          </div>
          <div className="flex flex-col justify-center">
            <RadioGroup value={transactionType} onValueChange={setTransactionType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="outward" id="outward" />
                <Label htmlFor="outward" className="cursor-pointer">Outward</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="inward" id="inward" />
                <Label htmlFor="inward" className="cursor-pointer">Inward</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* Main Form - Two Column Layout */}
      <Card className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="customerCode" className="text-sm">
                Customer Code <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="customerCode"
                  value={formData.customerCode}
                  onChange={(e) => handleInputChange('customerCode', e.target.value)}
                  className="flex-1"
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="shrink-0"
                  title="Customer Information"
                >
                  <CreditCard className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="ENTER NAME"
              />
            </div>

            <div>
              <Label htmlFor="pNoNric" className="text-sm">
                P.No / Nric <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="pNoNric"
                  value={formData.pNoNric}
                  onChange={(e) => handleInputChange('pNoNric', e.target.value)}
                  placeholder="ENTER P.NO / NRIC"
                  className="flex-1"
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="shrink-0"
                  title="View Transaction History"
                >
                  <FileText className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="shrink-0"
                  onClick={() => setShowDocumentDialog(true)}
                  title="View/Upload Documents"
                >
                  <IdCard className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birthDate" className="text-sm">
                  Birth Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="birthDate"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange('birthDate', e.target.value)}
                  placeholder="dd-mm-yyyy"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="nationality" className="text-sm">
                  Nationality <span className="text-red-500">*</span>
                </Label>
                <select
                  id="nationality"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange('nationality', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select Nationality</option>
                  {countriesData
                    .filter(country => country.status === 'Active')
                    .map(country => (
                      <option key={country.id} value={country.name.toLowerCase()}>
                        {country.name}
                      </option>
                    ))
                  }
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="identifierType" className="text-sm">Identifier Type</Label>
                <select
                  id="identifierType"
                  value={formData.identifierType}
                  onChange={(e) => handleInputChange('identifierType', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select Identifier Type</option>
                  <option value="passport">Passport</option>
                  <option value="national_id">National ID</option>
                  <option value="driving_license">Driving License</option>
                </select>
              </div>
              <div>
                <Label htmlFor="doe" className="text-sm">DOE</Label>
                <Input
                  id="doe"
                  value={formData.doe}
                  onChange={(e) => handleInputChange('doe', e.target.value)}
                  placeholder="dd-mm-yyyy"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contacts" className="text-sm">
                Contacts <span className="text-red-500">*</span>
              </Label>
              <Input
                id="contacts"
                value={formData.contacts}
                onChange={(e) => handleInputChange('contacts', e.target.value)}
                placeholder="ENTER CONTACTS"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="remarks" className="text-sm">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks}
                onChange={(e) => handleInputChange('remarks', e.target.value)}
                placeholder="REMARKS"
                className="mt-1 min-h-[100px]"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="country" className="text-sm">
                Country <span className="text-red-500">*</span>
              </Label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
              >
                <option value="">Select Country</option>
                {countriesData
                  .filter(country => country.status === 'Active')
                  .map(country => (
                    <option key={country.id} value={country.name.toLowerCase()}>
                      {country.name}
                    </option>
                  ))
                }
              </select>
            </div>

            <div>
              <Label htmlFor="postalCode" className="text-sm">Postal Code</Label>
              <Input
                id="postalCode"
                value={formData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="ENTER POSTAL CODE"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address1" className="text-sm">Address1</Label>
              <Input
                id="address1"
                value={formData.address1}
                onChange={(e) => handleInputChange('address1', e.target.value)}
                placeholder="ENTER ADDRESS1"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address2" className="text-sm">Address2</Label>
              <Input
                id="address2"
                value={formData.address2}
                onChange={(e) => handleInputChange('address2', e.target.value)}
                placeholder="ENTER ADDRESS2"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="unitNo" className="text-sm">
                UnitNo <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-4 items-center mt-1">
                <Input
                  id="unitNo"
                  value={formData.unitNo}
                  onChange={(e) => handleInputChange('unitNo', e.target.value)}
                  placeholder="ENTER UNIT NO"
                  className="flex-1"
                  disabled={notApplicable}
                />
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="notApplicable" 
                    checked={notApplicable}
                    onCheckedChange={(checked) => setNotApplicable(checked as boolean)}
                  />
                  <Label htmlFor="notApplicable" className="cursor-pointer text-sm">
                    Not Applicable
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="phoneNo" className="text-sm">Phone No</Label>
              <Input
                id="phoneNo"
                value={formData.phoneNo}
                onChange={(e) => handleInputChange('phoneNo', e.target.value)}
                placeholder="ENTER PHONE NO"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="customerType" className="text-sm">
                Customer Type <span className="text-red-500">*</span>
              </Label>
              <select
                id="customerType"
                value={formData.customerType}
                onChange={(e) => handleInputChange('customerType', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
              >
                <option value="">Select Customer Type</option>
                <option value="individual">Individual</option>
                <option value="corporate">Corporate</option>
                <option value="vip">VIP</option>
              </select>
            </div>

            <div>
              <Label htmlFor="threshold" className="text-sm">Threshold</Label>
              <Input
                id="threshold"
                value={formData.threshold}
                onChange={(e) => handleInputChange('threshold', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Beneficiary Information and Transaction Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Left Column - Beneficiary Information */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-sidebar-foreground mb-4 pb-2 border-b">Beneficiary Information</h3>
              
              {/* Collect Payment */}
              <div className="mb-4">
                <Label className="text-sm mb-2 block">Collect Payment *</Label>
                <RadioGroup value={collectPayment} onValueChange={setCollectPayment} className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bank" id="bankTransfer" />
                    <Label htmlFor="bankTransfer" className="cursor-pointer">Bank Transfer</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cashPickup" />
                    <Label htmlFor="cashPickup" className="cursor-pointer">Cash Pickup</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Beneficiary Screening */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="beneficiaryScreening" 
                    checked={beneficiaryScreening}
                    onCheckedChange={(checked) => setBeneficiaryScreening(checked as boolean)}
                  />
                  <Label htmlFor="beneficiaryScreening" className="cursor-pointer text-sm">
                    Beneficiary Screening
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant={beneficiaryType === 'individual' ? 'default' : 'outline'} 
                    size="sm" 
                    className={beneficiaryType === 'individual' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                    onClick={() => setBeneficiaryType('individual')}
                  >
                    INDIVIDUAL
                  </Button>
                  <Button 
                    variant={beneficiaryType === 'corporate' ? 'default' : 'outline'} 
                    size="sm" 
                    className={beneficiaryType === 'corporate' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                    onClick={() => setBeneficiaryType('corporate')}
                  >
                    CORPORATE
                  </Button>
                </div>
              </div>

              {/* Name with Icons */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryName" className="text-sm">Name</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="beneficiaryName"
                    value={formData.beneficiaryName}
                    onChange={(e) => handleInputChange('beneficiaryName', e.target.value)}
                    placeholder="ENTER NAME"
                    className="flex-1"
                  />
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="Beneficiary History"
                    onClick={() => setShowBeneficiaryHistoryDialog(true)}
                  >
                    <CreditCard className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="View/Upload ID"
                  >
                    <IdCard className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="View Transaction History"
                  >
                    <FileText className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="Biometric Verification"
                  >
                    <Fingerprint className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Telephone */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryTelephone" className="text-sm">Telephone</Label>
                <Input
                  id="beneficiaryTelephone"
                  value={formData.beneficiaryTelephone}
                  onChange={(e) => handleInputChange('beneficiaryTelephone', e.target.value)}
                  placeholder="ENTER TELEPHONE"
                  className="mt-1"
                />
              </div>

              {/* Address */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryAddress" className="text-sm">Address</Label>
                <Input
                  id="beneficiaryAddress"
                  value={formData.beneficiaryAddress}
                  onChange={(e) => handleInputChange('beneficiaryAddress', e.target.value)}
                  placeholder="ENTER ADDRESS1"
                  className="mt-1"
                />
              </div>

              {/* Beneficiary Relation and Source of Fund */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="beneficiaryRelation" className="text-sm">Beneficiary Relation *</Label>
                  <select
                    id="beneficiaryRelation"
                    value={formData.beneficiaryRelation}
                    onChange={(e) => handleInputChange('beneficiaryRelation', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Relation With Remitter</option>
                    <option value="spouse">Spouse</option>
                    <option value="parent">Parent</option>
                    <option value="child">Child</option>
                    <option value="sibling">Sibling</option>
                    <option value="friend">Friend</option>
                    <option value="business">Business</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="sourceOfFund" className="text-sm">Source of Fund *</Label>
                  <select
                    id="sourceOfFund"
                    value={formData.sourceOfFund}
                    onChange={(e) => handleInputChange('sourceOfFund', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Source Of Fund</option>
                    <option value="salary">Salary</option>
                    <option value="business">Business</option>
                    <option value="savings">Savings</option>
                    <option value="investment">Investment</option>
                  </select>
                </div>
              </div>

              {/* Country */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryCountry" className="text-sm">Country *</Label>
                <Input
                  id="beneficiaryCountry"
                  value={formData.beneficiaryCountry}
                  onChange={(e) => handleInputChange('beneficiaryCountry', e.target.value)}
                  placeholder="COUNTRY"
                  className="mt-1"
                />
              </div>

              {/* Swift Code */}
              <div className="mb-4">
                <Label htmlFor="swiftCode" className="text-sm">Swift Code</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="swiftCode"
                    value={formData.swiftCode}
                    onChange={(e) => handleInputChange('swiftCode', e.target.value)}
                    placeholder="SWIFT CODE"
                    className="flex-1"
                  />
                  <Button variant="outline" size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Bank */}
              <div className="mb-4">
                <Label htmlFor="bank" className="text-sm">Bank *</Label>
                <Input
                  id="bank"
                  value={formData.bank}
                  onChange={(e) => handleInputChange('bank', e.target.value)}
                  placeholder="ENTER BANK"
                  className="mt-1"
                />
              </div>

              {/* Branch and Account No */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="branch" className="text-sm">Branch *</Label>
                  <Input
                    id="branch"
                    value={formData.branch}
                    onChange={(e) => handleInputChange('branch', e.target.value)}
                    placeholder="BRANCH ADDRESS"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="accountNo" className="text-sm">Account No *</Label>
                  <Input
                    id="accountNo"
                    value={formData.accountNo}
                    onChange={(e) => handleInputChange('accountNo', e.target.value)}
                    placeholder="ACCOUNT NO"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Provide Intermediate Bank Details */}
              <div className="mb-4 flex items-center space-x-2">
                <Checkbox 
                  id="provideIntermediateBank" 
                  checked={provideIntermediateBank}
                  onCheckedChange={(checked) => setProvideIntermediateBank(checked as boolean)}
                />
                <Label htmlFor="provideIntermediateBank" className="cursor-pointer text-sm">
                  Provide Intermediate Bank Details
                </Label>
              </div>

              {/* TT Clearing Code */}
              <div className="mb-4">
                <Label htmlFor="ttClearingCode" className="text-sm">TT Clearing Code</Label>
                <Input
                  id="ttClearingCode"
                  value={formData.ttClearingCode}
                  onChange={(e) => handleInputChange('ttClearingCode', e.target.value)}
                  placeholder="ENTER TT CLEARING CODE"
                  className="mt-1"
                />
              </div>

              {/* Originator Screening */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="originatorScreening" 
                    checked={originatorScreening}
                    onCheckedChange={(checked) => setOriginatorScreening(checked as boolean)}
                  />
                  <Label htmlFor="originatorScreening" className="cursor-pointer text-sm">
                    Originator Screening
                  </Label>
                </div>
                <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">
                  CORPORATE
                </Button>
              </div>

              {/* Originator same as customer */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="originatorSameAsCustomer" 
                    checked={originatorSameAsCustomer}
                    onCheckedChange={(checked) => setOriginatorSameAsCustomer(checked as boolean)}
                  />
                  <Label htmlFor="originatorSameAsCustomer" className="cursor-pointer text-sm">
                    Originator same as customer
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="Select Customer"
                  >
                    <Users className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="View/Upload ID"
                  >
                    <IdCard className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    title="Biometric Verification"
                  >
                    <Fingerprint className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Originator */}
              <div className="mb-4">
                <Label htmlFor="originator" className="text-sm">Originator</Label>
                <Input
                  id="originator"
                  value={formData.originator}
                  onChange={(e) => handleInputChange('originator', e.target.value)}
                  placeholder="ENTER ORIGINATOR"
                  className="mt-1"
                />
              </div>

              {/* Remarks */}
              <div>
                <Label htmlFor="beneficiaryRemarks" className="text-sm">Remarks</Label>
                <Input
                  id="beneficiaryRemarks"
                  value={formData.beneficiaryRemarks}
                  onChange={(e) => handleInputChange('beneficiaryRemarks', e.target.value)}
                  placeholder="REMARKS"
                  className="mt-1"
                />
              </div>
            </Card>
          </div>

          {/* Right Column - Purpose and Transaction Details */}
          <div className="space-y-6">
            {/* Purpose Section */}
            <Card className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="purpose" className="text-sm">Purpose *</Label>
                  <select
                    id="purpose"
                    value={formData.purpose}
                    onChange={(e) => handleInputChange('purpose', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Purpose</option>
                    <option value="family_support">Family Support</option>
                    <option value="education">Education</option>
                    <option value="medical">Medical</option>
                    <option value="investment">Investment</option>
                    <option value="business">Business</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="purposeReason" className="text-sm">Purpose Reason</Label>
                  <Input
                    id="purposeReason"
                    value={formData.purposeReason}
                    onChange={(e) => handleInputChange('purposeReason', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Remarks */}
              <div>
                <Label htmlFor="transactionRemarks" className="text-sm">Remarks</Label>
                <Textarea
                  id="transactionRemarks"
                  value={formData.transactionRemarks}
                  onChange={(e) => handleInputChange('transactionRemarks', e.target.value)}
                  placeholder="REMARKS"
                  className="mt-1 min-h-[100px]"
                />
                <p className="text-xs text-muted-foreground mt-1 text-right">
                  Remaining characters: {150 - formData.transactionRemarks.length}
                </p>
              </div>
            </Card>

            {/* Rebate Section */}
            <Card className={`p-6 ${rebateToUpline === 'Yes' && rebateRecipients.length > 0 ? 'border-blue-500 border-2' : ''}`}>
              <div className="flex items-center justify-between mb-4 pb-2 border-b">
                <h3 className="text-sidebar-foreground">Rebate</h3>
                {rebateToUpline === 'Yes' && rebateRecipients.length > 0 && (
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                    {rebateRecipients.length} Recipient{rebateRecipients.length > 1 ? 's' : ''} Configured
                  </Badge>
                )}
              </div>
              
              {/* Rebate to Upline */}
              <div className="mb-4">
                <Label htmlFor="rebateToUpline" className="text-sm mb-2 block">Rebate to Upline</Label>
                <select
                  id="rebateToUpline"
                  value={rebateToUpline}
                  onChange={(e) => setRebateToUpline(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

              {/* Rebate Type - Only show if Yes is selected */}
              {rebateToUpline === 'Yes' && (
                <div className="mb-4">
                  <Label htmlFor="rebateType" className="text-sm mb-2 block">Rebate Type</Label>
                  <select
                    id="rebateType"
                    value={rebateType}
                    onChange={(e) => {
                      setRebateType(e.target.value);
                      // Reset recipients when changing rebate type
                      if (e.target.value && rebateRecipients.length === 0) {
                        setRebateRecipients([{
                          id: Date.now().toString(),
                          rebateTo: '',
                          sharesAmount: '',
                          shareType: 'amount',
                          currency: ''
                        }]);
                      }
                    }}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  >
                    <option value="">- Select Rebate Type -</option>
                    <option value="point_margin">Point & Margin (in %)</option>
                    <option value="fixed_amount">Fixed Amount (per transaction)</option>
                  </select>
                </div>
              )}

              {/* Rebate Recipients - Only show if rebate type is selected */}
              {rebateToUpline === 'Yes' && rebateType && (
                <div className="space-y-4">
                  {rebateRecipients.map((recipient, index) => (
                    <div key={recipient.id} className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm">Rebate Recipient</h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => {
                            setRebateRecipients(prev => prev.filter(r => r.id !== recipient.id));
                          }}
                          title="Remove Recipient"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="space-y-3">
                        {/* Rebate To - Searchable Customer Dropdown */}
                        <div>
                          <Label htmlFor={`rebateTo-${recipient.id}`} className="text-sm mb-2 block">Rebate To</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                role="combobox"
                                className="w-full justify-between"
                              >
                                {recipient.rebateTo
                                  ? allCustomers.find((customer) => customer.id === recipient.rebateTo)?.name
                                  : "- Search Customer -"}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-full p-0" align="start">
                              <Command>
                                <CommandInput placeholder="Search customer..." />
                                <CommandList>
                                  <CommandEmpty>No customer found.</CommandEmpty>
                                  <CommandGroup heading="Cash Customers">
                                    {allCustomers
                                      .filter(customer => customer.type === 'Cash')
                                      .map((customer) => (
                                        <CommandItem
                                          key={customer.id}
                                          value={customer.name}
                                          onSelect={() => {
                                            setRebateRecipients(prev => prev.map(r => 
                                              r.id === recipient.id ? { ...r, rebateTo: customer.id } : r
                                            ));
                                          }}
                                        >
                                          <Check
                                            className={
                                              recipient.rebateTo === customer.id
                                                ? "mr-2 h-4 w-4 opacity-100"
                                                : "mr-2 h-4 w-4 opacity-0"
                                            }
                                          />
                                          <div className="flex flex-col">
                                            <span>{customer.name}</span>
                                            <span className="text-xs text-muted-foreground">{customer.id}</span>
                                          </div>
                                        </CommandItem>
                                      ))}
                                  </CommandGroup>
                                  <CommandGroup heading="Corporate Customers">
                                    {allCustomers
                                      .filter(customer => customer.type === 'Corporate')
                                      .map((customer) => (
                                        <CommandItem
                                          key={customer.id}
                                          value={customer.name}
                                          onSelect={() => {
                                            setRebateRecipients(prev => prev.map(r => 
                                              r.id === recipient.id ? { ...r, rebateTo: customer.id } : r
                                            ));
                                          }}
                                        >
                                          <Check
                                            className={
                                              recipient.rebateTo === customer.id
                                                ? "mr-2 h-4 w-4 opacity-100"
                                                : "mr-2 h-4 w-4 opacity-0"
                                            }
                                          />
                                          <div className="flex flex-col">
                                            <span>{customer.name}</span>
                                            <span className="text-xs text-muted-foreground">{customer.id}</span>
                                          </div>
                                        </CommandItem>
                                      ))}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                        </div>

                        {/* Recipient Shares Amount/% or Fixed Amount based on rebate type */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label htmlFor={`sharesAmount-${recipient.id}`} className="text-sm">
                              {rebateType === 'fixed_amount' 
                                ? 'Fixed Amount' 
                                : 'Recipient Shares Amount/%'}
                            </Label>
                            {/* Toggle for Point & Margin only */}
                            {rebateType === 'point_margin' && (
                              <div className="flex items-center gap-2 bg-white border rounded-md p-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRebateRecipients(prev => prev.map(r => 
                                      r.id === recipient.id ? { ...r, shareType: 'amount' } : r
                                    ));
                                  }}
                                  className={`px-3 py-1 text-xs rounded transition-colors ${
                                    recipient.shareType === 'amount'
                                      ? 'bg-blue-600 text-white'
                                      : 'text-gray-600 hover:bg-gray-100'
                                  }`}
                                >
                                  Amount
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRebateRecipients(prev => prev.map(r => 
                                      r.id === recipient.id ? { ...r, shareType: 'percentage' } : r
                                    ));
                                  }}
                                  className={`px-3 py-1 text-xs rounded transition-colors ${
                                    recipient.shareType === 'percentage'
                                      ? 'bg-blue-600 text-white'
                                      : 'text-gray-600 hover:bg-gray-100'
                                  }`}
                                >
                                  %
                                </button>
                              </div>
                            )}
                          </div>
                          <Input
                            id={`sharesAmount-${recipient.id}`}
                            value={recipient.sharesAmount}
                            onChange={(e) => {
                              setRebateRecipients(prev => prev.map(r => 
                                r.id === recipient.id ? { ...r, sharesAmount: e.target.value } : r
                              ));
                            }}
                            placeholder={
                              rebateType === 'fixed_amount'
                                ? 'Enter fixed amount'
                                : recipient.shareType === 'percentage'
                                  ? 'Enter percentage'
                                  : 'Enter amount'
                            }
                            type="text"
                          />
                        </div>

                        {/* Recipient Currency */}
                        <div>
                          <Label htmlFor={`currency-${recipient.id}`} className="text-sm mb-2 block">Recipient Currency</Label>
                          <select
                            id={`currency-${recipient.id}`}
                            value={recipient.currency}
                            onChange={(e) => {
                              setRebateRecipients(prev => prev.map(r => 
                                r.id === recipient.id ? { ...r, currency: e.target.value } : r
                              ));
                            }}
                            className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                          >
                            <option value="">- Select Currency -</option>
                            <option value="SGD">SGD - Singapore Dollar</option>
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="MYR">MYR - Malaysian Ringgit</option>
                            <option value="IDR">IDR - Indonesian Rupiah</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Transaction Details */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4 pb-2 border-b">
                <h3 className="text-sidebar-foreground">Transaction Details</h3>
                <div className="flex items-center gap-2">
                  <Label className="text-sm">Commission Mode</Label>
                  <Input
                    value={formData.commissionMode}
                    onChange={(e) => handleInputChange('commissionMode', e.target.value)}
                    className="w-32"
                  />
                </div>
              </div>

              {/* Currency */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="currency" className="text-sm">Currency *</Label>
                  <Input
                    id="currency"
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    placeholder="ENTER CURRENCY CODE"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Input
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    placeholder="ENTER CURRENCY NAME"
                    className="mt-6"
                  />
                </div>
              </div>

              {/* Amount */}
              <div className="mb-4">
                <Label htmlFor="amount" className="text-sm">Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  placeholder="0.00"
                  className="mt-1"
                />
              </div>

              {/* SGD Amount Checkbox */}
              <div className="mb-4 flex items-center space-x-2">
                <Checkbox 
                  id="sgdAmount" 
                  checked={sgdAmount}
                  onCheckedChange={(checked) => setSgdAmount(checked as boolean)}
                />
                <Label htmlFor="sgdAmount" className="cursor-pointer text-sm">
                  SGD Amount
                </Label>
              </div>

              {/* Customer */}
              <div className="mb-4">
                <Label className="text-sm">Customer</Label>
                <div className="h-10 border border-input rounded-md mt-1"></div>
              </div>

              {/* Ex.Rate */}
              <div className="mb-4">
                <Label htmlFor="exRate" className="text-sm">Ex.Rate *</Label>
                <Input
                  id="exRate"
                  type="number"
                  value={formData.exRate}
                  onChange={(e) => handleInputChange('exRate', e.target.value)}
                  placeholder="0.000000000"
                  className="mt-1 text-right"
                />
              </div>

              {/* Conv.Rate */}
              <div className="mb-4">
                <Label htmlFor="convRate" className="text-sm">Conv.Rate *</Label>
                <Input
                  id="convRate"
                  type="number"
                  value={formData.convRate}
                  onChange={(e) => handleInputChange('convRate', e.target.value)}
                  placeholder="0.00"
                  className="mt-1 text-right"
                />
              </div>

              {/* SGD Amount */}
              <div className="mb-4">
                <Label htmlFor="sgdAmountValue" className="text-sm">SGD Amount</Label>
                <Input
                  id="sgdAmountValue"
                  type="number"
                  value={formData.sgdAmountValue}
                  onChange={(e) => handleInputChange('sgdAmountValue', e.target.value)}
                  placeholder="Amount"
                  className="mt-1"
                />
              </div>

              {/* Comm */}
              <div className="mb-4">
                <Label htmlFor="comm" className="text-sm">Comm</Label>
                <Input
                  id="comm"
                  type="number"
                  value={formData.comm}
                  onChange={(e) => handleInputChange('comm', e.target.value)}
                  className="mt-1 text-right"
                />
              </div>

              {/* Total */}
              <div>
                <Label htmlFor="total" className="text-sm">Total (sS)</Label>
                <Input
                  id="total"
                  type="number"
                  value={formData.total}
                  onChange={(e) => handleInputChange('total', e.target.value)}
                  placeholder="Total"
                  className="mt-1"
                />
              </div>
            </Card>
          </div>
        </div>

        {/* Agent Details Section */}
        <div className="mt-6">
          <h3 className="text-sidebar-foreground mb-4">Agent Details</h3>
          
          {/* Agent Code, Name, Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <Label htmlFor="agentCode" className="text-sm text-blue-600">Agent Code</Label>
              <Input
                id="agentCode"
                value={formData.agentCode}
                onChange={(e) => handleInputChange('agentCode', e.target.value)}
                placeholder="PLEASE ENTER AGENT CODE"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="agentName" className="text-sm">Agent Name</Label>
              <Input
                id="agentName"
                value={formData.agentName}
                onChange={(e) => handleInputChange('agentName', e.target.value)}
                placeholder="PLEASE ENTER AGENT NAME"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="agentType" className="text-sm">Agent Type</Label>
              <Input
                id="agentType"
                value={formData.agentType}
                onChange={(e) => handleInputChange('agentType', e.target.value)}
                placeholder="AGENT TYPE"
                className="mt-1"
              />
            </div>
          </div>

          {/* Agent Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
            {/* Left Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Code</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsCode}
                  onChange={(e) => handleInputChange('agentDetailsCode', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Name</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsName}
                  onChange={(e) => handleInputChange('agentDetailsName', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Currency</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentCurrency}
                  onChange={(e) => handleInputChange('agentCurrency', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Amount</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAmount}
                  onChange={(e) => handleInputChange('agentAmount', e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Name</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsName2}
                  onChange={(e) => handleInputChange('agentDetailsName2', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 1</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress1}
                  onChange={(e) => handleInputChange('agentAddress1', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 2</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress2}
                  onChange={(e) => handleInputChange('agentAddress2', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 3</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress3}
                  onChange={(e) => handleInputChange('agentAddress3', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Bank</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentBank}
                  onChange={(e) => handleInputChange('agentBank', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Account</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAccount}
                  onChange={(e) => handleInputChange('agentAccount', e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Agent Details Action Buttons */}
          <div className="flex justify-end gap-3 mb-6">
            <Button 
              type="button" 
              className="bg-blue-500 hover:bg-blue-600"
              title="Update Agent Details"
            >
              Update
            </Button>
            <Button 
              type="button" 
              className="bg-blue-500 hover:bg-blue-600"
              title="Save Agent Details"
            >
              Save
            </Button>
            <Button 
              type="button" 
              className="bg-blue-500 hover:bg-blue-600"
              title="Clear Agent Details"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
          <Button 
            type="button" 
            variant="outline"
            title="Cancel Transaction"
          >
            Cancel
          </Button>
          <Button 
            type="button" 
            variant="outline"
            title="Reset Form"
          >
            Reset
          </Button>
          <Button 
            type="button" 
            onClick={handleSaveTransaction}
            title="Save Transaction"
          >
            Save Transaction
          </Button>
        </div>
      </Card>
        </>
      )}

      {/* Mass Create Tab */}
      {activeTab === 'mass-create' && (
        <div className="space-y-6">
          {/* Header Card */}
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-white border-l-4 border-l-blue-600">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600 rounded-lg">
                <FileSpreadsheet className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg mb-2">Bulk Customer Upload</h2>
                <p className="text-muted-foreground text-sm">
                  Upload multiple customers at once using our Excel template. This streamlined process allows you to add individual or corporate senders efficiently.
                </p>
              </div>
            </div>
          </Card>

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
                    Select the appropriate template based on your receiver type and download it to get started.
                  </p>
                </div>
                
                <Separator />
                
                <div className="flex items-center gap-3">
                  <div className="flex-1 max-w-md">
                    <Label htmlFor="receiverType" className="text-sm mb-2 block">Receiver Type</Label>
                    <select 
                      id="receiverType"
                      value={receiverType}
                      onChange={(e) => setReceiverType(e.target.value)}
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="individual">Individual Senders</option>
                      <option value="corporate">Corporate Senders</option>
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-11"
                      onClick={() => {
                        // Download template logic
                        const link = document.createElement('a');
                        link.href = '#'; // Replace with actual template URL
                        link.download = `${receiverType}_senders_template.xlsx`;
                        // link.click();
                        console.log('Downloading template for:', receiverType);
                      }}
                      title="Download Excel Template"
                    >
                      <Download className="w-4 h-4" />
                      Download Template
                    </Button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p className="text-blue-900">Template includes the following fields:</p>
                      <p className="text-blue-700">Customer Name, NRIC/Passport, Contact Number, Address, Nationality, and more.</p>
                    </div>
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
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 gap-2"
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
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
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
            <DialogTitle className="text-xl">Assign Agent</DialogTitle>
            <DialogDescription>
              Assign agent details to convert {selectedUnpostTransactions.length} transaction(s) to Posted
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Selected Transactions Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm text-blue-900">
                <FileText className="w-4 h-4" />
                <span className="font-medium">
                  {selectedUnpostTransactions.length} Transaction{selectedUnpostTransactions.length !== 1 ? 's' : ''} Selected
                </span>
              </div>
            </div>

            {/* Agent Details Form */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignAgentCode" className="text-sm font-medium">
                  Agent/Code <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assignAgentCode"
                  placeholder="Enter agent code"
                  value={assignAgentData.agentCode}
                  onChange={(e) => setAssignAgentData(prev => ({ ...prev, agentCode: e.target.value }))}
                  className="h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assignCurrency" className="text-sm font-medium">
                  Currency <span className="text-red-500">*</span>
                </Label>
                <select
                  id="assignCurrency"
                  value={assignAgentData.currency}
                  onChange={(e) => setAssignAgentData(prev => ({ ...prev, currency: e.target.value }))}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select currency</option>
                  <option value="SGD">SGD - Singapore Dollar</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                  <option value="MYR">MYR - Malaysian Ringgit</option>
                  <option value="IDR">IDR - Indonesian Rupiah</option>
                  <option value="PHP">PHP - Philippine Peso</option>
                  <option value="THB">THB - Thai Baht</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="CNY">CNY - Chinese Yuan</option>
                </select>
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
                  Comm <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assignComm"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={assignAgentData.comm}
                  onChange={(e) => setAssignAgentData(prev => ({ ...prev, comm: e.target.value }))}
                  className="h-10"
                />
              </div>
            </div>

            {/* Info Message */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-sm text-amber-900">
                <span className="font-medium">Note:</span> These agent details will be applied to all selected transactions before converting them to Posted status.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowAssignAgentDialog(false);
                setAssignAgentData({
                  agentCode: '',
                  currency: '',
                  rates: '',
                  comm: ''
                });
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAssignAgent}
              className="bg-green-600 hover:bg-green-700"
              disabled={!assignAgentData.agentCode || !assignAgentData.currency || !assignAgentData.rates || !assignAgentData.comm}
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
    </div>
  );
}
