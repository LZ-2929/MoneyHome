import React, { use, useEffect, useState } from 'react';
import { Search, Download,FileText, FileDown, Filter, Users, Building2, Printer, X, ScanLine, Upload, FileUp, CalendarIcon, Edit, Camera } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useFetch } from '@/hooks/useFetch';
import cashCustomerService from '@/services/cashCustomerService';
import corporateCustomerService from '@/services/corporateCustomerService';
import { useDebounce } from '@/hooks/useDebounce';
import { useForm, Controller } from 'react-hook-form';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format } from "date-fns";

import { CustomerDetailsView } from './CustomerDetailsView';
import { CorporateCustomerDetailsView } from './CorporateCustomerDetailsView';


export function CustomerList() {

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
  }

  interface PaginationMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  }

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
  };

  // State for customers
  const [cashCustomers, setCashCustomer] = useState<CashCustomer[]>([]);
  const [corporateCustomers, setCorporateCustomer] = useState<CorporateCustomer[]>([]);
  const [activeTab, setActiveTab] = useState<'cash' | 'corporate'>('cash');

  // Modal state
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [customerModalTab, setCustomerModalTab] = useState<'cash' | 'corporate'>('cash');
  const [editState, setEditState] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);

  // Upload state
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, File[]>>({});
  const [showUploadDocModal, setShowUploadDocModal] = useState(false);
  const [documents, setDocuments] = useState({
    nricFront: null as File | null,
    nricBack: null as File | null,
    customerPhoto: null as File | null,
    momDocument: null as File | null,
    addressProof: null as File | null,
    additionalDocs: [] as File[],
  });

  // Fetch hooks
  const { loading: cashCustomerLoading, execute: executeCashCustomer, error: errcashCustomer, meta: cashCustomerMeta} = useFetch(cashCustomerService.getAll);
  const { loading: corporateCustomerLoading, execute: executeCorporateCustomer, error: errCorporateCustomer, meta: corporateCustomerMeta} = useFetch(corporateCustomerService.getAll);

  // Refresh helpers
  const refreshCashCustomers = async () => {
    const res = await executeCashCustomer({ pageSize: 10, page: 1 });
    setCashCustomer(res.data ?? []);
  };

  const refreshCorporateCustomers = async () => {
    const res = await executeCorporateCustomer({ pageSize: 10, page: 1 });
    setCorporateCustomer(res.data ?? []);
  };

  // Handle edit click
  const handleEditCustomer = (customer: CashCustomer | CorporateCustomer, type: 'cash' | 'corporate') => {
    setCustomerModalTab(type);
    setPendingData(customer);
    setShowCustomerDialog(true);
    setEditState(true);

    // Ensure uploadedDocs entry exists
    setUploadedDocs(prev => ({
      ...prev,
      [customer.id]: prev[customer.id] || []
    }));
  };

  // Cash Customer States
  const [cashLocation, setCashLocation] = useState('');
  const [cashNameFilter, setCashNameFilter] = useState('');
  const [cashPhoneFilter, setCashPhoneFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [cashEntriesPerPage, setCashEntriesPerPage] = useState('10');
  const [cashCurrentPage, setCashCurrentPage] = useState(1);

  // Corporate Customer States
  const [corpLocation, setCorpLocation] = useState('');
  const [corpPhoneFilter, setCorpPhoneFilter] = useState('');
  const [registrationFilter, setRegistrationFilter] = useState('');
  const [licenseFilter, setLicenseFilter] = useState('');
  const [corpStatus, setCorpStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [corpCustomerTypeFilter, setCorpCustomerTypeFilter] = useState<'all' | 'agent' | 'bank'>('all');
  const [tradingTypeFilter, setTradingTypeFilter] = useState<'all' | 'Local' | 'Overseas'>('all');
  const [masCustomerTypeFilter, setMasCustomerTypeFilter] = useState('all');
  const [corpEntriesPerPage, setCorpEntriesPerPage] = useState('10');
  const [corpCurrentPage, setCorpCurrentPage] = useState(1);

  // Filter cash customers
  const debouncedCashLocationSearch = useDebounce(cashLocation, 500);
  const debouncedCashNameSearch = useDebounce(cashNameFilter, 500);
  const debouncedCashPhoneSearch = useDebounce(cashPhoneFilter, 500);
  const debouncedCorpLocationSearch = useDebounce(corpLocation, 500);
  const debouncedCorpPhoneSearch = useDebounce(corpPhoneFilter, 500);

  useEffect(() => {
    if (activeTab === 'cash') {
      (async () => {
        const params = {
          pageSize: cashEntriesPerPage,
          page: cashCurrentPage,
          locationQuery: debouncedCashLocationSearch,
          nameQuery: debouncedCashNameSearch,
          phoneQuery: debouncedCashPhoneSearch,
          ...(statusFilter !== 'all' && { active: statusFilter === 'active' }),
        };
        const cashCustomer = await executeCashCustomer(params);
        setCashCustomer(cashCustomer.data ?? []);
      })();
    } else if (activeTab === 'corporate') {
      (async () => {
        const params = {
          pageSize: corpEntriesPerPage,
          page: corpCurrentPage,
          locationQuery: debouncedCorpLocationSearch,
          phoneQuery: debouncedCorpPhoneSearch,
          ...(corpStatus !== 'all' && { active: corpStatus === 'active' }),
        };
        const corporateCustomer = await executeCorporateCustomer(params);
        setCorporateCustomer(corporateCustomer.data ?? []);
      })();
    }
  }, [debouncedCashLocationSearch, debouncedCashNameSearch, debouncedCashPhoneSearch, statusFilter, cashEntriesPerPage, cashCurrentPage, corpEntriesPerPage, corpCurrentPage, debouncedCorpLocationSearch, debouncedCorpPhoneSearch, corpStatus, activeTab]);

  // Pagination for cash customers
  const cashTotalPages = cashCustomerMeta?.last_page ?? 0;
  const cashStartIndex = (cashCustomerMeta?.current_page - 1) * parseInt(cashEntriesPerPage);
  const cashEndIndex = (cashStartIndex + cashCustomerMeta?.per_page) > cashCustomerMeta?.total ? cashCustomerMeta?.total : (cashStartIndex + cashCustomerMeta?.per_page);
  const cashTotalCount = cashCustomerMeta?.total;

  // Pagination for corporate customers
  const corpTotalPages = corporateCustomerMeta?.last_page ?? 0;
  const corpStartIndex = (corporateCustomerMeta?.current_page - 1) * parseInt(corpEntriesPerPage);
  const corpEndIndex = (corpStartIndex + corporateCustomerMeta?.per_page) > corporateCustomerMeta?.total ? corporateCustomerMeta?.total : (corpStartIndex + corporateCustomerMeta?.per_page);
  const corpTotalCount = corporateCustomerMeta?.total;

  const handleExport = (format: string) => {
    toast.success(`Export as ${format.toUpperCase()} would be implemented here`);
  };

  const handleDocumentUpload = (documentType: string, file: File) => {
    if (documentType === 'additionalDocs') {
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
    if (documentType === 'additionalDocs' && index !== undefined) {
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

  const renderPagination = (currentPage: number, totalPages: number, setCurrentPage: (page: number) => void) => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={currentPage === i ? 'default' : 'outline'}
          size="sm"
          onClick={() => setCurrentPage(i)}
          className="h-8 w-8 p-0"
        >
          {i}
        </Button>
      );
    }

    return pages;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="mb-1">Customer List</h1>
          <p className="text-muted-foreground">
            View and manage cash and corporate customer listings
          </p>
        </div>
        <Button 
          onClick={() => {
            setPendingData(null);          // new customer
            setShowCustomerDialog(true);   // open dialog
            setCustomerModalTab('cash');   // default tab is cash, user can switch
            setEditState(false);             // form is in create mode
          }}
          className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
          title="Add New Customer"
        >
          <Users className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'cash' | 'corporate')}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="cash" className="gap-2">
            <Users className="h-4 w-4" />
            Cash Customers
          </TabsTrigger>
          <TabsTrigger value="corporate" className="gap-2">
            <Building2 className="h-4 w-4" />
            Corporate Customers
          </TabsTrigger>
        </TabsList>

        {/* Cash Customers Tab */}
        <TabsContent value="cash" className="space-y-6">
          {/* Filter Card */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Search Filters
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="cash-location">Branch</Label>
                    <Input
                      id="cash-location"
                      placeholder="Enter Branch (e.g., L001)"
                      value={cashLocation}
                      onChange={(e) => setCashLocation(e.target.value)}
                    />
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="cash-name">Customer Name</Label>
                    <Input
                      id="cash-name"
                      placeholder="Enter customer name"
                      value={cashNameFilter}
                      onChange={(e) => setCashNameFilter(e.target.value)}
                    />
                  </div>

                  {/* Phone No */}
                  <div className="space-y-2">
                    <Label htmlFor="cash-phone">Phone Number</Label>
                    <Input
                      id="cash-phone"
                      placeholder="Enter phone number"
                      value={cashPhoneFilter}
                      onChange={(e) => setCashPhoneFilter(e.target.value)}
                    />
                  </div>

                  {/* Status Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select value={statusFilter} onValueChange={(value: 'all' | 'active' | 'inactive') => setStatusFilter(value)}>
                      <SelectTrigger id="status">
                        <SelectValue placeholder="All Customers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
                        <SelectItem value="active">Active Only</SelectItem>
                        <SelectItem value="inactive">Inactive Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                      onClick={() => {
                        setCashLocation('');
                        setCashNameFilter('');
                        setCashPhoneFilter('');
                        setStatusFilter('all');
                        setCashCurrentPage(1);
                      }}
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf')}
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      <FileDown className="h-4 w-4" />
                      Export PDF
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Customer Records</CardTitle>
                <div className="flex items-center gap-2">
                  <Label htmlFor="cash-entries" className="text-sm text-muted-foreground">
                    Show
                  </Label>
                  <Select value={cashEntriesPerPage} onValueChange={setCashEntriesPerPage}>
                    <SelectTrigger id="cash-entries" className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="sticky top-0 bg-table-header z-10">
                    <TableRow>
                      <TableHead className="w-16">S.No.</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Cust Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Mobile No</TableHead>
                      <TableHead>Telephone No</TableHead>
                      <TableHead>DOB</TableHead>
                      <TableHead>NRIC No</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cashCustomers.length > 0 ? (
                      cashCustomers.map((customer, index) => (
                        <TableRow key={customer.id}>
                          <TableCell className="text-muted-foreground">
                            {cashStartIndex + index + 1}
                          </TableCell>
                          <TableCell>{customer.location.name}</TableCell>
                          <TableCell>
                            <Badge
                              variant={'secondary'}
                            >
                              {customer.customer_code}
                            </Badge>
                          </TableCell>
                          <TableCell>{customer.name}</TableCell>
                          <TableCell>{customer.mobile_no}</TableCell>
                          <TableCell>{customer.telephone_no}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.dob}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.ic}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={customer.active  ? 'default' : 'secondary'}
                              className={customer.active ? 'bg-green-600' : ''}
                            >
                              {customer.active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                              <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      handleEditCustomer(customer, 'cash');
                                      setEditState(true);
                                    }}
                                    className="h-8 w-8 p-0"
                                  >
                                <Edit className="h-4 w-4" />
                              </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center h-32 text-muted-foreground">
                          No customers found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {cashCustomers.length > 0 && (
                <div className="flex items-center justify-between border-t px-6 py-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {cashStartIndex + 1} to {cashEndIndex} of{' '}
                    {cashTotalCount} entries
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCashCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={cashCurrentPage === 1}
                    >
                      Previous
                    </Button>
                    {renderPagination(cashCurrentPage, cashTotalPages, setCashCurrentPage)}
                    {cashTotalPages > 5 && cashCurrentPage < cashTotalPages - 2 && (
                      <>
                        <span className="px-1">...</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCashCurrentPage(cashTotalPages)}
                          className="h-8 w-8 p-0"
                        >
                          {cashTotalPages}
                        </Button>
                      </>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCashCurrentPage((p) => Math.min(cashTotalPages, p + 1))}
                      disabled={cashCurrentPage === cashTotalPages}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Corporate Customers Tab */}
        <TabsContent value="corporate" className="space-y-6">
          {/* Filter Card */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Search Filters
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="corp-location">Branch</Label>
                    <Input
                      id="corp-location"
                      placeholder="Enter Branch (e.g., L001)"
                      value={corpLocation}
                      onChange={(e) => setCorpLocation(e.target.value)}
                    />
                  </div>

                  {/* Phone No */}
                  <div className="space-y-2">
                    <Label htmlFor="cash-phone">Phone Number</Label>
                    <Input
                      id="cash-phone"
                      placeholder="Enter phone number"
                      value={corpPhoneFilter}
                      onChange={(e) => setCorpPhoneFilter(e.target.value)}
                    />
                  </div>

                  {/* Regisation No. Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="registrationFilter">Regisation Number</Label>
                    <Input
                      id="registrationFilter"
                      placeholder="Enter Registration  number"
                      value={registrationFilter}
                      onChange={(e) => setRegistrationFilter(e.target.value)}
                    />
                  </div>

                  {/* MC License Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="licenseFilter">MC License Number</Label>
                    <Input
                      id="licenseFilter"
                      placeholder="Enter License number"
                      value={licenseFilter}
                      onChange={(e) => setLicenseFilter(e.target.value)}
                    />
                  </div>

                  {/* Status Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select value={corpStatus} onValueChange={(value: 'all' | 'active' | 'inactive') => setCorpStatus(value)}>
                      <SelectTrigger id="status">
                        <SelectValue placeholder="All Customers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
                        <SelectItem value="active">Active Only</SelectItem>
                        <SelectItem value="inactive">Inactive Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Agent/Bank Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="customer-type">Type of Customer</Label>
                    <Select value={corpCustomerTypeFilter} onValueChange={(value: 'all' | 'agent' | 'bank') => setCorpCustomerTypeFilter(value)}>
                      <SelectTrigger id="customer-type">
                        <SelectValue placeholder="All Customers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="bank">Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Trading Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="tradying-type">Trading Type</Label>
                    <Select value={tradingTypeFilter} onValueChange={(value: 'all' | 'Local' | 'Overseas') => setTradingTypeFilter(value)}>
                      <SelectTrigger id="trading-type">
                        <SelectValue placeholder="All Customers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
                        <SelectItem value="Local">Local</SelectItem>
                        <SelectItem value="Overseas">Overseas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* MAS Customer Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="mas-customer-type">MAS Customer Type</Label>
                    <Select value={masCustomerTypeFilter} onValueChange={(value:any) => setMasCustomerTypeFilter(value)}>
                      <SelectTrigger id="mas-customer-type">
                        <SelectValue placeholder="All Customers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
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

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setCorpLocation('');
                        setCorpPhoneFilter('');
                        setCorpStatus('all');
                      }}
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf')}
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      <FileDown className="h-4 w-4" />
                      Export PDF
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Customer Records</CardTitle>
                <div className="flex items-center gap-2">
                  <Label htmlFor="corp-entries" className="text-sm text-muted-foreground">
                    Show
                  </Label>
                  <Select value={corpEntriesPerPage} onValueChange={setCorpEntriesPerPage}>
                    <SelectTrigger id="corp-entries" className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="sticky top-0 bg-table-header z-10">
                    <TableRow>
                      <TableHead className="w-16">S.No.</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Cust Code</TableHead>
                      <TableHead>Customer Name</TableHead>
                      <TableHead>Phone Number</TableHead>
                      <TableHead>Representative Person</TableHead>
                      <TableHead>Rep Phone Number</TableHead>
                      <TableHead>Rep Email</TableHead>
                      <TableHead>Company Reg No</TableHead>
                      <TableHead>Money Changer License</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {corporateCustomers.length > 0 ? (
                      corporateCustomers.map((customer, index) => (
                        <TableRow key={customer.id}>
                          <TableCell className="text-muted-foreground">
                            {corpStartIndex + index + 1}
                          </TableCell>
                          <TableCell className="max-w-xs">
                            {customer.location.name}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={'secondary'}
                            >
                              {customer.customer_code}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs">
                            {customer.name}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.phone1 || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.repName || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.repPhoneNumber || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.repEmail || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.register_no || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.mc_license_no || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            <Badge
                              variant={customer.active  ? 'default' : 'secondary'}
                              className={customer.active ? 'bg-green-600' : ''}
                            >
                              {customer.active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                              <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      handleEditCustomer(customer, 'corporate');
                                      setEditState(true);
                                    }}
                                    className="h-8 w-8 p-0"
                                  >
                                <Edit className="h-4 w-4" />
                              </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center h-32 text-muted-foreground">
                          No customers found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {corporateCustomers.length > 0 && (
                <div className="flex items-center justify-between border-t px-6 py-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {corpStartIndex + 1} to {corpEndIndex} of{' '}
                    {corpTotalCount} entries
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCorpCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={corpCurrentPage === 1}
                    >
                      Previous
                    </Button>
                    {renderPagination(corpCurrentPage, corpTotalPages, setCorpCurrentPage)}
                    {corpTotalPages > 5 && corpCurrentPage < corpTotalPages - 2 && (
                      <>
                        <span className="px-1">...</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCorpCurrentPage(corpTotalPages)}
                          className="h-8 w-8 p-0"
                        >
                          {corpTotalPages}
                        </Button>
                      </>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCorpCurrentPage((p) => Math.min(corpTotalPages, p + 1))}
                      disabled={corpCurrentPage === corpTotalPages}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Customer Dialog */}
      {showCustomerDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-semibold">
                {pendingData ? "Edit Customer Details" : "Add Customer Details"}
              </h2>
              <Button variant="ghost" size="icon" onClick={() => setShowCustomerDialog(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

              {!editState ? (
                <Tabs value={customerModalTab} onValueChange={(value) => setCustomerModalTab(value as 'cash' | 'corporate')}>
                  <div className="px-6 mt-6">
                    <TabsList className="grid w-full max-w-xs grid-cols-2 mt-4">
                      <TabsTrigger value="cash" className="gap-2" disabled={editState}>
                        <Users className="h-4 w-4" /> Cash
                      </TabsTrigger>
                      <TabsTrigger value="corporate" className="gap-2" disabled={editState}>
                        <Building2 className="h-4 w-4" /> Corporate
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="cash">
                    <CustomerDetailsView
                      customer={cashFormDefaultValue}
                      onClose={() => setShowCustomerDialog(false)}
                      onUploadDialog={() => setShowUploadDocModal(true)}
                      uploadedFiles={[]}
                      onUpload={() => {}}
                      onSave={refreshCashCustomers}
                      onDelete={refreshCashCustomers}
                    />
                  </TabsContent>

                  <TabsContent value="corporate">
                    <CorporateCustomerDetailsView
                      customer={corporateFormDefaultValue}
                      onClose={() => setShowCustomerDialog(false)}
                      onUploadDialog={() => setShowUploadDocModal(true)}
                      uploadedFiles={[]}
                      onUpload={() => {}}
                      onSave={refreshCorporateCustomers}
                      onDelete={refreshCorporateCustomers}
                      onKYCForm={() => {}}
                      onSaveBeneficiary={() => {}}
                      onDeleteBeneficiary={() => {}}
                    />
                  </TabsContent>
                </Tabs>
              ) : (
                customerModalTab === 'cash' ? (
                  <CustomerDetailsView
                    customer={pendingData || cashFormDefaultValue}
                    onClose={() => setShowCustomerDialog(false)}
                    onUploadDialog={() => setShowUploadDocModal(true)}
                    uploadedFiles={pendingData?.id ? uploadedDocs[pendingData.id] || [] : []}
                    onUpload={(file) => {
                      if (!pendingData?.id) return;
                      setUploadedDocs(prev => ({
                        ...prev,
                        [pendingData.id]: [...(prev[pendingData.id] || []), file],
                      }));
                    }}
                    onSave={refreshCashCustomers}
                    onDelete={refreshCashCustomers}
                  />
                ) : (
                  <CorporateCustomerDetailsView
                    customer={pendingData || corporateFormDefaultValue}
                    onClose={() => setShowCustomerDialog(false)}
                    onUploadDialog={() => setShowUploadDocModal(true)}
                    uploadedFiles={pendingData?.id ? uploadedDocs[pendingData.id] || [] : []}
                    onUpload={(file) => {
                      if (!pendingData?.id) return;
                      setUploadedDocs(prev => ({
                        ...prev,
                        [pendingData.id]: [...(prev[pendingData.id] || []), file],
                      }));
                    }}
                    onSave={refreshCorporateCustomers}
                    onDelete={refreshCorporateCustomers}
                    onKYCForm={() => {}}
                    onSaveBeneficiary={() => {}}
                    onDeleteBeneficiary={() => {}}
                  />
                )
              )}
          </div>
        </div>
      )}

      {/* Upload Documents Modal */}
      {showUploadDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowUploadDocModal(false)} />
          <Card className="relative z-10 w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Upload Documents</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowUploadDocModal(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument('nricFront')}
                    className="mt-2 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument('nricBack')}
                    className="mt-2 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument('customerPhoto')}
                    className="mt-2 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument('momDocument')}
                    className="mt-2 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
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
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument('addressProof')}
                    className="mt-2 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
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
                        <p className="text-sm font-medium text-green-600">{file.name}</p>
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

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <Button
                variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                onClick={() => setShowUploadDocModal(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  toast.success('All documents uploaded successfully');
                  setShowUploadDocModal(false);
                }}
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Confirm Upload
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
