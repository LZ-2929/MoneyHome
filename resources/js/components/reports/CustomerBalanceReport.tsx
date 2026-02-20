import React, { useState } from 'react';
import { Search, Download, FileDown, Filter, TrendingUp, Calendar as CalendarIcon, Eraser } from 'lucide-react';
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
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { format } from 'date-fns';

interface CustomerBalance {
  id: number;
  custCode: string;
  name: string;
  openingBalance: number;
  balance: number;
}

export function CustomerBalanceReport() {
  const [date, setDate] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('100');
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  const mockCustomers: CustomerBalance[] = [
    {
      id: 1,
      custCode: 'ATT',
      name: 'ATT REMIT PTE LTD / THAITHANAWAT PTE LTD',
      openingBalance: 5000.00,
      balance: 12450.50,
    },
    {
      id: 2,
      custCode: 'GLOBAL',
      name: 'GLOBAL REMITTANCE PTE LTD',
      openingBalance: 10000.00,
      balance: 8750.25,
    },
    {
      id: 3,
      custCode: 'JKK',
      name: 'PT JASA KEMBAR KILAT',
      openingBalance: 0.00,
      balance: 2500.00,
    },
    {
      id: 4,
      custCode: 'XPRESS GROUP PTE LTD',
      name: 'XPRESS GROUP PTE LTD',
      openingBalance: 3500.00,
      balance: 4200.75,
    },
    {
      id: 5,
      custCode: 'TRANGLO',
      name: 'TRANGLO',
      openingBalance: 15000.00,
      balance: 18500.00,
    },
    {
      id: 6,
      custCode: 'OCEAN',
      name: 'OCEAN OIL SHIP MANAGEMENT PTE LTD',
      openingBalance: 2000.00,
      balance: 1850.50,
    },
    {
      id: 7,
      custCode: '002B',
      name: 'WORLDASIA EMPLOYMENT PTE LTD',
      openingBalance: 5500.00,
      balance: 6100.00,
    },
    {
      id: 8,
      custCode: 'CASH',
      name: 'CASH CUSTOMERS',
      openingBalance: 0.00,
      balance: 850.00,
    },
  ];

  const [customers] = useState<CustomerBalance[]>(mockCustomers);

  // Filter customers based on search query
  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.custCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching with date:', date);
  };

  const handleExportPDF = () => {
    console.log('Exporting to PDF...');
    // PDF export logic
  };

  const handleExportCSV = () => {
    console.log('Exporting to CSV...');
    // CSV export logic
  };

  // Calculate totals
  const totalOpeningBalance = filteredCustomers.reduce(
    (sum, customer) => sum + customer.openingBalance,
    0
  );
  const totalBalance = filteredCustomers.reduce(
    (sum, customer) => sum + customer.balance,
    0
  );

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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-SG', {
      style: 'currency',
      currency: 'SGD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="mb-1 text-2xl font-semibold">Customer Balance Report</h1>
          <p className="text-muted-foreground">
            View customer opening and current balances
          </p>
        </div>
        <Badge variant="outline" className="h-7 gap-2">
          <TrendingUp className="h-3.5 w-3.5" />
          Total: {filteredCustomers.length} Customers
        </Badge>
      </div>

      {/* Filter Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Search Filters
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Date Picker */}
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? date.toLocaleDateString('en-SG', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      }) : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(newDate) => newDate && setDate(newDate)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Button type="submit" className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                  onClick={() => {
                    setDate(new Date());
                    setSearchQuery('');
                  }}
                >
                  <Eraser className="h-4 w-4" />
                  Clear
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleExportPDF}
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <FileDown className="h-4 w-4" />
                  Export PDF
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleExportCSV}
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Opening Balance</p>
                <p className="text-2xl mt-1">{formatCurrency(totalOpeningBalance)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Current Balance</p>
                <p className="text-2xl mt-1">{formatCurrency(totalBalance)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CardTitle className="text-base text-lg font-semibold tracking-tight">Balance Records</CardTitle>
            </div>
            <div className="flex items-center gap-4">
              {/* Search Box */}
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 h-9"
                />
              </div>
              {/* Entries per page */}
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
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Table */}
          <div className="overflow-x-auto">
            <div className=" border overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-sm w-16 px-3 py-2 text-left">S.No.</th>
                    <th className="text-sm px-3 py-2 text-left">Cust Code</th>
                    <th className="text-sm px-3 py-2 text-left">Name</th>
                    <th className="text-sm px-3 py-2 text-right">Opening Balance</th>
                    <th className="text-sm px-3 py-2 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCustomers.length > 0 ? (
                    <>
                      {currentCustomers.map((customer, index) => (
                        <tr key={customer.id} className="border-b border-gray-200">
                          <td className="px-3 py-2 text-muted-foreground text-center">
                            {startIndex + index + 1}
                          </td>
                          <td className="px-3 py-2">
                            <span className="inline-block px-2 py-1 rounded border text-xs">
                              {customer.custCode}
                            </span>
                          </td>
                          <td className="px-3 py-2">{customer.name}</td>
                          <td className="px-3 py-2 text-right">
                            {formatCurrency(customer.openingBalance)}
                          </td>
                          <td className="px-3 py-2 text-right">
                            <span
                              className={
                                customer.balance >= customer.openingBalance
                                  ? "text-green-600 dark:text-green-400"
                                  : "text-orange-600 dark:text-orange-400"
                              }
                            >
                              {formatCurrency(customer.balance)}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {/* Total Row */}
                      <tr className="bg-muted/50">
                        <td colSpan={3} className="px-3 py-2 text-right">
                          <strong>Total</strong>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <strong>{formatCurrency(totalOpeningBalance)}</strong>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <strong>{formatCurrency(totalBalance)}</strong>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center h-32 text-muted-foreground px-3 py-2"
                      >
                        No balance records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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