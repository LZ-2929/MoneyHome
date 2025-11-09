import React, { useState } from 'react';
import { Search, Download, FileDown, Printer, Eye, TrendingUp } from 'lucide-react';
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

interface ProfitTransaction {
  txnNo: string;
  txnDate: string;
  txnTime: string;
  customerName: string;
  customerType: 'Cash' | 'Corporate';
  location: string;
  serviceType: string;
  currency: string;
  amount: number;
  exchangeRate: number;
  commission: number;
  otherCharges: number;
  costs: number;
  profit: number;
  profitMargin: number;
  status: string;
}

// Mock data
const mockTransactions: ProfitTransaction[] = [
  {
    txnNo: '130305',
    txnDate: '29/10/2025',
    txnTime: '09:15 AM',
    customerName: 'John Smith',
    customerType: 'Cash',
    location: 'Primary-Centre',
    serviceType: 'Remittance',
    currency: 'INR',
    amount: 7228.33,
    exchangeRate: 55.25,
    commission: 145.60,
    otherCharges: 25.00,
    costs: 98.50,
    profit: 72.10,
    profitMargin: 42.3,
    status: 'Completed'
  },
  {
    txnNo: '130306',
    txnDate: '29/10/2025',
    txnTime: '10:30 AM',
    customerName: 'ABC Corporation Ltd',
    customerType: 'Corporate',
    location: 'Primary-Centre',
    serviceType: 'Buy/Sell',
    currency: 'USD',
    amount: 15420.00,
    exchangeRate: 1.35,
    commission: 308.40,
    otherCharges: 50.00,
    costs: 215.75,
    profit: 142.65,
    profitMargin: 39.8,
    status: 'Completed'
  },
  {
    txnNo: '130307',
    txnDate: '29/10/2025',
    txnTime: '11:45 AM',
    customerName: 'Maria Garcia',
    customerType: 'Cash',
    location: 'Branch-North',
    serviceType: 'Remittance',
    currency: 'PHP',
    amount: 3850.50,
    exchangeRate: 38.50,
    commission: 77.00,
    otherCharges: 15.00,
    costs: 52.30,
    profit: 39.70,
    profitMargin: 43.2,
    status: 'Completed'
  },
  {
    txnNo: '130308',
    txnDate: '29/10/2025',
    txnTime: '01:20 PM',
    customerName: 'Tech Solutions Pte Ltd',
    customerType: 'Corporate',
    location: 'Primary-Centre',
    serviceType: 'Buy/Sell',
    currency: 'EUR',
    amount: 22100.00,
    exchangeRate: 1.48,
    commission: 442.00,
    otherCharges: 75.00,
    costs: 310.50,
    profit: 206.50,
    profitMargin: 39.9,
    status: 'Completed'
  },
  {
    txnNo: '130309',
    txnDate: '29/10/2025',
    txnTime: '02:35 PM',
    customerName: 'Kumar Patel',
    customerType: 'Cash',
    location: 'Branch-East',
    serviceType: 'Remittance',
    currency: 'INR',
    amount: 5600.75,
    exchangeRate: 55.30,
    commission: 112.00,
    otherCharges: 20.00,
    costs: 75.80,
    profit: 56.20,
    profitMargin: 42.6,
    status: 'Completed'
  },
  {
    txnNo: '130310',
    txnDate: '28/10/2025',
    txnTime: '09:00 AM',
    customerName: 'Li Wei',
    customerType: 'Cash',
    location: 'Primary-Centre',
    serviceType: 'Remittance',
    currency: 'CNY',
    amount: 8950.00,
    exchangeRate: 5.15,
    commission: 179.00,
    otherCharges: 30.00,
    costs: 120.40,
    profit: 88.60,
    profitMargin: 42.4,
    status: 'Completed'
  },
  {
    txnNo: '130311',
    txnDate: '28/10/2025',
    txnTime: '10:15 AM',
    customerName: 'Global Trade Inc',
    customerType: 'Corporate',
    location: 'Primary-Centre',
    serviceType: 'Buy/Sell',
    currency: 'GBP',
    amount: 18750.00,
    exchangeRate: 1.72,
    commission: 375.00,
    otherCharges: 65.00,
    costs: 265.20,
    profit: 174.80,
    profitMargin: 39.7,
    status: 'Completed'
  },
  {
    txnNo: '130312',
    txnDate: '28/10/2025',
    txnTime: '11:30 AM',
    customerName: 'Ahmed Hassan',
    customerType: 'Cash',
    location: 'Branch-North',
    serviceType: 'Remittance',
    currency: 'MYR',
    amount: 4320.00,
    exchangeRate: 3.15,
    commission: 86.40,
    otherCharges: 18.00,
    costs: 59.60,
    profit: 44.80,
    profitMargin: 42.9,
    status: 'Completed'
  },
  {
    txnNo: '130313',
    txnDate: '28/10/2025',
    txnTime: '01:45 PM',
    customerName: 'Nguyen Thi Mai',
    customerType: 'Cash',
    location: 'Branch-East',
    serviceType: 'Remittance',
    currency: 'VND',
    amount: 6780.50,
    exchangeRate: 17520.00,
    commission: 135.60,
    otherCharges: 22.00,
    costs: 90.30,
    profit: 67.30,
    profitMargin: 42.7,
    status: 'Completed'
  },
  {
    txnNo: '130314',
    txnDate: '28/10/2025',
    txnTime: '03:00 PM',
    customerName: 'Express Logistics Ltd',
    customerType: 'Corporate',
    location: 'Primary-Centre',
    serviceType: 'Buy/Sell',
    currency: 'AUD',
    amount: 12340.00,
    exchangeRate: 1.95,
    commission: 246.80,
    otherCharges: 45.00,
    costs: 175.40,
    profit: 116.40,
    profitMargin: 39.9,
    status: 'Completed'
  },
  {
    txnNo: '130315',
    txnDate: '27/10/2025',
    txnTime: '09:30 AM',
    customerName: 'Tan Mei Ling',
    customerType: 'Cash',
    location: 'Primary-Centre',
    serviceType: 'Remittance',
    currency: 'THB',
    amount: 9450.00,
    exchangeRate: 24.80,
    commission: 189.00,
    otherCharges: 32.00,
    costs: 127.10,
    profit: 93.90,
    profitMargin: 42.5,
    status: 'Completed'
  },
  {
    txnNo: '130316',
    txnDate: '27/10/2025',
    txnTime: '11:00 AM',
    customerName: 'Worldwide Ventures Pte Ltd',
    customerType: 'Corporate',
    location: 'Primary-Centre',
    serviceType: 'Buy/Sell',
    currency: 'JPY',
    amount: 25600.00,
    exchangeRate: 108.50,
    commission: 512.00,
    otherCharges: 85.00,
    costs: 358.90,
    profit: 238.10,
    profitMargin: 39.9,
    status: 'Completed'
  }
];

