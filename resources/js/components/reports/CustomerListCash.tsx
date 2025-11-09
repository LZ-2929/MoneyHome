import React, { useState } from 'react';
import { Search, Download, FileDown, Filter, Calendar, Printer } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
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

interface CashCustomer {
  id: number;
  custCode: string;
  name: string;
  phone: string;
  dob: string;
  nricNo: string;
  status: 'active' | 'inactive';
}

export function CustomerListCash() {
  const [location, setLocation] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [phoneFilter, setPhoneFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  const mockCustomers: CashCustomer[] = [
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

  const [customers] = useState<CashCustomer[]>(mockCustomers);

  // Filter customers based on all criteria
  const filteredCustomers = customers.filter((customer) => {
    const matchesName = !nameFilter || customer.name.toLowerCase().includes(nameFilter.toLowerCase());
    const matchesPhone = !phoneFilter || customer.phone.includes(phoneFilter);
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    
    return matchesName && matchesPhone && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Filter logic here
    console.log('Filtering with:', { location, nameFilter, phoneFilter, statusFilter });
  };

  const handleExportPDF = () => {
    console.log('Exporting to PDF...');
    // PDF export logic
  };

  const handleExportCSV = () => {
    console.log('Exporting to CSV...');
    // CSV export logic
  };

  const handlePrint = () => {
    // Create a printable version of the filtered data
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
      printWindow.document.write('<p>Total Records: ' + filteredCustomers.length + '</p>');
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
      
      filteredCustomers.forEach((customer, index) => {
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
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  const totalPages = Math.ceil(filteredCustomers.length / parseInt(entriesPerPage));
  const startIndex = (currentPage - 1) * parseInt(entriesPerPage);
  const endIndex = startIndex + parseInt(entriesPerPage);
  const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

  const renderPagination = () => {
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-sidebar-foreground">Cash Customer Report</h1>
          <p className="text-sm text-muted-foreground mt-1">
            View and manage cash customer listings
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge 
            variant="outline" 
            className="h-7 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => {
              setStatusFilter('all');
              setCurrentPage(1);
            }}
          >
            Total: {filteredCustomers.length} Customers
          </Badge>
          <Badge 
            variant="default" 
            className="h-7 bg-green-600 cursor-pointer hover:bg-green-700 transition-colors"
            onClick={() => {
              setStatusFilter('active');
              setCurrentPage(1);
            }}
          >
            Active: {customers.filter(c => c.status === 'active').length}
          </Badge>
          <Badge 
            variant="secondary" 
            className="h-7 cursor-pointer hover:bg-secondary/80 transition-colors"
            onClick={() => {
              setStatusFilter('inactive');
              setCurrentPage(1);
            }}
          >
            Inactive: {customers.filter(c => c.status === 'inactive').length}
          </Badge>
        </div>
      </div>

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
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Enter location (e.g., L001)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Customer Name</Label>
                <Input
                  id="name"
                  placeholder="Enter customer name"
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                />
              </div>

              {/* Phone No */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="Enter phone number"
                  value={phoneFilter}
                  onChange={(e) => setPhoneFilter(e.target.value)}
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
                <Button type="submit" className="gap-2">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setLocation('');
                    setNameFilter('');
                    setPhoneFilter('');
                    setStatusFilter('all');
                    setCurrentPage(1);
                  }}
                >
                  Clear
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrint}
                  className="gap-2"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleExportPDF}
                  className="gap-2"
                >
                  <FileDown className="h-4 w-4" />
                  PDF
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleExportCSV}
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
              <Label htmlFor="entries" className="text-sm text-muted-foreground">
                Show
              </Label>
              <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                <SelectTrigger id="entries" className="w-20 h-8">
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
                  <TableHead>Cust Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>DOB</TableHead>
                  <TableHead>NRIC No</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentCustomers.length > 0 ? (
                  currentCustomers.map((customer, index) => (
                    <TableRow key={customer.id}>
                      <TableCell className="text-muted-foreground">
                        {startIndex + index + 1}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={customer.custCode === 'GLOBAL' ? 'default' : 'secondary'}
                        >
                          {customer.custCode}
                        </Badge>
                      </TableCell>
                      <TableCell>{customer.name}</TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.dob}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.nricNo}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={customer.status === 'active' ? 'default' : 'secondary'}
                          className={customer.status === 'active' ? 'bg-green-600' : ''}
                        >
                          {customer.status === 'active' ? 'Active' : 'Inactive'}
                        </Badge>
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
          {filteredCustomers.length > 0 && (
            <div className="flex items-center justify-between border-t px-6 py-4">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredCustomers.length)} of{' '}
                {filteredCustomers.length} entries
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                {renderPagination()}
                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <>
                    <span className="px-1">...</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(totalPages)}
                      className="h-8 w-8 p-0"
                    >
                      {totalPages}
                    </Button>
                  </>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
