import React, { useState, useEffect } from 'react';
import { Search, Plus, User, Phone, MapPin, Calendar, DollarSign, TrendingUp, ScanLine, Upload, FileText, UserCircle2, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CorporateCustomer } from './CorporateCustomer';
import { useFetch } from '@/hooks/useFetch';
import cashCustomerService from '@/services/cashCustomerService';

interface CashCustomer {
  id: string;
  name: string;
  phone: string;
  location: string;
  totalTransactions: number;
  totalVolume: number;
  lastTransaction: string;
  status: 'active' | 'inactive';
  riskLevel: 'low' | 'medium' | 'high';
}

const mockCustomers: CashCustomer[] = [
  {
    id: 'CASH-001',
    name: 'Robert Martinez',
    phone: '+1 555-0101',
    location: 'New York, NY',
    totalTransactions: 45,
    totalVolume: 125000,
    lastTransaction: '2025-10-29',
    status: 'active',
    riskLevel: 'low'
  },
  {
    id: 'CASH-002',
    name: 'Linda Chen',
    phone: '+1 555-0102',
    location: 'Los Angeles, CA',
    totalTransactions: 32,
    totalVolume: 89500,
    lastTransaction: '2025-10-28',
    status: 'active',
    riskLevel: 'low'
  },
  {
    id: 'CASH-003',
    name: 'James Wilson',
    phone: '+1 555-0103',
    location: 'Chicago, IL',
    totalTransactions: 67,
    totalVolume: 245000,
    lastTransaction: '2025-10-27',
    status: 'active',
    riskLevel: 'medium'
  },
  {
    id: 'CASH-004',
    name: 'Patricia Brown',
    phone: '+1 555-0104',
    location: 'Houston, TX',
    totalTransactions: 28,
    totalVolume: 72000,
    lastTransaction: '2025-10-25',
    status: 'active',
    riskLevel: 'low'
  },
  {
    id: 'CASH-005',
    name: 'Michael Davis',
    phone: '+1 555-0105',
    location: 'Phoenix, AZ',
    totalTransactions: 15,
    totalVolume: 38500,
    lastTransaction: '2025-10-20',
    status: 'inactive',
    riskLevel: 'low'
  }
];

interface CashCustomerProps {
  initialView?: 'form' | 'list';
  onClose?: () => void;
  onScan?: () => void;
  onUpload?: () => void;
  scannedData?: any;
}