export function ProfitTransactionDetails() {
  const [txnNo, setTxnNo] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerType, setCustomerType] = useState('');
  const [location, setLocation] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [currency, setCurrency] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minProfit, setMinProfit] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  const filteredTransactions = mockTransactions.filter(txn => {
    if (txnNo && !txn.txnNo.includes(txnNo)) return false;
    if (customerName && !txn.customerName.toLowerCase().includes(customerName.toLowerCase())) return false;
    if (customerType && customerType !== 'all' && txn.customerType !== customerType) return false;
    if (location && location !== 'all' && txn.location !== location) return false;
    if (serviceType && serviceType !== 'all' && txn.serviceType !== serviceType) return false;
    if (currency && !txn.currency.toLowerCase().includes(currency.toLowerCase())) return false;
    
    // Profit filter
    if (minProfit && minProfit.trim() !== '') {
      const minProfitNum = parseFloat(minProfit);
      if (!isNaN(minProfitNum) && txn.profit < minProfitNum) {
        return false;
      }
    }
    
    return true;
  });

  // Calculate totals
  const totals = filteredTransactions.reduce((acc, txn) => ({
    amount: acc.amount + txn.amount,
    commission: acc.commission + txn.commission,
    otherCharges: acc.otherCharges + txn.otherCharges,
    costs: acc.costs + txn.costs,
    profit: acc.profit + txn.profit,
  }), {
    amount: 0,
    commission: 0,
    otherCharges: 0,
    costs: 0,
    profit: 0,
  });

  const totalRevenue = totals.commission + totals.otherCharges;
  const overallProfitMargin = totalRevenue > 0 
    ? ((totals.profit / totalRevenue) * 100).toFixed(1)
    : '0.0';

  const totalPages = Math.ceil(filteredTransactions.length / parseInt(entriesPerPage));
  const startIndex = (currentPage - 1) * parseInt(entriesPerPage);
  const endIndex = startIndex + parseInt(entriesPerPage);
  const currentTransactions = filteredTransactions.slice(startIndex, endIndex);

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Profit Transaction Details</title>');
      printWindow.document.write('<style>');
      printWindow.document.write('body { font-family: Arial, sans-serif; margin: 20px; font-size: 12px; }');
      printWindow.document.write('h1 { color: #333; margin-bottom: 10px; }');
      printWindow.document.write('.info { color: #666; margin-bottom: 20px; font-size: 12px; }');
      printWindow.document.write('table { width: 100%; border-collapse: collapse; margin-top: 20px; }');
      printWindow.document.write('th, td { border: 1px solid #ddd; padding: 6px; text-align: left; font-size: 11px; }');
      printWindow.document.write('th { background-color: #f2f2f2; font-weight: bold; }');
      printWindow.document.write('.text-right { text-align: right; }');
      printWindow.document.write('@media print { button { display: none; } }');
      printWindow.document.write('</style></head><body>');
      printWindow.document.write('<h1>Profit Transaction Details</h1>');
      printWindow.document.write('<div class="info">');
      printWindow.document.write('<p>Total Records: ' + filteredTransactions.length + '</p>');
      printWindow.document.write('<p>Total Profit: SGD ' + totals.profit.toFixed(2) + '</p>');
      printWindow.document.write('<p>Generated: ' + new Date().toLocaleString() + '</p>');
      printWindow.document.write('</div>');
      printWindow.document.write('<table>');
      printWindow.document.write('<thead><tr>');
      printWindow.document.write('<th>Txn No</th>');
      printWindow.document.write('<th>Date/Time</th>');
      printWindow.document.write('<th>Customer</th>');
      printWindow.document.write('<th>Type</th>');
      printWindow.document.write('<th>Service</th>');
      printWindow.document.write('<th>Currency</th>');
      printWindow.document.write('<th class="text-right">Amount</th>');
      printWindow.document.write('<th class="text-right">Commission</th>');
      printWindow.document.write('<th class="text-right">Costs</th>');
      printWindow.document.write('<th class="text-right">Profit</th>');
      printWindow.document.write('<th class="text-right">Margin %</th>');
      printWindow.document.write('</tr></thead><tbody>');
      
      filteredTransactions.forEach((txn) => {
        printWindow.document.write('<tr>');
        printWindow.document.write('<td>' + txn.txnNo + '</td>');
        printWindow.document.write('<td>' + txn.txnDate + ' ' + txn.txnTime + '</td>');
        printWindow.document.write('<td>' + txn.customerName + '</td>');
        printWindow.document.write('<td>' + txn.customerType + '</td>');
        printWindow.document.write('<td>' + txn.serviceType + '</td>');
        printWindow.document.write('<td>' + txn.currency + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + txn.amount.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + txn.commission.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + txn.costs.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">SGD ' + txn.profit.toFixed(2) + '</td>');
        printWindow.document.write('<td class="text-right">' + txn.profitMargin.toFixed(1) + '%</td>');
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
          <h1 className="text-sidebar-foreground">Profit Transaction Details</h1>
          <p className="text-sm text-muted-foreground mt-1">
            View detailed profit breakdown for individual transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Card className="px-4 py-2 bg-green-50 border-green-200">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-xs text-gray-600">Total Profit</p>
                <p className="text-green-700">SGD {totals.profit.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            </div>
          </Card>
          <Card className="px-4 py-2 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-xs text-gray-600">Avg Margin</p>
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
              <Label htmlFor="txnNo">Transaction No</Label>
              <Input
                id="txnNo"
                placeholder="Enter transaction number"
                value={txnNo}
                onChange={(e) => setTxnNo(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerType">Customer Type</Label>
              <Select value={customerType} onValueChange={setCustomerType}>
                <SelectTrigger id="customerType">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Cash">Cash</SelectItem>
                  <SelectItem value="Corporate">Corporate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger id="location">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Primary-Centre">Primary-Centre</SelectItem>
                  <SelectItem value="Branch-North">Branch-North</SelectItem>
                  <SelectItem value="Branch-East">Branch-East</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="serviceType">Service Type</Label>
              <Select value={serviceType} onValueChange={setServiceType}>
                <SelectTrigger id="serviceType">
                  <SelectValue placeholder="All Services" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="Remittance">Remittance</SelectItem>
                  <SelectItem value="Buy/Sell">Buy/Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Input
                id="currency"
                placeholder="Enter currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              />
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

            <div className="space-y-2">
              <Label htmlFor="minProfit">Min Profit (SGD)</Label>
              <Input
                id="minProfit"
                type="number"
                placeholder="Min profit amount"
                value={minProfit}
                onChange={(e) => setMinProfit(e.target.value)}
              />
            </div>
          </div>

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
                  setTxnNo('');
                  setCustomerName('');
                  setCustomerType('');
                  setLocation('');
                  setServiceType('');
                  setCurrency('');
                  setFromDate('');
                  setToDate('');
                  setMinProfit('');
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
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-xl text-sidebar-foreground">
              SGD {totalRevenue.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Commission</p>
            <p className="text-xl text-sidebar-foreground">
              SGD {totals.commission.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Other Charges</p>
            <p className="text-xl text-sidebar-foreground">
              SGD {totals.otherCharges.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total Costs</p>
            <p className="text-xl text-sidebar-foreground">
              SGD {totals.costs.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Transactions</p>
            <p className="text-xl text-sidebar-foreground">
              {filteredTransactions.length}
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
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Txn No</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Date/Time</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Customer</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Service</th>
                <th className="px-4 py-3 text-left text-sm text-muted-foreground">Currency</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Amount</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Commission</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Other Charges</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Costs</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Profit</th>
                <th className="px-4 py-3 text-right text-sm text-muted-foreground">Margin %</th>
                <th className="px-4 py-3 text-center text-sm text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {currentTransactions.map((txn) => (
                <tr key={txn.txnNo} className="hover:bg-muted/30">
                  <td className="px-4 py-3 text-sm">{txn.txnNo}</td>
                  <td className="px-4 py-3 text-sm">
                    <div>{txn.txnDate}</div>
                    <div className="text-xs text-muted-foreground">{txn.txnTime}</div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div>{txn.customerName}</div>
                    <div className="text-xs text-muted-foreground">{txn.location}</div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <Badge variant={txn.customerType === 'Corporate' ? 'default' : 'secondary'}>
                      {txn.customerType}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm">{txn.serviceType}</td>
                  <td className="px-4 py-3 text-sm">
                    <Badge variant="outline">{txn.currency}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {txn.amount.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {txn.commission.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {txn.otherCharges.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    SGD {txn.costs.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <span className="text-green-600">
                      SGD {txn.profit.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <span className={txn.profitMargin >= 40 ? 'text-green-600' : 'text-orange-600'}>
                      {txn.profitMargin.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {txn.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {currentTransactions.length === 0 && (
                <tr>
                  <td colSpan={13} className="px-4 py-8 text-center text-muted-foreground">
                    No transaction data available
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
            Showing {startIndex + 1} to {Math.min(endIndex, filteredTransactions.length)} of {filteredTransactions.length} entries
          </div>
        </div>
      </Card>
    </div>
  );
}
