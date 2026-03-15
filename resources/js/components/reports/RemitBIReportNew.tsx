import React, { useState } from 'react';
import { Search, Download, FileDown, Printer, RotateCw, TrendingUp, Users, Building2, Globe, UserCheck, CalendarIcon } from 'lucide-react';
import { Card } from '../ui/card';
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
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';

interface TopCustomerData {
  sno: number;
  custCode: string;
  custName: string;
  transactions: number;
  amount: number;
}

interface TopBeneficiaryData {
  sno: number;
  beneCode: string;
  beneName: string;
  country: string;
  transactions: number;
  amount: number;
}

interface TopAgentData {
  sno: number;
  agentCode: string;
  agentName: string;
  country: string;
  transactions: number;
  amount: number;
  commission: number;
}

interface TopCountryData {
  sno: number;
  countryCode: string;
  countryName: string;
  transactions: number;
  amount: number;
  avgTransaction: number;
}

// Mock data
const mockTopCustomers: TopCustomerData[] = [
  { sno: 1, custCode: 'OXC', custName: 'ONE X C CORPORATION', transactions: 995, amount: 60579057.61 },
  { sno: 2, custCode: 'BLUE001', custName: 'BLUE PELAGOS PTE. LTD.', transactions: 126, amount: 13074574.72 },
  { sno: 3, custCode: 'ISLAND01', custName: 'ISLAND MAIDS (GROUP) PTE LTD', transactions: 5440, amount: 12036367.94 },
  { sno: 4, custCode: 'WHITE02', custName: 'WHITE MANTA DIVING PTE LTD', transactions: 643, amount: 10694481.75 },
  { sno: 5, custCode: 'YIKA', custName: 'YIKA PTE.LTD.', transactions: 123, amount: 9212324.75 },
  { sno: 6, custCode: 'YSW', custName: 'YSW MARINE AND ENGINEERING PTE. LTD.', transactions: 40, amount: 6499321.83 },
  { sno: 7, custCode: 'NGAI001', custName: 'NG AI FOOD INDUSTRIES PTE LTD', transactions: 24, amount: 6297590.37 },
  { sno: 8, custCode: 'JOES', custName: "JOE'S OUTLETS PTE. LTD.", transactions: 80, amount: 6217758.45 },
  { sno: 9, custCode: 'DERICK', custName: 'DERICK PTE. LTD.', transactions: 89, amount: 4597630.71 },
  { sno: 10, custCode: 'MOSS', custName: 'MOSS FASHION PTE.LTD.', transactions: 110, amount: 3724512.68 }
];

const mockTopBeneficiaries: TopBeneficiaryData[] = [
  { sno: 1, beneCode: 'BENE001', beneName: 'RAJESH KUMAR SHARMA', country: 'India', transactions: 1250, amount: 8456789.50 },
  { sno: 2, beneCode: 'BENE002', beneName: 'MARIA SANTOS GARCIA', country: 'Philippines', transactions: 980, amount: 6823456.75 },
  { sno: 3, beneCode: 'BENE003', beneName: 'NGUYEN THI LAN HUONG', country: 'Vietnam', transactions: 875, amount: 5934567.20 },
  { sno: 4, beneCode: 'BENE004', beneName: 'AHMED HASSAN MOHAMED', country: 'Bangladesh', transactions: 756, amount: 5123456.80 },
  { sno: 5, beneCode: 'BENE005', beneName: 'LI WEI ZHANG', country: 'China', transactions: 645, amount: 4567890.45 },
  { sno: 6, beneCode: 'BENE006', beneName: 'SOMCHAI PATEL', country: 'Thailand', transactions: 534, amount: 3891234.60 },
  { sno: 7, beneCode: 'BENE007', beneName: 'PRIYA DEVI NAIR', country: 'India', transactions: 489, amount: 3456789.30 },
  { sno: 8, beneCode: 'BENE008', beneName: 'PEDRO DELA CRUZ', country: 'Philippines', transactions: 412, amount: 2987654.90 },
  { sno: 9, beneCode: 'BENE009', beneName: 'FATIMAH BINTI ALI', country: 'Malaysia', transactions: 378, amount: 2678901.50 },
  { sno: 10, beneCode: 'BENE010', beneName: 'SITI NURHALIZA BIN', country: 'Indonesia', transactions: 325, amount: 2345678.20 }
];

