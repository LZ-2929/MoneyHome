import React, { useState, useEffect } from 'react';
import { X, Plus, Edit2, Trash2, Save, User, Users, Upload, Briefcase, ScanLine, Camera, FileText, User2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'sonner';
import cashCustomerService from '@/services/cashCustomerService';
import ImageComponent from '../ui/image';
import PDFViewer from '../ui/pdf-view';
import categoryService from '@/services/categoryServices';
import Select2 from 'react-select';
import AsyncSelect from 'react-select/async';
import { apiService } from '@/services/api';
import { RoleView } from '@/components/RoleView'
import { useGlobal } from '@/hooks/useGlobal';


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
  screeningType: number;
  documents: (File | { name: string; isExisting: true })[];
}

interface CustomerDetailsViewProps {
  customer: any;
  editState: boolean;
  documentOnly: boolean;
  onClose: () => void;
  uploadedFiles: File[];
  onUpload: (file: File) => void;
  onUploadDialog: () => void; 
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
}

// Define a type for category options
interface CategoryOption {
  value: number;
  label: string;
  code: string;
}

export function CustomerDetailsView({ customer,editState, onClose, uploadedFiles, onUpload, onUploadDialog, onSave, onDelete, documentOnly }: CustomerDetailsViewProps) {

  const { state } = useGlobal();
  // Personal Details options
  const [nationalityOptions, setNationalityOptions] = useState<CategoryOption[]>([]);
  const [identifierOptions, setIdentifierOptions] = useState<CategoryOption[]>([]);
  const [countryOptions, setCountryOptions] = useState<CategoryOption[]>([]);

  // Employment Details options
  const [employmentOptions, setEmploymentOptions] = useState<CategoryOption[]>([]);
  const [sourceOfIncomeOptions, setSourceOfIncomeOptions] = useState<CategoryOption[]>([]);

  // Beneficiary Details options
  const [relationshipOptions, setRelationshipOptions] = useState<CategoryOption[]>([]);
  const [bankOptions, setBankOptions] = useState<CategoryOption[]>([]);
  const [swiftCodeOptions, setSwiftCodeOptions] = useState<CategoryOption[]>([]);

  useEffect(() => {
    loadCategoryOptions('NATIONALITY', setNationalityOptions);
    loadCategoryOptions('IDENTIFIER', setIdentifierOptions);
    loadCategoryOptions('COUNTRY', setCountryOptions);
    loadCategoryOptions('EMPLOYMENT', setEmploymentOptions);
    loadCategoryOptions('SOURCE OF INCOME', setSourceOfIncomeOptions);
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

  const screeningTypeOptions = [
    { value: 0, label: "INDIVIDUAL" },
    { value: 1, label: "CORPORATE" },
  ];

  const screeningTypeLabels: Record<number, string> = {
    0: "INDIVIDUAL",
    1: "CORPORATE",
  };

  const MASTypeOptions = [
  { value: 0, label: "LOCAL INDIVIDUAL" }, 
  { value: 1, label: "OVERSEAS INDIVIDUAL" },
  ];

  const referralTypeOptions = [
    { value: '', label: 'SELECT REFERRAL TYPE' },
    { value: 'POINT_MARGIN', label: 'Point/Margin (%)' },
    { value: 'FIXED_AMOUNT', label: 'Fixed Amount Per Transaction' },
  ];

  {/* CUSTOMER DETAILS*/}
  const [isAddingBene, setIsAddingBene] = useState(false);
  const [editingBeneId, setEditingBeneId] = useState<number | null>(null);
  const [docPreview, setDocPreview] = useState<{ visible: boolean; url: string | undefined, isPdf: boolean }>({visible: false, url: undefined, isPdf: false});
  
  const [formData, setFormData] = useState({
    id: customer.id || '',
    customer_code: customer.customer_code || 'CASH',
    ic: customer.ic || '',
    name: customer.name || '',
    dob: customer.dob || '',
    nationality: customer.nationality || '',
    id_type: customer.id_type || '',
    doe: customer.doe || '',
    country: customer.country || '',
    address: customer.address || '',
    address_2: customer.address_2 || '',
    postal_code: customer.postal_code || '',
    unit: customer.unit || '',
    telephone_no: customer.telephone_no || '',
    mobile_no: customer.mobile_no || '',
    MASType: customer.MASType || 0,
    pendingRemarks: customer.pendingRemarks || '',
    employmentType: customer.employmentType || '',
    sourceOfIncome: customer.sourceOfIncome || '',
    occupation: customer.occupation || '',
    monthlyIncome: customer.monthlyIncome || '0.00',
    companyName: customer.companyName || '',
    creditLimit: customer.creditLimit || '0.00',
    employmentAddress: customer.employmentAddress || '',
    active: customer.active ?? true,
    refPoint: customer.refPoint || '0.00',
    refMargin: customer.refMargin || '0.00',
    refPerTransaction: customer.refPerTransaction || '0.00',
    refType: customer.refType || '',
    // nricFront: customer.nricFront ?? null,
    // nricBack: customer.nricBack ?? null,
    // customerPhoto: customer.customerPhoto ?? null,
    // momDocument: customer.momDocument ?? null,
    // addressProof: customer.addressProof ?? null,
    // additionalDocs: customer.additionalDocs ?? null,
  });

  const [beneFormData, setBeneFormData] = useState<Beneficiary>({
    id:null, // optional until saved
    cash_customer_id: formData.id, // link to parent customer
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

  const [documents, setDocuments] = useState({
    nricFront: null as File | { name: string; isExisting: true } | null,
    nricBack: null as File | { name: string; isExisting: true }| null,
    customerPhoto: null as File | { name: string; isExisting: true } | null,
    momDocument: null as File | { name: string; isExisting: true } | null,
    addressProof: null as File | { name: string; isExisting: true } | null,
    additionalDocs: [] as (File | { name: string; isExisting: true })[],
  });

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  useEffect(() => {
    if (customer?.id) {
      cashCustomerService.getById(customer.id).then((customerData) => {
        const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, refType, ...payload } = customerData;
        setFormData({refType: refType ?? '', ...payload});
        setBeneficiaries(customerData.beneficiaries || []);

        setDocuments((prev) => ({
          ...prev,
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

  const validateCustomer = (data: any) => {
    const errors: string[] = [];
    const country = (data.country ?? "").toString().trim();
    const IdentifierType = (formData.id_type ?? "").toString().trim();
    const nationality = (data.nationality ?? "").toString().trim();
    const exemptTypes = [  "13527", "13526","13528", "13521", "13520"];

    if (!data.name.trim()) errors.push("Name is required");
    if (!data.ic.trim()) errors.push("NRIC No. is required");
    if (!data.dob.trim()) errors.push("Date of Birth is required");
    if (!IdentifierType) {errors.push("Identifier Type is required");}
    if (!nationality) {errors.push("Nationality is required");}
    if (!exemptTypes.includes(IdentifierType) && !(data.doe ?? "").trim()) {
      errors.push("Date of Expiry is required for this ID type");
    }
    if (!country) {errors.push("Country is required");}
    if (!data.postal_code.trim()) errors.push("Postal Code is required");
    if (!data.address.trim()) errors.push("Address is required");

    if (!data.mobile_no.trim()) errors.push("Mobile number is required");

    return errors;
  };

  const validateBeneficiary = (bene: any) => {
    const errors: string[] = [];
    const bankName = (bene.bankName ?? "").toString().trim();
    const country = (bene.country ?? "").toString().trim();

    if (!bene.name.trim()) errors.push("Beneficiary Name is required");
    if (!country) {errors.push("Beneficiary Country is required");}
    if (!bankName) {errors.push("Bank Name is required");}
    if (!bene.bankBranch.trim()) errors.push("Bank Branch is required");
    if (!bene.bankAccountNumber.trim()) errors.push("Bank Account Number is required");
    if (bene.screeningType === null || bene.screeningType === undefined) {errors.push("Screening Type is required");}

    return errors;
  };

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

  const handleSavePersonalDetails = async () => {
    const customerErrors = validateCustomer(formData);
    if (customerErrors.length > 0) {
      customerErrors.forEach(err => toast.error(err, {position: "top-center"}));
      return;
    }

    const beneErrors = beneficiaries.flatMap(validateBeneficiary);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err, {position: "top-center"}));
      return;
    }

    try {
      const payload = { ...formData, beneficiaries};
      const form = new FormData();
      Object.keys(payload).forEach(key => {
        if(key == 'active') {
          form.append(key, payload[key] ? 1 : 0);
        }
        else if (key == 'beneficiaries') {
          payload[key].forEach((item, index) => {
              Object.keys(item).forEach(key => {
                  form.append(`beneficiaries[${index}][${key}]`, item[key]);
              });
          });
        }
        else {
          form.append(key, payload[key]);
        }
      });

      // Append single files
      const singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof'];
      singleFiles.forEach((key) => {
        const file = documents[key];
        if (file && !file.isExisting) form.append(key, file); // binary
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
        await cashCustomerService.update(formData.id, form);
      } else {
        await cashCustomerService.create(form);
      }
      toast.success("Cash customer saved successfully");
      onSave(payload);
      onClose();
    } catch (e) {
      toast.error("Failed to save cash customer", {position: "top-center"})
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this customer?")) {
      await cashCustomerService.delete(formData.id);
      toast.success("Cash customer deleted");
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
      id:null, // optional until saved
      cash_customer_id: formData.id, // link to parent customer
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
      id:bene.id, // optional until saved
      cash_customer_id: formData.id, // link to parent customer
      name: bene.name,
      mobile_no: bene.mobile_no,
      country: bene.country,
      address: bene.address,
      postalCode: bene.postalCode,
      bankName: bene.bankName,
      swiftCode: bene.swiftCode,
      bankBranch: bene.bankBranch,
      bankAccountNumber: bene.bankAccountNumber,
      relationship: bene.relationship,
      sourceOfFund: bene.sourceOfFund,
      screeningType: bene.screeningType,
      documents: bene.documents
    });
  };

  const handleSaveBene = async () => {
    const beneErrors = validateBeneficiary(beneFormData);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err, {position: "top-center"}));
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
      const customerData = await cashCustomerService.saveBeneficiary(formData.id, form);
      const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, ...payload } = customerData;
      setFormData(payload);
      setBeneficiaries(customerData.beneficiaries || []);
      toast.success(editingBeneId ? "Beneficiary updated successfully" : "Beneficiary added successfully");
    } catch (e) {
      toast.error("Failed to save beneficiary", {position: "top-center"})
    }
    setIsAddingBene(false);
    setEditingBeneId(null);
  };


  const handleDeleteBene = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      try {
        const customerData = await cashCustomerService.deleteBeneficiary(formData.id, id);
        const { nricFront, nricBack, customerPhoto, momDocument, addressProof, additionalDocs, ...payload } = customerData;
        setFormData(payload);
        setBeneficiaries(customerData.beneficiaries || []);

        toast.success("Beneficiary deleted successfully");
      } catch (e) {
        toast.error("Failed to delete beneficiary", {position: "top-center"})
      }
    }
  };

  const handleCancelBeneForm = () => {
    setIsAddingBene(false);
    setEditingBeneId(null);
    setBeneFormData({
      id:null, // optional until saved
      cash_customer_id: formData.id, // link to parent customer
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

  const handleDocumentUpload = (documentType: string, file: File) => {
      if(documentType === 'beneDocs') {
        setBeneFormData(prev => ({
          ...prev,
          documents: [...prev.documents, file],
        }));
      }
      else if (documentType === 'additionalDocs') {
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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size must be less than 2MB", {position: "top-center"})
        return;
      }
      toast.success(`File "${file.name}" uploaded`);
    }
  };

  const DocumentUploadComponents = () => {
    return (
          <Card className="p-6">
            <h3 className="text-lg font-medium border-b flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-600" />
              Upload Documents
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {/* NRIC Front */}
              <div>
                <Label className="text-sm font-medium block">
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
                <Label className="text-sm font-medium block">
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
                <Label className="text-sm font-medium block">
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
                <Label className="text-sm font-medium block">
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
                <Label className="text-sm font-medium block">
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
                <Label className="text-sm font-medium block">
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

  return documentOnly ? (
  <div className="px-6 py-4">
        <Card className="p-3">
          <DocumentUploadComponents />
          {/* Save Button */}
          <div className="flex items-center justify-end gap-3 p-6 border-t">
              <Button onClick={handleSavePersonalDetails} 
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button onClick={onClose} variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
                Close
              </Button>
          </div>
        </Card>
  </div>
    
  ) : (
    <div className="px-6 py-4">
        <Card className="p-3">
          {/* Right side: Action buttons */}
          <div className="flex items-center gap-3">
            {/* Scan Button 
            <Button
              variant="default"
              className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              onClick={onScan}
            >
              <ScanLine className="w-4 h-4" />
              Scan
            </Button> */}
          </div>
          <div className="space-y-6 max-w-6xl">
            {/* Main Customer Information - Two Column Layout */}
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column */}
              <Card className="p-3">
                <div className="space-y-4">
                  <h3 className="text-lg border-b font-medium flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Personal Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="customer_code" className="text-sm">Customer Code</Label>
                    <Input
                      id="customer_code"
                      type="text"
                      inputMode="text"
                      value={formData.customer_code}
                      onChange={(e) => handleInputChange('customer_code', e.target.value.toUpperCase())}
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
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm">Name <span className="text-red-500">*</span></Label>
                    <Input
                      id="name"
                      type="text"
                      inputMode="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                      placeholder="ENTER NAME"
                      className="uppercase"
                    />
                  </div>

                  <div>
                    <Label htmlFor="ic" className="text-sm">NRIC/FIN/PASSPORT No. <span className="text-red-500">*</span></Label>
                    <Input
                      id="ic"
                      type="text"
                      inputMode="text"
                      value={formData.ic}
                      onChange={(e) => handleInputChange('ic', e.target.value.toUpperCase())}
                      placeholder="ENTER NRIC/FIN/PASSPORT No."
                      className="uppercase"
                    />
                  </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dob" className="text-sm">Date of Birth <span className="text-red-500">*</span></Label>
                    <Input
                      id="dob"
                      type="text"
                      inputMode="numeric"
                      value={formData.dob}
                      onChange={(e) => handleInputChange('dob', e.target.value)}
                      placeholder="DD-MM-YYYY"
                    />
                  </div>

                  <div>
                    <Label htmlFor="nationality" className="text-sm">
                      Nationality <span className="text-red-500">*</span>
                    </Label>
                    <Select2
                      id="nationality"
                      classNamePrefix="select"
                      options={nationalityOptions}
                      value={nationalityOptions.find(opt => opt.value === Number(formData.nationality))}
                      onChange={(selected) => handleInputChange("nationality", selected ? Number(selected.value) : null)}
                      placeholder="SELECT NATIONALITY"
                      className="uppercase"
                    />
                  </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="id_type" className="text-sm">Identifier Type <span className="text-red-500">*</span></Label>
                    <Select2
                      id="id_type"
                      classNamePrefix="select"
                      options={identifierOptions}
                      value={identifierOptions.find(opt => opt.value === Number(formData.id_type))}
                      onChange={(selected) => handleInputChange("id_type", selected ? Number(selected.value) : null)}
                      placeholder="SELECT IDENTIFIER TYPE"
                      className="uppercase"
                    />
                  </div>

                  <div>
                    <Label htmlFor="doe" className="text-sm">Date of Expiry</Label>
                    <Input
                      id="doe"
                      type="text"
                      inputMode="numeric"
                      value={formData.doe || ""}
                      onChange={(e) => handleInputChange("doe", e.target.value)}
                      placeholder="dd-mm-yyyy"
                    />
                  </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="MASType" className="text-sm">MC Type</Label>
                    <Select2
                      id="MASType" 
                      classNamePrefix="select"
                      options={MASTypeOptions}
                      value={MASTypeOptions.find(opt => opt.value === formData.MASType)}
                      onChange={(selected) => handleInputChange("MASType", selected?.value)}
                      placeholder="SELECT MAS CUSTOMER TYPE"
                      className="uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country" className="text-sm">Country <span className="text-red-500">*</span></Label>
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
                  </div>

                  <div>
                    <Label htmlFor="address" className="text-sm">Address <span className="text-red-500">*</span></Label>
                    <Input
                      id="address"
                      type="text"
                      inputMode="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value.toUpperCase())}
                      placeholder="ENTER ADDRESS"
                      className="uppercase"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address_2" className="text-sm">Address 2</Label>
                    <Input
                      id="address_2"
                      type="text"
                      inputMode="text"
                      value={formData.address_2}
                      onChange={(e) => handleInputChange('address_2', e.target.value.toUpperCase())}
                      placeholder="ENTER ADDRESS"
                      className="uppercase"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="postal_code" className="text-sm">Postal Code <span className="text-red-500">*</span></Label>
                      <Input
                        id="postal_code"
                        type="text"
                        inputMode="decimal"
                        value={formData.postal_code}
                        onChange={(e) => handleInputChange('postal_code', e.target.value)}
                        placeholder="ENTER POSTAL CODE"
                        className="uppercase"
                      />
                    </div>
                    <div>
                      <Label htmlFor="unit" className="text-sm">Unit</Label>
                      <Input
                        id="unit"
                        type="text"
                        inputMode="text"
                        value={formData.unit}
                        onChange={(e) => handleInputChange('unit', e.target.value.toUpperCase())}
                        placeholder="ENTER UNIT"
                        className="uppercase"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="mobile_no" className="text-sm">Mobile No <span className="text-red-500">*</span></Label>
                      <Input
                        id="mobile_no"
                        type="tel"
                        inputMode="tel"
                        value={formData.mobile_no}
                        onChange={(e) => handleInputChange('mobile_no', e.target.value)}
                        placeholder="ENTER MOBILE NUMBER"
                        className="uppercase"
                      />
                    </div>
                    <div>
                      <Label htmlFor="telephone_no" className="text-sm">Telephone No</Label>
                      <Input
                        id="telephone_no"
                        type="tel"
                        inputMode="tel"
                        value={formData.telephone_no}
                        onChange={(e) => handleInputChange('telephone_no', e.target.value)}
                        placeholder="ENTER TELEPHONE NUMBER"
                        className="uppercase"
                      />
                    </div>
                  </div>

                  
                  <div>
                    <Label htmlFor="pendingRemarks" className="text-sm">Pending Remarks</Label>
                    <textarea
                      id="pendingRemarks"
                      inputMode="text"
                      value={formData.pendingRemarks}
                      onChange={(e) => handleInputChange('pendingRemarks', e.target.value.toUpperCase())}
                      placeholder="ENTER REMARKS"
                      rows={3}
                      className="w-full mt-1.5 px-3 py-2 text-sm border rounded-md uppercase resize-none"
                    />
                  </div>

                </div>
              </Card>
              <div>
                {/* Employment Details Section */}
                <Card className="p-4">
                  <h3 className="text-lg font-medium border-b flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    Employment Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="employmentType" className="text-sm">Employment Type</Label>
                      <Select2
                        id="employmentType"
                        classNamePrefix="select"
                        options={employmentOptions}
                        value={employmentOptions.find(opt => opt.value === Number(formData.employmentType))}
                        onChange={(selected) => handleInputChange("employmentType", selected ? Number(selected.value) : null)}
                        placeholder="SELECT EMPLOYMENT TYPE"
                        className="uppercase"
                      />
                    </div>

                    <div>
                      <Label htmlFor="sourceOfIncome" className="text-sm">Source of Income</Label>
                      <Select2
                        id="sourceOfIncome"
                        classNamePrefix="select"
                        options={sourceOfIncomeOptions}
                        value={sourceOfIncomeOptions.find(opt => opt.value === Number(formData.sourceOfIncome))}
                        onChange={(selected) => handleInputChange("sourceOfIncome", selected ? Number(selected.value) : null)}
                        placeholder="SELECT INCOME TYPE"
                        className="uppercase"
                      />
                    </div>

                    <div>
                      <Label htmlFor="occupation" className="text-sm">Occupation</Label>
                      <Input
                        id="occupation"
                        type="text"
                        inputMode="text"
                        value={formData.occupation}
                        onChange={(e) => handleInputChange('occupation', e.target.value.toUpperCase())}
                        placeholder="ENTER OCCUPATION"
                        className="uppercase"
                      />
                    </div>

                    <div>
                      <Label htmlFor="monthlyIncome" className="text-sm">Monthly Income</Label>
                      <Input
                        id="monthlyIncome"
                        type="text"
                        inputMode="decimal"
                        value={formData.monthlyIncome}
                        onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                        className="uppercase"
                      />
                    </div>

                    <div>
                      <Label htmlFor="companyName" className="text-sm">Company Name</Label>
                      <Input
                        id="companyName"
                        type="text"
                        inputMode="text"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value.toUpperCase())}
                        placeholder="ENTER COMPANY NAME"
                        className="uppercase"
                      />
                    </div>

                    <div>
                      <Label htmlFor="creditLimit" className="text-sm">Credit Limit</Label>
                      <Input
                        id="creditLimit"
                        type="text"
                        inputMode="decimal"
                        value={formData.creditLimit}
                        onChange={(e) => handleInputChange('creditLimit', e.target.value)}
                        className="uppercase"
                      />
                    </div>

                    <div className="col-span-2">
                      <Label htmlFor="employmentAddress" className="text-sm">Address</Label>
                      <Input
                        id="employmentAddress"
                        type="text"
                        inputMode="text"
                        value={formData.employmentAddress}
                        onChange={(e) => handleInputChange('employmentAddress', e.target.value.toUpperCase())}
                        placeholder="ENTER EMPLOYMENT ADDRESS"
                        className="uppercase"
                      />
                    </div>
                  </div>
                </Card>

                {/* Referral Section */}
                <Card className="p-4 mt-4">
                  <h3 className="text-lg font-medium border-b flex items-center gap-2">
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
                
              </div>

              
            </div>
          </div>
          
          <DocumentUploadComponents />
        </Card>

        <div className="space-y-6 mt-6">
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
                            onChange={(selected) => handleBeneInputChange("screeningType", selected?.value)} // stores 0 or 1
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
                          id="bankName"
                          type="text"
                          inputMode="text"
                          value={beneFormData.bankName}
                          onChange={(e) => handleBeneInputChange('bankName', e.target.value.toLocaleUpperCase())}
                          placeholder="BANK NAME"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bene-bankBranch" className="text-sm">
                          Bank Branch Address <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bankBranch"
                          type="text"
                          inputMode="text"
                          value={beneFormData.bankBranch}
                          onChange={(e) => handleBeneInputChange('bankBranch', e.target.value.toLocaleUpperCase())}
                          placeholder="BANK BRANCH ADDRESS"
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
                          placeholder="SELECT COUNTRY"
                          value={selectedCountryOption}
                          onChange={(selected) => {
                            setSelectedCountryOption(selected || null);
                            handleBeneInputChange('country', selected ? selected.value : '');
                          }}
                        />
                        </div>
                        {/* <div>
                          <Label htmlFor="bene-sourceOfFund" className="text-sm">
                            Source of Funds <span className="text-red-500">*</span>
                          </Label>
                          <Select
                            value={beneFormData.sourceOfFund}
                            onValueChange={(value) => handleBeneInputChange('sourceOfFund', value)}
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
              <Card className="mt-6 w-full">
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
                <div className="overflow-x-auto w-full">
                  <Table className="min-w-full">
                    <TableHeader className="sticky top-0 bg-table-header z-10">
                      <TableRow>
                        <TableHead className="w-12">S.No</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Mobile Number</TableHead>
                        <TableHead>Relationship</TableHead>
                        {/*<TableHead>Address</TableHead>
                        <TableHead>Postal Code</TableHead> */}
                        <TableHead>Bank Name</TableHead>
                        <TableHead>Account Number</TableHead>
                        <TableHead>Swift Code</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Screening Type</TableHead>
                        <TableHead className="text-center w-32">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {beneficiaries.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={13} className="text-center py-8 text-muted-foreground">
                            No beneficiaries added yet
                          </TableCell>
                        </TableRow>
                      ) : (
                        beneficiaries.map((bene, index) => (
                          <TableRow key={bene.id} className="hover:bg-gray-50">
                            <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                            <TableCell className="font-medium">{bene.name}</TableCell>
                            <TableCell>{bene.mobile_no}</TableCell>
                            <TableCell>
                              {relationshipOptions.find(opt => Number(opt.value) === Number(bene.relationship))?.label || bene.relationship}
                            </TableCell>
                            {/**<TableCell className="max-w-xs truncate">{bene.address}</TableCell>
                            <TableCell>{bene.postalCode || '-'}</TableCell>*/}
                            <TableCell>{bene.bankName}</TableCell>
                            <TableCell className="font-mono text-sm">{bene.bankAccountNumber}</TableCell>
                            <TableCell className="font-mono text-sm">
                              {swiftCodeOptions.find(opt => Number(opt.value) === Number(bene.swiftCode))?.code || '-'}
                            </TableCell>
                            <TableCell>
                              {countryOptions.find(opt => Number(opt.value) === Number(bene.country))?.label || bene.country}
                            </TableCell>
                            <TableCell>
                              <Badge variant={bene.screeningType === 0 ? "default" : 1}>
                                {screeningTypeLabels[bene.screeningType]}
                              </Badge>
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

        {/* Save Button */}
        <div className="flex items-center justify-end gap-3 p-6 border-t">
            <Button onClick={handleSavePersonalDetails} 
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button onClick={onClose} variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
              Close
            </Button>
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