export function CashCustomer({ initialView = 'list', onClose, onScan, onUpload, scannedData }: CashCustomerProps = {}) {
  const { loading: cashCustomerLoading, execute: executeCashCustomer, error: errUser } = useFetch(cashCustomerService.getAll);

  executeCashCustomer();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [showAddCustomer, setShowAddCustomer] = useState(initialView === 'form');
  const [notApplicable, setNotApplicable] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState<{
    idFront?: string;
    idBack?: string;
    addressProof?: string;
    customerPhoto?: string;
    momProof?: string;
    additionalDoc?: string;
  }>({});
  
  // Form state
  const [formData, setFormData] = useState({
    custCode: '',
    nricNo: '',
    name: '',
    dob: '',
    nationality: '',
    identifierType: '',
    expiryDate: '',
    customerType: '',
    numberCode: '',
    country: '',
    postalCode: '',
    address1: '',
    address2: '',
    unitNo: '',
    phoneNo: '',
    occupation: '',
    companyName: '',
    companyAddress: '',
    employmentType: '',
  });
  
  // Update form when scannedData changes
  useEffect(() => {
    if (scannedData) {
      setFormData(prev => ({
        ...prev,
        name: scannedData.name || prev.name,
        nricNo: scannedData.pNoNric || prev.nricNo,
        dob: scannedData.birthDate || prev.dob,
        nationality: scannedData.nationality || prev.nationality,
        address1: scannedData.address1 || prev.address1,
        phoneNo: scannedData.phoneNo || prev.phoneNo,
      }));
    }
  }, [scannedData]);
  
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm) ||
                         customer.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedTab === 'all' || customer.status === selectedTab;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Customers', value: '2,345', icon: User, color: 'bg-blue-100 text-blue-600' },
    { label: 'Active Today', value: '127', icon: TrendingUp, color: 'bg-green-100 text-green-600' },
    { label: 'Total Volume', value: '$1.8M', icon: DollarSign, color: 'bg-purple-100 text-purple-600' },
    { label: 'Avg Transaction', value: '$768', icon: Calendar, color: 'bg-orange-100 text-orange-600' }
  ];

  const riskConfig = {
    low: { color: 'bg-green-100 text-green-800', label: 'Low Risk' },
    medium: { color: 'bg-yellow-100 text-yellow-800', label: 'Medium Risk' },
    high: { color: 'bg-red-100 text-red-800', label: 'High Risk' }
  };

  // If showing add customer form
  if (showAddCustomer) {
    return (
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="mb-4 text-3xl">Customer Master</h1>
          </div>
          
          {/* Scan and Upload Buttons */}
          <div className="flex gap-3">
            {onScan && (
              <Button onClick={onScan} className="bg-blue-600 hover:bg-blue-700">
                <ScanLine className="w-4 h-4 mr-2" />
                Scan
              </Button>
            )}
            {onUpload && (
              <Button onClick={onUpload} className="bg-blue-600 hover:bg-blue-700">
                <Upload className="w-4 h-4 mr-2" />
                Upload KYC form
              </Button>
            )}
            {/* Standalone Upload Documents Button */}
            <Button onClick={() => setShowUploadDialog(true)} className="bg-green-600 hover:bg-green-700">
              <FileText className="w-4 h-4 mr-2" />
              Upload Documents
            </Button>
          </div>
        </div>
        
        <div>
          <Tabs defaultValue="cash" className="w-full">
            <TabsList className="mb-6 rounded-none bg-transparent p-0 border-0">
              <TabsTrigger value="cash" className="rounded-none border border-gray-300 data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:border-blue-500">Cash</TabsTrigger>
              <TabsTrigger value="corporate" className="rounded-none border border-gray-300 data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:border-blue-500">Corporate</TabsTrigger>
            </TabsList>

            <TabsContent value="cash" className="mt-6">
              {/* Main Form Grid */}
              <div className="grid grid-cols-2 gap-12">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Personal Details Section */}
                  <div className="space-y-4">
                    {/* Cust Code */}
                    <div>
                      <Label htmlFor="cust-code">Cust Code</Label>
                      <Input 
                        id="cust-code"
                        placeholder="CUST"
                        className="mt-2"
                        value={formData.custCode}
                        onChange={(e) => handleInputChange('custCode', e.target.value)}
                      />
                    </div>

                    {/* NRIC No */}
                    <div>
                      <Label htmlFor="nric-no" className="text-cyan-500">NRIC No*</Label>
                      <Input 
                        id="nric-no"
                        placeholder="S1234567D"
                        className="mt-2"
                        value={formData.nricNo}
                        onChange={(e) => handleInputChange('nricNo', e.target.value)}
                      />
                    </div>

                    {/* Name */}
                    <div>
                      <Label htmlFor="name">Name*</Label>
                      <Input 
                        id="name"
                        placeholder="Cash Name"
                        className="mt-2"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <Label htmlFor="dob">Date of Birth*</Label>
                      <Input 
                        id="dob"
                        type="date"
                        placeholder="01-01-1990"
                        className="mt-2"
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                      />
                    </div>

                    {/* Nationality */}
                    <div>
                      <Label htmlFor="nationality">Nationality*</Label>
                      <Select value={formData.nationality} onValueChange={(value) => handleInputChange('nationality', value)}>
                        <SelectTrigger id="nationality" className="mt-2">
                          <SelectValue placeholder="Select Nationality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="singaporean">Singaporean</SelectItem>
                          <SelectItem value="malaysian">Malaysian</SelectItem>
                          <SelectItem value="indonesian">Indonesian</SelectItem>
                          <SelectItem value="filipino">Filipino</SelectItem>
                          <SelectItem value="indian">Indian</SelectItem>
                          <SelectItem value="chinese">Chinese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Identifier Type */}
                    <div>
                      <Label htmlFor="identifier-type">Identifier Type*</Label>
                      <Select value={formData.identifierType} onValueChange={(value) => handleInputChange('identifierType', value)}>
                        <SelectTrigger id="identifier-type" className="mt-2">
                          <SelectValue placeholder="Select Identifier Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="nric">NRIC</SelectItem>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="fin">FIN</SelectItem>
                          <SelectItem value="work-permit">Work Permit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Date of Expiry */}
                    <div>
                      <Label htmlFor="expiry-date">Date of Expiry*</Label>
                      <Input 
                        id="expiry-date"
                        type="date"
                        placeholder="01-01-2030"
                        className="mt-2"
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                      />
                    </div>

                    {/* M&E Customer Type */}
                    <div>
                      <Label htmlFor="customer-type">M&E Customer Type*</Label>
                      <Select value={formData.customerType} onValueChange={(value) => handleInputChange('customerType', value)}>
                        <SelectTrigger id="customer-type" className="mt-2">
                          <SelectValue placeholder="Select M&E Customer Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="type1">Type 1</SelectItem>
                          <SelectItem value="type2">Type 2</SelectItem>
                          <SelectItem value="type3">Type 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Number Code */}
                    <div>
                      <Label htmlFor="number-code">Number Code</Label>
                      <Input 
                        id="number-code"
                        placeholder="Enter Number Code"
                        className="mt-2"
                        value={formData.numberCode}
                        onChange={(e) => handleInputChange('numberCode', e.target.value)}
                      />
                    </div>

                    {/* Pending Documents */}
                    <div className="flex items-center gap-2 mt-4">
                      <Checkbox id="pending-docs" />
                      <Label htmlFor="pending-docs" className="cursor-pointer">
                        Pending Documents
                      </Label>
                    </div>

                    {/* Active */}
                    <div className="flex items-center gap-2">
                      <Checkbox id="active" defaultChecked className="data-[state=checked]:bg-purple-600" />
                      <Label htmlFor="active" className="cursor-pointer">
                        Active
                      </Label>
                    </div>
                  </div>

                  {/* Employment Section */}
                  <div className="space-y-4 pt-6 border-t">
                    {/* Employment Type */}
                    <div>
                      <Label htmlFor="employment-type">Employment Type</Label>
                      <Select value={formData.employmentType} onValueChange={(value) => handleInputChange('employmentType', value)}>
                        <SelectTrigger id="employment-type" className="mt-2">
                          <SelectValue placeholder="Select Employment Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full-time">Full Time</SelectItem>
                          <SelectItem value="part-time">Part Time</SelectItem>
                          <SelectItem value="self-employed">Self Employed</SelectItem>
                          <SelectItem value="unemployed">Unemployed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Occupation */}
                    <div>
                      <Label htmlFor="occupation">Occupation*</Label>
                      <Input 
                        id="occupation"
                        placeholder="Enter Occupation"
                        className="mt-2"
                        value={formData.occupation}
                        onChange={(e) => handleInputChange('occupation', e.target.value)}
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input 
                        id="company-name"
                        placeholder="Enter Company Name"
                        className="mt-2"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                      />
                    </div>

                    {/* Address */}
                    <div>
                      <Label htmlFor="company-address">Address</Label>
                      <Textarea 
                        id="company-address"
                        placeholder="Enter Address"
                        className="mt-2 min-h-24"
                        value={formData.companyAddress}
                        onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Address Details Section */}
                  <div className="space-y-4">
                    {/* Country */}
                    <div>
                      <Label htmlFor="country">Country*</Label>
                      <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                        <SelectTrigger id="country" className="mt-2">
                          <SelectValue placeholder="SINGAPORE" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="singapore">Singapore</SelectItem>
                          <SelectItem value="malaysia">Malaysia</SelectItem>
                          <SelectItem value="indonesia">Indonesia</SelectItem>
                          <SelectItem value="thailand">Thailand</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Postal Code */}
                    <div>
                      <Label htmlFor="postal-code">Postal Code*</Label>
                      <Input 
                        id="postal-code"
                        placeholder="Enter Postal Code"
                        className="mt-2"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      />
                    </div>

                    {/* Address */}
                    <div>
                      <Label htmlFor="address">Address*</Label>
                      <Input 
                        id="address"
                        placeholder="ENTER ADDRESS"
                        className="mt-2"
                        value={formData.address1}
                        onChange={(e) => handleInputChange('address1', e.target.value)}
                      />
                    </div>

                    {/* Address 2 */}
                    <div>
                      <Label htmlFor="address2">Address 2</Label>
                      <Input 
                        id="address2"
                        placeholder="ENTER ADDRESS"
                        className="mt-2"
                        value={formData.address2}
                        onChange={(e) => handleInputChange('address2', e.target.value)}
                      />
                    </div>

                    {/* Unit */}
                    <div>
                      <Label htmlFor="unit">Unit*</Label>
                      <div className="flex items-center gap-4 mt-2">
                        <Input 
                          id="unit"
                          placeholder="Enter Unit"
                          className="flex-1"
                          disabled={notApplicable}
                          value={formData.unitNo}
                          onChange={(e) => handleInputChange('unitNo', e.target.value)}
                        />
                        <div className="flex items-center gap-2">
                          <Checkbox 
                            id="not-applicable" 
                            checked={notApplicable}
                            onCheckedChange={(checked) => setNotApplicable(checked as boolean)}
                          />
                          <Label htmlFor="not-applicable" className="cursor-pointer whitespace-nowrap">
                            Not Applicable
                          </Label>
                        </div>
                      </div>
                    </div>

                    {/* Telephone No */}
                    <div>
                      <Label htmlFor="telephone">Telephone No.*</Label>
                      <Input 
                        id="telephone"
                        placeholder="Enter Mobile Number"
                        className="mt-2"
                        value={formData.phoneNo}
                        onChange={(e) => handleInputChange('phoneNo', e.target.value)}
                      />
                    </div>

                    {/* Mobile No */}
                    <div>
                      <Label htmlFor="mobile">Mobile No</Label>
                      <Input 
                        id="mobile"
                        placeholder="Enter Mobile No"
                        className="mt-2"
                        value={formData.phoneNo}
                        onChange={(e) => handleInputChange('phoneNo', e.target.value)}
                      />
                    </div>

                    {/* Remarks */}
                    <div>
                      <Label htmlFor="remarks">Remarks</Label>
                      <Input 
                        id="remarks"
                        placeholder="ENTER REMARKS"
                        className="mt-2"
                      />
                    </div>
                  </div>

                  {/* Intelligence Section */}
                  <div className="space-y-4 pt-6 border-t">
                    {/* Due Intelligence */}
                    <div>
                      <Label className="mb-3 block">Due Intelligence</Label>
                      <RadioGroup defaultValue="yes" className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="intelligence-yes" />
                          <Label htmlFor="intelligence-yes" className="cursor-pointer">Yes</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="intelligence-no" />
                          <Label htmlFor="intelligence-no" className="cursor-pointer">No</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Allow Debts */}
                    <div>
                      <Label className="mb-3 block">Allow Debts</Label>
                      <RadioGroup defaultValue="yes" className="flex gap-6">
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="debts-yes" />
                          <Label htmlFor="debts-yes" className="cursor-pointer">Yes</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="debts-no" />
                          <Label htmlFor="debts-no" className="cursor-pointer">No</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Financial Section */}
                  <div className="space-y-4 pt-6 border-t">
                    {/* Source of Income */}
                    <div>
                      <Label htmlFor="income-source">Source of Income</Label>
                      <Select>
                        <SelectTrigger id="income-source" className="mt-2">
                          <SelectValue placeholder="Select Income Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="salary">Salary</SelectItem>
                          <SelectItem value="business">Business</SelectItem>
                          <SelectItem value="investment">Investment</SelectItem>
                          <SelectItem value="pension">Pension</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Monthly Income */}
                    <div>
                      <Label htmlFor="monthly-income">Monthly Income*</Label>
                      <Input 
                        id="monthly-income"
                        placeholder="Enter Monthly Income"
                        className="mt-2"
                      />
                    </div>

                    {/* Credit Limit */}
                    <div>
                      <Label htmlFor="credit-limit">Credit Limit*</Label>
                      <Input 
                        id="credit-limit"
                        placeholder="Enter Credit Limit"
                        className="mt-2"
                      />
                    </div>

                    {/* Threshold Value */}
                    <div>
                      <Label htmlFor="threshold">Threshold Value</Label>
                      <Input 
                        id="threshold"
                        placeholder="Enter Threshold Value"
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end mt-8">
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                  Save
                </Button>
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                  Update
                </Button>
                <Button variant="outline">
                  Clear
                </Button>
                <Button variant="outline" onClick={() => {
                  setShowAddCustomer(false);
                  onClose?.();
                }}>
                  Close [Exit]
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="corporate" className="mt-6">
              <CorporateCustomer 
                initialView="form" 
                onClose={() => {
                  setShowAddCustomer(false);
                  onClose?.();
                }}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Upload Documents Dialog */}
        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Upload Customer Documents</DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-6 py-4">
              {/* ID Front */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">ID Document (Front)</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.idFront ? (
                    <>
                      <img src={uploadedDocuments.idFront} alt="ID Front" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, idFront: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setUploadedDocuments(prev => ({ ...prev, idFront: reader.result as string }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              {/* ID Back */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">ID Document (Back)</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.idBack ? (
                    <>
                      <img src={uploadedDocuments.idBack} alt="ID Back" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, idBack: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setUploadedDocuments(prev => ({ ...prev, idBack: reader.result as string }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              {/* Address Proof */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">Address Proof</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.addressProof ? (
                    <>
                      <img src={uploadedDocuments.addressProof} alt="Address Proof" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, addressProof: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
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
                </div>
              </div>

              {/* Customer Photo */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">Customer Photo</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.customerPhoto ? (
                    <>
                      <img src={uploadedDocuments.customerPhoto} alt="Customer Photo" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, customerPhoto: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <UserCircle2 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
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
                          setUploadedDocuments(prev => ({ ...prev, customerPhoto: reader.result as string }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              {/* MOM Proof */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">MOM Proof</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.momProof ? (
                    <>
                      <img src={uploadedDocuments.momProof} alt="MOM Proof" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, momProof: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setUploadedDocuments(prev => ({ ...prev, momProof: reader.result as string }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              {/* Additional Doc */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-600 uppercase">Additional Doc</Label>
                <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                  {uploadedDocuments.additionalDoc ? (
                    <>
                      <img src={uploadedDocuments.additionalDoc} alt="Additional Document" className="w-full h-full object-cover" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedDocuments(prev => ({ ...prev, additionalDoc: undefined }));
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Click to upload</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*,application/pdf"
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
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
                Close
              </Button>
              <Button onClick={() => setShowUploadDialog(false)} className="bg-blue-600 hover:bg-blue-700">
                Save Documents
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-1">Cash Customers</h1>
        <p className="text-muted-foreground">Manage walk-in and cash transaction customers</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-sidebar-foreground">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Search and Filter */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by name, phone, or customer ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button className="gap-2" onClick={() => setShowAddCustomer(true)}>
            <Plus className="w-4 h-4" />
            Add New Customer
          </Button>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all" className="hover:bg-transparent hover:text-current">All Customers</TabsTrigger>
          <TabsTrigger value="active" className="hover:bg-transparent hover:text-current">Active</TabsTrigger>
          <TabsTrigger value="inactive" className="hover:bg-transparent hover:text-current">Inactive</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="mt-6">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-left">
                    <th className="p-4 text-muted-foreground">Customer ID</th>
                    <th className="p-4 text-muted-foreground">Name</th>
                    <th className="p-4 text-muted-foreground">Contact</th>
                    <th className="p-4 text-muted-foreground">Location</th>
                    <th className="p-4 text-muted-foreground">Transactions</th>
                    <th className="p-4 text-muted-foreground">Total Volume</th>
                    <th className="p-4 text-muted-foreground">Last Transaction</th>
                    <th className="p-4 text-muted-foreground">Risk Level</th>
                    <th className="p-4 text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-4 text-sidebar-foreground">{customer.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="text-sidebar-foreground">{customer.name}</div>
                            <Badge className={customer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {customer.status}
                            </Badge>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          <span>{customer.phone}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{customer.location}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sidebar-foreground">{customer.totalTransactions}</td>
                      <td className="p-4 text-sidebar-foreground">
                        ${customer.totalVolume.toLocaleString()}
                      </td>
                      <td className="p-4 text-muted-foreground">{customer.lastTransaction}</td>
                      <td className="p-4">
                        <Badge className={riskConfig[customer.riskLevel].color}>
                          {riskConfig[customer.riskLevel].label}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Customer Activity Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <h3 className="text-sidebar-foreground mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {mockCustomers.slice(0, 3).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sidebar-foreground">{customer.name}</div>
                    <div className="text-sm text-muted-foreground">{customer.lastTransaction}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sidebar-foreground">${customer.totalVolume.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">{customer.totalTransactions} txns</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-sidebar-foreground mb-4">Risk Distribution</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Low Risk</span>
                <span className="text-sidebar-foreground">85%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Medium Risk</span>
                <span className="text-sidebar-foreground">12%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '12%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">High Risk</span>
                <span className="text-sidebar-foreground">3%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '3%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}