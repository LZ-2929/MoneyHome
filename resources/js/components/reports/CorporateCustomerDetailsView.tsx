import React, { useEffect, useState } from 'react';
import { X, Upload, Plus, Edit2, Trash2, Save, ScanLine, FileDown, House, FileUp } from 'lucide-react';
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
  screeningType: string;
}

interface CorporateCustomerDetailsViewProps {
  customer: any;
  editState:boolean;
  onClose: () => void;
  onUpload: (file: File) => void;
  onKYCForm: () => void;
  uploadedFiles: File[];
  onUploadDialog: () => void;
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
  onSaveBeneficiary: (bene: Beneficiary) => void;
  onDeleteBeneficiary: (id: number) => void;

}


export function CorporateCustomerDetailsView({ customer, editState, onClose, onUpload, onKYCForm, uploadedFiles, onUploadDialog, onSave, onDelete }: CorporateCustomerDetailsViewProps) {

  const [activeTab, setActiveTab] = useState('information');
  const [isAddingBene, setIsAddingBene] = useState(false);
  const [editingBeneId, setEditingBeneId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    id: customer.id || '',

    // General
    customer_code: customer.customer_code || 'CORP',
    agent: customer.agent ?? false,
    bank: customer.bank ?? false,
    tradingType: customer.tradingType || '',
    masCustomerType: customer.masCustomerType || '',

    // Company
    name: customer.name || '',
    register_no: customer.register_no || '',
    type: customer.type || 'Private Limited',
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

    // File uploads
    acraCopyFile: null,
    companyMemorandumFile: null,
    licenseCopyFile: null,

    active: customer.active ?? true,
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
    screeningType: '',
  });

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  useEffect(() => {
    if (customer?.id) {
      corporateCustomerService.getById(customer.id).then((customerData) => {
        setFormData(customerData);
        setBeneficiaries(customerData.beneficiaries || []);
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
        toast.error('File size must be less than 2MB');
        return;
      }
      handleInputChange(field, file);
      toast.success(`File "${file.name}" uploaded`);
    }
  };

  const validateCorporateCustomer = (data: any) => {
    const errors: string[] = [];

    if (!data.name.trim()) errors.push("Company Name is required");
    if (!data.country.trim()) errors.push("Country is required");
    if (!data.postal_code.trim()) errors.push("Postal Code is required");
    if (!data.address.trim()) errors.push("Address is required");
    if (!data.notApplicableUnit && !data.unit.trim()) {
      errors.push("Unit No. is required unless Not Applicable is checked");
    }
    if (!data.phone1.trim()) errors.push("Phone1 is required");

    // Representative validation
    if (!data.repName.trim()) errors.push("Representative Name is required");
    if (!data.repIc.trim()) errors.push("NRIC No. is required");
    if (!data.repIdentifierType.trim()) errors.push("Identifier Type is required");

    const exemptTypes = [  "singaporean", "drivingLicense", "malaysianIC", "others"];
    if (!exemptTypes.includes(data.repIdentifierType) && !data.repDoe.trim()) {
      errors.push("Date of Expiry is required for this ID type");
    }

    if (!data.repNationality.trim()) errors.push("Representative Nationality is required");
    if (!data.repCountry.trim()) errors.push("Representative Country is required");
    if (!data.repPosition.trim()) errors.push("Representative Position is required");
    if (!data.repPhoneNumber.trim()) errors.push("Representative Phone Number is required");

    return errors;
  };

  const validateBeneficiary = (bene: any) => {
    const errors: string[] = [];

    if (!bene.name.trim()) errors.push("Beneficiary Name is required");
    if (!bene.country.trim()) errors.push("Beneficiary Country is required");
    if (!bene.bankName.trim()) errors.push("Bank Name is required");
    if (!bene.bankBranch.trim()) errors.push("Bank Branch is required");
    if (!bene.bankAccountNumber.trim()) errors.push("Bank Account Number is required");
    if (!bene.screeningType.trim()) errors.push("Screening Type is required");

    return errors;
  };

  const handleSave = async () => {
  const customerErrors = validateCorporateCustomer(formData);
  if (customerErrors.length > 0) {
    customerErrors.forEach(err => toast.error(err));
    return;
  }

  const beneErrors = beneficiaries.flatMap(validateBeneficiary);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err));
      return;
    }

    try {
      const payload = { ...formData, beneficiaries };
      if (formData.id) {
        await corporateCustomerService.update(formData.id, payload);
      } else {
        await corporateCustomerService.create(payload);
      }
      toast.success("Corporate customer saved successfully");
      onSave(payload);
      onClose();
    } catch (e) {
      toast.error("Failed to save corporate customer");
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

  const handleBeneInputChange = (field: string, value: string) => {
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
      screeningType: '',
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
    });
  };

  const handleSaveBene = async () => {
    const beneErrors = validateBeneficiary(beneFormData);
    if (beneErrors.length > 0) {
      beneErrors.forEach(err => toast.error(err));
      return; // stop save if invalid
    }

    try {
      const customerData = await corporateCustomerService.saveBeneficiary(formData.id, beneFormData);

      setFormData(customerData);
      setBeneficiaries(customerData.beneficiaries || []);

      toast.success(editingBeneId ? "Beneficiary updated successfully" : "Beneficiary added successfully");

      setIsAddingBene(false);
      setEditingBeneId(null);
    } catch (e) {
      toast.error("Failed to save beneficiary");
    }
  };

  const handleDeleteBene = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      try {
        const customerData = await corporateCustomerService.deleteBeneficiary(formData.id, id);

        setFormData(customerData);
        setBeneficiaries(customerData.beneficiaries || []);

        toast.success("Beneficiary deleted successfully");
      } catch (e) {
        toast.error("Failed to delete beneficiary");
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
      screeningType: '',
    });
  };

  return (
    <div className="px-6 py-4">
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-8 max-w-6xl">
          {/* General Section */}
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between pb-3 border-b">
            {/* Left side: Section title */}
            <h3 className="text-lg font-medium flex items-center gap-2">
              <House className="w-5 h-5 text-blue-600" />
              General
            </h3>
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

              {/* Upload Documents */}
              <label className="cursor-pointer">
                <input
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
                />
                <Button
                  variant="default"
                  className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                  onClick={onUploadDialog}
                >
                  <Upload className="w-4 h-4" />
                  Upload Documents
                </Button>
              </label>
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
                  className="mt-1.5 uppercase"
                />
              </div>

              <div className="col-span-2 flex flex-col pt-7 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agent"
                    checked={formData.agent}
                    onCheckedChange={(checked) => handleInputChange('agent', checked)}
                  />
                  <Label htmlFor="agent" className="cursor-pointer text-sm">
                    Agent
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="bank"
                    checked={formData.bank}
                    onCheckedChange={(checked) => handleInputChange('bank', checked)}
                  />
                  <Label htmlFor="bank" className="cursor-pointer text-sm">
                    Bank
                  </Label>
                </div>
              </div>

              <div className="col-span-3">
                <Label htmlFor="tradingType" className="text-sm">Trading Type</Label>
                <Select
                  value={formData.tradingType}
                  onValueChange={(value) => handleInputChange('tradingType', value)}
                >
                  <SelectTrigger className="mt-1.5 uppercase">
                    <SelectValue placeholder="SELECT TRADING TYPE" />
                  </SelectTrigger>
                  <SelectContent className="uppercase">
                    <SelectItem value="LOCAL TRADING">LOCAL TRADING</SelectItem>
                    <SelectItem value="OVERSEA TRADING">OVERSEA TRADING</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-3">
                <Label htmlFor="masCustomerType" className="text-sm">MAS Customer Type</Label>
                <Select
                  value={formData.masCustomerType}
                  onValueChange={(value) => handleInputChange('masCustomerType', value)}
                >
                  <SelectTrigger className="mt-1.5 uppercase">
                    <SelectValue placeholder="SELECT MAS CUSTOMER TYPE" />
                  </SelectTrigger>
                  <SelectContent className="uppercase">
                    <SelectItem value="LOCAL CORPORATE">LOCAL CORPORATE</SelectItem>
                    <SelectItem value="LOCAL MONEY CHANGER">LOCAL MONEY CHANGER</SelectItem>
                    <SelectItem value="OVERSEAS CORPORATE">OVERSEAS CORPORATE</SelectItem>
                    <SelectItem value="OVERSEAS MONEY CHANGER">OVERSEAS MONEY CHANGER</SelectItem>
                    <SelectItem value="LOCAL AGENT">LOCAL AGENT</SelectItem>
                    <SelectItem value="OVERSEAS AGENT">OVERSEAS AGENT</SelectItem>
                    <SelectItem value="REMITTANCE COMPANY-SG">REMITTANCE COMPANY-SG</SelectItem>
                    <SelectItem value="REMITTANCE COMPANY-OVERSEAS">REMITTANCE COMPANY-OVERSEAS</SelectItem>
                    <SelectItem value="BANK">BANK</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Company and Company Representative - Side by Side */}
          <div className="grid grid-cols-2 gap-6">
            {/* Company Section */}
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-medium mb-6 border-b pb-3">Company</h3>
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
                      className="mt-1.5 uppercase"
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
                        className="mt-1.5 uppercase"
                      />
                    </div>
                    <div>
                      <Label htmlFor="type" className="text-sm">Type</Label>
                      <Input
                        id="type"
                        type="text"
                        inputMode="text"
                        value={formData.type}
                        onChange={(e) => handleInputChange('type', e.target.value.toUpperCase())}
                        className="mt-1.5"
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
                        placeholder="dd-mm-yyyy"
                        className="mt-1.5"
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
                        className="mt-1.5 uppercase"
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
                        className="mt-1.5 uppercase"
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
                        placeholder="dd-mm-yyyy"
                        className="mt-1.5"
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
                        placeholder="dd-mm-yyyy"
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="country" className="text-sm">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="country"
                      type="text"
                      inputMode="text"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value.toUpperCase())}
                      className="mt-1.5 uppercase"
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
                      className="mt-1.5 uppercase"
                    />
                  </div>

                  <div>
                    <Input
                      type="text"
                      inputMode="text"
                      value={formData.address_2}
                      onChange={(e) => handleInputChange('address_2', e.target.value.toUpperCase())}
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Label htmlFor="remarks" className="text-sm">Remarks</Label>
                  <textarea
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value.toUpperCase())}
                    placeholder="ENTER REMARKS"
                    rows={3}
                    className="w-full mt-1.5 px-3 py-2 text-sm border rounded-md uppercase resize-none"
                  />
                </div>
              </div>
            </Card>

            {/* Company Representative Section */}
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-medium mb-6 border-b pb-3">Company Representative</h3>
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
                      className="mt-1.5 uppercase"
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
                      className="mt-1.5 uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repNationality" className="text-sm">
                      Nationality <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repNationality"
                      type="text"
                      inputMode="text"
                      value={formData.repNationality}
                      onChange={(e) => handleInputChange('repNationality', e.target.value.toUpperCase())}
                      className="mt-1.5 uppercase"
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
                      placeholder="dd-mm-yyyy"
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                        <Label htmlFor="repIdentifierType" className="text-sm">
                          Identifier Type <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          value={formData.repIdentifierType}
                          onValueChange={(value) => handleInputChange('repIdentifierType', value)}
                        >
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Select Identifier Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="singaporean">SINGAPOREAN</SelectItem>
                            <SelectItem value="permanentResidence">PREMANENT RESIDENCE</SelectItem>
                            <SelectItem value="employmentPass">EMPOLYMENT PASS</SelectItem>
                            <SelectItem value="sPass">S PASS</SelectItem>
                            <SelectItem value="workPass">WORK PASS</SelectItem>
                            <SelectItem value="passport">PASSPORT</SelectItem>
                            <SelectItem value="drivingLicense">DRIVING LICENSE</SelectItem>
                            <SelectItem value="malaysianIC">MALAYSIAN IC</SelectItem>
                            <SelectItem value="others">OTHERS</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                  <div>
                    <Label htmlFor="repDoe" className="text-sm">DOE</Label>
                    <Input
                      id="repDoe"
                      type="text"
                      inputMode="numeric"
                      value={formData.repDoe || ""}
                      onChange={(e) => handleInputChange('repDoe', e.target.value)}
                      placeholder="dd-mm-yyyy"
                      className="mt-1.5"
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
                      className="mt-1.5 uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repCountry" className="text-sm">Country <span className="text-red-500">*</span></Label>
                    <Input
                      id="repCountry"
                      type="text"
                      inputMode="text"
                      value={formData.repCountry}
                      onChange={(e) => handleInputChange('repCountry', e.target.value.toUpperCase())}
                      className="mt-1.5 uppercase"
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
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Input
                    type="text"
                    inputMode="text"
                    value={formData.repAddress2}
                    onChange={(e) => handleInputChange('repAddress2', e.target.value.toUpperCase())}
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                      className="mt-1.5"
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
                          onChange={(e) => handleFileChange('acraCopyFile', e)}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 2MB
                  </p>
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
                          onChange={(e) => handleFileChange('companyMemorandumFile', e)}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 2MB
                  </p>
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
                          onChange={(e) => handleFileChange('licenseCopyFile', e)}
                        />
                      </label>
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Allowed format: .pdf, .png, .jpg. Max upload size 2MB
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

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
                          className="mt-1.5 uppercase"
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
                          className="mt-1.5 uppercase"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bene-country" className="text-sm">
                          Country <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-country"
                          type="text"
                          inputMode="text"
                          value={beneFormData.country}
                          onChange={(e) => handleBeneInputChange('country', e.target.value.toUpperCase())}
                          placeholder="COUNTRY"
                          className="mt-1.5 uppercase"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bene-relationship" className="text-sm">
                          Relationship
                        </Label>
                        <Select
                          value={beneFormData.relationship.toUpperCase()}
                          onValueChange={(value) => handleBeneInputChange('relationship', value.toUpperCase())}
                        >
                          <SelectTrigger className="mt-1.5 uppercase">
                            <SelectValue placeholder="SELECT RELATION" />
                          </SelectTrigger>
                          <SelectContent className="uppercase">
                            <SelectItem value="FATHER">FATHER</SelectItem>
                            <SelectItem value="MOTHER">MOTHER</SelectItem>
                            <SelectItem value="SPOUSE">SPOUSE</SelectItem>
                            <SelectItem value="PARENT">PARENT</SelectItem>
                            <SelectItem value="CHILD">CHILD</SelectItem>
                            <SelectItem value="SIBLING">SIBLING</SelectItem>
                            <SelectItem value="BROTHER">BROTHER</SelectItem>
                            <SelectItem value="SISTER">SISTER</SelectItem>
                            <SelectItem value="FRIEND">FRIEND</SelectItem>
                            <SelectItem value="BUSINESS">BUSINESS</SelectItem>
                            <SelectItem value="OTHER">OTHER</SelectItem>
                          </SelectContent>
                        </Select>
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
                            className="mt-1.5 uppercase"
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
                            className="mt-1.5 uppercase"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="bene-bankName" className="text-sm">
                            Bank Name <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="bene-bankName"
                            type="text"
                            inputMode="text"
                            value={beneFormData.bankName}
                            onChange={(e) => handleBeneInputChange('bankName', e.target.value.toUpperCase())}
                            placeholder="ENTER BANK"
                            className="mt-1.5 uppercase"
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
                            className="mt-1.5 uppercase"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bene-swiftCode" className="text-sm">Swift Code</Label>
                        <Input
                          id="bene-swiftCode"
                          type="text"
                          inputMode="text"
                          value={beneFormData.swiftCode}
                          onChange={(e) => handleBeneInputChange('swiftCode', e.target.value.toUpperCase())}
                          placeholder="SWIFT CODE"
                          className="mt-1.5 uppercase"
                        />
                      </div>
                      <div>
                        <Label htmlFor="bene-bankBranch" className="text-sm">
                          Bank Branch <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="bene-bankBranch"
                          type="text"
                          inputMode="text"
                          value={beneFormData.bankBranch}
                          onChange={(e) => handleBeneInputChange('bankBranch', e.target.value.toUpperCase())}
                          placeholder="BRANCH ADDRESS"
                          className="mt-1.5 uppercase"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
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
                      </div>
                      <div>
                        <Label htmlFor="bene-screeningType" className="text-sm">
                          Screening Type <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          value={beneFormData.screeningType.toUpperCase()}
                          onValueChange={(value) => handleBeneInputChange('screeningType', value.toUpperCase())}
                        >
                          <SelectTrigger className="mt-1.5 uppercase">
                            <SelectValue placeholder="SELECT SCREENING TYPE" />
                          </SelectTrigger>
                          <SelectContent className="uppercase">
                            <SelectItem value="INDIVIDUAL">INDIVIDUAL</SelectItem>
                            <SelectItem value="CORPORATE">CORPORATE</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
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
                            <TableCell>{bene.relationship}</TableCell>
                            <TableCell>{bene.mobile_no}</TableCell>
                            <TableCell>{bene.bankName}</TableCell>
                            <TableCell className="font-mono text-sm">{bene.bankAccountNumber}</TableCell>
                            <TableCell>{bene.country}</TableCell>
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
    </div>
  );
}