const mockTopAgents: TopAgentData[] = [
  { sno: 1, agentCode: 'AGT001', agentName: 'Express Remit India Pvt Ltd', country: 'India', transactions: 2145, amount: 15678901.50, commission: 31357.80 },
  { sno: 2, agentCode: 'AGT002', agentName: 'Metro Bank Philippines', country: 'Philippines', transactions: 1876, amount: 13456789.25, commission: 26913.58 },
  { sno: 3, agentCode: 'AGT003', agentName: 'Vietcombank', country: 'Vietnam', transactions: 1654, amount: 11234567.80, commission: 22469.14 },
  { sno: 4, agentCode: 'AGT004', agentName: 'BRAC Bank Limited', country: 'Bangladesh', transactions: 1432, amount: 9876543.60, commission: 19753.09 },
  { sno: 5, agentCode: 'AGT005', agentName: 'Bank of China', country: 'China', transactions: 1289, amount: 8765432.45, commission: 17530.86 },
  { sno: 6, agentCode: 'AGT006', agentName: 'Bangkok Bank PCL', country: 'Thailand', transactions: 1156, amount: 7654321.30, commission: 15308.64 },
  { sno: 7, agentCode: 'AGT007', agentName: 'Maybank Malaysia', country: 'Malaysia', transactions: 1023, amount: 6543210.90, commission: 13086.42 },
  { sno: 8, agentCode: 'AGT008', agentName: 'Western Union', country: 'USA', transactions: 945, amount: 5987654.75, commission: 11975.31 },
  { sno: 9, agentCode: 'AGT009', agentName: 'Bank Mandiri', country: 'Indonesia', transactions: 834, amount: 5234567.20, commission: 10469.13 },
  { sno: 10, agentCode: 'AGT010', agentName: 'Emirates NBD', country: 'UAE', transactions: 756, amount: 4876543.85, commission: 9753.09 }
];

const mockTopCountries: TopCountryData[] = [
  { sno: 1, countryCode: 'IND', countryName: 'India', transactions: 8456, amount: 58976543.50, avgTransaction: 6975.34 },
  { sno: 2, countryCode: 'PHL', countryName: 'Philippines', transactions: 6234, amount: 42345678.25, avgTransaction: 6791.23 },
  { sno: 3, countryCode: 'VNM', countryName: 'Vietnam', transactions: 5678, amount: 38765432.80, avgTransaction: 6826.45 },
  { sno: 4, countryCode: 'BGD', countryName: 'Bangladesh', transactions: 4987, amount: 32456789.60, avgTransaction: 6508.92 },
  { sno: 5, countryCode: 'CHN', countryName: 'China', transactions: 4123, amount: 28765432.45, avgTransaction: 6976.54 },
  { sno: 6, countryCode: 'THA', countryName: 'Thailand', transactions: 3876, amount: 26543210.30, avgTransaction: 6849.23 },
  { sno: 7, countryCode: 'MYS', countryName: 'Malaysia', transactions: 3456, amount: 23456789.90, avgTransaction: 6787.34 },
  { sno: 8, countryCode: 'IDN', countryName: 'Indonesia', transactions: 2987, amount: 19876543.75, avgTransaction: 6653.21 },
  { sno: 9, countryCode: 'NPL', countryName: 'Nepal', transactions: 2654, amount: 17654321.20, avgTransaction: 6651.89 },
  { sno: 10, countryCode: 'LKA', countryName: 'Sri Lanka', transactions: 2345, amount: 15432198.85, avgTransaction: 6580.47 }
];

