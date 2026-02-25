import React, { useEffect, useState } from 'react';
import { Search, Download, FileDown, Filter, Users, Building2, Printer, X, ScanLine, Upload, FileUp, CalendarIcon, Edit } from 'lucide-react';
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


export function CustomerList() {
   interface CashCustomer {
    id: string;
    customer_code: string;
    ic: string;
    name: string;
    active: boolean;
    dob: string;
    nationality: string;
    id_type: string;
    country: string;
    postal_code: string;
    address: string;
    address_2: string;
    unit: string;
    telephone_no: string;
    mobile_no: string;
    location: string;
  }

  interface CorporateCustomer {
    id: string;
    customer_code: string;
    name: string;
    active: boolean;
    register_no: string;
    mc_license_no: string;
    contact_person: string;
    email: string;
    country: string;
    postal_code: string;
    address: string;
    address_2: string;
    unit: string;
    telephone_no: string;
    mobile_no: string;
    location: string;
  }

  const cashFormDefaultValue = {
          id: '',
          customer_code: 'CASH',
          ic: '',
          name: '',
          dob: '',
          doe: '',
          nationality: '',
          id_type: '',
          country: '',
          postal_code: '',
          address: '',
          address_2: '',
          unit: '',
          telephone_no: '',
          mobile_no: '',
  };

  const corporateFormDefaultValue = {
          id: '',
          customer_code: 'CORP',
          name: '',
          register_no: '',
          mc_license_no: '',
          contact_person: '',
          email: '',
          mobile_no: '',
          country: '',
          postal_code: '',
          address: '',
          address_2: '',
          unit: '',
          telephone_no: '',
  };

  const { loading: cashCustomerLoading, execute: executeCashCustomer, error: errcashCustomer, meta: cashCustomerMeta} = useFetch(cashCustomerService.getAll);
  const { loading: corporateCustomerLoading, execute: executeCorporateCustomer, error: errCorporateCustomer, meta: corporateCustomerMeta} = useFetch(corporateCustomerService.getAll);
  const { control: cashControl, register: cashRegister, handleSubmit: handleCashSubmit, reset: cashReset, formState: { isSubmitting: cashSubmitting, errors: cashError } } = useForm({ defaultValues: cashFormDefaultValue});
  const { control: corporateControl, register: corporateRegister, handleSubmit: handleCorporateSubmit, reset: corporateReset, formState: { isSubmitting: corporateSubmitting, errors: corporateError } } = useForm({ defaultValues: corporateFormDefaultValue});

  const [activeTab, setActiveTab] = useState<'cash' | 'corporate'>('cash');
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [customerModalTab, setCustomerModalTab] = useState<'cash' | 'corporate'>('cash');
  const [editState, setEditState] = useState(false);  

  const [showScanDialog, setShowScanDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [scanningActive, setScanningActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scannedData, setScannedData] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);
  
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
  const [corpStatus, setCorpStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [corpEntriesPerPage, setCorpEntriesPerPage] = useState('10');
  const [corpCurrentPage, setCorpCurrentPage] = useState(1);

  const [cashCustomers, setCashCustomer] = useState<CashCustomer[] | []>([]);
  const [corporateCustomers, setCorporateCustomer] = useState<CorporateCustomer[] | []>([]);

    // Filter cash customers
  const debouncedCashLocationSearch = useDebounce(cashLocation, 500);
  const debouncedCashNameSearch = useDebounce(cashNameFilter, 500);
  const debouncedCashPhoneSearch = useDebounce(cashPhoneFilter, 500);

  const debouncedCorpLocationSearch = useDebounce(corpLocation, 500);
  const debouncedCorpPhoneSearch = useDebounce(corpPhoneFilter, 500);
  
  useEffect(() => {
    if(activeTab == 'cash') {
      (async() => {
        const params = { pageSize: cashEntriesPerPage, page: cashCurrentPage, locationQuery: debouncedCashLocationSearch, nameQuery: debouncedCashNameSearch, phoneQuery: debouncedCashPhoneSearch, ...(statusFilter !== 'all' && { active: statusFilter == 'active' ? true : false }) }
        const cashCustomer = await executeCashCustomer(params); 
        setCashCustomer(cashCustomer.data ?? []);
      })();
    }
    else if(activeTab == 'corporate'){
      (async() => {
        const params = { pageSize: corpEntriesPerPage, page: corpCurrentPage, locationQuery: debouncedCorpLocationSearch, phoneQuery: debouncedCorpPhoneSearch, ...(corpStatus !== 'all' && { active: corpStatus == 'active' ? true : false }) }
        const corporateCustomer = await executeCorporateCustomer(params);
        setCorporateCustomer(corporateCustomer.data ?? []);
      })();
    }
  },[debouncedCashLocationSearch, debouncedCashNameSearch, debouncedCashPhoneSearch, statusFilter, cashEntriesPerPage, cashCurrentPage, corpEntriesPerPage, corpCurrentPage, debouncedCorpLocationSearch, debouncedCorpPhoneSearch, corpStatus, activeTab]);

  const handleCashPrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      const statusText = statusFilter === 'all' ? 'All' : statusFilter === 'active' ? 'Active' : 'Inactive';
      printWindow.document.write('<html><head><title>Cash Customer Report - ' + statusText + '</title>');
      printWindow.document.write('<style>');
      printWindow.document.write('body { font-family: Arial, sans-serif; margin: 20px; }');
      printWindow.document.write('h1 { color: #333; margin-bottom: 10px; }');
      printWindow.document.write('.info { color: #666; margin-bottom: 20px; font-size: 14px; }');
      printWindow.document.write('table { width: 100%; border-collapse: collapse; margin-top: 20px; }');
      printWindow.document.write('th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }');
      printWindow.document.write('th { background-color: #f2f2f2; font-weight: bold; }');
      printWindow.document.write('.status-active { color: #16a34a; font-weight: bold; }');
      printWindow.document.write('.status-inactive { color: #64748b; }');
      printWindow.document.write('@media print { button { display: none; } }');
      printWindow.document.write('</style></head><body>');
      printWindow.document.write('<h1>Cash Customer Report</h1>');
      printWindow.document.write('<div class="info">');
      printWindow.document.write('<p>Status: ' + statusText + ' Customers</p>');
      printWindow.document.write('<p>Total Records: ' + cashCustomers.length + '</p>');
      printWindow.document.write('<p>Generated: ' + new Date().toLocaleString() + '</p>');
      printWindow.document.write('</div>');
      printWindow.document.write('<table>');
      printWindow.document.write('<thead><tr>');
      printWindow.document.write('<th>S.No.</th>');
      printWindow.document.write('<th>Cust Code</th>');
      printWindow.document.write('<th>Name</th>');
      printWindow.document.write('<th>Phone</th>');
      printWindow.document.write('<th>DOB</th>');
      printWindow.document.write('<th>NRIC No</th>');
      printWindow.document.write('<th>Status</th>');
      printWindow.document.write('</tr></thead><tbody>');
      
      cashCustomers.forEach((customer, index) => {
        const statusClass = customer.status === 'active' ? 'status-active' : 'status-inactive';
        printWindow.document.write('<tr>');
        printWindow.document.write('<td>' + (index + 1) + '</td>');
        printWindow.document.write('<td>' + customer.custCode + '</td>');
        printWindow.document.write('<td>' + customer.name + '</td>');
        printWindow.document.write('<td>' + customer.phone + '</td>');
        printWindow.document.write('<td>' + customer.dob + '</td>');
        printWindow.document.write('<td>' + customer.nricNo + '</td>');
        printWindow.document.write('<td class="' + statusClass + '">' + (customer.status === 'active' ? 'Active' : 'Inactive') + '</td>');
        printWindow.document.write('</tr>');
      });
      
      printWindow.document.write('</tbody></table>');
      printWindow.document.write('</body></html>');
      printWindow.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  const handleExport = async (type: 'pdf' | 'csv', tabs: 'cash' | 'corporate') => {
    // console.log(`Exporting ${activeTab} customers to ${type.toUpperCase()}...`);
    // alert(`Export ${type.toUpperCase()} functionality would be implemented here`);

    try {
      const response = await cashCustomerService.export();

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "cash_customers.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();

    } catch (error) {
      console.error(error);
    }
  };

  const handleCashCustomerFormSubmit = async (vals: any) => {
    try{
      if(editState)
        await cashCustomerService.update(vals.id, vals);
      else
        await cashCustomerService.create(vals);

      toast.success(`Cash Customer created successfully`);
    }
    catch(e) {
        const message = e?.response?.data?.message || e?.message || 'Failed to create cash user';
        toast.error(message);
    }
    finally {
      const params = { pageSize: cashEntriesPerPage, page: cashCurrentPage }
      const cashCustomer = await executeCashCustomer(params); 
      setCashCustomer(cashCustomer.data ?? []);

      setShowCustomerDialog(false);
      setEditState(false);
      cashReset(cashFormDefaultValue);
      corporateReset(corporateFormDefaultValue);
    }
  }

  const handleCorperateCustomerFormSubmit = async (vals: any) => {
    try{
      if(editState)
          await corporateCustomerService.update(vals.id, vals);
      else
          await corporateCustomerService.create(vals);

      toast.success(`Corporate Customer created successfully`);
    }
    catch(e) {
        const message = e?.response?.data?.message || e?.message || 'Failed to create corporate user';
        toast.error(message);
    }
    finally {
      const params = { pageSize: corpEntriesPerPage, page: corpCurrentPage }
      const corporateCustomer = await executeCorporateCustomer(params);
      setCorporateCustomer(corporateCustomer.data ?? []);
      setShowCustomerDialog(false);
      setEditState(false);
      cashReset(cashFormDefaultValue);
      corporateReset(corporateFormDefaultValue);
    }
  }

  const setCustomer = (customer: any, type: 'cash' | 'corporate') => {
    if(type == 'cash') 
      cashReset(customer);
    else
      corporateReset(customer);
  }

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
          onClick={() => { corporateReset(corporateFormDefaultValue); cashReset(cashFormDefaultValue); setShowCustomerDialog(true)}} 
          className="bg-green-600 hover:bg-green-700"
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
                      onClick={handleCashPrint}
                      className="gap-2"
                    >
                      <Printer className="h-4 w-4" />
                      Print
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf', 'cash')}
                      className="gap-2"
                    >
                      <FileDown className="h-4 w-4" />
                      PDF
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('csv', 'cash')}
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      CSV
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
                  <TableHeader>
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
                                    onClick={() => { setCustomerModalTab('cash'); setShowCustomerDialog(true); setEditState(true); setCustomer(customer, 'cash'); }}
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
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf', 'corporate')}
                      className="gap-2"
                    >
                      <FileDown className="h-4 w-4" />
                      PDF
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('csv', 'corporate')}
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      CSV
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
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">S.No.</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Cust Code</TableHead>
                      <TableHead>Customer Name</TableHead>
                      <TableHead>Mobile No</TableHead>
                      <TableHead>Telephone No</TableHead>
                      <TableHead>Email</TableHead>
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
                            {customer.mobile_no || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.telephone_no || '-'}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {customer.email || '-'}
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
                                    onClick={() => { setCustomerModalTab('corporate'); setShowCustomerDialog(true); setEditState(true); setCustomer(customer, 'corporate'); }}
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

      {/* Customer Master Modal */}
      {showCustomerDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => {setShowCustomerDialog(false); setEditState(false);}}
          />
          
          {/* Modal Container - 90% width and height, centered */}
          <div className="relative z-50 w-[90%] h-[90%] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b bg-white">
              <h2 className="text-2xl">Customer Master</h2>
              <div className="flex items-center gap-3">
                <Button 
                  onClick={() => setShowScanDialog(true)} 
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <ScanLine className="w-4 h-4 mr-2" />
                  Scan
                </Button>
                <Button 
                  onClick={() => setShowUploadDialog(true)} 
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload KYC form
                </Button>
                <Button 
                  onClick={() => console.log('Upload Documents')} 
                  className="bg-green-600 hover:bg-green-700"
                >
                  <FileUp className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
                <button
                  onClick={() => setShowCustomerDialog(false)}
                  className="ml-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Modal Content with Tabs */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              <Tabs value={customerModalTab} onValueChange={(value) => setCustomerModalTab(value as 'cash' | 'corporate')}>
                <TabsList className="grid w-full max-w-xs grid-cols-2 mb-6">
                  <TabsTrigger value="cash" disabled={editState} >Cash</TabsTrigger>
                  <TabsTrigger value="corporate" disabled={editState}>Corporate</TabsTrigger>
                </TabsList>
                
                <TabsContent value="cash">
                  <form className="space-y-6" onSubmit={handleCashSubmit(handleCashCustomerFormSubmit)}>
                    {/* Row 1: Cust Code & Country */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="custCode">Cust Code</Label>
                        <Input id="custCode" defaultValue="CASH" className="bg-gray-50" disabled {...cashRegister("customer_code")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country*</Label>
                        <Controller control={cashControl} name="country" render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger id="country">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="singapore">SINGAPORE</SelectItem>
                              <SelectItem value="malaysia">MALAYSIA</SelectItem>
                              <SelectItem value="indonesia">INDONESIA</SelectItem>
                            </SelectContent>
                          </Select>
                        )} />
                      </div>
                    </div>

                    {/* Row 2: NRIC No & Postal Code */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nricNo" className="text-blue-600">NRIC No*</Label>
                        <Input id="nricNo" placeholder="S1234567D" {...cashRegister("ic")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code*</Label>
                        <Input id="postalCode" placeholder="Enter Postal Code" {...cashRegister("postal_code")}/>
                      </div>
                    </div>

                    {/* Row 3: Name & Address */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name*</Label>
                        <Input id="name" placeholder="Cash Name" {...cashRegister("name")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address*</Label>
                        <Input id="address" placeholder="ENTER ADDRESS" className="uppercase" {...cashRegister("address")}/>
                      </div>
                    </div>

                    {/* Row 4: Date of Birth & Address 2 */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth*</Label>
                        <Controller
                          name="dob"
                          control={cashControl}
                          rules={{ required: true }}
                          render={({ field }) => (
                                    <Popover>
                                      <PopoverTrigger asChild>
                                        <Button
                                          type="button"
                                          variant="outline"
                                          className="w-full h-9 justify-start text-left font-normal"
                                        >
                                          <CalendarIcon className="mr-2 h-4 w-4" />
                                           {field.value ? format(field.value, 'yyyy-MM-dd') : <span>Pick a date</span>}
                                        </Button>
                                      </PopoverTrigger>
                                      <PopoverContent className="z-50 w-auto p-0" align="start">
                                        <Calendar
                                          mode="single"
                                          selected={field.value ? new Date(field.value) : undefined}
                                          onSelect={(date) => {
                                            if (date) {
                                              field.onChange(format(date, 'yyyy-MM-dd'));
                                            }
                                          }}
                                        />
                                      </PopoverContent>
                                    </Popover>
                          )} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address2">Address 2</Label>
                        <Input id="address2" placeholder="ENTER ADDRESS" className="uppercase" {...cashRegister("address_2")}/>
                      </div>
                    </div>

                    {/* Row 5: Nationality & Unit */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nationality">Nationality*</Label>
                        <Controller control={cashControl} name="nationality" render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger id="nationality">
                              <SelectValue placeholder="Select Nationality" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="singapore">Singaporean</SelectItem>
                              <SelectItem value="malaysian">Malaysian</SelectItem>
                              <SelectItem value="indian">Indian</SelectItem>
                              <SelectItem value="chinese">Chinese</SelectItem>
                            </SelectContent>
                          </Select>
                        )} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="unit">Unit*</Label>
                        <div className="flex gap-2">
                          <Input id="unit" placeholder="Enter Unit" className="flex-1" {...cashRegister("unit")}/>
                          <Button type="button" variant="outline">Not Applicable</Button>
                        </div>
                      </div>
                    </div>

                    {/* Row 6: Identifier Type & Telephone No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="identifierType">Identifier Type*</Label>
                        <Controller control={cashControl} name="id_type" render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger id="identifierType">
                            <SelectValue placeholder="Select Identifier Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nric">NRIC</SelectItem>
                            <SelectItem value="passport">Passport</SelectItem>
                            <SelectItem value="fin">FIN</SelectItem>
                          </SelectContent>
                        </Select>
                        )} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telephone">Telephone No.*</Label>
                        <Input id="telephone" placeholder="Enter Mobile Number" {...cashRegister("telephone_no")}/>
                      </div>
                    </div>

                    {/* Row 7: Date of Expiry & Mobile No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="expiryDate">Date of Expiry*</Label>
                        <Controller
                          name="doe"
                          control={cashControl}
                          rules={{ required: true }}
                          render={({ field }) => (
                                    <Popover>
                                      <PopoverTrigger asChild>
                                        <Button
                                          type="button"
                                          variant="outline"
                                          className="w-full h-9 justify-start text-left font-normal"
                                        >
                                          <CalendarIcon className="mr-2 h-4 w-4" />
                                           {field.value ? format(field.value, 'yyyy-MM-dd') : <span>Pick a date</span>}
                                        </Button>
                                      </PopoverTrigger>
                                      <PopoverContent className="z-50 w-auto p-0" align="start">
                                        <Calendar
                                          mode="single"
                                          selected={field.value ? new Date(field.value) : undefined}
                                          onSelect={(date) => {
                                            if (date) {
                                              field.onChange(format(date, 'yyyy-MM-dd'));
                                            }
                                          }}
                                        />
                                      </PopoverContent>
                                    </Popover>
                          )} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mobileNo">Mobile No</Label>
                        <Input id="mobileNo" placeholder="Enter Mobile Number" {...cashRegister("mobile_no")}/>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => setShowCustomerDialog(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Save Customer
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="corporate">
                  <form className="space-y-6" onSubmit={handleCorporateSubmit(handleCorperateCustomerFormSubmit)}>
                    {/* Row 1: Cust Code & Country */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpCustCode">Cust Code</Label>
                        <Input id="corpCustCode" className="bg-gray-50" {...corporateRegister("customer_code")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpCountry">Country*</Label>
                        <Controller control={corporateControl} name="country" render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger id="corpCountry">
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="singapore">SINGAPORE</SelectItem>
                              <SelectItem value="malaysia">MALAYSIA</SelectItem>
                              <SelectItem value="indonesia">INDONESIA</SelectItem>
                            </SelectContent>
                          </Select>
                        )} />
                      </div>
                    </div>

                    {/* Row 2: Company Name & Postal Code */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name*</Label>
                        <Input id="companyName" placeholder="Enter Company Name" {...corporateRegister("name")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpPostalCode">Postal Code*</Label>
                        <Input id="corpPostalCode" placeholder="Enter Postal Code" {...corporateRegister("postal_code")}/>
                      </div>
                    </div>

                    {/* Row 3: Registration No & Address */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="regNo">Company Registration No*</Label>
                        <Input id="regNo" placeholder="Enter Registration No" {...corporateRegister("register_no")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpAddress">Address*</Label>
                        <Input id="corpAddress" placeholder="ENTER ADDRESS" className="uppercase" {...corporateRegister("address")}/>
                      </div>
                    </div>

                    {/* Row 4: License No & Address 2 */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="licenseNo">Money Changer License No</Label>
                        <Input id="licenseNo" placeholder="Enter License No" {...corporateRegister("mc_license_no")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpAddress2">Address 2</Label>
                        <Input id="corpAddress2" placeholder="ENTER ADDRESS" className="uppercase" {...corporateRegister("address_2")}/>
                      </div>
                    </div>

                    {/* Row 5: Contact Person & Unit */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="contactPerson">Contact Person*</Label>
                        <Input id="contactPerson" placeholder="Enter Contact Person Name" {...corporateRegister("contact_person")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpUnit">Unit*</Label>
                        <div className="flex gap-2">
                          <Input id="corpUnit" placeholder="Enter Unit" className="flex-1" {...corporateRegister("unit")}/>
                          <Button type="button" variant="outline">Not Applicable</Button>
                        </div>
                      </div>
                    </div>

                    {/* Row 6: Email & Telephone */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpEmail">Email*</Label>
                        <Input id="corpEmail" type="email" placeholder="Enter Email Address" {...corporateRegister("email")}/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpTelephone">Telephone No.*</Label>
                        <Input id="corpTelephone" placeholder="Enter Telephone Number" {...corporateRegister("telephone_no")}/>
                      </div>
                    </div>

                    {/* Row 7: Mobile No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpMobile">Mobile No</Label>
                        <Input id="corpMobile" placeholder="Enter Mobile Number" {...corporateRegister("mobile_no")}/>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => setShowCustomerDialog(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Save Customer
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}