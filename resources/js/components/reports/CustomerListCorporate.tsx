import React, { useState } from 'react';
import { Search, Download, FileDown, Filter, Building2 } from 'lucide-react';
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

interface CorporateCustomer {
  id: number;
  custCode: string;
  custName: string;
  phone: string;
  email: string;
  dob: string;
  companyRegNo: string;
  moneyChangerLicense: string;
  nricNo: string;
}

export function CustomerListCorporate() {
  const [location, setLocation] = useState('L001');
  const [activeOnly, setActiveOnly] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  const mockCustomers: CorporateCustomer[] = [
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

  const [customers] = useState<CorporateCustomer[]>(mockCustomers);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Filter logic here
    console.log('Filtering with:', { location, activeOnly });
  };

  const handleExportPDF = () => {
    console.log('Exporting to PDF...');
    // PDF export logic
  };

  const handleExportCSV = () => {
    console.log('Exporting to CSV...');
    // CSV export logic
  };

  const totalPages = Math.ceil(customers.length / parseInt(entriesPerPage));
  const startIndex = (currentPage - 1) * parseInt(entriesPerPage);
  const endIndex = startIndex + parseInt(entriesPerPage);
  const currentCustomers = customers.slice(startIndex, endIndex);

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
          <h1 className="text-sidebar-foreground">Corporate Customer Report</h1>
          <p className="text-sm text-muted-foreground mt-1">
            View and manage corporate customer listings
          </p>
        </div>
        <Badge variant="outline" className="h-7 gap-2">
          <Building2 className="h-3.5 w-3.5" />
          Total: {customers.length} Customers
        </Badge>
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

              {/* Active Checkbox */}
              <div className="space-y-2">
                <Label className="opacity-0">Active</Label>
                <div className="flex items-center h-10 space-x-2">
                  <Checkbox
                    id="active"
                    checked={activeOnly}
                    onCheckedChange={(checked) => setActiveOnly(checked as boolean)}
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
                <Button type="submit" className="gap-2">
                  <Search className="h-4 w-4" />
                  Submit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setLocation('');
                    setActiveOnly(false);
                  }}
                >
                  Clear
                </Button>
              </div>
              <div className="flex items-center gap-2">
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
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>DOB</TableHead>
                  <TableHead>Company Reg No</TableHead>
                  <TableHead>Money Changer License</TableHead>
                  <TableHead>NRIC No</TableHead>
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
                          variant={
                            customer.custCode === 'GLOBAL' || customer.custCode === 'TRANGLO'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {customer.custCode}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        {customer.custName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.phone || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.email || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.dob || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.companyRegNo || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.moneyChangerLicense || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {customer.nricNo || '-'}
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
          {customers.length > 0 && (
            <div className="flex items-center justify-between border-t px-6 py-4">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, customers.length)} of{' '}
                {customers.length} entries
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
