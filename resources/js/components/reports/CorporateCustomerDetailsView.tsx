import React, { useEffect, useState } from 'react';
import { X, Upload, Plus, Edit2, Trash2, Save, ScanLine, FileDown, House, FileUp, Camera, FileText, User2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'sonner';
import corporateCustomerService from '@/services/corporateCustomerService';
import PDFViewer from '../ui/pdf-view';
import ImageComponent from '../ui/image';
import categoryService from '@/services/categoryServices';
import Select2 from 'react-select';
import { apiService } from '@/services/api';
import AsyncSelect from 'react-select/async';
import { RoleView } from '@/components/RoleView'
import { useGlobal } from '@/hooks/useGlobal';

interface Beneficiary {
  id: number|null; 
  corporate_customer_id: string; // link to parent customer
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
  screeningType: number;
  documents: (File | { name: string; isExisting: true })[];
}

interface CorporateCustomerDetailsViewProps {
  customer: any;
  editState:boolean;
  documentOnly: boolean;
  onClose: () => void;
  onUpload: (file: File) => void;
  onKYCForm: () => void;
  uploadedFiles: File[];
  onUploadDialog: () => void;
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
  onSaveBeneficiary: (bene: Beneficiary) => void;
  onDeleteBeneficiary: (id: number) => void;
  lastId: number | string | null

}

// Define a type for category options
interface CategoryOption {
  value: number;
  label: string;
  code: string;
}


export function CorporateCustomerDetailsView({ customer, editState, onClose, onUpload, onKYCForm, uploadedFiles, onUploadDialog, onSave, onDelete, lastId, documentOnly }: CorporateCustomerDetailsViewProps) {

  const { state } = useGlobal();
  // Personal Details options
  const [nationalityOptions, setNationalityOptions] = useState<CategoryOption[]>([]);
  const [identifierOptions, setIdentifierOptions] = useState<CategoryOption[]>([]);
  const [countryOptions, setCountryOptions] = useState<CategoryOption[]>([]);

  // Beneficiary Details options
  const [relationshipOptions, setRelationshipOptions] = useState<CategoryOption[]>([]);
  const [bankOptions, setBankOptions] = useState<CategoryOption[]>([]);
  const [swiftCodeOptions, setSwiftCodeOptions] = useState<CategoryOption[]>([]);


  useEffect(() => {
    loadCategoryOptions('NATIONALITY', setNationalityOptions);
    loadCategoryOptions('IDENTIFIER', setIdentifierOptions);
    loadCategoryOptions('COUNTRY', setCountryOptions);
    loadCategoryOptions('RELATIONSHIP', setRelationshipOptions);
    loadCategoryOptions('BANK', setBankOptions);
    loadCategoryOptions('SWIFT', setSwiftCodeOptions);
  }, []);

  const loadCategoryOptions = async (category: string, setter: React.Dispatch<React.SetStateAction<CategoryOption[]>>) => {
    try {
      const response = await categoryService.getOptions(category);
      const rows = Array.isArray(response.data) ? response.data : [];
      setter(rows);
    } catch (error) {
      console.error(`Error loading ${category} options:`, error);
      setter([]);
    }
  };

  const [selectedSwiftOption, setSelectedSwiftOption] = useState<any | null>(null);
  const [selectedCountryOption, setSelectedCountryOption] = useState<any | null>(null); 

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

  // Screening Type options
  const screeningTypeOptions = [
    { value: 0, label: "INDIVIDUAL" },
    { value: 1, label: "CORPORATE" },
  ];

  const screeningTypeLabels: Record<number, string> = {
    0: "INDIVIDUAL",
    1: "CORPORATE",
  };

  //Trading Type options
  const tradingTypeOptions = [
    { value: 0, label: 'LOCAL TRADING' },
    { value: 1, label: 'OVERSEA TRADING' },
  ];

  const typeOptions = [
    { value: 0, label: 'PRIVATE LIMITED' },
    { value: 1, label: 'SOLE PROPRIETORSHIP' },
    { value: 2, label: 'PARTNERSHIP' },
    { value: 3, label: 'LIMITED' },
  ];

  const masCustomerTypeOptions = [
    { value: 0, label: 'LOCAL CORPORATE' },
    { value: 1, label: 'LOCAL MONEY CHANGER' },
    { value: 2, label: 'OVERSEAS CORPORATE' },
    { value: 3, label: 'OVERSEAS MONEY CHANGER' },
    { value: 4, label: 'LOCAL AGENT' },
    { value: 5, label: 'OVERSEAS AGENT' },
    { value: 6, label: 'REMITTANCE COMPANY-SG' },
    { value: 7, label: 'REMITTANCE COMPANY-OVERSEAS' },
    { value: 8, label: 'BANK' },
  ];

  const referralTypeOptions = [
    { value: '', label: 'SELECT REFERRAL TYPE' },
    { value: 'POINT_MARGIN', label: 'Point/Margin (%)' },
    { value: 'FIXED_AMOUNT', label: 'Fixed Amount Per Transaction' },
  ];

  const [activeTab, setActiveTab] = useState('information');
  const [isAddingBene, setIsAddingBene] = useState(false);
  const [editingBeneId, setEditingBeneId] = useState<number | null>(null);
  const [documents, setDocuments] = useState({
    licenseCopyFile: null as File | { name: string; isExisting: true } | null,
    companyMemorandumFile: null as File | { name: string; isExisting: true } | null,
    acraCopyFile: null as File | { name: string; isExisting: true } | null,
    nricFront: null as File | { name: string; isExisting: true } | null,
    nricBack: null as File | { name: string; isExisting: true }| null,
    customerPhoto: null as File | { name: string; isExisting: true } | null,
    momDocument: null as File | { name: string; isExisting: true } | null,
    addressProof: null as File | { name: string; isExisting: true } | null,
    additionalDocs: [] as (File | { name: string; isExisting: true })[],
  });

  const [docPreview, setDocPreview] = useState<{ visible: boolean; url: string | undefined, isPdf: boolean }>({visible: false, url: undefined, isPdf: false});
  const handleViewDocument = (document: File | { name: string; isExisting: true } | null) => {
    if(document != null) {
      let path = undefined;
      let isPdf = false;
        if ('isExisting' in document && document.isExisting) {
        path = document.name;
        isPdf = /\.pdf$/i.test(document.name);

        } else if (document instanceof File) {
          path = URL.createObjectURL(document);
          isPdf = document.type === 'application/pdf';
        }

        setDocPreview({visible: true, url: path, isPdf});
    }
  }
  
  const runningNumber = (num: string|number|null)  => {
    if(num != undefined)
      return String(num).padStart(5, '0');
    else
      return "00001";
  }

  const [formData, setFormData] = useState({
    id: customer.id || '',

    // General
    customer_code: lastId ? `CORP${runningNumber(lastId)}` : customer.customer_code, 
    agent: customer.agent ?? false,
    agent_code: customer.agent_code ?? "",
    bank: customer.bank ?? false,
    tradingType: customer.tradingType ?? 0,
    masCustomerType: customer.masCustomerType || '',

    // Company
    name: customer.name || '',
    register_no: customer.register_no || '',
    type: customer.type ?? 0,
    incorporateDate: customer.incorporateDate || '',
    mc_license_no: customer.mc_license_no || '',
    issuingAuthority: customer.issuingAuthority || '',
    validFrom: customer.validFrom || '',
    validTill: customer.validTill || '',
    country: customer.country || 'SINGAPORE',
    address: customer.address || '',
    address_2: customer.address_2 || '',
    postal_code: customer.postal_code || '',
    unit: customer.unit || '',
    notApplicableUnit: customer.notApplicableUnit ?? false,
    phone1: customer.phone1 || '',
    phone2: customer.phone2 || '',
    fax: customer.fax || '',
    email: customer.email || '',
    remarks: customer.remarks || '',

    // Company Representative
    repName: customer.repName || '',
    repIc: customer.repIc || '',
    repNationality: customer.repNationality || '',
    repDob: customer.repDob || '',
    repIdentifierType: customer.repIdentifierType || '',
    repDoe: customer.repDoe || '',
    repPosition: customer.repPosition || '',
    repCountry: customer.repCountry || '',
    repAddress1: customer.repAddress1 || '',
    repAddress2: customer.repAddress2 || '',
    repPostalCode: customer.repPostalCode || '',
    repUnitNo: customer.repUnitNo || '',
    repNotApplicable: customer.repNotApplicable ?? false,
    repPhoneNumber: customer.repPhoneNumber || '',
    repFax: customer.repFax || '',
    repEmail: customer.repEmail || '',

    // Company Contact
    contact_as_rep: customer.contact_as_rep || false,
    contactName: customer.contactName || '',
    contactIc: customer.contactIc || '',
    contactNationality: customer.contactNationality || '',
    contactDob: customer.contactDob || '',
    contactIdentifierType: customer.contactIdentifierType || '',
    contactDoe: customer.contactDoe || '',
    contactPosition: customer.contactPosition || '',
    contactCountry: customer.contactCountry || '',
    contactAddress1: customer.contactAddress1 || '',
    contactAddress2: customer.contactAddress2 || '',
    contactPostalCode: customer.contactPostalCode || '',
    contactUnitNo: customer.contactUnitNo || '',
    contactNotApplicable: customer.contactNotApplicable ?? false,
    contactPhoneNumber: customer.contactPhoneNumber || '',
    contactFax: customer.contactFax || '',
    contactEmail: customer.contactEmail || '',

    active: customer.active ?? true,

    refPoint: customer.refPoint || '0.00',
    refMargin: customer.refMargin || '0.00',
    refPerTransaction: customer.refPerTransaction || '0.00',
    refType: customer.refType || '',
  });

  const [beneFormData, setBeneFormData] = useState<Beneficiary>({
    id: null,
    corporate_customer_id: formData.id,  // link to parent customer
    name: '',
    mobile_no: '',
    country: '',
    address: '',
    postalCode: '',
    bankName: '',
    swiftCode: '',
    bankBranch: '',
    bankAccountNumber: '',
    relationship: '',
    sourceOfFund: '',
    screeningType: 0,
    documents: []
  });

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  useEffect(() => {
    if (customer?.id) {
      corporateCustomerService.getById(customer.id).then((customerData) => {
        const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, acraCopyFile, companyMemorandumFile, licenseCopyFile, refType, ...payload } = customerData;
        setFormData({refType: refType ?? '', ...payload});
        setBeneficiaries(customerData.beneficiaries || []);
        setDocuments((prev) => ({
          ...prev,
          licenseCopyFile: customerData.licenseCopyFile ? { name: customerData.licenseCopyFile, isExisting: true } : null,
          acraCopyFile: customerData.acraCopyFile ? { name: customerData.acraCopyFile, isExisting: true } : null,
          companyMemorandumFile: customerData.companyMemorandumFile ? { name: customerData.companyMemorandumFile, isExisting: true } : null,
          nricFront: customerData.nricFront ? { name: customerData.nricFront, isExisting: true } : null,
          nricBack: customerData.nricBack ? { name: customerData.nricBack, isExisting: true } : null,
          customerPhoto: customerData.customerPhoto ? { name: customerData.customerPhoto, isExisting: true } : null,
          momDocument: customerData.momDocument ? { name: customerData.momDocument, isExisting: true } : null,
          addressProof: customerData.addressProof ? { name: customerData.addressProof, isExisting: true } : null,
          additionalDocs: customerData.additionalDocs?.map((file: { id: number; path: string }) => ({
            name: file.path,
            isExisting: true,
          })) || [],
        }));
      });
    }
  }, [customer]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File size must be less than 2MB', {position: 'top-center'});
        return;
      }
      handleInputChange(field, file);
      toast.success(`File "${file.name}" uploaded`);
    }
  };

  const validateCorporateCustomer = (data: any) => {
    const errors: string[] = [];
    const country = (data.country ?? "").toString().trim();
    const repIdentifierType = (formData.repIdentifierType ?? "").toString().trim();
    const repNationality = (data.repNationality ?? "").toString().trim();
    const repcountry = (data.repCountry ?? "").toString().trim();
    const contactIdentifierType = (formData.contactIdentifierType ?? "").toString().trim();
    const contactnationality = (data.contactNationality ?? "").toString().trim();
    const contactcountry = (data.contactCountry ?? "").toString().trim();
    const exemptTypes = [  "13527", "13526","13528", "13521", "13520"];
    

    if (!data.name.trim()) errors.push("Company Name is required");
    if (!country) {errors.push("Country Type is required");}
    //if (!data.country.trim()) errors.push("Country is required");
    if (!data.postal_code.trim()) errors.push("Postal Code is required");
    if (!data.address.trim()) errors.push("Address is required");
    if (!data.notApplicableUnit && !(data.unit ?? "").trim()) {
      errors.push("Unit No. is required unless Not Applicable is checked");
    }
    if (!data.phone1.trim()) errors.push("Phone1 is required");

    // Representative validation
    if (!data.repName.trim()) errors.push("Representative Name is required");
    if (!data.repIc.trim()) errors.push("NRIC No. is required");
    if (!repIdentifierType) {errors.push("Identifier Type is required");}
    //if (!(data.repIdentifierType ?? "").trim()) errors.push("Identifier Type is required");

    if (!exemptTypes.includes(repIdentifierType) && !(data.repDoe ?? "").trim()) {
      errors.push("Date of Expiry is required for this ID type");
    }

    if (!repNationality) {errors.push("Representative Nationality is required");}
    if (!repcountry) {errors.push("Country is required");}
    //if (!(data.repNationality ?? "").trim()) errors.push("Representative Nationality is required");
    //if (!(data.repCountry ?? "").trim()) errors.push("Representative Country is required");
    if (!(data.repPosition ?? "").trim()) errors.push("Representative Position is required");
    if (!(data.repPhoneNumber ?? "").trim()) errors.push("Representative Phone Number is required");


    if(!data.contact_as_rep) {
      if (!contactcountry) {errors.push("Country is required");}
      if (!contactnationality) {errors.push("Nationality is required");}
      if (!contactIdentifierType) {errors.push("Identifier Type is required");}
      if (!exemptTypes.includes(contactIdentifierType) && !(data.contactDoe ?? "").trim()) {
      errors.push("Date of Expiry is required for this ID type");
    }
      //if (!(data.contactNationality ?? "").trim()) errors.push("Company Contact Nationality is required");
      //if (!(data.contactCountry ?? "").trim()) errors.push("Company Contact Country is required");
      if (!(data.contactPosition ?? "").trim()) errors.push("Company Contact Position is required");
      if (!(data.contactPhoneNumber ?? "").trim()) errors.push("Company Contact Phone Number is required");      
    }

    return errors;
  };

  const validateBeneficiary = (bene: any) => {
    const errors: string[] = [];
    const country = (bene.country ?? "").toString().trim();

    if (!bene.name.trim()) errors.push("Beneficiary Name is required");
    //if (!bene.country.trim()) errors.push("Beneficiary Country is required");
    if (!country) {errors.push("Beneficiary Country is required");}
    if (!bene.bankName.trim()) errors.push("Bank Name is required");
    if (!bene.bankBranch.trim()) errors.push("Bank Branch is required");
    if (!bene.bankAccountNumber.trim()) errors.push("Bank Account Number is required");
    if (bene.screeningType === null || bene.screeningType === undefined) {errors.push("Screening Type is required");}

    return errors;
  };

  const handleSave = async () => {
  const customerErrors = validateCorporateCustomer(formData);
  if (customerErrors.length > 0) {
    customerErrors.forEach(err => toast.error(err, {position: 'top-center'}));
    return;
  }

  const beneErrors = beneficiaries.flatMap(validateBeneficiary);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err, {position: 'top-center'}));
      return;
    }

    try {
      const payload = { ...formData, beneficiaries };
      const form = new FormData();
      Object.keys(payload).forEach(key => {
        if(key == 'active' || key == 'agent' || key == 'bank' || key == 'notApplicableUnit' || key == 'repNotApplicable' || key == 'contact_as_rep' || key == 'contactNotApplicable') {
          form.append(key, payload[key] ? 1 : 0);
        }
        else if (key == 'beneficiaries') {
          payload[key].forEach((item, index) => {
              Object.keys(item).forEach(key => {
                  form.append(`beneficiaries[${index}][${key}]`, item[key]);
              });
          });
        }
        else if (payload[key] == null) {

        }
        else 
          form.append(key, payload[key]);
      });

      // Append single files
      const singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof', 'acraCopyFile', 'companyMemorandumFile', 'licenseCopyFile'];
      singleFiles.forEach((key) => {
        const file = documents[key];
        if (file && !file.isExisting) {
          form.append(key, file); // binary
        }
        else if(formData.id) {
          if(file == null) 
            form.append(`${key}_delete`, 'true');
        }
      });

      // Append multiple files (additionalDocs)
      documents.additionalDocs.forEach((file, index) => {
        if (file){
          if(!file.isExisting)
            form.append('additionalDocs[]', file); // note the [] for array
          else if(formData.id)
            form.append('existingAddtionalDocs[]', file.name);
        }
      });

      if(documents.additionalDocs.length == 0 && formData.id) {
        form.append('additionalDocs_delete', 'true');
      }


      if (formData.id) {
        await corporateCustomerService.update(formData.id, form);
      } else {
        await corporateCustomerService.create(form);
      }
      toast.success("Corporate customer saved successfully");
      onSave(form);
      onClose();
    } catch (e) {
      toast.error("Failed to save corporate customer", {position: 'top-center'});
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this customer?")) {
      await corporateCustomerService.delete(formData.id);
      toast.success("Corporate customer deleted");
      onDelete(formData.id);
      onClose();
    }
  };

  const handleBeneInputChange = (field: string, value: string|number) => {
    setBeneFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddBene = () => {
    setIsAddingBene(true);
    setEditingBeneId(null);
    setBeneFormData({
      id: null,
      corporate_customer_id: formData.id,  // link to parent customer
      name: '',
      mobile_no: '',
      country: '',
      address: '',
      postalCode: '',
      bankName: '',
      swiftCode: '',
      bankBranch: '',
      bankAccountNumber: '',
      relationship: '',
      sourceOfFund: '',
      screeningType: 0,
      documents: []
    });
  };

  const handleEditBene = (bene: Beneficiary) => {
    setIsAddingBene(true);
    setEditingBeneId(bene.id);
    setBeneFormData({
      id: bene.id,
      corporate_customer_id: bene.corporate_customer_id ?? formData.id, // fallback to parent
      name: bene.name ?? "",
      mobile_no: bene.mobile_no ?? "",
      country: bene.country ?? "",
      address: bene.address ?? "",
      postalCode: bene.postalCode ?? "",
      bankName: bene.bankName ?? "",
      swiftCode: bene.swiftCode ?? "",
      bankBranch: bene.bankBranch ?? "",
      bankAccountNumber: bene.bankAccountNumber ?? "",
      relationship: bene.relationship ?? "",
      sourceOfFund: bene.sourceOfFund ?? "",
      screeningType: bene.screeningType ?? "",
      documents: bene.documents ?? []
    });
  };

  const handleSaveBene = async () => {
    const beneErrors = validateBeneficiary(beneFormData);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err, {position: 'top-center'}));
      return; // stop save if invalid
    }

    const form = new FormData();
      Object.keys(beneFormData).forEach(key => {
        if(key == 'id' && beneFormData[key] == null) {
          return;
        }

        form.append(key, beneFormData[key]);
      });

    // Append multiple files (additionalDocs)
    beneFormData.documents.forEach((file, index) => {
      if (file){
        if(!file.isExisting)
          form.append('documents[]', file); // note the [] for array
        else if(beneFormData.id)
          form.append('existingDocuments[]', file.name);
      }
    });

    if(beneFormData.documents.length == 0 && beneFormData.id) {
      form.append('documents_delete', 'true');
    }

    try {
      const customerData = await corporateCustomerService.saveBeneficiary(formData.id, form);
      const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, acraCopyFile, companyMemorandumFile, licenseCopyFile, ...payload } = customerData;
      
      setFormData(payload);
      setBeneficiaries(customerData.beneficiaries || []);

      toast.success(editingBeneId ? "Beneficiary updated successfully" : "Beneficiary added successfully");

      setIsAddingBene(false);
      setEditingBeneId(null);
    } catch (e) {
      toast.error("Failed to save beneficiary", {position: 'top-center'});
    }
  };

  const handleDeleteBene = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      try {
        const customerData = await corporateCustomerService.deleteBeneficiary(formData.id, id);
        const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, acraCopyFile, companyMemorandumFile, licenseCopyFile, ...payload } = customerData;
        setFormData(payload);
        setBeneficiaries(customerData.beneficiaries || []);

        toast.success("Beneficiary deleted successfully");
      } catch (e) {
        toast.error("Failed to delete beneficiary", {position: 'top-center'});
      }
    }
  };

  const handleCancelBeneForm = () => {
    setIsAddingBene(false);
    setEditingBeneId(null);
    setBeneFormData({
      id:null, // optional until saved
      corporate_customer_id: formData.id, // link to parent customer
      name: '',
      mobile_no: '',
      country: '',
      address: '',
      postalCode: '',
      bankName: '',
      swiftCode: '',
      bankBranch: '',
      bankAccountNumber: '',
      relationship: '',
      sourceOfFund: '',
      screeningType: 0,
      documents: [],
    });
  };


  const handleDocumentUpload = (documentType: string, file: File) => {
      if(documentType === 'beneDocs') {
        setBeneFormData(prev => ({
          ...prev,
          documents: [...prev.documents, file],
        }));
      } else if (documentType === 'additionalDocs') {
          setDocuments(prev => ({
            ...prev,
            additionalDocs: [...prev.additionalDocs, file],
          }));
        } else {
          setDocuments(prev => ({
            ...prev,
            [documentType]: file,
          }));
        }
        toast.success(`${documentType} uploaded successfully`);
    };
  
    const handleRemoveDocument = (documentType: string, index?: number) => {
      if (documentType === 'beneDocs' && index !== undefined) {
        setBeneFormData(prev => ({
          ...prev,
          documents: prev.documents.filter((_, i) => i !== index),
        }));
      } else if (documentType === 'additionalDocs' && index !== undefined) {
          setDocuments(prev => ({
            ...prev,
            additionalDocs: prev.additionalDocs.filter((_, i) => i !== index),
          }));
        } else {
          setDocuments(prev => ({
            ...prev,
            [documentType]: null,
          }));
        }
        toast.success('Document removed');
    }; 

  const DocumentUploadComponents = () => { 
    return (
        <Card className="p-6 mb-4">
            <h3 className="text-lg font-medium border-b flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-600" />
              Upload Documents
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {/* NRIC Front */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  NRIC Front <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('nricFront', file);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5 text-gray-400" />
                      <div>
                        {documents.nricFront ? (
                          <p className="text-sm font-medium text-green-600">{documents.nricFront.name}</p>
                        ) : (
                          <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        )}
                        <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {documents.nricFront && (
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.nricFront)}>{documents.nricFront.name}</a></p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveDocument('nricFront')}
                      className="text-red-600 hover:text-red-700 h-auto p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* NRIC Back */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  NRIC Back <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('nricBack', file);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5 text-gray-400" />
                      <div>
                        {documents.nricBack ? (
                          <p className="text-sm font-medium text-green-600">{documents.nricBack.name}</p>
                        ) : (
                          <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        )}
                        <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
                {documents.nricBack && (
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.nricBack)}>{documents.nricBack.name}</a></p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveDocument('nricBack')}
                      className="text-red-600 hover:text-red-700 h-auto p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Customer Photo */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Customer Photo <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('customerPhoto', file);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Camera className="w-5 h-5 text-gray-400" />
                      <div>
                        {documents.customerPhoto ? (
                          <p className="text-sm font-medium text-green-600">{documents.customerPhoto.name}</p>
                        ) : (
                          <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        )}
                        <p className="text-xs text-gray-400">PNG, JPG (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
                {documents.customerPhoto && (
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.customerPhoto)}>{documents.customerPhoto.name}</a></p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveDocument('customerPhoto')}
                      className="text-red-600 hover:text-red-700 h-auto p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* MOM Document */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  MOM Document
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('momDocument', file);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        {documents.momDocument ? (
                          <p className="text-sm font-medium text-green-600">{documents.momDocument.name}</p>
                        ) : (
                          <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        )}
                        <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
                {documents.momDocument && (
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.momDocument)}>{documents.momDocument.name}</a></p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveDocument('momDocument')}
                      className="text-red-600 hover:text-red-700 h-auto p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Address Proof Document */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Address Proof Document
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('addressProof', file);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        {documents.addressProof ? (
                          <p className="text-sm font-medium text-green-600">{documents.addressProof.name}</p>
                        ) : (
                          <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        )}
                        <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
                {documents.addressProof && (
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.addressProof)}>{documents.addressProof.name}</a></p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveDocument('addressProof')}
                      className="text-red-600 hover:text-red-700 h-auto p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Additional Documents */}
              <div>
                <Label className="text-sm font-medium mb-2 block">
                  Additional Documents
                </Label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      files.forEach(file => handleDocumentUpload('additionalDocs', file));
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                        <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB per file)</p>
                      </div>
                    </div>
                  </div>
                </div>
                {documents.additionalDocs.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {documents.additionalDocs.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(file)}>{file.name}</a></p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveDocument('additionalDocs', index)}
                          className="text-red-600 hover:text-red-700 h-auto p-1"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>
    )
  }

  return documentOnly ? 
    (
      <div className="px-6 py-4">
        <div className="flex-1 overflow-y-auto">
            <DocumentUploadComponents />
            <div className="flex items-center justify-end gap-3 px-8 py-6 border-t mb-4">
              <Button onClick={handleSave} 
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                Save
              </Button>
              <Button onClick={onClose} variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
                Close
              </Button>
            </div>
        </div>
      </div>
    )
  : (
    <div className="px-6 py-4">
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-8 max-w-6xl">
          {/* General Section */}
          <Card className="p-4 mb-4">
            <div className="flex items-center justify-between border-b">
            {/* Left side: Section title */}
            <h3 className="text-lg font-medium flex items-center gap-2">
              <House className="w-5 h-5 text-blue-600" />
              General
            </h3>
            {/* Right side: Action buttons */}
            <div className="flex items-center pb-2 gap-3">
              {/* Scan Button
              <Button
                variant="default"
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                onClick={onScan}
              >
                <ScanLine className="w-4 h-4" />
                Scan
              </Button>*/}

              {/* Upload KYC Form (Corporate only) */}
              {onKYCForm && (
                <Button
                  variant="default"
                  className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                  onClick={onKYCForm}
                >
                  <FileUp className="w-4 h-4" />
                  Upload KYC Form
                </Button>
              )}
            </div>
            </div>
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-2">
                <Label htmlFor="customer_code" className="text-sm">
                  Code <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="customer_code"
                  value={formData.customer_code}
                  onChange={(e) => handleInputChange('customer_code', e.target.value.toUpperCase())}
                  className="uppercase"
                />
              </div>

              <div className="col-span-2 flex flex-col pt-7 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agent"
                    checked={formData.agent == 1}
                    onCheckedChange={(checked) => handleInputChange('agent', checked)}
                  />
                  <Label htmlFor="agent" className="cursor-pointer text-sm">
                    Agent
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="bank"
                    checked={formData.bank == 1}
                    onCheckedChange={(checked) => handleInputChange('bank', checked)}
                  />
                  <Label htmlFor="bank" className="cursor-pointer text-sm">
                    Bank
                  </Label>
                </div>
              </div>

              {
                formData.agent == 1 && (
                  <div className="col-span-2">
                  <Label htmlFor="customer_code" className="text-sm">
                    Agent Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="agent_code"
                    value={formData.agent_code}
                    onChange={(e) => handleInputChange('agent_code', e.target.value.toUpperCase())}
                    className="uppercase"
                  />
                </div>
                )
              }

              <div className="col-span-3">
                <Label htmlFor="tradingType" className="text-sm">Trading Type</Label>
                <Select2
                  id="tradingType"
                  classNamePrefix="select"
                  options={tradingTypeOptions}
                  value={tradingTypeOptions.find(option => option.value === formData.tradingType)}
                  onChange={(option) => handleInputChange('tradingType', option ? option.value : null)}
                  placeholder="SELECT TRADING TYPE"
                  className="uppercase"
                />
              </div>

              <div className="col-span-3">
                <Label htmlFor="masCustomerType" className="text-sm">MAS Customer Type</Label>
                <Select2
                  id="masCustomerType"
                  classNamePrefix="select"
                  options={masCustomerTypeOptions}
                  value={masCustomerTypeOptions.find(option => option.value === formData.masCustomerType)}
                  onChange={(option) => handleInputChange('masCustomerType', option ? option.value : null)}
                  placeholder="SELECT MAS CUSTOMER TYPE"
                  className="uppercase"
                />
              </div>
            </div>
          </Card>

          {/* Company and Company Representative - Side by Side */}
          <div className="grid grid-cols-2 gap-6">
            {/* Company Section */}
            <Card className="p-6 mb-4">
              <h3 className="text-lg font-medium border-b">Company</h3>
              <div className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-sm">
                      Company Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      inputMode="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                      placeholder='ENTER COMPANY NAME'
                      className="uppercase"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="register_no" className="text-sm">Registration No </Label>
                      <Input
                        id="register_no"
                        type="text"
                        inputMode="text"
                        value={formData.register_no}
                        onChange={(e) => handleInputChange('register_no', e.target.value.toUpperCase())}
                        placeholder="ENTER REGISTRATION NO"
                        className="uppercase"
                      />
                    </div>
                    <div>
                      <Label htmlFor="type" className="text-sm">Type <span className="text-red-500">*</span></Label>
                      <Select2
                        id="type"
                        classNamePrefix="select"
                        options={typeOptions}
                        value={typeOptions.find(opt => opt.value === formData.type)}
                        onChange={(selected) => handleInputChange("type", selected ? selected.value : null)}
                        placeholder="SELECT COMPANY TYPE"
                        className="uppercase"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="incorporateDate" className="text-sm">Incorporate Date</Label>
                      <Input
                        id="incorporateDate"
                        type="text"
                        inputMode="numeric"
                        value={formData.incorporateDate}
                        onChange={(e) => handleInputChange('incorporateDate', e.target.value)}
                        placeholder="DD-MM-YYYY"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="mc_license_no" className="text-sm">License</Label>
                      <Input
                        id="mc_license_no"
                        type="text"
                        inputMode="text"
                        value={formData.mc_license_no}
                        onChange={(e) => handleInputChange('mc_license_no', e.target.value.toUpperCase())}
                        placeholder="MC/TRADING LICENSE"
                        className="uppercase"
                      />
                    </div>
                    <div>
                      <Label htmlFor="issuingAuthority" className="text-sm">Issuing Authority</Label>
                      <Input
                        id="issuingAuthority"
                        type="text"
                        inputMode="text"
                        value={formData.issuingAuthority}
                        onChange={(e) => handleInputChange('issuingAuthority', e.target.value.toUpperCase())}
                        placeholder="ENTER ISSUING AUTHORITY"
                        className="uppercase"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="validFrom" className="text-sm">Valid From</Label>
                      <Input
                        id="validFrom"
                        type="text"
                        inputMode="numeric"
                        value={formData.validFrom}
                        onChange={(e) => handleInputChange('validFrom', e.target.value)}
                        placeholder="DD-MM-YYYY"
                      />
                    </div>
                    <div>
                      <Label htmlFor="validTill" className="text-sm">Valid Till</Label>
                      <Input
                        id="validTill"
                        type="text"
                        inputMode="numeric"
                        value={formData.validTill}
                        onChange={(e) => handleInputChange('validTill', e.target.value)}
                        placeholder="DD-MM-YYYY"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="country" className="text-sm">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Select2
                      id="country"
                      classNamePrefix="select"
                      options={countryOptions}
                      value={countryOptions.find(opt => opt.value === Number(formData.country))}
                      onChange={(selected) => handleInputChange("country", selected ? Number(selected.value) : null)}
                      placeholder="SELECT COUNTRY"
                      className="uppercase"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address1" className="text-sm">Address <span className="text-red-500">*</span></Label>
                    <Input
                      id="address1"
                      type="text"
                      inputMode="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value.toUpperCase())}
                      placeholder="ENTER ADDRESS"
                      className="uppercase"
                    />
                  </div>

                  <div>
                    <Input
                      type="text"
                      inputMode="text"
                      value={formData.address_2}
                      onChange={(e) => handleInputChange('address_2', e.target.value.toUpperCase())}
                      placeholder="ENTER ADDRESS 2"
                      className="uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 items-center">
                  <div>
                    <Label htmlFor="postal_code" className="text-sm">
                      Postal Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="postal_code"
                      type="text"
                      inputMode="decimal"
                      value={formData.postal_code}
                      onChange={(e) => handleInputChange('postal_code', e.target.value)}
                      placeholder="ENTER POSTAL CODE"
                    />
                  </div>
                  <div className="col-span-1">
                    <Label htmlFor="unit" className="text-sm">
                      UnitNo <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="unit"
                      type="text"
                      inputMode="text"
                      value={formData.unit}
                      onChange={(e) => handleInputChange('unit', e.target.value)}
                      placeholder="ENTER UNIT NO."
                    />
                  </div>
                  <div className="flex items-center space-x-2 pt-6">
                    <Checkbox
                      id="notApplicableUnit"
                      checked={formData.notApplicableUnit}
                      onCheckedChange={(checked) => handleInputChange('notApplicableUnit', checked)}
                    />
                    <Label htmlFor="notApplicableUnit" className="cursor-pointer text-sm">
                      Not Applicable
                    </Label>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="phone1" className="text-sm">
                      Phone1 <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="phone1"
                      type="tel"
                      inputMode="tel"
                      value={formData.phone1}
                      onChange={(e) => handleInputChange('phone1', e.target.value)}
                      placeholder="ENTER PHONE 1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone2" className="text-sm">Phone2</Label>
                    <Input
                      id="phone2"
                      type="tel"
                      inputMode="tel"
                      value={formData.phone2}
                      onChange={(e) => handleInputChange('phone2', e.target.value)}
                      placeholder="ENTER PHONE 2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fax" className="text-sm">Fax</Label>
                    <Input
                      id="fax"
                      type="tel"
                      inputMode="tel"
                      value={formData.fax}
                      onChange={(e) => handleInputChange('fax', e.target.value)}
                      placeholder="ENTER FAX"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value.toUpperCase())}
                    placeholder="ENTER EMAIL"
                    className="uppercase"
                  />
                </div>

                <div>
                  <Label className="text-sm">Status</Label>
                    <div className="flex items-center space-x-2">
                    <Checkbox
                      id="active"
                      checked={formData.active}
                      onCheckedChange={(checked) => handleInputChange('active', checked)}
                    />
                    <Label htmlFor="active" className="cursor-pointer text-sm">
                      {formData.active ? 'Active' : 'Inactive'}
                    </Label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="remarks" className="text-sm">Remarks</Label>
                  <textarea
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value.toUpperCase())}
                    placeholder="ENTER REMARKS"
                    rows={3}
                    className="w-full px-3 py-2 text-sm border rounded-md uppercase resize-none"
                  />
                </div>
              </div>
            </Card>

            {/* Company Representative Section */}
            <Card className="p-6">
              <h3 className="text-lg font-medium border-b">Company Representative</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repName" className="text-sm">
                      Representative Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repName"
                      type="text"
                      inputMode="text"
                      value={formData.repName}
                      onChange={(e) => handleInputChange('repName', e.target.value.toUpperCase())}
                      placeholder="ENTER REPRESENTATIVE NAME"
                      className="uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repIc" className="text-sm">
                      NRIC/FIN/PASSPORT No. <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repIc"
                      type="text"
                      inputMode="numeric"
                      value={formData.repIc}
                      onChange={(e) => handleInputChange('repIc', e.target.value.toUpperCase())}
                      placeholder="ENTER NRIC/FIN/PASSPORT NO."
                      className="uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repNationality" className="text-sm">
                      Nationality <span className="text-red-500">*</span>
                    </Label>
                    <Select2
                      id="nationality"
                      classNamePrefix="select"
                      options={nationalityOptions}
                      value={nationalityOptions.find(opt => opt.value === Number(formData.repNationality))}
                      onChange={(selected) => handleInputChange("repNationality", selected ? Number(selected.value) : null)}
                      placeholder="SELECT NATIONALITY"
                      className="uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repDob" className="text-sm">DOB</Label>
                    <Input
                      id="repDob"
                      type="text"
                      inputMode="numeric"
                      value={formData.repDob}
                      onChange={(e) => handleInputChange('repDob', e.target.value)}
                      placeholder="DD-MM-YYYY"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                        <Label htmlFor="repIdentifierType" className="text-sm">
                          Identifier Type <span className="text-red-500">*</span>
                        </Label>
                        <Select2
                          id="id_type"
                          classNamePrefix="select"
                          options={identifierOptions}
                          value={identifierOptions.find(opt => opt.value === Number(formData.repIdentifierType))}
                          onChange={(selected) => handleInputChange("repIdentifierType", selected ? Number(selected.value) : null)}
                          placeholder="SELECT IDENTIFIER TYPE"
                          className="uppercase"
                        />
                      </div>
                  <div>
                    <Label htmlFor="repDoe" className="text-sm">DOE</Label>
                    <Input
                      id="repDoe"
                      type="text"
                      inputMode="numeric"
                      value={formData.repDoe || ""}
                      onChange={(e) => handleInputChange('repDoe', e.target.value)}
                      placeholder="DD-MM-YYYY"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repPosition" className="text-sm">
                      Position <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repPosition"
                      type="text"
                      inputMode="text"
                      value={formData.repPosition}
                      onChange={(e) => handleInputChange('repPosition', e.target.value.toUpperCase())}
                      placeholder="ENTER POSITION"
                      className="uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repCountry" className="text-sm">Country <span className="text-red-500">*</span></Label>
                    <Select2
                      id="repCountry"
                      classNamePrefix="select"
                      options={countryOptions}
                      value={countryOptions.find(opt => opt.value === Number(formData.repCountry))}
                      onChange={(selected) => handleInputChange("repCountry", selected ? Number(selected.value) : null)}
                      placeholder="SELECT COUNTRY"
                      className="uppercase"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="repAddress1" className="text-sm">Address</Label>
                  <Input
                    id="repAddress1"
                    type="text"
                    inputMode="text"
                    value={formData.repAddress1}
                    onChange={(e) => handleInputChange('repAddress1', e.target.value.toUpperCase())}
                    placeholder="ENTER ADDRESS 1"
                    className="uppercase"
                  />
                </div>

                <div>
                  <Input
                    type="text"
                    inputMode="text"
                    value={formData.repAddress2}
                    onChange={(e) => handleInputChange('repAddress2', e.target.value.toUpperCase())}
                    placeholder="ENTER ADDRESS 2"
                    className="uppercase"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className="col-span-1">
                    <Label htmlFor="repPostalCode" className="text-sm">Postal Code</Label>
                    <Input
                      id="repPostalCode"
                      type="text"
                      inputMode="decimal"
                      value={formData.repPostalCode}
                      onChange={(e) => handleInputChange('repPostalCode', e.target.value)}
                      placeholder="ENTER POSTAL CODE"
                    />
                  </div>
                  <div className="col-span-1">
                    <Label htmlFor="repUnitNo" className="text-sm">
                      UnitNo
                    </Label>
                    <Input
                      id="repUnitNo"
                      type="text"
                      inputMode="numeric"
                      value={formData.repUnitNo}
                      onChange={(e) => handleInputChange('repUnitNo', e.target.value)}
                      placeholder="ENTER UNIT NO."
                    />
                  </div>
                  <div className="flex items-center space-x-2 pt-6">
                    <Checkbox
                      id="repNotApplicable"
                      checked={formData.repNotApplicable}
                      onCheckedChange={(checked) => handleInputChange('repNotApplicable', checked)}
                    />
                    <Label htmlFor="repNotApplicable" className="cursor-pointer text-sm">
                      Not Applicable
                    </Label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repPhoneNumber" className="text-sm">
                      Phone Number <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repPhoneNumber"
                      type="text"
                      inputMode="numeric"
                      value={formData.repPhoneNumber}
                      onChange={(e) => handleInputChange('repPhoneNumber', e.target.value)}
                      placeholder="ENTER PHONE NUMBER"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repFax" className="text-sm">Fax</Label>
                    <Input
                      id="repFax"
                      type="text"
                      inputMode="numeric"
                      value={formData.repFax}
                      onChange={(e) => handleInputChange('repFax', e.target.value)}
                      placeholder="ENTER FAX"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="repEmail" className="text-sm">Email</Label>
                  <Input
                    id="repEmail"
                    type="text"
                    inputMode="email"
                    value={formData.repEmail}
                    onChange={(e) => handleInputChange('repEmail', e.target.value.toUpperCase())}
                    placeholder="ENTER EMAIL"
                    className="mt-1.5 uppercase"
                  />
                </div>

                {/* File Uploads */}
                <div>
                  <Label className="text-sm mb-1.5 block">ACRA Copy</Label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" className="flex-1" asChild>
                      <label htmlFor="acraCopyFile" className="cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                        <input
                          id="acraCopyFile"
                          type="file"
                          accept=".pdf,.png,.jpg"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleDocumentUpload('acraCopyFile', file);
                          }}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 5MB
                  </p>
                  {documents.acraCopyFile && (
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.acraCopyFile)}>{documents.acraCopyFile.name}</a></p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument('acraCopyFile')}
                        className="text-red-600 hover:text-red-700 h-auto p-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div>
                  <Label className="text-sm mb-1.5 block">Company Memorandum</Label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" className="flex-1" asChild>
                      <label htmlFor="companyMemorandumFile" className="cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                        <input
                          id="companyMemorandumFile"
                          type="file"
                          accept=".pdf,.png,.jpg"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleDocumentUpload('companyMemorandumFile', file);
                          }}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 5MB
                  </p>
                  {documents.companyMemorandumFile && (
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.companyMemorandumFile)}>{documents.companyMemorandumFile.name}</a></p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument('companyMemorandumFile')}
                        className="text-red-600 hover:text-red-700 h-auto p-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div>
                  <Label className="text-sm mb-1.5 block">License Copy</Label>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" className="flex-1" asChild>
                      <label htmlFor="licenseCopyFile" className="cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                        <input
                          id="licenseCopyFile"
                          type="file"
                          accept=".pdf,.png,.jpg"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleDocumentUpload('licenseCopyFile', file);
                          }}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 5MB
                  </p>
                  {documents.licenseCopyFile && (
                    <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(documents.licenseCopyFile)}>{documents.licenseCopyFile.name}</a></p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDocument('licenseCopyFile')}
                        className="text-red-600 hover:text-red-700 h-auto p-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Company Contact Section */}
        <Card className="p-6 mb-4">
          <h3 className="text-lg font-medium border-b pb-3 ">Company Contact <div className="flex items-center space-x-2 pt-6">
                <Checkbox
                  id="contact_as_rep"
                  checked={formData.contact_as_rep == 1}
                  onCheckedChange={(checked) => handleInputChange('contact_as_rep', checked)}
                />
                <Label htmlFor="contact_as_rep" className="cursor-pointer text-sm">
                  Same as Company Representative 
                </Label>
              </div></h3>
              {
                !formData.contact_as_rep && (
                  <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactName" className="text-sm">
                  Contact Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactName"
                  type="text"
                  inputMode="text"
                  value={formData.contactName}
                  onChange={(e) => handleInputChange('contactName', e.target.value.toUpperCase())}
                  placeholder='ENTER CONTACT NAME'
                  className="uppercase"
                />
              </div>
              <div>
                <Label htmlFor="contactIc" className="text-sm">
                  NRIC/FIN/PASSPORT No. <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactIc"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactIc}
                  onChange={(e) => handleInputChange('contactIc', e.target.value.toUpperCase())}
                  placeholder='ENTER NRIC/FIN/PASSPORT NO.'
                  className="uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactNationality" className="text-sm">
                  Nationality <span className="text-red-500">*</span>
                </Label>
                <Select2
                  id="contactNationality"
                  classNamePrefix="select"
                  options={nationalityOptions}
                  value={nationalityOptions.find(opt => opt.value === Number(formData.contactNationality))}
                  onChange={(selected) => handleInputChange("contactNationality", selected ? Number(selected.value) : null)}
                  placeholder="SELECT NATIONALITY"
                  className="uppercase"
                />
              </div>
              <div>
                <Label htmlFor="contactDob" className="text-sm">DOB</Label>
                <Input
                  id="contactDob"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactDob}
                  onChange={(e) => handleInputChange('contactDob', e.target.value)}
                  placeholder="DD-MM-YYYY"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                    <Label htmlFor="contactIdentifierType" className="text-sm">
                      Identifier Type <span className="text-red-500">*</span>
                    </Label>
                     <Select2
                      id="contactIdentifierType"
                      classNamePrefix="select"
                      options={identifierOptions}
                      value={identifierOptions.find(opt => opt.value === Number(formData.contactIdentifierType))}
                      onChange={(selected) => handleInputChange("contactIdentifierType", selected ? Number(selected.value) : null)}
                      placeholder="SELECT IDENTIFIER TYPE"
                      className="uppercase"
                    />
                  </div>
              <div>
                <Label htmlFor="contactDoe" className="text-sm">DOE</Label>
                <Input
                  id="contactDoe"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactDoe || ""}
                  onChange={(e) => handleInputChange('contactDoe', e.target.value)}
                  placeholder="DD-MM-YYYY"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactPosition" className="text-sm">
                  Position <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactPosition"
                  type="text"
                  inputMode="text"
                  value={formData.contactPosition}
                  onChange={(e) => handleInputChange('contactPosition', e.target.value.toUpperCase())}
                  placeholder="ENTER POSITION"
                  className="uppercase"
                />
              </div>
              <div>
                <Label htmlFor="contactCountry" className="text-sm">Country <span className="text-red-500">*</span></Label>
                <Select2
                  id="contactCountry"
                  classNamePrefix="select"
                  options={countryOptions}
                  value={countryOptions.find(opt => opt.value === Number(formData.contactCountry))}
                  onChange={(selected) => handleInputChange("contactCountry", selected ? Number(selected.value) : null)}
                  placeholder="SELECT COUNTRY"
                  className="uppercase"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactAddress1" className="text-sm">Address</Label>
              <Input
                id="contactAddress1"
                type="text"
                inputMode="text"
                value={formData.contactAddress1}
                onChange={(e) => handleInputChange('contactAddress1', e.target.value.toUpperCase())}
                placeholder="ENTER ADDRESS 1"
                className="uppercase"
              />
            </div>

            <div>
              <Input
                type="text"
                inputMode="text"
                value={formData.contactAddress2}
                onChange={(e) => handleInputChange('contactAddress2', e.target.value.toUpperCase())}
                placeholder="ENTER ADDRESS 2"
                className="uppercase"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 items-center">
              <div className="col-span-1">
                <Label htmlFor="contactPostalCode" className="text-sm">Postal Code</Label>
                <Input
                  id="contactPostalCode"
                  type="text"
                  inputMode="decimal"
                  value={formData.contactPostalCode}
                  onChange={(e) => handleInputChange('contactPostalCode', e.target.value)}
                  placeholder="ENTER POSTAL CODE"
                  className="uppercase"
                />
              </div>
              <div className="col-span-1">
                <Label htmlFor="contactUnitNo" className="text-sm">
                  UnitNo
                </Label>
                <Input
                  id="contactUnitNo"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactUnitNo}
                  onChange={(e) => handleInputChange('contactUnitNo', e.target.value)}
                  placeholder="ENTER UNIT NO."
                />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Checkbox
                  id="contactNotApplicable"
                  checked={formData.contactNotApplicable}
                  onCheckedChange={(checked) => handleInputChange('contactNotApplicable', checked)}
                />
                <Label htmlFor="contactNotApplicable" className="cursor-pointer text-sm">
                  Not Applicable
                </Label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactPhoneNumber" className="text-sm">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contactPhoneNumber"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactPhoneNumber}
                  onChange={(e) => handleInputChange('contactPhoneNumber', e.target.value)}
                  placeholder="ENTER PHONE NUMBER"
                />
              </div>
              <div>
                <Label htmlFor="contactFax" className="text-sm">Fax</Label>
                <Input
                  id="contactFax"
                  type="text"
                  inputMode="numeric"
                  value={formData.contactFax}
                  onChange={(e) => handleInputChange('contactFax', e.target.value)}
                  placeholder="ENTER FAX"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactEmail" className="text-sm">Email</Label>
              <Input
                id="contactEmail"
                type="text"
                inputMode="email"
                value={formData.contactEmail}
                onChange={(e) => handleInputChange('contactEmail', e.target.value.toUpperCase())}
                placeholder="ENTER EMAIL"
                className="uppercase"
              />
            </div>
          </div>
                )
              }
        </Card>

        {/* Referral Section */}
          <Card className="p-6 mb-4">
            <h3 className="text-lg font-medium pb-3 border-b flex items-center gap-2">
              <User2 className="w-5 h-5 text-blue-600" />
              Referral
            </h3>
            <div>
                <div>
                  <Label htmlFor="refType" className="text-sm">Refferal Type</Label>
                  <Select2
                    id="refType"
                    className="mt-1.5 uppercase"
                    classNamePrefix="select"
                    options={referralTypeOptions}
                    value={referralTypeOptions.find(opt => opt.value === formData.refType)}
                    onChange={(selected: any) => {
                      // selected is an option object
                      handleInputChange('refType', selected ? selected.value : '');
                    }}
                    placeholder="SELECT REFERRAL TYPE"
                  />
                </div>
            </div>


            {
              formData.refType == 'POINT_MARGIN'  ? (
                <div className="grid grid-cols-2 gap-6">
                  <div>
                      <Label htmlFor="refMargin" className="text-sm">Referral Margin</Label>
                      <Input
                        id="refMargin"
                        type="text"
                        inputMode="decimal"
                        value={formData.refMargin}
                        onChange={(e) => handleInputChange('refMargin', e.target.value.toUpperCase())}
                        placeholder="ENTER MARGIN"
                        className="uppercase"
                        disabled={formData.refType == ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="refPoint" className="text-sm">Referral Point</Label>
                      <Input
                        id="refPoint"
                        type="text"
                        inputMode="decimal"
                        onChange={(e) => handleInputChange('refPoint', e.target.value.toUpperCase())}
                        value={formData.refPoint}
                        placeholder="ENTER POINT"
                        className="uppercase"
                        disabled={formData.refType == ''}
                      />
                    </div>
                </div>
              ) : (
                    <div>
                      <Label htmlFor="refPerTransaction" className="text-sm">Referral Value</Label>
                      <Input
                        id="refPerTransaction"
                        type="text"
                        inputMode="decimal"
                        onChange={(e) => handleInputChange('refPerTransaction', e.target.value.toUpperCase())}
                        value={formData.refPerTransaction}
                        placeholder="ENTER VALUE"
                        className="uppercase"
                        disabled={formData.refType == ''}
                      />
                    </div>
              )
            }

          </Card>

        {/* Documents Upload */}
        <DocumentUploadComponents />

        {/* BENEFICIARIES TAB */}
        <div className="space-y-6">
          {editState && (
            <>
              {/* Add/Edit Beneficiary Form */}
              {isAddingBene && (
                <Card className="p-6 border-2 border-blue-200 bg-blue-50/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">
                      {editingBeneId ? 'Edit Beneficiary' : 'Add New Beneficiary'}
                    </h3>
                    <Button variant="ghost" size="sm" onClick={handleCancelBeneForm}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bene-name" className="text-sm">
                          Beneficiary Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-name"
                          type="text"
                          inputMode="text"
                          value={beneFormData.name}
                          onChange={(e) => handleBeneInputChange('name', e.target.value.toUpperCase())}
                          placeholder="ENTER NAME"
                          className="uppercase"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bene-mobile_no" className="text-sm">
                          Mobile Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-mobile_no"
                          type="tel"
                          inputMode="tel"
                          value={beneFormData.mobile_no}
                          onChange={(e) => handleBeneInputChange('mobile_no', e.target.value)}
                          placeholder="ENTER MOBILE NUMBER"
                          className="uppercase"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4 items-center">
                        <div className="col-span-2">
                          <Label htmlFor="bene-address" className="text-sm">Address</Label>
                          <Input
                            id="bene-address"
                            type="text"
                            inputMode="text"
                            value={beneFormData.address}
                            onChange={(e) => handleBeneInputChange('address', e.target.value.toUpperCase())}
                            placeholder="ENTER ADDRESS"
                            className="uppercase"
                          />
                        </div>
                        <div className="col-span-1">
                          <Label htmlFor="bene-postalCode" className="text-sm">Postal Code</Label>
                          <Input
                            id="bene-postalCode"
                            type="text"
                            inputMode="decimal"
                            value={beneFormData.postalCode}
                            onChange={(e) => handleBeneInputChange('postalCode', e.target.value)}
                            placeholder="ENTER POSTAL CODE"
                            className="uppercase"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bene-relationship" className="text-sm">
                          Relationship <span className="text-red-500">*</span>
                        </Label>
                        <Select2
                            id="bene-relationship"
                            classNamePrefix="select"
                            options={relationshipOptions}
                            value={relationshipOptions.find(opt => opt.value === beneFormData.relationship)}
                            onChange={(selected) => handleBeneInputChange("relationship", selected?.value)}
                            placeholder="SELECT RELATION"
                            className="uppercase"
                          />
                      </div>

                      <div>
                        <Label htmlFor="bene-screeningType" className="text-sm">
                          Screening Type <span className="text-red-500">*</span>
                        </Label>
                        <Select2
                            id="bene-screeningType"
                            classNamePrefix="select"
                            options={screeningTypeOptions}
                            value={screeningTypeOptions.find(opt => opt.value === beneFormData.screeningType)}
                            onChange={(selected) => handleBeneInputChange("screeningType", selected?.value)}
                            placeholder="SELECT SCREENING TYPE"
                            className="uppercase"
                          />
                      </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bene-swiftCode" className="text-sm">Swift Code</Label>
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
                              handleBeneInputChange('swiftCode', selected ? selected.data?.id : '');
                              handleBeneInputChange('bankName', selected?.data?.bank_name || '');
                              handleBeneInputChange('bankBranch', selected?.data?.bank_branch || '');

                              //Below part is autro select country
                              if (selected?.data?.country_id && !selectedCountryOption) {
                                const found = countryOptions.find(
                                  (c) => Number(c.value) === Number(selected.data.country_id)
                                );

                                if (found) {
                                  setSelectedCountryOption(found);
                                  handleBeneInputChange('country', found.value);
                                }
                              }
                                                          
                            }}
                          />
                      </div>
                      <div>
                        <Label htmlFor="bene-bankAccountNumber" className="text-sm">
                          Bank Account Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-bankAccountNumber"
                          type="text"
                          inputMode="numeric"
                          value={beneFormData.bankAccountNumber}
                          onChange={(e) => handleBeneInputChange('bankAccountNumber', e.target.value)}
                          placeholder="ACCOUNT NO"
                          className="uppercase"
                        />
                      </div>
                      </div>
                      <div>
                        <Label htmlFor="bene-bankName" className="text-sm">
                          Bank Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-bankName"
                          type="text"
                          inputMode="text"
                          value={beneFormData.bankName}
                          onChange={(e) => handleBeneInputChange('bankName', e.target.value.toLocaleUpperCase())}
                          placeholder="BANK NAME"
                          className="uppercase"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bene-bankBranch" className="text-sm">
                          Bank Branch Address <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-bankBranch"
                          className="uppercase"
                          type="text"
                          inputMode="text"
                          value={beneFormData.bankBranch}
                          onChange={(e) => handleBeneInputChange('bankBranch', e.target.value.toLocaleUpperCase())}
                          placeholder="Bank Branch"
                        />
                        </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                        <Label htmlFor="bene-country" className="text-sm">
                          Country <span className="text-red-500">*</span>
                        </Label>
                        <Select2
                          id="bene_country"
                          className="uppercase"
                          classNamePrefix="select"
                          options={countryOptions}
                          placeholder="Select Country"
                          value={selectedCountryOption}
                          onChange={(selected) => {
                            setSelectedCountryOption(selected || null);
                            handleBeneInputChange('country', selected ? selected.value : '');
                          }}
                        />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* <div>
                        <Label htmlFor="bene-sourceOfFund" className="text-sm">
                          Source of Funds
                        </Label>
                        <Select
                          value={beneFormData.sourceOfFund.toUpperCase()}
                          onValueChange={(value) => handleBeneInputChange('sourceOfFund', value.toUpperCase())}
                        >
                          <SelectTrigger className="mt-1.5 uppercase">
                            <SelectValue placeholder="SELECT SOURCE OF FUNDS" />
                          </SelectTrigger>
                          <SelectContent className="uppercase">
                            <SelectItem value="COMPANY FUNDS">COMPANY FUNDS</SelectItem>
                            <SelectItem value="INVESTMENTS">INVESTMENTS</SelectItem>
                            <SelectItem value="LOAN">LOAN</SelectItem>
                            <SelectItem value="PROPERTY">PROPERTY</SelectItem>
                            <SelectItem value="SAVINGS">SAVINGS</SelectItem>
                            <SelectItem value="SALARY">SALARY</SelectItem>
                            <SelectItem value="PERSONAL FUNDS">PERSONAL FUNDS</SelectItem>
                            <SelectItem value="OTHERS">OTHERS</SelectItem>
                          </SelectContent>
                        </Select>
                      </div> */}
                    </div>

                    {/* Documents */}
                    <RoleView roleToView={["Superadmin", "Manager"]} userRole={state?.user?.role}>
                      <div>
                        <Label className="text-sm font-medium block">
                          Documents
                        </Label>
                        <div className="relative">
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            multiple
                            onChange={(e) => {
                              const files = Array.from(e.target.files || []);
                              files.forEach(file => handleDocumentUpload('beneDocs', file));
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="border-2 border-dashed rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-gray-400" />
                              <div>
                                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                                <p className="text-xs text-gray-400">PDF, PNG, JPG (max. 5MB per file)</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        {beneFormData?.documents.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {beneFormData.documents.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <p className="text-sm font-medium text-green-600"><a href="#" onClick={() => handleViewDocument(file)}>{file.name}</a></p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveDocument('beneDocs', index)}
                                  className="text-red-600 hover:text-red-700 h-auto p-1"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </RoleView>
                  </div>
                  <div className="flex justify-end gap-3 mt-4 pt-4 border-t">
                    <Button variant="outline" onClick={handleCancelBeneForm}
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
                      Cancel
                    </Button>
                    <Button onClick={handleSaveBene} 
                      className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                      <Save className="w-4 h-4 mr-2" />
                      {editingBeneId ? 'Update' : 'Save'} Beneficiary
                    </Button>
                  </div>
                </Card>
              )}

              {/* Beneficiary List */}
              <Card>
                <div className="p-4 border-b flex items-center justify-between">
                  <h3 className="font-medium">Beneficiary List</h3>
                  <Button
                    onClick={handleAddBene}
                    size="sm"
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    disabled={isAddingBene}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Beneficiary
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-table-header z-10">
                      <TableRow>
                        <TableHead className="w-12">S.No</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Relationship</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Shift Code</TableHead>
                        <TableHead>Bank</TableHead>
                        <TableHead>Account No</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead className="text-center w-32">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {beneficiaries.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                            No beneficiaries added yet
                          </TableCell>
                        </TableRow>
                      ) : (
                        beneficiaries.map((bene, index) => (
                          <TableRow key={bene.id} className="hover:bg-gray-50">
                            <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                            <TableCell className="font-medium">{bene.name}</TableCell>
                            <TableCell>
                              {relationshipOptions.find(opt => Number(opt.value) === Number(bene.relationship))?.label || bene.relationship}
                            </TableCell>
                            <TableCell>{bene.mobile_no}</TableCell>
                            <TableCell className="font-mono text-sm">
                              {swiftCodeOptions.find(opt => Number(opt.value) === Number(bene.swiftCode))?.code || '-'}
                            </TableCell>
                            <TableCell>{bene.bankName}</TableCell>
                            <TableCell className="font-mono text-sm">{bene.bankAccountNumber}</TableCell>
                            <TableCell>
                              {countryOptions.find(opt => Number(opt.value) === Number(bene.country))?.label || bene.country}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleEditBene(bene)}
                                >
                                  <Edit2 className="w-4 h-4 text-blue-600" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleDeleteBene(bene.id)}
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 px-8 py-6 border-t mb-4">
          <Button onClick={handleSave} 
            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
            Save
          </Button>
          <Button onClick={onClose} variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
            Close
          </Button>
        </div>
      </div>

      {/* Preview Docs */}
        {docPreview.visible && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60" onClick={() => setDocPreview({visible: false, url: "", isPdf: false})} />
            <Card className="relative z-10 w-full max-w-5xl max-h-[85vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Upload Documents</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDocPreview({visible: false, url: "", isPdf: false})}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            <div className="space-y-6">
                {
                  docPreview.isPdf && (<PDFViewer src={docPreview.url}/>)
                }

                {
                  !docPreview.isPdf && (<ImageComponent src={docPreview.url}/>)
                }
            </div>
            </Card>
        </div>
    )}
    </div>
  );
}