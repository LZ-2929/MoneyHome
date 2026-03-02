import React, { useState } from 'react';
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
  customer_id: string; // link to parent customer
  name: string;
  relationship: string;
  phone: string;
  bankName: string;
  accountNumber: string;
  country: string;
  address: string;
  telephone: string;
  sourceOfFund: string;
  swiftCode: string;
  bank: string;
  branch: string;
  accountNo: string;
  postalCode: string;
  screeningType: string;
}

interface CorporateCustomerDetailsViewProps {
  customer: any;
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


export function CorporateCustomerDetailsView({ customer, onClose, onUpload, onKYCForm, uploadedFiles, onUploadDialog, onSave, onDelete }: CorporateCustomerDetailsViewProps) {

  const [activeTab, setActiveTab] = useState('information');
  const [isAddingBene, setIsAddingBene] = useState(false);
  const [editingBeneId, setEditingBeneId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    id: customer.id || '',
    location: customer.location || '',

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
    mobile_no: customer.mobile_no || '',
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
  });

  const [beneFormData, setBeneFormData] = useState<Beneficiary>({
    id: null,
    customer_id: formData.id,  // link to parent customer
    name: '',
    relationship: '',
    phone: '',
    bankName: '',
    accountNumber: '',
    country: '',
    address: '',
    telephone: '',
    sourceOfFund: '',
    swiftCode: '',
    bank: '',
    branch: '',
    accountNo: '',
    postalCode: '',
    screeningType: '',
  });

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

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

