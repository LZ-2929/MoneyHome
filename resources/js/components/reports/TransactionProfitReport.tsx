import React, { useState } from 'react';
import { Search, Download, FileDown, Printer, RotateCw, CalendarIcon } from 'lucide-react';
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

interface ProfitTransaction {
  transNo: string;
  transDate: string;
  currency: string;
  fAmount: number;
  rate: number;
  lAmount: number;
  comm: number;
  totalAmt: number;
  agentName: string;
  agentAmount: number;
  agentRate: number;
  agentComm: number;
  agentTotal: number;
  profit: number;
  ttTranType: string;
  custCode: string;
  custName: string;
  beneName: string;
}

interface ProfitSummary {
  date: string;
  customerAmount: number;
  customerCommission: number;
  customerTotal: number;
  agentAmount: number;
  agentCommission: number;
  agentTotal: number;
  profitAmount: number;
  profitCommission: number;
  profitTotal: number;
}

// Mock data for transaction details
const mockTransactions: ProfitTransaction[] = [
  {
    transNo: 'TT130305',
    transDate: '14-11-2025',
    currency: 'INR',
    fAmount: 400000.00,
    rate: 55.25,
    lAmount: 7238.73,
    comm: 145.00,
    totalAmt: 7383.73,
    agentName: 'Express Remit India',
    agentAmount: 400000.00,
    agentRate: 56.50,
    agentComm: 15.00,
    agentTotal: 7093.81,
    profit: 289.92,
    ttTranType: 'Remittance',
    custCode: 'C001234',
    custName: 'John Smith',
    beneName: 'Rajesh Kumar'
  },
  {
    transNo: 'TT130306',
    transDate: '14-11-2025',
    currency: 'USD',
    fAmount: 5000.00,
    rate: 1.35,
    lAmount: 6750.00,
    comm: 135.00,
    totalAmt: 6885.00,
    agentName: 'Western Union',
    agentAmount: 5000.00,
    agentRate: 1.33,
    agentComm: 10.00,
    agentTotal: 6660.00,
    profit: 225.00,
    ttTranType: 'Remittance',
    custCode: 'C001456',
    custName: 'Mary Johnson',
    beneName: 'Lisa Wang'
  },
  {
    transNo: 'TT130307',
    transDate: '14-11-2025',
    currency: 'PHP',
    fAmount: 150000.00,
    rate: 38.50,
    lAmount: 3896.10,
    comm: 78.00,
    totalAmt: 3974.10,
    agentName: 'Metro Bank Philippines',
    agentAmount: 150000.00,
    agentRate: 39.20,
    agentComm: 8.00,
    agentTotal: 3836.73,
    profit: 137.37,
    ttTranType: 'Remittance',
    custCode: 'C002345',
    custName: 'Maria Garcia',
    beneName: 'Pedro Santos'
  },
  {
    transNo: 'TT130308',
    transDate: '14-11-2025',
    currency: 'MYR',
    fAmount: 8000.00,
    rate: 3.15,
    lAmount: 2539.68,
    comm: 51.00,
    totalAmt: 2590.68,
    agentName: 'Maybank Malaysia',
    agentAmount: 8000.00,
    agentRate: 3.20,
    agentComm: 5.00,
    agentTotal: 2505.00,
    profit: 85.68,
    ttTranType: 'Remittance',
    custCode: 'C003456',
    custName: 'Ahmed Hassan',
    beneName: 'Fatimah Ali'
  },
  {
    transNo: 'TT130309',
    transDate: '14-11-2025',
    currency: 'THB',
    fAmount: 180000.00,
    rate: 24.80,
    lAmount: 7258.06,
    comm: 145.00,
    totalAmt: 7403.06,
    agentName: 'Bangkok Bank',
    agentAmount: 180000.00,
    agentRate: 25.50,
    agentComm: 12.00,
    agentTotal: 7070.59,
    profit: 332.47,
    ttTranType: 'Remittance',
    custCode: 'C004567',
    custName: 'Tan Mei Ling',
    beneName: 'Somchai Patel'
  },
  {
    transNo: 'TT130310',
    transDate: '14-11-2025',
    currency: 'CNY',
    fAmount: 35000.00,
    rate: 5.15,
    lAmount: 6796.12,
    comm: 136.00,
    totalAmt: 6932.12,
    agentName: 'Bank of China',
    agentAmount: 35000.00,
    agentRate: 5.25,
    agentComm: 10.00,
    agentTotal: 6676.19,
    profit: 255.93,
    ttTranType: 'Remittance',
    custCode: 'C005678',
    custName: 'Li Wei',
    beneName: 'Zhang Ming'
  }
];