export default function RemitBIReport() {
  const [activeTab, setActiveTab] = useState('customer');

  // Common filters
  const [top, setTop] = useState('10');
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [transactionType, setTransactionType] = useState('');
  const [customerType, setCustomerType] = useState('');

  // Pagination states
  const [customerPage, setCustomerPage] = useState(1);
  const [beneficiaryPage, setBeneficiaryPage] = useState(1);
  const [agentPage, setAgentPage] = useState(1);
  const [countryPage, setCountryPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  const handleSubmit = () => {
    toast.success('Report Generated', {
      description: `Generated ${activeTab} report successfully`,
    });
  };

  const handleReset = () => {
    setTop('10');
    setFromDate(new Date());
    setToDate(new Date());
    setTransactionType('');
    setCustomerType('');
    toast.success('Filters Reset');
  };

  const renderPagination = (currentPage: number, totalPages: number, setPage: (page: number) => void) => {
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
          onClick={() => setPage(i)}
          className="h-8 w-8 p-0"
        >
          {i}
        </Button>
      );
    }

    return pages;
  };

  // Pagination logic
  const itemsPerPage = parseInt(entriesPerPage);
  const customerTotalPages = Math.ceil(mockTopCustomers.length / itemsPerPage);
  const beneficiaryTotalPages = Math.ceil(mockTopBeneficiaries.length / itemsPerPage);
  const agentTotalPages = Math.ceil(mockTopAgents.length / itemsPerPage);
  const countryTotalPages = Math.ceil(mockTopCountries.length / itemsPerPage);

  const getCurrentPageData = (data: any[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  };

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">Remit BI Report</h1>
          <p className="text-muted-foreground">Business Intelligence reports for remittance analysis</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-4xl grid-cols-4 mb-6">
            <TabsTrigger value="customer" className="gap-2">
              <Users className="h-4 w-4" />
              Top Customer
            </TabsTrigger>
            <TabsTrigger value="beneficiary" className="gap-2">
              <UserCheck className="h-4 w-4" />
              Top Beneficiary
            </TabsTrigger>
            <TabsTrigger value="agent" className="gap-2">
              <Building2 className="h-4 w-4" />
              Top Agent
            </TabsTrigger>
            <TabsTrigger value="country" className="gap-2">
              <Globe className="h-4 w-4" />
              Top Country
            </TabsTrigger>
          </TabsList>

          {/* Common Filters Card */}
          <Card className="shadow-sm mb-6">
            <div className="p-6">
              <div className="grid grid-cols-5 gap-4 mb-4">
                <div className="space-y-2">
                  <Label htmlFor="top">Top</Label>
                  <Select value={top} onValueChange={setTop}>
                    <SelectTrigger id="top">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">Top 10</SelectItem>
                      <SelectItem value="25">Top 25</SelectItem>
                      <SelectItem value="50">Top 50</SelectItem>
                      <SelectItem value="100">Top 100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* From Date Picker */}
                <div className="space-y-2">
                  <Label htmlFor="from-date">From Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {fromDate ? (
                          fromDate.toLocaleDateString('en-SG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={fromDate}
                        onSelect={(newDate) => {
                          if (newDate) {
                            setFromDate(newDate);
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* To Date Picker */}
                <div className="space-y-2">
                  <Label htmlFor="to-date">To Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {toDate ? (
                          toDate.toLocaleDateString('en-SG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={toDate}
                        onSelect={(newDate) => {
                          if (newDate) {
                            setToDate(newDate);
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transactionType">Transaction Type</Label>
                  <Select value={transactionType} onValueChange={setTransactionType}>
                    <SelectTrigger id="transactionType">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Transactions</SelectItem>
                      <SelectItem value="remittance">Remittance</SelectItem>
                      <SelectItem value="buysell">Buy/Sell</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customerType">Customer Type</Label>
                  <Select value={customerType} onValueChange={setCustomerType}>
                    <SelectTrigger id="customerType">
                      <SelectValue placeholder="All Customers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Customers</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button onClick={handleReset} variant="outline" 
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                  <RotateCw className="h-4 w-4" />
                  Reset
                </Button>
                <Button onClick={handleSubmit} 
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                  <Search className="h-4 w-4" />
                  Generate Report
                </Button>
                <Button variant="outline"
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <Button variant="outline"
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                  <FileDown className="h-4 w-4" />
                  Export PDF
                </Button>
                <Button variant="outline"
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </div>
          </Card>

          {/* TAB 1: Top Customer Report */}
          <TabsContent value="customer" className="space-y-6">
            <Card className="shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">S.No</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Customer Code</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Customer Name</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">No. of Transactions</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Amount (SGD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {getCurrentPageData(mockTopCustomers, customerPage).map((row) => (
                      <tr key={row.sno} className="hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">{row.sno}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline">{row.custCode}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{row.custName}</td>
                        <td className="px-4 py-3 text-sm text-right">{row.transactions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">
                          {row.amount.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCustomerPage(prev => Math.max(1, prev - 1))}
                    disabled={customerPage === 1}
                    className="h-8"
                  >
                    Previous
                  </Button>
                  {renderPagination(customerPage, customerTotalPages, setCustomerPage)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCustomerPage(prev => Math.min(customerTotalPages, prev + 1))}
                    disabled={customerPage === customerTotalPages}
                    className="h-8"
                  >
                    Next
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Total Records: {mockTopCustomers.length}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 2: Top Beneficiary Report */}
          <TabsContent value="beneficiary" className="space-y-6">
            <Card className="shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">S.No</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Beneficiary Code</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Beneficiary Name</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Country</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">No. of Transactions</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Amount (SGD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {getCurrentPageData(mockTopBeneficiaries, beneficiaryPage).map((row) => (
                      <tr key={row.sno} className="hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">{row.sno}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline">{row.beneCode}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{row.beneName}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge>{row.country}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">{row.transactions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">
                          {row.amount.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setBeneficiaryPage(prev => Math.max(1, prev - 1))}
                    disabled={beneficiaryPage === 1}
                    className="h-8"
                  >
                    Previous
                  </Button>
                  {renderPagination(beneficiaryPage, beneficiaryTotalPages, setBeneficiaryPage)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setBeneficiaryPage(prev => Math.min(beneficiaryTotalPages, prev + 1))}
                    disabled={beneficiaryPage === beneficiaryTotalPages}
                    className="h-8"
                  >
                    Next
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Total Records: {mockTopBeneficiaries.length}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 3: Top Agent Report */}
          <TabsContent value="agent" className="space-y-6">
            <Card className="shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">S.No</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Agent Code</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Agent Name</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Country</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">No. of Transactions</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Amount (SGD)</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Commission (SGD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {getCurrentPageData(mockTopAgents, agentPage).map((row) => (
                      <tr key={row.sno} className="hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">{row.sno}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline">{row.agentCode}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{row.agentName}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge>{row.country}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">{row.transactions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">
                          {row.amount.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-sm text-right text-blue-600">
                          {row.commission.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAgentPage(prev => Math.max(1, prev - 1))}
                    disabled={agentPage === 1}
                    className="h-8"
                  >
                    Previous
                  </Button>
                  {renderPagination(agentPage, agentTotalPages, setAgentPage)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAgentPage(prev => Math.min(agentTotalPages, prev + 1))}
                    disabled={agentPage === agentTotalPages}
                    className="h-8"
                  >
                    Next
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Total Records: {mockTopAgents.length}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 4: Top Destination Country Report */}
          <TabsContent value="country" className="space-y-6">
            <Card className="shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">S.No</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Country Code</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Country Name</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">No. of Transactions</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Total Amount (SGD)</th>
                      <th className="px-4 py-3 text-right text-sm text-muted-foreground">Avg Transaction (SGD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {getCurrentPageData(mockTopCountries, countryPage).map((row) => (
                      <tr key={row.sno} className="hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">{row.sno}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline">{row.countryCode}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <Badge>{row.countryName}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">{row.transactions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">
                          {row.amount.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-sm text-right text-blue-600">
                          {row.avgTransaction.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCountryPage(prev => Math.max(1, prev - 1))}
                    disabled={countryPage === 1}
                    className="h-8"
                  >
                    Previous
                  </Button>
                  {renderPagination(countryPage, countryTotalPages, setCountryPage)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCountryPage(prev => Math.min(countryTotalPages, prev + 1))}
                    disabled={countryPage === countryTotalPages}
                    className="h-8"
                  >
                    Next
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Total Records: {mockTopCountries.length}
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
