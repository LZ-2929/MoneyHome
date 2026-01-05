import React, { useState } from 'react';
import { Search, Plus, Building2, Users, DollarSign, TrendingUp, Mail, Phone, MapPin, FileText, Upload, UserCircle2, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';

interface CorporateCustomer {
  id: string;
  rba: string;
  customerCode: string;
  companyName: string;
  customerType: string;
  nricNo: string;
  dob: string;
  nationality: string;
  phone: string;
  address1: string;
  address2: string;
  balance: number;
  industry: string;
  accountType: 'standard' | 'premium' | 'enterprise';
  status: 'active' | 'pending' | 'inactive';
}

const mockCorporateCustomers: CorporateCustomer[] = [
  {
    id: '1',
    rba: 'Low [10] UNVERIFIED',
    customerCode: 'KAKA MONEY CHANGER',
    companyName: 'KAKA MONEY CHANGER',
    customerType: 'Local Trading',
    nricNo: '9897147E',
    dob: '01/11/1985',
    nationality: 'SINGAPOREAN',
    phone: '94620988',
    address1: '73 KALLANG BAHRU',
    address2: 'NIL',
    balance: 1520.00,
    industry: 'Money Changer',
    accountType: 'standard',
    status: 'active'
  },
  {
    id: '2',
    rba: 'Medium [20] VERIFIED',
    customerCode: 'GLOBAL REMIT PTE LTD',
    companyName: 'GLOBAL REMIT PTE LTD',
    customerType: 'Local Trading',
    nricNo: '201234567K',
    dob: '15/03/1980',
    nationality: 'SINGAPOREAN',
    phone: '62345678',
    address1: '123 GEYLANG ROAD',
    address2: '#02-123',
    balance: 3450.50,
    industry: 'Remittance',
    accountType: 'premium',
    status: 'active'
  },
  {
    id: '3',
    rba: 'High [30] VERIFIED',
    customerCode: 'FAST TRANSFER SERVICES',
    companyName: 'FAST TRANSFER SERVICES',
    customerType: 'Corporate',
    nricNo: '198765432M',
    dob: '22/07/1975',
    nationality: 'MALAYSIAN',
    phone: '91234567',
    address1: '45 BEACH ROAD',
    address2: '#10-01 THE PLAZA',
    balance: 8900.00,
    industry: 'Financial Services',
    accountType: 'enterprise',
    status: 'active'
  },
  {
    id: '4',
    rba: 'Low [15] UNVERIFIED',
    customerCode: 'QUICK CASH EXCHANGE',
    companyName: 'QUICK CASH EXCHANGE',
    customerType: 'Local Trading',
    nricNo: '8756432G',
    dob: '10/09/1990',
    nationality: 'INDIAN',
    phone: '98765432',
    address1: '78 LITTLE INDIA',
    address2: 'NIL',
    balance: 2100.75,
    industry: 'Money Changer',
    accountType: 'standard',
    status: 'active'
  },
  {
    id: '5',
    rba: 'Medium [25] PENDING',
    customerCode: 'SUNRISE FOREX',
    companyName: 'SUNRISE FOREX',
    customerType: 'Corporate',
    nricNo: '199012345H',
    dob: '05/12/1988',
    nationality: 'CHINESE',
    phone: '87654321',
    address1: '90 ORCHARD ROAD',
    address2: '#05-10 PLAZA SINGAPURA',
    balance: 5600.25,
    industry: 'Foreign Exchange',
    accountType: 'premium',
    status: 'pending'
  }
];

interface CorporateCustomerProps {
  initialView?: 'form' | 'list';
  onClose?: () => void;
}

export function CorporateCustomer({ initialView = 'list', onClose }: CorporateCustomerProps = {}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [showAddForm, setShowAddForm] = useState(initialView === 'form');
  const [formTab, setFormTab] = useState('general');
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState<{
    businessRegistration?: string;
    acraDocument?: string;
    bankStatement?: string;
    authorizationLetter?: string;
  }>({});

  const filteredCustomers = mockCorporateCustomers.filter(customer => {
    const matchesSearch = customer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.customerCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.nricNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedTab === 'all' || customer.status === selectedTab;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Corporate Clients', value: '486', icon: Building2, color: 'bg-blue-100 text-blue-600' },
    { label: 'Active Accounts', value: '412', icon: TrendingUp, color: 'bg-green-100 text-green-600' },
    { label: 'Total Volume', value: '$8.5M', icon: DollarSign, color: 'bg-purple-100 text-purple-600' },
    { label: 'Enterprise Clients', value: '45', icon: Users, color: 'bg-orange-100 text-orange-600' }
  ];

  const accountTypeConfig = {
    standard: { color: 'bg-gray-100 text-gray-800', label: 'Standard' },
    premium: { color: 'bg-blue-100 text-blue-800', label: 'Premium' },
    enterprise: { color: 'bg-purple-100 text-purple-800', label: 'Enterprise' }
  };

  const statusConfig = {
    active: { color: 'bg-green-100 text-green-800', label: 'Active' },
    pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
    inactive: { color: 'bg-gray-100 text-gray-800', label: 'Inactive' }
  };

  // If showing add form, render the form instead
  if (showAddForm) {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        {/* Form Tabs */}
        <Tabs value={formTab} onValueChange={setFormTab}>
          <TabsList className="bg-white border border-gray-300 p-0 h-auto w-full justify-start rounded-none mb-6">
            <TabsTrigger 
              value="general"
              className="bg-transparent border-none rounded-none px-8 py-3 data-[state=inactive]:text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:bg-transparent relative data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[3px] data-[state=active]:after:bg-blue-600 data-[state=active]:after:rounded-none transition-colors"
            >
              General
            </TabsTrigger>
            <TabsTrigger 
              value="contact"
              className="bg-transparent border-none rounded-none px-8 py-3 data-[state=inactive]:text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:bg-transparent relative data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[3px] data-[state=active]:after:bg-blue-600 data-[state=active]:after:rounded-none transition-colors"
            >
              Contact
            </TabsTrigger>
            <TabsTrigger 
              value="beneficiary"
              className="bg-transparent border-none rounded-none px-8 py-3 data-[state=inactive]:text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:bg-transparent relative data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[3px] data-[state=active]:after:bg-blue-600 data-[state=active]:after:rounded-none transition-colors"
            >
              Beneficiary
            </TabsTrigger>
          </TabsList>

          {/* General Tab */}
          <TabsContent value="general">
            <Card className="p-8 border-2">
              <h3 className="mb-6">General</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <Label htmlFor="code">Code *</Label>
                  <Input id="code" placeholder="Code" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="threshold">Threshold</Label>
                  <Input id="threshold" placeholder="Threshold" className="mt-2" />
                </div>
                <div className="flex items-end gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="active" />
                    <Label htmlFor="active">Active</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="agent" />
                    <Label htmlFor="agent">Agent</Label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="tradingType">Trading Type</Label>
                  <select id="tradingType" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                    <option>Select</option>
                    <option>Local Trading</option>
                    <option>Corporate</option>
                    <option>International</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="customerType">M&S Customer Type</Label>
                  <select id="customerType" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                    <option>Retail</option>
                    <option>Wholesale</option>
                    <option>Corporate</option>
                  </select>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Company Section */}
              <h3 className="mb-6">Company</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="customerName">Customer Name *</Label>
                    <Input id="customerName" placeholder="ENTER CUSTOMER NAME" className="mt-2" />
                  </div>
                  
                  <div>
                    <Label htmlFor="regnNo">Regn No</Label>
                    <Input id="regnNo" placeholder="ENTER REGISTER NO" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="telephoneDate">Telephone Date</Label>
                    <Input id="telephoneDate" type="date" placeholder="dd-mm-yyyy" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="license">License</Label>
                    <Input id="license" placeholder="ENTER LICENSE" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="validFrom">Valid From</Label>
                    <Input id="validFrom" type="date" placeholder="Date Valid From" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="issuingAuthority">Issuing Authority</Label>
                    <Input id="issuingAuthority" placeholder="ENTER ISSUING AUTHORITY" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="companyCountry">Country *</Label>
                    <select id="companyCountry" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                      <option>Select Country</option>
                      <option>Singapore</option>
                      <option>Malaysia</option>
                      <option>Indonesia</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="companyPostalCode">Postal Code *</Label>
                    <Input id="companyPostalCode" placeholder="ENTER POSTAL CODE" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="companyAddress">Address</Label>
                    <Input id="companyAddress" placeholder="ENTER ADDRESS" className="mt-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="type">Type</Label>
                      <select id="type" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                        <option>Select</option>
                        <option>Private Limited</option>
                        <option>Public Limited</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" placeholder="ENTER PHONE NO" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="turnOver">Turn Over</Label>
                    <Input id="turnOver" placeholder="ENTER TURN OVER" className="mt-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="validTill">Valid Till</Label>
                      <Input id="validTill" type="date" placeholder="Date Valid Till" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="unitNo">Unit/No *</Label>
                    <Input id="unitNo" placeholder="ENTER UNIT/NO" className="mt-2" />
                  </div>

                  <div className="flex items-center space-x-2 mt-8">
                    <Checkbox id="notApplicable" />
                    <Label htmlFor="notApplicable">Not Applicable</Label>
                  </div>

                  <div>
                    <Label htmlFor="phone1">Phone1 *</Label>
                    <Input id="phone1" placeholder="ENTER PHONE NUMBER" className="mt-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone2">Phone2</Label>
                      <Input id="phone2" placeholder="ENTER PHONE NUMBER" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="fax">Fax</Label>
                      <Input id="fax" placeholder="Enter Fax" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="companyMobile">Mobile</Label>
                    <Input id="companyMobile" placeholder="ENTER MOBILE" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="companyEmail">Email</Label>
                    <Input id="companyEmail" type="email" placeholder="ENTER EMAIL" className="mt-2" />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Label htmlFor="remarks">Remarks</Label>
                <Textarea id="remarks" placeholder="ENTER REMARKS" className="mt-2" rows={3} />
              </div>

              <div className="mt-6">
                <Label className="mb-3 block">Check List</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="acra" />
                    <Label htmlFor="acra">ACRA Copy</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="companyMemo" />
                    <Label htmlFor="companyMemo">Company Memorandum</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="licenseCopy" />
                    <Label htmlFor="licenseCopy">License Copy</Label>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Label htmlFor="memberCode">Member Code</Label>
                <Input id="memberCode" placeholder="ENTER MEMBER CODE" className="mt-2" />
              </div>

              <Separator className="my-8" />

              {/* Company Representative Section */}
              <h3 className="mb-6">Company Representative</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="contact">Contact *</Label>
                    <Input id="contact" placeholder="ENTER CONTACT NAME" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="nricNo">NRIC No *</Label>
                    <Input id="nricNo" placeholder="ENTER NRIC NO/ACRA" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="repNationality">Nationality *</Label>
                    <Input id="repNationality" placeholder="Select Nationality" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="repCountry">Country *</Label>
                    <div className="flex gap-2 mt-2">
                      <select className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option>Select Country</option>
                        <option>Singapore</option>
                        <option>Malaysia</option>
                      </select>
                      <Button variant="outline" size="icon">
                        <Upload className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="repPostalCode">Postal Code</Label>
                    <div className="flex gap-2 mt-2">
                      <Input id="repPostalCode" placeholder="ENTER POSTAL CODE" />
                      <Button variant="outline">Copy Address</Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="repAddress">Address</Label>
                    <Input id="repAddress" placeholder="ENTER ADDRESS" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="repAddress2">Address 2</Label>
                    <Input id="repAddress2" placeholder="ENTER ADDRESS" className="mt-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="repUnitNo">Unit/No *</Label>
                      <Input id="repUnitNo" placeholder="ENTER UNIT/NO" className="mt-2" />
                    </div>
                    <div className="flex items-end">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="repNotApplicable" />
                        <Label htmlFor="repNotApplicable">Not Applicable</Label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input id="phoneNumber" placeholder="ENTER PHONE NUMBER" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="repEmail">Email</Label>
                    <Input id="repEmail" type="email" placeholder="ENTER EMAIL" className="mt-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="identifierType">Identifier Type *</Label>
                    <select id="identifierType" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                      <option>Select</option>
                      <option>NRIC</option>
                      <option>Passport</option>
                      <option>FIN</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" className="mt-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="repFax">Fax</Label>
                      <Input id="repFax" placeholder="ENTER FAX" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="dob">DOB</Label>
                    <Input id="dob" type="date" placeholder="dd-mm-yyyy" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="position">Position *</Label>
                    <select id="position" className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2">
                      <option>Select Position</option>
                      <option>Director</option>
                      <option>Manager</option>
                      <option>Representative</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="doe">DOE</Label>
                    <Input id="doe" type="date" placeholder="dd-mm-yyyy" className="mt-2" />
                  </div>

                  <div>
                    <Label className="mb-3 block">ACRA Copy</Label>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>
                      <span className="text-sm text-muted-foreground">No file chosen</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Allowed format: .pdf, .png, .jpg. Max upload size 2Mb</p>
                  </div>

                  <div>
                    <Label className="mb-3 block">Company Memorandum</Label>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>
                      <span className="text-sm text-muted-foreground">No file chosen</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Allowed format: .pdf, .png, .jpg. Max upload size 2Mb</p>
                  </div>

                  <div>
                    <Label className="mb-3 block">License Copy</Label>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>
                      <span className="text-sm text-muted-foreground">No file chosen</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Allowed format: .pdf, .png, .jpg. Max upload size 2Mb</p>
                  </div>

                  <div>
                    <Label className="mb-3 block">Allow Online</Label>
                    <RadioGroup defaultValue="yes">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="allowOnlineYes" />
                          <Label htmlFor="allowOnlineYes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="allowOnlineNo" />
                          <Label htmlFor="allowOnlineNo">No</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-8">
                <Button className="bg-cyan-500 hover:bg-cyan-600">Save</Button>
                <Button className="bg-cyan-500 hover:bg-cyan-600">Submit</Button>
                <Button className="bg-blue-500 hover:bg-blue-600">Cancel</Button>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => {
                    setShowAddForm(false);
                    onClose?.();
                  }}
                >
                  Close [Exit]
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact">
            <Card className="p-6">
              <h3 className="mb-4">Contact Information</h3>
              <p className="text-muted-foreground">Contact details will be displayed here.</p>
            </Card>
          </TabsContent>

          {/* Beneficiary Tab */}
          <TabsContent value="beneficiary">
            <Card className="p-6">
              <h3 className="mb-4">Beneficiary Information</h3>
              <p className="text-muted-foreground">Beneficiary details will be displayed here.</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-1">Corporate Customers</h1>
        <p className="text-muted-foreground">Manage business accounts and corporate clients</p>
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
                placeholder="Search by company name, customer code, or NRIC..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button 
            className="gap-2 bg-blue-600 hover:bg-blue-700"
            onClick={() => setShowAddForm(true)}
          >
            <Plus className="w-4 h-4" />
            Add Corporate Client
          </Button>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Clients</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="mt-6">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr className="text-left">
                    <th className="p-3 text-muted-foreground text-sm">S.No.</th>
                    <th className="p-3 text-muted-foreground text-sm">RBA</th>
                    <th className="p-3 text-muted-foreground text-sm">Customer/Code</th>
                    <th className="p-3 text-muted-foreground text-sm">Customer Name</th>
                    <th className="p-3 text-muted-foreground text-sm">Customer Type</th>
                    <th className="p-3 text-muted-foreground text-sm">NRIC No</th>
                    <th className="p-3 text-muted-foreground text-sm">DOB</th>
                    <th className="p-3 text-muted-foreground text-sm">Nationality</th>
                    <th className="p-3 text-muted-foreground text-sm">iPhone</th>
                    <th className="p-3 text-muted-foreground text-sm">Address1</th>
                    <th className="p-3 text-muted-foreground text-sm">Address2</th>
                    <th className="p-3 text-muted-foreground text-sm">Balance</th>
                    <th className="p-3 text-muted-foreground text-sm">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer, index) => (
                    <tr key={customer.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="p-3 text-sm">{index + 1}</td>
                      <td className="p-3 text-sm">
                        <div className="whitespace-nowrap">{customer.rba}</div>
                      </td>
                      <td className="p-3">
                        <div className="text-sm text-blue-600">{customer.customerCode}</div>
                      </td>
                      <td className="p-3 text-sm">{customer.companyName}</td>
                      <td className="p-3 text-sm">{customer.customerType}</td>
                      <td className="p-3 text-sm">{customer.nricNo}</td>
                      <td className="p-3 text-sm">{customer.dob}</td>
                      <td className="p-3 text-sm">{customer.nationality}</td>
                      <td className="p-3 text-sm">{customer.phone}</td>
                      <td className="p-3 text-sm">{customer.address1}</td>
                      <td className="p-3 text-sm">{customer.address2}</td>
                      <td className="p-3 text-sm">{customer.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="p-3">
                        <Button variant="link" size="sm" className="text-blue-600 h-auto p-0">
                          1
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

      {/* Industry Distribution and Top Clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <h3 className="text-sidebar-foreground mb-4">Industry Distribution</h3>
          <div className="space-y-4">
            {[
              { name: 'Manufacturing', percentage: 28, color: 'bg-blue-500' },
              { name: 'Technology', percentage: 24, color: 'bg-purple-500' },
              { name: 'Retail', percentage: 18, color: 'bg-green-500' },
              { name: 'Healthcare', percentage: 15, color: 'bg-orange-500' },
              { name: 'Energy', percentage: 15, color: 'bg-yellow-500' }
            ].map((industry, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{industry.name}</span>
                  <span className="text-sidebar-foreground">{industry.percentage}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className={`${industry.color} h-2 rounded-full`} style={{ width: `${industry.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-sidebar-foreground mb-4">Top Clients by Volume</h3>
          <div className="space-y-4">
            {mockCorporateCustomers.slice(0, 5).map((customer) => (
              <div key={customer.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sidebar-foreground">{customer.companyName}</div>
                    <div className="text-sm text-muted-foreground">{customer.industry}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sidebar-foreground">
                    ${customer.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-sm text-muted-foreground">{customer.customerType}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upload Documents Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upload Corporate Documents</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-6 py-4">
            {/* Business Registration */}
            <div className="space-y-2">
              <Label className="text-sm text-gray-600 uppercase">Business Registration</Label>
              <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                {uploadedDocuments.businessRegistration ? (
                  <>
                    <img src={uploadedDocuments.businessRegistration} alt="Business Registration" className="w-full h-full object-cover" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedDocuments(prev => ({ ...prev, businessRegistration: undefined }));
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
                        setUploadedDocuments(prev => ({ ...prev, businessRegistration: reader.result as string }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>

            {/* ACRA Document */}
            <div className="space-y-2">
              <Label className="text-sm text-gray-600 uppercase">ACRA Document</Label>
              <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                {uploadedDocuments.acraDocument ? (
                  <>
                    <img src={uploadedDocuments.acraDocument} alt="ACRA Document" className="w-full h-full object-cover" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedDocuments(prev => ({ ...prev, acraDocument: undefined }));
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
                        setUploadedDocuments(prev => ({ ...prev, acraDocument: reader.result as string }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>

            {/* Bank Statement */}
            <div className="space-y-2">
              <Label className="text-sm text-gray-600 uppercase">Bank Statement</Label>
              <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                {uploadedDocuments.bankStatement ? (
                  <>
                    <img src={uploadedDocuments.bankStatement} alt="Bank Statement" className="w-full h-full object-cover" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedDocuments(prev => ({ ...prev, bankStatement: undefined }));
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
                        setUploadedDocuments(prev => ({ ...prev, bankStatement: reader.result as string }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>
            </div>

            {/* Authorization Letter */}
            <div className="space-y-2">
              <Label className="text-sm text-gray-600 uppercase">Authorization Letter</Label>
              <div className="relative aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden group cursor-pointer hover:border-blue-500 transition-colors">
                {uploadedDocuments.authorizationLetter ? (
                  <>
                    <img src={uploadedDocuments.authorizationLetter} alt="Authorization Letter" className="w-full h-full object-cover" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedDocuments(prev => ({ ...prev, authorizationLetter: undefined }));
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
                        setUploadedDocuments(prev => ({ ...prev, authorizationLetter: reader.result as string }));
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