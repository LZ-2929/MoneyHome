import React, { useState } from 'react';
import { Search, Download, FileDown, Filter, Users, Building2, Printer, X, ScanLine, Upload, FileUp, Eraser, FileText, Save } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { CashCustomer } from '../CashCustomer';
import { CorporateCustomer } from '../CorporateCustomer';

export function CustomerList() {
  const [activeTab, setActiveTab] = useState<'cash' | 'corporate'>('cash');
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [customerModalTab, setCustomerModalTab] = useState<'cash' | 'corporate'>('cash');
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
  const [corpActiveOnly, setCorpActiveOnly] = useState(false);
  const [corpEntriesPerPage, setCorpEntriesPerPage] = useState('10');
  const [corpCurrentPage, setCorpCurrentPage] = useState(1);

  // Mock Cash Customers
  const mockCashCustomers: CashCustomer[] = [
    {
      id: 1,
      custCode: 'CASH',
      name: 'UTHIRAPATHY DURAIMURUGAN',
      phone: '81613917',
      dob: '12-04-1978',
      nricNo: 'S7860229E',
      status: 'active',
    },
    {
      id: 2,
      custCode: 'CASH',
      name: 'KHOO JEE CHEK',
      phone: '91899980',
      dob: '13-07-1977',
      nricNo: 'S7721614F',
      status: 'active',
    },
    {
      id: 3,
      custCode: 'CASH',
      name: 'RAJAN',
      phone: '81612589',
      dob: '11-11-2005',
      nricNo: 'S7895461E',
      status: 'inactive',
    },
    {
      id: 4,
      custCode: 'CASH',
      name: 'YAN TEST',
      phone: '81613899',
      dob: '11-11-1989',
      nricNo: 'S1234567G',
      status: 'active',
    },
    {
      id: 5,
      custCode: 'CASH',
      name: 'LEE WOOI SIN',
      phone: '81048222',
      dob: '22-06-1988',
      nricNo: 'G8856983N',
      status: 'inactive',
    },
    {
      id: 6,
      custCode: 'CASH',
      name: 'LIM CHENG SIONG',
      phone: '91052466',
      dob: '06-08-1978',
      nricNo: 'S7887538J',
      status: 'active',
    },
    {
      id: 7,
      custCode: 'GLOBAL',
      name: 'GLOBAL REMITTANCE PTE LTD',
      phone: '67486004',
      dob: '11-03-1993',
      nricNo: 'S120841',
      status: 'active',
    },
    {
      id: 8,
      custCode: 'CASH',
      name: 'ONG SIN YEONG',
      phone: '97498639',
      dob: '03-06-1978',
      nricNo: 'S7882582J',
      status: 'inactive',
    },
    {
      id: 9,
      custCode: 'CASH',
      name: 'NG CHIAW HOCK JOSEPH',
      phone: '97721588',
      dob: '07-06-1985',
      nricNo: 'S8516397C',
      status: 'active',
    },
    {
      id: 10,
      custCode: 'CASH',
      name: 'NG BONG SENG',
      phone: '84562314',
      dob: '19-05-1951',
      nricNo: 'S0003661G',
      status: 'active',
    },
  ];

  // Mock Corporate Customers
  const mockCorporateCustomers: CorporateCustomer[] = [
    {
      id: 1,
      custCode: 'CASH',
      custName: 'CASH',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 2,
      custCode: 'TEST',
      custName: 'AGENTJUZ',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 3,
      custCode: 'GLOBAL',
      custName: 'GLOBAL REMITTANCE PTE LTD',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 4,
      custCode: 'TRANGLO',
      custName: 'TRANGLO',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 5,
      custCode: 'JKK',
      custName: 'PT JASA KEMBAR KILAT',
      phone: '0000',
      email: '',
      dob: '',
      companyRegNo: 'BI 18/153DK5P59',
      moneyChangerLicense: '31739204078500003',
      nricNo: '',
    },
    {
      id: 6,
      custCode: 'ATT',
      custName: 'ATT REMIT PTE LTD / THAITHANAWAT PTE LTD',
      phone: '93371781',
      email: '',
      dob: '01-01-1985',
      companyRegNo: '200610168R',
      moneyChangerLicense: 'PS20200386',
      nricNo: 'S8516397C',
    },
    {
      id: 7,
      custCode: '002B',
      custName: 'WORLDASIA EMPLOYMENT PTE LTD',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 8,
      custCode: 'OCEAN',
      custName: 'OCEAN OIL SHIP MANAGEMENT PTE LTD',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
    {
      id: 9,
      custCode: 'XPRESS GROUP PTE LTD',
      custName: 'XPRESS GROUP PTE LTD',
      phone: '90709820',
      email: 'TAMMY.XPRESS@GMAIL.COM',
      dob: '10-07-1980',
      companyRegNo: '201020313H',
      moneyChangerLicense: '',
      nricNo: 'S8082142E',
    },
    {
      id: 10,
      custCode: 'JUZ-AG',
      custName: 'JUZAGENT',
      phone: '',
      email: '',
      dob: '',
      companyRegNo: '',
      moneyChangerLicense: '',
      nricNo: '',
    },
  ];

  const [cashCustomers] = useState<CashCustomer[]>(mockCashCustomers);
  const [corporateCustomers] = useState<CorporateCustomer[]>(mockCorporateCustomers);

  // Filter cash customers
  const filteredCashCustomers = cashCustomers.filter((customer) => {
    const matchesName = !cashNameFilter || customer.name.toLowerCase().includes(cashNameFilter.toLowerCase());
    const matchesPhone = !cashPhoneFilter || customer.phone.includes(cashPhoneFilter);
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    
    return matchesName && matchesPhone && matchesStatus;
  });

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
      printWindow.document.write('<p>Total Records: ' + filteredCashCustomers.length + '</p>');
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
      
      filteredCashCustomers.forEach((customer, index) => {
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

  const handleExport = (type: 'pdf' | 'csv') => {
    console.log(`Exporting ${activeTab} customers to ${type.toUpperCase()}...`);
    alert(`Export ${type.toUpperCase()} functionality would be implemented here`);
  };

  // Pagination for cash customers
  const cashTotalPages = Math.ceil(filteredCashCustomers.length / parseInt(cashEntriesPerPage));
  const cashStartIndex = (cashCurrentPage - 1) * parseInt(cashEntriesPerPage);
  const cashEndIndex = cashStartIndex + parseInt(cashEntriesPerPage);
  const currentCashCustomers = filteredCashCustomers.slice(cashStartIndex, cashEndIndex);

  // Pagination for corporate customers
  const corpTotalPages = Math.ceil(corporateCustomers.length / parseInt(corpEntriesPerPage));
  const corpStartIndex = (corpCurrentPage - 1) * parseInt(corpEntriesPerPage);
  const corpEndIndex = corpStartIndex + parseInt(corpEntriesPerPage);
  const currentCorpCustomers = corporateCustomers.slice(corpStartIndex, corpEndIndex);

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
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="mb-1">Customer List</h1>
          <p className="text-muted-foreground">
            View and manage cash and corporate customer listings
          </p>
        </div>
        <Button 
          onClick={() => setShowCustomerDialog(true)} 
          className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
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
                    <Label htmlFor="cash-location">Location</Label>
                    <Input
                      id="cash-location"
                      placeholder="Enter location (e.g., L001)"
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
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                      onClick={() => {
                        setCashLocation('');
                        setCashNameFilter('');
                        setCashPhoneFilter('');
                        setStatusFilter('all');
                        setCashCurrentPage(1);
                      }}
                    >
                      <Eraser className="w-4 h-4" />
                      Clear
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                      onClick={handleCashPrint}
                    >
                      <Printer className="h-4 w-4" />
                      Print
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf')}
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                    >
                      <Download className="h-4 w-4" />
                      Export PDF
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('csv')}
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                    >
                      <FileText className="h-4 w-4" />
                      Export CSV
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
                <CardTitle className="text-lg font-semibold tracking-tight">Customer Records</CardTitle>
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
                <table className="w-full border-collapse">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="p-2 uppercase text-sm text-left">S.No.</th>
                      <th className="p-2 uppercase text-sm text-left">Cust Code</th>
                      <th className="p-2 uppercase text-sm text-left">Name</th>
                      <th className="p-2 uppercase text-sm text-left">Phone</th>
                      <th className="p-2 uppercase text-sm text-left">DOB</th>
                      <th className="p-2 uppercase text-sm text-left">NRIC No</th>
                      <th className="p-2 uppercase text-sm text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCashCustomers.length > 0 ? (
                      currentCashCustomers.map((customer, index) => (
                        <tr key={customer.id} className="border-b">
                          <td className="p-2 text-muted-foreground">
                            {cashStartIndex + index + 1}
                          </td>
                          <td className="p-2">
                            <span
                              className={`inline-block px-2 py-1 rounded text-xs ${
                                customer.custCode === "GLOBAL"
                                  ? "bg-gray-800 text-white"
                                  : "bg-gray-200 text-gray-800"
                              }`}
                            >
                              {customer.custCode}
                            </span>
                          </td>
                          <td className="p-2">{customer.name}</td>
                          <td className="p-2">{customer.phone}</td>
                          <td className="p-2 text-muted-foreground">{customer.dob}</td>
                          <td className="p-2 text-muted-foreground">{customer.nricNo}</td>
                          <td className="p-2">
                            <span
                              className={`inline-block px-2 py-1 rounded text-xs ${
                                customer.status === "active"
                                  ? "bg-green-600 text-white"
                                  : "bg-gray-300 text-gray-800"
                              }`}
                            >
                              {customer.status === "active" ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={7}
                          className="text-center h-32 text-muted-foreground p-2"
                        >
                          No customers found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {filteredCashCustomers.length > 0 && (
                <div className="flex items-center justify-between border-t px-6 py-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {cashStartIndex + 1} to {Math.min(cashEndIndex, filteredCashCustomers.length)} of{' '}
                    {filteredCashCustomers.length} entries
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
                    <Label htmlFor="corp-location">Location</Label>
                    <Input
                      id="corp-location"
                      placeholder="Enter location (e.g., L001)"
                      value={corpLocation}
                      onChange={(e) => setCorpLocation(e.target.value)}
                    />
                  </div>

                  {/* Active Checkbox */}
                  <div className="space-y-2">
                    <Label className="opacity-0">Active</Label>
                    <div className="flex items-center h-10 space-x-2">
                      <Checkbox
                        id="active"
                        checked={corpActiveOnly}
                        onCheckedChange={(checked) => setCorpActiveOnly(checked as boolean)}
                      />
                      <Label
                        htmlFor="active"
                        className="cursor-pointer select-none"
                      >
                        Active customers only
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                      onClick={() => {
                        setCorpLocation('');
                        setCorpActiveOnly(false);
                      }}
                    >
                      <Eraser className="w-4 h-4" />
                      Clear
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('pdf')}
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                    >
                      <Download className="h-4 w-4" />
                      Export PDF
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleExport('csv')}
                      className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                    >
                      <FileText className="h-4 w-4" />
                      Export CSV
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
                <CardTitle className="text-lg font-semibold tracking-tight">Customer Records</CardTitle>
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
              <table className="w-full border-collapse">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="p-2 text-sm">S.No.</th>
                    <th className="p-2 text-sm">Cust Code</th>
                    <th className="p-2 text-sm">Customer Name</th>
                    <th className="p-2 text-sm">Phone</th>
                    <th className="p-2 text-sm">Email</th>
                    <th className="p-2 text-sm">DOB</th>
                    <th className="p-2 text-sm">Company Reg No</th>
                    <th className="p-2 text-sm">Money Changer License</th>
                    <th className="p-2 text-sm">NRIC No</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCorpCustomers.length > 0 ? (
                    currentCorpCustomers.map((customer, index) => (
                      <tr key={customer.id} className="border-b">
                        <td className="p-2 text-muted-foreground text-center">
                          {corpStartIndex + index + 1}
                        </td>
                        <td className="p-2">
                          <span
                            className={`inline-block px-2 py-1 rounded text-white text-xs ${
                              customer.custCode === "GLOBAL" || customer.custCode === "TRANGLO"
                                ? "bg-gray-800"
                                : "bg-gray-400"
                            }`}
                          >
                            {customer.custCode}
                          </span>
                        </td>
                        <td className="p-2 max-w-xs">{customer.custName}</td>
                        <td className="p-2 text-muted-foreground">{customer.phone || "-"}</td>
                        <td className="p-2 text-muted-foreground">{customer.email || "-"}</td>
                        <td className="p-2 text-muted-foreground">{customer.dob || "-"}</td>
                        <td className="p-2 text-muted-foreground">{customer.companyRegNo || "-"}</td>
                        <td className="p-2 text-muted-foreground">{customer.moneyChangerLicense || "-"}</td>
                        <td className="p-2 text-muted-foreground">{customer.nricNo || "-"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="text-center h-32 text-muted-foreground">
                        No customers found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              </div>

              {/* Pagination */}
              {corporateCustomers.length > 0 && (
                <div className="flex items-center justify-between border-t px-6 py-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {corpStartIndex + 1} to {Math.min(corpEndIndex, corporateCustomers.length)} of{' '}
                    {corporateCustomers.length} entries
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
            onClick={() => setShowCustomerDialog(false)}
          />
          
          {/* Modal Container - 90% width and height, centered */}
          <div className="relative z-50 w-[90%] h-[90%] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b bg-white">
              <h2 className="text-2xl">Customer Master</h2>
              <div className="flex items-center gap-3">
                <Button 
                  onClick={() => setShowScanDialog(true)} 
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <ScanLine className="w-4 h-4 mr-2" />
                  Scan
                </Button>
                <Button 
                  onClick={() => setShowUploadDialog(true)} 
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload KYC form
                </Button>
                <Button 
                  onClick={() => console.log('Upload Documents')} 
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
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
                  <TabsTrigger value="cash">Cash</TabsTrigger>
                  <TabsTrigger value="corporate">Corporate</TabsTrigger>
                </TabsList>

                <TabsContent value="cash">
                  <form className="space-y-6">
                    {/* Row 1: Cust Code & Country */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="custCode">Cust Code</Label>
                        <Input id="custCode" defaultValue="CUST" className="bg-gray-50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country*</Label>
                        <Select defaultValue="singapore">
                          <SelectTrigger id="country">
                            <SelectValue placeholder="Select Country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="singapore">SINGAPORE</SelectItem>
                            <SelectItem value="malaysia">MALAYSIA</SelectItem>
                            <SelectItem value="indonesia">INDONESIA</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Row 2: NRIC No & Postal Code */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nricNo" >NRIC No*</Label>
                        <Input id="nricNo" placeholder="S1234567D" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code*</Label>
                        <Input id="postalCode" placeholder="Enter Postal Code" />
                      </div>
                    </div>

                    {/* Row 3: Name & Address */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name*</Label>
                        <Input id="name" placeholder="Cash Name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address*</Label>
                        <Input id="address" placeholder="ENTER ADDRESS" className="uppercase" />
                      </div>
                    </div>

                    {/* Row 4: Date of Birth & Address 2 */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth*</Label>
                        <Input id="dob" type="text" placeholder="mm/dd/yyyy" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address2">Address 2</Label>
                        <Input id="address2" placeholder="ENTER ADDRESS" className="uppercase" />
                      </div>
                    </div>

                    {/* Row 5: Nationality & Unit */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nationality">Nationality*</Label>
                        <Select>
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
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="unit">Unit*</Label>
                        <div className="flex gap-2">
                          <Input id="unit" placeholder="Enter Unit" className="flex-1" />
                          <Button type="button" variant="outline">Not Applicable</Button>
                        </div>
                      </div>
                    </div>

                    {/* Row 6: Identifier Type & Telephone No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="identifierType">Identifier Type*</Label>
                        <Select>
                          <SelectTrigger id="identifierType">
                            <SelectValue placeholder="Select Identifier Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nric">NRIC</SelectItem>
                            <SelectItem value="passport">Passport</SelectItem>
                            <SelectItem value="fin">FIN</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telephone">Telephone No.*</Label>
                        <Input id="telephone" placeholder="Enter Mobile Number" />
                      </div>
                    </div>

                    {/* Row 7: Date of Expiry & Mobile No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="expiryDate">Date of Expiry*</Label>
                        <Input id="expiryDate" type="text" placeholder="mm/dd/yyyy" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mobileNo">Mobile No</Label>
                        <Input id="mobileNo" placeholder="Enter Mobile Number" />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline"
                        className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                        onClick={() => setShowCustomerDialog(false)}
                      >
                        <X className="h-4 w-4" />
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                        onClick={(e) => {
                          e.preventDefault();
                          console.log('Save customer');
                          setShowCustomerDialog(false);
                        }}
                      >
                        <Save className="h-4 w-4" />
                        Save Customer
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="corporate">
                  <form className="space-y-6">
                    {/* Row 1: Cust Code & Country */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpCustCode">Cust Code</Label>
                        <Input id="corpCustCode" defaultValue="CORP" className="bg-gray-50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpCountry">Country*</Label>
                        <Select defaultValue="singapore">
                          <SelectTrigger id="corpCountry">
                            <SelectValue placeholder="Select Country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="singapore">SINGAPORE</SelectItem>
                            <SelectItem value="malaysia">MALAYSIA</SelectItem>
                            <SelectItem value="indonesia">INDONESIA</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Row 2: Company Name & Postal Code */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name*</Label>
                        <Input id="companyName" placeholder="Enter Company Name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpPostalCode">Postal Code*</Label>
                        <Input id="corpPostalCode" placeholder="Enter Postal Code" />
                      </div>
                    </div>

                    {/* Row 3: Registration No & Address */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="regNo">Company Registration No*</Label>
                        <Input id="regNo" placeholder="Enter Registration No" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpAddress">Address*</Label>
                        <Input id="corpAddress" placeholder="ENTER ADDRESS" className="uppercase" />
                      </div>
                    </div>

                    {/* Row 4: License No & Address 2 */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="licenseNo">Money Changer License No</Label>
                        <Input id="licenseNo" placeholder="Enter License No" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpAddress2">Address 2</Label>
                        <Input id="corpAddress2" placeholder="ENTER ADDRESS" className="uppercase" />
                      </div>
                    </div>

                    {/* Row 5: Contact Person & Unit */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="contactPerson">Contact Person*</Label>
                        <Input id="contactPerson" placeholder="Enter Contact Person Name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpUnit">Unit*</Label>
                        <div className="flex gap-2">
                          <Input id="corpUnit" placeholder="Enter Unit" className="flex-1" />
                          <Button type="button" variant="outline">Not Applicable</Button>
                        </div>
                      </div>
                    </div>

                    {/* Row 6: Email & Telephone */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpEmail">Email*</Label>
                        <Input id="corpEmail" type="email" placeholder="Enter Email Address" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="corpTelephone">Telephone No.*</Label>
                        <Input id="corpTelephone" placeholder="Enter Telephone Number" />
                      </div>
                    </div>

                    {/* Row 7: Mobile No */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="corpMobile">Mobile No</Label>
                        <Input id="corpMobile" placeholder="Enter Mobile Number" />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline"
                        className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                        onClick={() => setShowCustomerDialog(false)}
                      >
                        <X className="h-4 w-4" />
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                        onClick={(e) => {
                          e.preventDefault();
                          console.log('Save corporate customer');
                          setShowCustomerDialog(false);
                        }}
                      >
                        <Save className="h-4 w-4" />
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