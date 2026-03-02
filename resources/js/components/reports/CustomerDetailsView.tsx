import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, Save, User, Users, Upload, Briefcase, ScanLine } from 'lucide-react';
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


interface Beneficiary {
  id: number|null; // optional until saved
  customer_id: string; // link to parent customer
  name: string;
  ic: string;
  phoneNumber: string;
  country: string;
  address: string;
  postalCode: string;
  bankName: string;
  bankAccountNumber: string;
  swiftCode: string;
  bankBranch: string;
  relationship: string;
  screeningType: string;
}

interface CustomerDetailsViewProps {
  customer: any;
  onClose: () => void;
  uploadedFiles: File[];
  onUpload: (file: File) => void;
  onUploadDialog: () => void; 
  onSave: (data: any) => void;
  onDelete: (id: string) => void;
}

export function CustomerDetailsView({ customer, onClose, uploadedFiles, onUpload, onUploadDialog, onSave, onDelete }: CustomerDetailsViewProps) {
  const [isAddingBene, setIsAddingBene] = useState(false);
  const [editingBeneId, setEditingBeneId] = useState<number | null>(null);
  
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
    MASType: customer.MASType || 'Local Individual',
    pendingRemarks: customer.pendingRemarks || '',
    employmentType: customer.employmentType || '',
    sourceOfIncome: customer.sourceOfIncome || '',
    occupation: customer.occupation || '',
    monthlyIncome: customer.monthlyIncome || '0.00',
    companyName: customer.companyName || '',
    creditLimit: customer.creditLimit || '0.00',
    employmentAddress: customer.employmentAddress || '',
    active: customer.active ?? true,
    location: customer.location || 'SG001',
  });

  const [beneFormData, setBeneFormData] = useState<Beneficiary>({
    id: null, // optional until saved
    customer_id: formData.id,  // link to parent customer
    name: '',
    phoneNumber: '',
    ic: '',
    country: '',
    address: '',
    postalCode: '',
    bankName: '',
    bankAccountNumber: '',
    swiftCode: '',
    bankBranch: '',
    relationship: '',
    screeningType: '',
  });

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSavePersonalDetails = async () => {
    try {
      if (formData.id) {
        await cashCustomerService.update(formData.id, formData);
      } else {
        await cashCustomerService.create(formData);
      }
      toast.success("Cash customer saved successfully");
      onSave(formData); // notify parent to refresh list
    } catch (e) {
      toast.error("Failed to save cash customer");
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
      phoneNumber: '',
      ic: '',
      country: '',
      address: '',
      postalCode: '',
      bankName: '',
      bankAccountNumber: '',
      swiftCode: '',
      bankBranch: '',
      relationship: '',
      screeningType: '',
    });
  };

  const handleEditBene = (bene: Beneficiary) => {
    setIsAddingBene(true);
    setEditingBeneId(bene.id);
    setBeneFormData({
      id: bene.id, // use bene.id if it exists, otherwise null
      customer_id: formData.id,
      name: bene.name,
      phoneNumber: bene.phoneNumber,
      ic: bene.ic,
      country: bene.country,
      address: bene.address,
      postalCode: bene.postalCode,
      bankName: bene.bankName,
      bankAccountNumber: bene.bankAccountNumber,
      swiftCode: bene.swiftCode,
      bankBranch: bene.bankBranch,
      relationship: bene.relationship,
      screeningType: bene.screeningType,
    });
  };

  const handleSaveBene = () => {
    if (!beneFormData.name.trim()) {
      toast.error("Please enter beneficiary name");
      return;
    }
    if (!beneFormData.phoneNumber.trim()) {
      toast.error("Please enter phone number");
      return;
    }

    if (editingBeneId !== null) {
      // Update existing beneficiary
      setBeneficiaries(prev =>
        prev.map(b =>
          b.id === editingBeneId
            ? { ...b, ...beneFormData, customer_id: formData.id }
            : b
        )
      );
      toast.success("Beneficiary updated successfully");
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

    // Reset form
    setBeneFormData({
      id: null, // ✅ use null instead of undefined
      customer_id: formData.id,
      name: "",
      phoneNumber: "",
      ic: "",
      country: "",
      address: "",
      postalCode: "",
      bankName: "",
      bankAccountNumber: "",
      swiftCode: "",
      bankBranch: "",
      relationship: "",
      screeningType: "",
    });
  };

  const handleDeleteBene = (id: number) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      setBeneficiaries(prev => prev.filter(b => b.id !== id));
      toast.success("Beneficiary deleted successfully");
    }
  };

  const handleCancelBeneForm = () => {
    setIsAddingBene(false);
    setEditingBeneId(null);
    setBeneFormData({
      id: null, // ✅ use null instead of undefined
      customer_id: formData.id,
      name: '',
      phoneNumber: '',
      ic: '',
      country: '',
      address: '',
      postalCode: '',
      bankName: '',
      bankAccountNumber: '',
      swiftCode: '',
      bankBranch: '',
      relationship: '',
      screeningType: '',
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File size must be less than 2MB');
        return;
      }
      toast.success(`File "${file.name}" uploaded`);
    }
  };

  return (
    <div className="px-6 py-4">
        <Card className="p-6 mt-6">
          <div className="flex items-center justify-between pb-3 border-b">
          {/* Left side: Section title */}
          <h3 className="text-lg font-medium flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            Personal Details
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
            </Button> */}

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
        <div className="space-y-6 max-w-6xl">
          {/* Main Customer Information - Two Column Layout */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column */}
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="customer_code" className="text-sm">Customer Code</Label>
                  <Input
                    id="customer_code"
                    value={formData.customer_code}
                    onChange={(e) => handleInputChange('customer_code', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="ic" className="text-sm">NRIC</Label>
                  <Input
                    id="ic"
                    value={formData.ic}
                    onChange={(e) => handleInputChange('ic', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="name" className="text-sm">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="dob" className="text-sm">Date of Birth</Label>
                  <Input
                    id="dob"
                    value={formData.dob}
                    onChange={(e) => handleInputChange('dob', e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="nationality" className="text-sm">Nationality</Label>
                  <Input
                    id="nationality"
                    value={formData.nationality}
                    onChange={(e) => handleInputChange('nationality', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="id_type" className="text-sm">Identifier Type</Label>
                  <Input
                    id="id_type"
                    value={formData.id_type}
                    onChange={(e) => handleInputChange('id_type', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="doe" className="text-sm">Date of Expiry</Label>
                  <Input
                    id="doe"
                    value={formData.doe}
                    onChange={(e) => handleInputChange('doe', e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="mt-1.5"
                  />
                </div>
              </div>
            </Card>

            {/* Right Column */}
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="country" className="text-sm">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-sm">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>
                <div>
                  <Label htmlFor="address_2" className="text-sm">Address 2</Label>
                  <Input
                    id="address_2"
                    value={formData.address_2}
                    onChange={(e) => handleInputChange('address_2', e.target.value.toUpperCase())}
                    className="mt-1.5 uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="postal_code" className="text-sm">Postal Code</Label>
                    <Input
                      id="postal_code"
                      value={formData.postal_code}
                      onChange={(e) => handleInputChange('postal_code', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                  <Label htmlFor="unit" className="text-sm">Unit</Label>
                  <Input
                    id="unit"
                    value={formData.unit}
                    onChange={(e) => handleInputChange('unit', e.target.value)}
                    className="mt-1.5"
                  />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telephone_no" className="text-sm">Telephone No</Label>
                    <Input
                      id="telephone_no"
                      value={formData.telephone_no}
                      onChange={(e) => handleInputChange('telephone_no', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="mobile_no" className="text-sm">Mobile No</Label>
                    <Input
                      id="mobile_no"
                      value={formData.mobile_no}
                      onChange={(e) => handleInputChange('mobile_no', e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="MASType" className="text-sm">MAS Customer Type</Label>
                  <Input
                    id="MASType"
                    value={formData.MASType}
                    onChange={(e) => handleInputChange('MASType', e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="pendingRemarks" className="text-sm">Pending Remarks</Label>
                  <textarea
                    id="pendingRemarks"
                    value={formData.pendingRemarks}
                    onChange={(e) => handleInputChange('pendingRemarks', e.target.value.toUpperCase())}
                    placeholder="ENTER REMARKS"
                    rows={3}
                    className="w-full mt-1.5 px-3 py-2 text-sm border rounded-md uppercase resize-none"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Employment Details Section */}
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-6 pb-3 border-b flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              Employment Details
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label htmlFor="employmentType" className="text-sm">Employment Type</Label>
                <Select
                  value={formData.employmentType}
                  onValueChange={(value) => handleInputChange('employmentType', value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select Employment Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Self-employed">Self-employed</SelectItem>
                    <SelectItem value="Unemployed">Unemployed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="sourceOfIncome" className="text-sm">Source of Income</Label>
                <Select
                  value={formData.sourceOfIncome}
                  onValueChange={(value) => handleInputChange('sourceOfIncome', value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select Income Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Salary">Salary</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Investment">Investment</SelectItem>
                    <SelectItem value="Savings">Savings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="occupation" className="text-sm">Occupation</Label>
                <Input
                  id="occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value.toUpperCase())}
                  className="mt-1.5 uppercase"
                />
              </div>
              <div>
                <Label htmlFor="monthlyIncome" className="text-sm">Monthly Income</Label>
                <Input
                  id="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="companyName" className="text-sm">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value.toUpperCase())}
                  className="mt-1.5 uppercase"
                />
              </div>
              <div>
                <Label htmlFor="creditLimit" className="text-sm">Credit Limit</Label>
                <Input
                  id="creditLimit"
                  value={formData.creditLimit}
                  onChange={(e) => handleInputChange('creditLimit', e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="employmentAddress" className="text-sm">Address</Label>
                <Input
                  id="employmentAddress"
                  value={formData.employmentAddress}
                  onChange={(e) => handleInputChange('employmentAddress', e.target.value.toUpperCase())}
                  className="mt-1.5 uppercase"
                />
              </div>
            </div>
          </Card>
        </div>

        </Card>

        <div className="space-y-6 mt-6">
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
                      className="mt-1.5 uppercase"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bene-phoneNumber" className="text-sm">
                      Phone Number <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="bene-phoneNumber"
                      value={beneFormData.phoneNumber}
                      onChange={(e) => handleBeneInputChange('phoneNumber', e.target.value)}
                      placeholder="ENTER PHONE NUMBER"
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bene-ic" className="text-sm">NRIC No.</Label>
                    <Input
                      id="bene-ic"
                      value={beneFormData.ic}
                      onChange={(e) => handleBeneInputChange('ic', e.target.value.toUpperCase())}
                      placeholder="ENTER NRIC No."
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bene-country" className="text-sm">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="bene-country"
                      value={beneFormData.country}
                      onChange={(e) => handleBeneInputChange('country', e.target.value.toUpperCase())}
                      placeholder="COUNTRY"
                      className="mt-1.5 uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className=" col-span-2">
                    <Label htmlFor="bene-address" className="text-sm">Address</Label>
                    <Input
                      id="bene-address"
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
                        value={beneFormData.postalCode}
                        onChange={(e) => handleBeneInputChange('postalCode', e.target.value)}
                        placeholder="ENTER POSTAL CODE"
                        className="mt-1.5"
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
                      value={beneFormData.bankAccountNumber}
                      onChange={(e) => handleBeneInputChange('bankAccountNumber', e.target.value)}
                      placeholder="ACCOUNT NO"
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bene-swiftCode" className="text-sm">Swift Code</Label>
                    <Input
                      id="bene-swiftCode"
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
                      value={beneFormData.bankBranch}
                      onChange={(e) => handleBeneInputChange('bankBranch', e.target.value.toUpperCase())}
                      placeholder="BRANCH ADDRESS"
                      className="mt-1.5 uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bene-relationship" className="text-sm">
                      Relationship <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={beneFormData.relationship}
                      onValueChange={(value) => handleBeneInputChange('relationship', value)}
                    >
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select Relation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Father">Father</SelectItem>
                        <SelectItem value="Mother">Mother</SelectItem>
                        <SelectItem value="Spouse">Spouse</SelectItem>
                        <SelectItem value="Parent">Parent</SelectItem>
                        <SelectItem value="Child">Child</SelectItem>
                        <SelectItem value="Sibling">Sibling</SelectItem>
                        <SelectItem value="Brother">Brother</SelectItem>
                        <SelectItem value="Sister">Sister</SelectItem>
                        <SelectItem value="Friend">Friend</SelectItem>
                        <SelectItem value="Business">Business</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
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
                        <SelectItem value="Individual">Individual</SelectItem>
                        <SelectItem value="Corporate">Corporate</SelectItem>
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
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Postal Code</TableHead>
                    <TableHead>Bank Name</TableHead>
                    <TableHead>Account Number</TableHead>
                    <TableHead>Swift Code</TableHead>
                    <TableHead>Bank Branch</TableHead>
                    <TableHead>Relationship</TableHead>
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
                        <TableCell>{bene.phoneNumber}</TableCell>
                        <TableCell>{bene.country}</TableCell>
                        <TableCell className="max-w-xs truncate">{bene.address}</TableCell>
                        <TableCell>{bene.postalCode || '-'}</TableCell>
                        <TableCell>{bene.bankName}</TableCell>
                        <TableCell className="font-mono text-sm">{bene.bankAccountNumber}</TableCell>
                        <TableCell className="font-mono text-sm">{bene.swiftCode || '-'}</TableCell>
                        <TableCell>{bene.bankBranch}</TableCell>
                        <TableCell>{bene.relationship}</TableCell>
                        <TableCell>
                          <Badge variant={bene.screeningType === 'Individual' ? 'default' : 'secondary'}>
                            {bene.screeningType}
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
      </div>
  );
}