  const handleSave = async () => {
    try {
      if (formData.id) {
        await corporateCustomerService.update(formData.id, formData);
      } else {
        await corporateCustomerService.create(formData);
      }
      toast.success("Corporate customer saved successfully");
      onSave(formData); // notify parent to refresh list
    } catch (e) {
      toast.error("Failed to save corporate customer");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this corporate customer?")) {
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
      customer_id: formData.id,  // link to parent customer
      name: '',
      relationship: '',
      phone: '',
      bankName: '',
      accountNumber: '',
      country: '',
      address: '',
      telephone: '',
      sourceOfFund: '',
      swiftCode: '',
      bank: '',
      branch: '',
      accountNo: '',
      postalCode: '',
      screeningType: '',
    });
  };

  const handleEditBene = (bene: Beneficiary) => {
    setIsAddingBene(true);
    setEditingBeneId(bene.id);
    setBeneFormData({
      id: bene.id,
      customer_id: bene.customer_id,
      name: bene.name,
      relationship: bene.relationship,
      phone: bene.phone,
      bankName: bene.bankName,
      accountNumber: bene.accountNumber,
      country: bene.country,
      address: bene.address,
      telephone: bene.telephone,
      sourceOfFund: bene.sourceOfFund,
      swiftCode: bene.swiftCode,
      bank: bene.bank,
      branch: bene.branch,
      accountNo: bene.accountNo,
      postalCode: bene.postalCode,
      screeningType: bene.screeningType,
    });
  };

  const handleSaveBene = () => {
    if (!beneFormData.name.trim()) {
      toast.error('Please enter beneficiary name');
      return;
    }
    if (!beneFormData.phone.trim()) {
      toast.error('Please enter phone number');
      return;
    }

    if (editingBeneId !== null) {
      // Update existing beneficiary
      setBeneficiaries(prev =>
        prev.map(b =>
          b.id === editingBeneId
            ? { ...b, ...beneFormData }
            : b
        )
      );
      toast.success('Beneficiary updated successfully');
    } else {
      // Add new beneficiary
      const newId =
        beneficiaries.length > 0
          ? Math.max(...beneficiaries.map(b => b.id ?? 0)) + 1
          : 1;

      const newBene: Beneficiary = {
        ...beneFormData,
        id: newId,                        // overwrite any id from the form
        customer_id: formData.id,         // link to parent customer
      };

      setBeneficiaries(prev => [...prev, newBene]);
      toast.success("Beneficiary added successfully");
    }

    setIsAddingBene(false);
    setEditingBeneId(null);
    setBeneFormData({
      id: null,
      customer_id: formData.id,  // link to parent customer
      name: '',
      relationship: '',
      phone: '',
      bankName: '',
      accountNumber: '',
      country: '',
      address: '',
      telephone: '',
      sourceOfFund: '',
      swiftCode: '',
      bank: '',
      branch: '',
      accountNo: '',
      postalCode: '',
      screeningType: '',
    });
  };

  const handleDeleteBene = (id: number) => {
    if (window.confirm('Are you sure you want to delete this beneficiary?')) {
      setBeneficiaries(prev => prev.filter(b => b.id !== id));
      toast.success('Beneficiary deleted successfully');
    }
  };

  const handleCancelBeneForm = () => {
    setIsAddingBene(false);
    setEditingBeneId(null);
    setBeneFormData({
      id: null,
      customer_id: formData.id,
      name: '',
      relationship: '',
      phone: '',
      bankName: '',
      accountNumber: '',
      country: '',
      address: '',
      telephone: '',
      sourceOfFund: '',
      swiftCode: '',
      bank: '',
      branch: '',
      accountNo: '',
      postalCode: '',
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
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select Trading Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Local Trading">Local Trading</SelectItem>
                    <SelectItem value="Oversea Trading">Oversea Trading</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-3">
                <Label htmlFor="masCustomerType" className="text-sm">MAS Customer Type</Label>
                <Select
                  value={formData.masCustomerType}
                  onValueChange={(value) => handleInputChange('masCustomerType', value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="-Select-" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Local Corporate">Local Corporate</SelectItem>
                    <SelectItem value="Local Money Changer">Local Money Changer</SelectItem>
                    <SelectItem value="Overseas Corporate">Overseas Corporate</SelectItem>
                    <SelectItem value="Overseas Money Changer">Overseas Money Changer</SelectItem>
                    <SelectItem value="Local Agent">Local Agent</SelectItem>
                    <SelectItem value="Overseas Agent">Overseas Agent</SelectItem>
                    <SelectItem value="Remittance Company-SG">Remittance Company-SG</SelectItem>
                    <SelectItem value="Remittance Company-Overseas">Remittance Company-Overseas</SelectItem>
                    <SelectItem value="Bank">Bank</SelectItem>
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
                <div>
                  <Label htmlFor="name" className="text-sm">
                    Company Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="register_no" className="text-sm">Registration No</Label>
                    <Input
                      id="register_no"
                      value={formData.register_no}
                      onChange={(e) => handleInputChange('register_no', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="type" className="text-sm">Type</Label>
                    <Input
                      id="type"
                      value={formData.type}
                      onChange={(e) => handleInputChange('type', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="incorporateDate" className="text-sm">Incorporate Date</Label>
                    <Input
                      id="incorporateDate"
                      value={formData.incorporateDate}
                      onChange={(e) => handleInputChange('incorporateDate', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="mc_license_no" className="text-sm">License</Label>
                    <Input
                      id="mc_license_no"
                      value={formData.mc_license_no}
                      onChange={(e) => handleInputChange('mc_license_no', e.target.value.toUpperCase())}
                      placeholder="ENTER MC/TRADING LICENSE"
                      className="mt-1.5 uppercase"
                    />
                  </div>
                <div>
                  <Label htmlFor="issuingAuthority" className="text-sm">Issuing Authority</Label>
                  <Input
                    id="issuingAuthority"
                    value={formData.issuingAuthority}
                    onChange={(e) => handleInputChange('issuingAuthority', e.target.value.toUpperCase())}
                    placeholder="ENTER ISSUING AUTHORITY"
                    className="mt-1.5 uppercase"
                  />
                </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="validFrom" className="text-sm">Valid From</Label>
                    <Input
                      id="validFrom"
                      value={formData.validFrom}
                      onChange={(e) => handleInputChange('validFrom', e.target.value)}
                      placeholder="Enter Valid From"
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="validTill" className="text-sm">Valid Till</Label>
                    <Input
                      id="validTill"
                      value={formData.validTill}
                      onChange={(e) => handleInputChange('validTill', e.target.value)}
                      placeholder="Enter Valid Till"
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
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Label htmlFor="address1" className="text-sm">Address</Label>
                  <Input
                    id="address1"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Input
                    value={formData.address_2}
                    onChange={(e) => handleInputChange('address_2', e.target.value.toUpperCase())}
                    className="uppercase"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 items-center">
                  <div>
                  <Label htmlFor="postal_code" className="text-sm">
                    Postal Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="postal_code"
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
                      value={formData.phone1}
                      onChange={(e) => handleInputChange('phone1', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone2" className="text-sm">Phone2</Label>
                    <Input
                      id="phone2"
                      value={formData.phone2}
                      onChange={(e) => handleInputChange('phone2', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fax" className="text-sm">Fax</Label>
                    <Input
                      id="fax"
                      value={formData.fax}
                      onChange={(e) => handleInputChange('fax', e.target.value)}
                      placeholder="ENTER FAX"
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm">Email</Label>
                  <Input
                    id="email"
                    type="email"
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
                      value={formData.repName}
                      onChange={(e) => handleInputChange('repName', e.target.value.toUpperCase())}
                      className="mt-1.5 uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repIc" className="text-sm">
                      NRIC <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repIc"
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
                    value={formData.repNationality}
                    onChange={(e) => handleInputChange('repNationality', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="repDob" className="text-sm">DOB</Label>
                  <Input
                    id="repDob"
                    value={formData.repDob}
                    onChange={(e) => handleInputChange('repDob', e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="repIdentifierType" className="text-sm">
                      IdentifierType <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repIdentifierType"
                      value={formData.repIdentifierType}
                      onChange={(e) => handleInputChange('repIdentifierType', e.target.value.toUpperCase())}
                      className="mt-1.5 uppercase"
                    />
                  </div>
                  <div>
                  <Label htmlFor="repDoe" className="text-sm">DOE</Label>
                  <Input
                    id="repDoe"
                    value={formData.repDoe}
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
                    value={formData.repPosition}
                    onChange={(e) => handleInputChange('repPosition', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="repCountry" className="text-sm">Country*</Label>
                  <Input
                    id="repCountry"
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
                    value={formData.repAddress1}
                    onChange={(e) => handleInputChange('repAddress1', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Input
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
                      value={formData.repPostalCode}
                      onChange={(e) => handleInputChange('repPostalCode', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div className="col-span-1">
                    <Label htmlFor="repUnitNo" className="text-sm">
                      UnitNo <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="repUnitNo"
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
                      value={formData.repPhoneNumber}
                      onChange={(e) => handleInputChange('repPhoneNumber', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="repFax" className="text-sm">Fax</Label>
                    <Input
                      id="repFax"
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
                    type="email"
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
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-relationship" className="text-sm">Relationship</Label>
                  <Select
                    value={beneFormData.relationship}
                    onValueChange={(value) => handleBeneInputChange('relationship', value)}
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select Relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Father">Father</SelectItem>
                      <SelectItem value="Mother">Mother</SelectItem>
                      <SelectItem value="Brother">Brother</SelectItem>
                      <SelectItem value="Sister">Sister</SelectItem>
                      <SelectItem value="Spouse">Spouse</SelectItem>
                      <SelectItem value="Child">Child</SelectItem>
                      <SelectItem value="Friend">Friend</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="bene-phone" className="text-sm">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="bene-phone"
                    value={beneFormData.phone}
                    onChange={(e) => handleBeneInputChange('phone', e.target.value)}
                    placeholder="+60123456789"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-country" className="text-sm">Country</Label>
                  <Select
                    value={beneFormData.country}
                    onValueChange={(value) => handleBeneInputChange('country', value)}
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Malaysia">Malaysia</SelectItem>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="Indonesia">Indonesia</SelectItem>
                      <SelectItem value="Philippines">Philippines</SelectItem>
                      <SelectItem value="China">China</SelectItem>
                      <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="Thailand">Thailand</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="bene-bank" className="text-sm">Bank Name</Label>
                  <Input
                    id="bene-bank"
                    value={beneFormData.bankName}
                    onChange={(e) => handleBeneInputChange('bankName', e.target.value)}
                    placeholder="Enter bank name"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-account" className="text-sm">Account Number</Label>
                  <Input
                    id="bene-account"
                    value={beneFormData.accountNumber}
                    onChange={(e) => handleBeneInputChange('accountNumber', e.target.value)}
                    placeholder="Enter account number"
                    className="mt-1.5"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="bene-address" className="text-sm">Address</Label>
                  <Input
                    id="bene-address"
                    value={beneFormData.address}
                    onChange={(e) => handleBeneInputChange('address', e.target.value)}
                    placeholder="Enter address"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-telephone" className="text-sm">Telephone</Label>
                  <Input
                    id="bene-telephone"
                    value={beneFormData.telephone}
                    onChange={(e) => handleBeneInputChange('telephone', e.target.value)}
                    placeholder="Enter telephone"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-sourceOfFund" className="text-sm">Source of Fund</Label>
                  <Input
                    id="bene-sourceOfFund"
                    value={beneFormData.sourceOfFund}
                    onChange={(e) => handleBeneInputChange('sourceOfFund', e.target.value)}
                    placeholder="Enter source of fund"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-swiftCode" className="text-sm">Swift Code</Label>
                  <Input
                    id="bene-swiftCode"
                    value={beneFormData.swiftCode}
                    onChange={(e) => handleBeneInputChange('swiftCode', e.target.value)}
                    placeholder="Enter swift code"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-bank" className="text-sm">Bank</Label>
                  <Input
                    id="bene-bank"
                    value={beneFormData.bank}
                    onChange={(e) => handleBeneInputChange('bank', e.target.value)}
                    placeholder="Enter bank"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-branch" className="text-sm">Branch</Label>
                  <Input
                    id="bene-branch"
                    value={beneFormData.branch}
                    onChange={(e) => handleBeneInputChange('branch', e.target.value)}
                    placeholder="Enter branch"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-accountNo" className="text-sm">Account No</Label>
                  <Input
                    id="bene-accountNo"
                    value={beneFormData.accountNo}
                    onChange={(e) => handleBeneInputChange('accountNo', e.target.value)}
                    placeholder="Enter account no"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="bene-postalCode" className="text-sm">Postal Code</Label>
                  <Input
                    id="bene-postalCode"
                    value={beneFormData.postalCode}
                    onChange={(e) => handleBeneInputChange('postalCode', e.target.value)}
                    placeholder="Enter postal code"
                    className="mt-1.5"
                  />
                </div>
                <div>
                <Label htmlFor="bene-screeningType" className="text-sm">
                  Screening Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={beneFormData.screeningType}
                  onValueChange={(value) => handleBeneInputChange('screeningType', value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select Screening Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Standard">Individual</SelectItem>
                    <SelectItem value="Enhanced">Corporate</SelectItem>
                  </SelectContent>
                </Select>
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
                        <TableCell>{bene.phone}</TableCell>
                        <TableCell>{bene.bankName}</TableCell>
                        <TableCell className="font-mono text-sm">{bene.accountNumber}</TableCell>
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