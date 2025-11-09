import React, { useState } from 'react';
import { Search, Download, FileDown, Printer, TrendingUp, DollarSign, Coins } from 'lucide-react';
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

interface CurrencyProfitSummary {
  date: string;
  currency: string;
  currencySymbol: string;
  transactionCount: number;
  totalRevenue: number;
  totalCosts: number;
  grossProfit: number;
  profitMargin: number;
  averageProfitPerTxn: number;
}

// Mock data - Currency-based profit
const mockProfitData: CurrencyProfitSummary[] = [
  {
    date: '29/10/2025',
    currency: 'INR',
    currencySymbol: '₹',
    transactionCount: 45,
    totalRevenue: 8950.00,
    totalCosts: 6230.50,
    grossProfit: 2719.50,
    profitMargin: 30.4,
    averageProfitPerTxn: 60.43
  },
  {
    date: '29/10/2025',
    currency: 'USD',
    currencySymbol: '$',
    transactionCount: 32,
    totalRevenue: 12850.00,
    totalCosts: 9120.75,
    grossProfit: 3729.25,
    profitMargin: 29.0,
    averageProfitPerTxn: 116.54
  },
  {
    date: '29/10/2025',
    currency: 'PHP',
    currencySymbol: '₱',
    transactionCount: 28,
    totalRevenue: 5680.50,
    totalCosts: 4050.30,
    grossProfit: 1630.20,
    profitMargin: 28.7,
    averageProfitPerTxn: 58.22
  },
  {
    date: '29/10/2025',
    currency: 'EUR',
    currencySymbol: '€',
    transactionCount: 18,
    totalRevenue: 9450.00,
    totalCosts: 6715.50,
    grossProfit: 2734.50,
    profitMargin: 28.9,
    averageProfitPerTxn: 151.92
  },
  {
    date: '29/10/2025',
    currency: 'MYR',
    currencySymbol: 'RM',
    transactionCount: 35,
    totalRevenue: 6720.00,
    totalCosts: 4790.40,
    grossProfit: 1929.60,
    profitMargin: 28.7,
    averageProfitPerTxn: 55.13
  },
  {
    date: '28/10/2025',
    currency: 'INR',
    currencySymbol: '₹',
    transactionCount: 42,
    totalRevenue: 8320.00,
    totalCosts: 5824.00,
    grossProfit: 2496.00,
    profitMargin: 30.0,
    averageProfitPerTxn: 59.43
  },
  {
    date: '28/10/2025',
    currency: 'USD',
    currencySymbol: '$',
    transactionCount: 29,
    totalRevenue: 11670.00,
    totalCosts: 8338.80,
    grossProfit: 3331.20,
    profitMargin: 28.5,
    averageProfitPerTxn: 114.87
  },
  {
    date: '28/10/2025',
    currency: 'CNY',
    currencySymbol: '¥',
    transactionCount: 25,
    totalRevenue: 7890.00,
    totalCosts: 5623.20,
    grossProfit: 2266.80,
    profitMargin: 28.7,
    averageProfitPerTxn: 90.67
  },
  {
    date: '28/10/2025',
    currency: 'GBP',
    currencySymbol: '£',
    transactionCount: 15,
    totalRevenue: 8950.00,
    totalCosts: 6395.00,
    grossProfit: 2555.00,
    profitMargin: 28.5,
    averageProfitPerTxn: 170.33
  },
  {
    date: '28/10/2025',
    currency: 'THB',
    currencySymbol: '฿',
    transactionCount: 31,
    totalRevenue: 6340.00,
    totalCosts: 4528.60,
    grossProfit: 1811.40,
    profitMargin: 28.6,
    averageProfitPerTxn: 58.43
  },
  {
    date: '27/10/2025',
    currency: 'INR',
    currencySymbol: '₹',
    transactionCount: 48,
    totalRevenue: 9120.00,
    totalCosts: 6354.00,
    grossProfit: 2766.00,
    profitMargin: 30.3,
    averageProfitPerTxn: 57.63
  },
  {
    date: '27/10/2025',
    currency: 'JPY',
    currencySymbol: '¥',
    transactionCount: 22,
    totalRevenue: 10450.00,
    totalCosts: 7493.00,
    grossProfit: 2957.00,
    profitMargin: 28.3,
    averageProfitPerTxn: 134.41
  },
  {
    date: '27/10/2025',
    currency: 'AUD',
    currencySymbol: 'A$',
    transactionCount: 19,
    totalRevenue: 7680.00,
    totalCosts: 5510.40,
    grossProfit: 2169.60,
    profitMargin: 28.2,
    averageProfitPerTxn: 114.19
  },
  {
    date: '27/10/2025',
    currency: 'PHP',
    currencySymbol: '₱',
    transactionCount: 26,
    totalRevenue: 5320.00,
    totalCosts: 3804.30,
    grossProfit: 1515.70,
    profitMargin: 28.5,
    averageProfitPerTxn: 58.30
  },
  {
    date: '26/10/2025',
    currency: 'USD',
    currencySymbol: '$',
    transactionCount: 35,
    totalRevenue: 13450.00,
    totalCosts: 9591.50,
    grossProfit: 3858.50,
    profitMargin: 28.7,
    averageProfitPerTxn: 110.24
  },
  {
    date: '26/10/2025',
    currency: 'EUR',
    currencySymbol: '€',
    transactionCount: 21,
    totalRevenue: 10120.00,
    totalCosts: 7186.00,
    grossProfit: 2934.00,
    profitMargin: 29.0,
    averageProfitPerTxn: 139.71
  },
  {
    date: '26/10/2025',
    currency: 'MYR',
    currencySymbol: 'RM',
    transactionCount: 33,
    totalRevenue: 6890.00,
    totalCosts: 4912.00,
    grossProfit: 1978.00,
    profitMargin: 28.7,
    averageProfitPerTxn: 59.94
  },
  {
    date: '26/10/2025',
    currency: 'SGD',
    currencySymbol: 'S$',
    transactionCount: 12,
    totalRevenue: 4560.00,
    totalCosts: 3234.00,
    grossProfit: 1326.00,
    profitMargin: 29.1,
    averageProfitPerTxn: 110.50
  }
];