// Mock data for summary
const mockSummaryData: ProfitSummary[] = [
  {
    date: '14-11-2025',
    customerAmount: 287980.00,
    customerCommission: 512.00,
    customerTotal: 288492.00,
    agentAmount: 283865.63,
    agentCommission: 48.00,
    agentTotal: 283913.63,
    profitAmount: 4114.37,
    profitCommission: 464.00,
    profitTotal: 4578.37
  },
  {
    date: '13-11-2025',
    customerAmount: 195420.00,
    customerCommission: 380.00,
    customerTotal: 195800.00,
    agentAmount: 192815.40,
    agentCommission: 35.00,
    agentTotal: 192850.40,
    profitAmount: 2604.60,
    profitCommission: 345.00,
    profitTotal: 2949.60
  },
  {
    date: '12-11-2025',
    customerAmount: 156780.00,
    customerCommission: 295.00,
    customerTotal: 157075.00,
    agentAmount: 154620.25,
    agentCommission: 28.00,
    agentTotal: 154648.25,
    profitAmount: 2159.75,
    profitCommission: 267.00,
    profitTotal: 2426.75
  }
];

export default function TransactionProfitReport() {
  const [activeTab, setActiveTab] = useState('details');

  // Details Tab States
  const [transNo, setTransNo] = useState('');
  const [currency, setCurrency] = useState('');
  const [custCode, setCustCode] = useState('');
  const [custName, setCustName] = useState('');
  const [agentName, setAgentName] = useState('');
  const [tranType, setTranType] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [detailsPage, setDetailsPage] = useState(1);
  const [detailsPerPage, setDetailsPerPage] = useState('10');

  // Summary Tab States
  const [summaryFromDate, setSummaryFromDate] = useState('14-11-2025');
  const [summaryToDate, setSummaryToDate] = useState('14-11-2025');
  const [summaryType, setSummaryType] = useState('');
  const [summaryCurCode, setSummaryCurCode] = useState('');
  const [summaryCustCode, setSummaryCustCode] = useState('');
  const [summaryAgentCode, setSummaryAgentCode] = useState('');

  // Filter transactions for details tab
  const filteredTransactions = mockTransactions.filter(txn => {
    if (transNo && !txn.transNo.toLowerCase().includes(transNo.toLowerCase())) return false;
    if (currency && !txn.currency.toLowerCase().includes(currency.toLowerCase())) return false;
    if (custCode && !txn.custCode.toLowerCase().includes(custCode.toLowerCase())) return false;
    if (custName && !txn.custName.toLowerCase().includes(custName.toLowerCase())) return false;
    if (agentName && !txn.agentName.toLowerCase().includes(agentName.toLowerCase())) return false;
    if (tranType && tranType !== 'all' && txn.ttTranType !== tranType) return false;
    return true;
  });

  // Calculate totals for details
  const detailsTotals = filteredTransactions.reduce((acc, txn) => ({
    fAmount: acc.fAmount + txn.fAmount,
    lAmount: acc.lAmount + txn.lAmount,
    comm: acc.comm + txn.comm,
    totalAmt: acc.totalAmt + txn.totalAmt,
    agentAmount: acc.agentAmount + txn.agentAmount,
    agentComm: acc.agentComm + txn.agentComm,
    agentTotal: acc.agentTotal + txn.agentTotal,
    profit: acc.profit + txn.profit,
  }), {
    fAmount: 0,
    lAmount: 0,
    comm: 0,
    totalAmt: 0,
    agentAmount: 0,
    agentComm: 0,
    agentTotal: 0,
    profit: 0,
  });

  // Calculate summary totals
  const summaryTotals = mockSummaryData.reduce((acc, item) => ({
    customerAmount: acc.customerAmount + item.customerAmount,
    customerCommission: acc.customerCommission + item.customerCommission,
    customerTotal: acc.customerTotal + item.customerTotal,
    agentAmount: acc.agentAmount + item.agentAmount,
    agentCommission: acc.agentCommission + item.agentCommission,
    agentTotal: acc.agentTotal + item.agentTotal,
    profitAmount: acc.profitAmount + item.profitAmount,
    profitCommission: acc.profitCommission + item.profitCommission,
    profitTotal: acc.profitTotal + item.profitTotal,
  }), {
    customerAmount: 0,
    customerCommission: 0,
    customerTotal: 0,
    agentAmount: 0,
    agentCommission: 0,
    agentTotal: 0,
    profitAmount: 0,
    profitCommission: 0,
    profitTotal: 0,
  });

  // Pagination for details
  const detailsTotalPages = Math.ceil(filteredTransactions.length / parseInt(detailsPerPage));
  const detailsStartIndex = (detailsPage - 1) * parseInt(detailsPerPage);
  const detailsEndIndex = detailsStartIndex + parseInt(detailsPerPage);
  const currentTransactions = filteredTransactions.slice(detailsStartIndex, detailsEndIndex);

  const handleDetailsSearch = () => {
    setDetailsPage(1);
    toast.success('Search Completed', {
      description: `Found ${filteredTransactions.length} transactions`,
    });
  };

  const handleDetailsReset = () => {
    setTransNo('');
    setCurrency('');
    setCustCode('');
    setCustName('');
    setAgentName('');
    setTranType('');
    setFromDate('');
    setToDate('');
    setDetailsPage(1);
    toast.success('Filters Reset');
  };

  const handleSummarySubmit = () => {
    toast.success('Summary Generated', {
      description: `Generated profit summary report`,
    });
  };

  const handleSummaryReset = () => {
    setSummaryFromDate('14-11-2025');
    setSummaryToDate('14-11-2025');
    setSummaryType('');
    setSummaryCurCode('');
    setSummaryCustCode('');
    setSummaryAgentCode('');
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

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">Transaction Profit Report</h1>
          <p className="text-muted-foreground">Detailed profit analysis for remittance transactions</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-2xl grid-cols-2 mb-6">
            <TabsTrigger value="details">Profit Transaction Details</TabsTrigger>
            <TabsTrigger value="summary">Profit Summary Report</TabsTrigger>
          </TabsList>

          {/* TAB 1: Profit Transaction Details */}
          <TabsContent value="details" className="space-y-6">
            {/* Filters */}
            <Card className="shadow-sm">
              <div className="p-6">
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="space-y-2">
                    <Label htmlFor="transNo">Transaction No</Label>
                    <Input
                      id="transNo"
                      placeholder="Enter transaction number"
                      value={transNo}
                      onChange={(e) => setTransNo(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Input
                      id="currency"
                      placeholder="Enter currency code"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="custCode">Customer Code</Label>
                    <Input
                      id="custCode"
                      placeholder="Enter customer code"
                      value={custCode}
                      onChange={(e) => setCustCode(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="custName">Customer Name</Label>
                    <Input
                      id="custName"
                      placeholder="Enter customer name"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="agentName">Agent Name</Label>
                    <Input
                      id="agentName"
                      placeholder="Enter agent name"
                      value={agentName}
                      onChange={(e) => setAgentName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tranType">Transaction Type</Label>
                    <Select value={tranType} onValueChange={setTranType}>
                      <SelectTrigger id="tranType">
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Remittance">Remittance</SelectItem>
                        <SelectItem value="BuySell">Buy/Sell</SelectItem>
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
                            new Date(fromDate).toLocaleDateString('en-SG', {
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
                          selected={fromDate ? new Date(fromDate) : undefined}
                          onSelect={(newDate) => {
                            if (newDate) {
                              setFromDate(newDate.toISOString().split('T')[0]);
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
                            new Date(toDate).toLocaleDateString('en-SG', {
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
                          selected={toDate ? new Date(toDate) : undefined}
                          onSelect={(newDate) => {
                            if (newDate) {
                              setToDate(newDate.toISOString().split('T')[0]);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button onClick={handleDetailsReset} variant="outline"
                    className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                    <RotateCw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button onClick={handleDetailsSearch} 
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                    <Search className="h-4 w-4" />
                    Search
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

            {/* Data Table */}
            <Card className="shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Trans No</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Trans Date</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Currency</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">FAmount</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Rate</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">LAmount</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Comm</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Total Amt</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Agent Name</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Agent Amount</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Agent Rate</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Agent Comm</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Agent Total</th>
                      <th className="px-3 py-2 text-right text-muted-foreground whitespace-nowrap">Profit</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">TT TranType</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Cust Code</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Cust Name</th>
                      <th className="px-3 py-2 text-left text-muted-foreground whitespace-nowrap">Bene Name</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {currentTransactions.map((txn) => (
                      <tr key={txn.transNo} className="hover:bg-muted/30">
                        <td className="px-3 py-2 whitespace-nowrap">{txn.transNo}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.transDate}</td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          <Badge variant="outline">{txn.currency}</Badge>
                        </td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.fAmount.toLocaleString('en-SG', { minimumFractionDigits: 2 })}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.rate.toFixed(4)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.lAmount.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.comm.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.totalAmt.toFixed(2)}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.agentName}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.agentAmount.toLocaleString('en-SG', { minimumFractionDigits: 2 })}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.agentRate.toFixed(4)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.agentComm.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{txn.agentTotal.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">
                          <span className="text-green-600">{txn.profit.toFixed(2)}</span>
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.ttTranType}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.custCode}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.custName}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{txn.beneName}</td>
                      </tr>
                    ))}
                    {currentTransactions.length === 0 && (
                      <tr>
                        <td colSpan={18} className="px-4 py-8 text-center text-muted-foreground">
                          No transaction data available
                        </td>
                      </tr>
                    )}
                    {currentTransactions.length > 0 && (
                      <tr className="bg-muted/50 border-t-2">
                        <td colSpan={3} className="px-3 py-2">Total</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.fAmount.toLocaleString('en-SG', { minimumFractionDigits: 2 })}</td>
                        <td className="px-3 py-2"></td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.lAmount.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.comm.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.totalAmt.toFixed(2)}</td>
                        <td className="px-3 py-2"></td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.agentAmount.toLocaleString('en-SG', { minimumFractionDigits: 2 })}</td>
                        <td className="px-3 py-2"></td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.agentComm.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{detailsTotals.agentTotal.toFixed(2)}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">
                          <span className="text-green-600">{detailsTotals.profit.toFixed(2)}</span>
                        </td>
                        <td colSpan={4}></td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <Select value={detailsPerPage} onValueChange={setDetailsPerPage}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-muted-foreground">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDetailsPage(prev => Math.max(1, prev - 1))}
                    disabled={detailsPage === 1}
                    className="h-8"
                  >
                    Previous
                  </Button>
                  {renderPagination(detailsPage, detailsTotalPages, setDetailsPage)}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDetailsPage(prev => Math.min(detailsTotalPages, prev + 1))}
                    disabled={detailsPage === detailsTotalPages}
                    className="h-8"
                  >
                    Next
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Showing {detailsStartIndex + 1} to {Math.min(detailsEndIndex, filteredTransactions.length)} of {filteredTransactions.length} entries
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 2: Profit Summary Report */}
          <TabsContent value="summary" className="space-y-6">
            {/* Filters */}
            <Card className="shadow-sm">
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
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
                          new Date(fromDate).toLocaleDateString('en-SG', {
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
                        selected={fromDate ? new Date(fromDate) : undefined}
                        onSelect={(newDate) => {
                          if (newDate) {
                            setFromDate(newDate.toISOString().split('T')[0]);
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
                          new Date(toDate).toLocaleDateString('en-SG', {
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
                        selected={toDate ? new Date(toDate) : undefined}
                        onSelect={(newDate) => {
                          if (newDate) {
                            setToDate(newDate.toISOString().split('T')[0]);
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="summaryType">Type</Label>
                    <Select value={summaryType} onValueChange={setSummaryType}>
                      <SelectTrigger id="summaryType" className="bg-white border-gray-300">
                        <SelectValue placeholder="Select a Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="remittance">Remittance</SelectItem>
                        <SelectItem value="buysell">Buy/Sell</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="summaryCurCode">Cur Code</Label>
                    <Input
                      id="summaryCurCode"
                      placeholder="currency code"
                      value={summaryCurCode}
                      onChange={(e) => setSummaryCurCode(e.target.value)}
                      className="bg-white border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="summaryCustCode">Cust Code</Label>
                    <Input
                      id="summaryCustCode"
                      placeholder="Customer Code"
                      value={summaryCustCode}
                      onChange={(e) => setSummaryCustCode(e.target.value)}
                      className="bg-white border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="summaryAgentCode">Agent Code</Label>
                    <Input
                      id="summaryAgentCode"
                      placeholder="Agent Code"
                      value={summaryAgentCode}
                      onChange={(e) => setSummaryAgentCode(e.target.value)}
                      className="bg-white border-gray-300"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <Button onClick={handleSummaryReset} variant="outline"
                    className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                    <RotateCw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button onClick={handleSummarySubmit} 
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                    Submit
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

            {/* Summary Table */}
            <Card className="shadow-sm">
              <div className="overflow-x-auto rounded-lg">
                <table className="w-full">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th rowSpan={2} className="px-4 py-3 text-left text-sm text-muted-foreground border-b border-r">Date</th>
                      <th colSpan={3} className="px-4 py-3 text-center text-sm text-muted-foreground border-b border-r">Customer</th>
                      <th colSpan={3} className="px-4 py-3 text-center text-sm text-muted-foreground border-b border-r">Agent</th>
                      <th colSpan={3} className="px-4 py-3 text-center text-sm text-muted-foreground border-b">Profit</th>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Amount</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Commission</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Total</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Amount</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Commission</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground border-r">Total</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground">Profit Amount</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground">Profit Commission</th>
                      <th className="px-4 py-2 text-right text-xs text-muted-foreground">Profit Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockSummaryData.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm border-r">{item.date}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.customerAmount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.customerCommission.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.customerTotal.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.agentAmount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.agentCommission.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right border-r">{item.agentTotal.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">{item.profitAmount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">{item.profitCommission.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-right text-green-600">{item.profitTotal.toFixed(2)}</td>
                      </tr>
                    ))}
                    <tr className="bg-muted/50 border-t-2">
                      <td className="px-4 py-3 text-sm border-r">Total</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.customerAmount.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.customerCommission.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.customerTotal.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.agentAmount.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.agentCommission.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right border-r">{summaryTotals.agentTotal.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right text-green-600">{summaryTotals.profitAmount.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right text-green-600">{summaryTotals.profitCommission.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-right text-green-600">{summaryTotals.profitTotal.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