export function ProfitSummaryReport() {
  const [currency, setCurrency] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  const filteredData = mockProfitData.filter(item => {
    if (currency && currency !== 'all' && item.currency !== currency) return false;
    // You can add date filtering logic here if needed
    return true;
  });

  // Calculate totals
  const totals = filteredData.reduce((acc, item) => ({
    totalRevenue: acc.totalRevenue + item.totalRevenue,
    totalCosts: acc.totalCosts + item.totalCosts,
    grossProfit: acc.grossProfit + item.grossProfit,
    transactionCount: acc.transactionCount + item.transactionCount,
  }), {
    totalRevenue: 0,
    totalCosts: 0,
    grossProfit: 0,
    transactionCount: 0,
  });

  const overallProfitMargin = totals.totalRevenue > 0 
    ? ((totals.grossProfit / totals.totalRevenue) * 100).toFixed(1)
    : '0.0';

  const overallAvgProfit = totals.transactionCount > 0
    ? (totals.grossProfit / totals.transactionCount).toFixed(2)
    : '0.00';

  // Get unique currencies for filter
  const uniqueCurrencies = Array.from(new Set(mockProfitData.map(item => item.currency))).sort();

  // Group data by currency for summary
  const currencySummary = filteredData.reduce((acc, item) => {
    if (!acc[item.currency]) {
      acc[item.currency] = {
        currency: item.currency,
        symbol: item.currencySymbol,
        transactions: 0,
        profit: 0
      };
    }
    acc[item.currency].transactions += item.transactionCount;
    acc[item.currency].profit += item.grossProfit;
    return acc;
  }, {} as Record<string, { currency: string; symbol: string; transactions: number; profit: number }>);

  const currencySummaryArray = Object.values(currencySummary).sort((a, b) => b.profit - a.profit);

  const totalPages = Math.ceil(filteredData.length / parseInt(entriesPerPage));
  const startIndex = (currentPage - 1) * parseInt(entriesPerPage);
  const endIndex = startIndex + parseInt(entriesPerPage);
  const currentData = filteredData.slice(startIndex, endIndex);

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Profit Summary Report by Currency</title>');
      printWindow.document.write('<style>');
      printWindow.document.write('body { font-family: Arial, sans-serif; margin: 20px; }');
      printWindow.document.write('h1 { color: #333; margin-bottom: 10px; }');
      printWindow.document.write('.info { color: #666; margin-bottom: 20px; font-size: 14px; }');
      printWindow.document.write('table { width: 100%; border-collapse: collapse; margin-top: 20px; }');
      printWindow.document.write('th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }');
      printWindow.document.write('th { background-color: #f2f2f2; font-weight: bold; }');
      printWindow.document.write('.text-right { text-align: right; }');
      printWindow.document.write('.total-row { background-color: #f9fafb; font-weight: bold; }');
      printWindow.document.write('@media print { button { display: none; } }');
      printWindow.document.write('</style></head><body>');
      printWindow.document.write('<h1>Profit Summary Report by Currency</h1>');
      printWindow.document.write('<div class="info">');
      printWindow.document.write('<p>Total Records: ' + filteredData.length + '</p>');
      printWindow.document.write('<p>Total Profit: SGD ' + totals.grossProfit.toFixed(2) + '</p>');
      printWindow.document.write('<p>Generated: ' + new Date().toLocaleString() + '</p>');
      printWindow.document.write('</div>');
      printWindow.document.write('<table>');
      printWindow.document.write('<thead><tr>');
      printWindow.document.write('<th>Date</th>');
      printWindow.document.write('<th>Currency</th>');
      printWindow.document.write('<th class="text-right">Transactions</th>');
      printWindow.document.write('<th class="text-right">Total Revenue</th>');
      printWindow.document.write('<th class="text-right">Total Costs</th>');
      printWindow.document.write('<th class="text-right">Gross Profit</th>');
      printWindow.document.write('<th class="text-right">Profit Margin</th>');
      printWindow.document.write('<th class="text-right">Avg Profit/Txn</th>');
      printWindow.document.write('</tr></thead><tbody>');
      
      filteredData.forEach((item) => {
        printWindow.document.write('<tr>');
        printWindow.document.write('<td>' + item.date + '</td>');
        printWindow.document.write('<td>' + item.currency + ' ' + item.currencySymbol + '</td>');
        printWindow.document.write('<td class="text-right">' + item.transactionCount + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + item.totalRevenue.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + item.totalCosts.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + item.grossProfit.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">' + item.profitMargin.toFixed(1) + '%</td>');
        printWindow.document.write('<td class="text-right">SGD ' + item.averageProfitPerTxn.toFixed(2) + '</td>');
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

  const handleExportPDF = () => {
    console.log('Exporting to PDF...');
  };

  const handleExportCSV = () => {
    console.log('Exporting to CSV...');
  };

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
          <h1 className="text-sidebar-foreground">Profit Summary Report by Currency</h1>
          <p className="text-sm text-muted-foreground mt-1">
            View profit performance summary by currency and date
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Card className="px-4 py-2 bg-green-50 border-green-200">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-xs text-gray-600">Total Gross Profit</p>
                <p className="text-green-700">SGD {totals.grossProfit.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            </div>
          </Card>
          <Card className="px-4 py-2 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">Profit Margin</p>
                <p className="text-blue-700">{overallProfitMargin}%</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <form onSubmit={(e) => { e.preventDefault(); setCurrentPage(1); }} className="space-y-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger id="currency">
                  <SelectValue placeholder="All Currencies" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Currencies</SelectItem>
                  {uniqueCurrencies.map(curr => (
                    <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fromDate">From Date</Label>
              <Input
                id="fromDate"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="toDate">To Date</Label>
              <Input
                id="toDate"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <div className="flex items-center gap-2 w-full">
                <Button type="submit" className="gap-2 flex-1">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setCurrency('');
                    setFromDate('');
                    setToDate('');
                    setCurrentPage(1);
                  }}
                >
                  Clear
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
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
        </form>
      </Card>

      {/* Currency Summary Cards */}
      <div>
        <h2 className="text-sidebar-foreground mb-4">Profit by Currency</h2>
        <div className="grid grid-cols-4 gap-4">
          {currencySummaryArray.slice(0, 8).map((item) => (
            <Card key={item.currency} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-muted-foreground">{item.currency}</span>
                </div>
                <Badge variant="outline">{item.symbol}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-2xl text-green-600">
                  SGD {item.profit.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.transactions} transactions
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-2xl text-sidebar-foreground">
              SGD {totals.totalRevenue.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Costs</p>
            <p className="text-2xl text-sidebar-foreground">
              SGD {totals.totalCosts.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl text-sidebar-foreground">
              {totals.transactionCount.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Profit per Txn</p>
            <p className="text-2xl text-sidebar-foreground">
              SGD {overallAvgProfit}
            </p>
          </div>
        </Card>
      </div>

      {/* Data Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Currency</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Transactions</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Total Revenue</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Total Costs</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Gross Profit</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Profit Margin</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Avg Profit/Txn</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {currentData.map((item, index) => (
                <tr key={index} className="hover:bg-muted/30">
                  <td className="px-4 py-3 text-sm">{item.date}</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{item.currency}</Badge>
                      <span className="text-muted-foreground">{item.currencySymbol}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">{item.transactionCount}</td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {item.totalRevenue.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {item.totalCosts.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <span className="text-green-600">
                      SGD {item.grossProfit.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <div className="flex items-center justify-end gap-1">
                      <span className={item.profitMargin >= 29 ? 'text-green-600' : 'text-orange-600'}>
                        {item.profitMargin.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {item.averageProfitPerTxn.toFixed(2)}
                  </td>
                </tr>
              ))}
              {currentData.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                    No profit data available
                  </td>
                </tr>
              )}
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
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">entries</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="h-8"
            >
              Previous
            </Button>
            {renderPagination()}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="h-8"
            >
              Next
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
          </div>
        </div>
      </Card>
    </div>
  );
}
