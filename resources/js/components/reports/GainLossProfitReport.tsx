import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ArrowUpDown,
  Filter,
  RefreshCw,
  FileDown,
  Printer,
  BarChart3,
  PieChart,
  Coins
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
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

interface GainLossTransaction {
  id: string;
  date: string;
  transactionNo: string;
  currency: string;
  currencySymbol: string;
  customer: string;
  transactionType: 'Buy' | 'Sell';
  amount: number;
  exchangeRate: number;
  cost: number;
  revenue: number;
  gainLoss: number;
  profitMargin: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

interface CurrencySummary {
  currency: string;
  currencySymbol: string;
  totalPurchased: number;
  totalSold: number;
  avgPurchaseCost: number;
  avgSellingRate: number;
  currentBalance: number;
  unrealizedGainLoss: number;
  totalTransactions: number;
}

const mockGainLossData: GainLossTransaction[] = [
  {
    id: '1',
    date: '06/11/2025',
    transactionNo: 'TXN001234',
    currency: 'USD',
    currencySymbol: '$',
    customer: 'John Tan Wei Ming',
    transactionType: 'Buy',
    amount: 5000.00,
    exchangeRate: 1.3520,
    cost: 6500.00,
    revenue: 6760.00,
    gainLoss: 260.00,
    profitMargin: 3.85,
    status: 'Completed'
  },
  {
    id: '2',
    date: '06/11/2025',
    transactionNo: 'TXN001235',
    currency: 'EUR',
    currencySymbol: '€',
    customer: 'Sarah Lim Mei Ling',
    transactionType: 'Sell',
    amount: 3000.00,
    exchangeRate: 1.4650,
    cost: 4250.00,
    revenue: 4395.00,
    gainLoss: 145.00,
    profitMargin: 3.30,
    status: 'Completed'
  },
  {
    id: '3',
    date: '06/11/2025',
    transactionNo: 'TXN001236',
    currency: 'INR',
    currencySymbol: '₹',
    customer: 'Rajesh Kumar',
    transactionType: 'Buy',
    amount: 100000.00,
    exchangeRate: 0.0162,
    cost: 1550.00,
    revenue: 1620.00,
    gainLoss: 70.00,
    profitMargin: 4.32,
    status: 'Completed'
  },
  {
    id: '4',
    date: '06/11/2025',
    transactionNo: 'TXN001237',
    currency: 'MYR',
    currencySymbol: 'RM',
    customer: 'Ahmad bin Abdullah',
    transactionType: 'Sell',
    amount: 8000.00,
    exchangeRate: 0.3000,
    cost: 2320.00,
    revenue: 2400.00,
    gainLoss: 80.00,
    profitMargin: 3.33,
    status: 'Completed'
  },
  {
    id: '5',
    date: '06/11/2025',
    transactionNo: 'TXN001238',
    currency: 'PHP',
    currencySymbol: '₱',
    customer: 'Maria Santos',
    transactionType: 'Buy',
    amount: 50000.00,
    exchangeRate: 0.0238,
    cost: 1140.00,
    revenue: 1190.00,
    gainLoss: 50.00,
    profitMargin: 4.20,
    status: 'Completed'
  },
  {
    id: '6',
    date: '06/11/2025',
    transactionNo: 'TXN001239',
    currency: 'GBP',
    currencySymbol: '£',
    customer: 'David Chen',
    transactionType: 'Buy',
    amount: 2000.00,
    exchangeRate: 1.7150,
    cost: 3280.00,
    revenue: 3430.00,
    gainLoss: 150.00,
    profitMargin: 4.37,
    status: 'Completed'
  },
  {
    id: '7',
    date: '05/11/2025',
    transactionNo: 'TXN001240',
    currency: 'THB',
    currencySymbol: '฿',
    customer: 'Wong Mei Hua',
    transactionType: 'Sell',
    amount: 40000.00,
    exchangeRate: 0.0380,
    cost: 1480.00,
    revenue: 1520.00,
    gainLoss: 40.00,
    profitMargin: 2.63,
    status: 'Completed'
  },
  {
    id: '8',
    date: '05/11/2025',
    transactionNo: 'TXN001241',
    currency: 'JPY',
    currencySymbol: '¥',
    customer: 'Tanaka Yuki',
    transactionType: 'Buy',
    amount: 500000.00,
    exchangeRate: 0.0091,
    cost: 4400.00,
    revenue: 4550.00,
    gainLoss: 150.00,
    profitMargin: 3.30,
    status: 'Completed'
  },
  {
    id: '9',
    date: '05/11/2025',
    transactionNo: 'TXN001242',
    currency: 'USD',
    currencySymbol: '$',
    customer: 'Jennifer Ng',
    transactionType: 'Sell',
    amount: 7500.00,
    exchangeRate: 1.3500,
    cost: 9900.00,
    revenue: 10125.00,
    gainLoss: 225.00,
    profitMargin: 2.22,
    status: 'Completed'
  },
  {
    id: '10',
    date: '05/11/2025',
    transactionNo: 'TXN001243',
    currency: 'AUD',
    currencySymbol: 'A$',
    customer: 'Michael Lee',
    transactionType: 'Buy',
    amount: 4000.00,
    exchangeRate: 0.8850,
    cost: 3420.00,
    revenue: 3540.00,
    gainLoss: 120.00,
    profitMargin: 3.39,
    status: 'Completed'
  },
  {
    id: '11',
    date: '05/11/2025',
    transactionNo: 'TXN001244',
    currency: 'CNY',
    currencySymbol: '¥',
    customer: 'Wang Xiu Ying',
    transactionType: 'Sell',
    amount: 30000.00,
    exchangeRate: 0.1870,
    cost: 5520.00,
    revenue: 5610.00,
    gainLoss: 90.00,
    profitMargin: 1.60,
    status: 'Completed'
  },
  {
    id: '12',
    date: '04/11/2025',
    transactionNo: 'TXN001245',
    currency: 'IDR',
    currencySymbol: 'Rp',
    customer: 'Siti Nurhaliza',
    transactionType: 'Buy',
    amount: 5000000.00,
    exchangeRate: 0.000088,
    cost: 420.00,
    revenue: 440.00,
    gainLoss: 20.00,
    profitMargin: 4.55,
    status: 'Completed'
  },
];

export function GainLossProfitReport() {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('2025-11-01');
  const [dateTo, setDateTo] = useState('2025-11-06');
  const [selectedCurrency, setSelectedCurrency] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortField, setSortField] = useState<keyof GainLossTransaction>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [activeTab, setActiveTab] = useState('transactions');

  // Calculate summary statistics
  const totalGain = mockGainLossData
    .filter(t => t.gainLoss > 0)
    .reduce((sum, t) => sum + t.gainLoss, 0);
  
  const totalLoss = mockGainLossData
    .filter(t => t.gainLoss < 0)
    .reduce((sum, t) => sum + Math.abs(t.gainLoss), 0);
  
  const netGainLoss = totalGain - totalLoss;
  
  const totalTransactions = mockGainLossData.length;
  
  const avgProfitMargin = mockGainLossData.reduce((sum, t) => sum + t.profitMargin, 0) / totalTransactions;

  // Filter and sort data
  let filteredData = mockGainLossData.filter(item => {
    const matchesSearch = 
      item.transactionNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.currency.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCurrency = selectedCurrency === 'all' || item.currency === selectedCurrency;
    const matchesType = selectedType === 'all' || item.transactionType === selectedType;
    
    return matchesSearch && matchesCurrency && matchesType;
  });

  filteredData = [...filteredData].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * multiplier;
    }
    return String(aValue).localeCompare(String(bValue)) * multiplier;
  });

  const handleSort = (field: keyof GainLossTransaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Calculate currency summary
  const calculateCurrencySummary = (): CurrencySummary[] => {
    const currencyMap = new Map<string, {
      transactions: GainLossTransaction[];
      purchased: GainLossTransaction[];
      sold: GainLossTransaction[];
    }>();

    // Group transactions by currency
    mockGainLossData.forEach(transaction => {
      if (!currencyMap.has(transaction.currency)) {
        currencyMap.set(transaction.currency, {
          transactions: [],
          purchased: [],
          sold: []
        });
      }
      const currencyData = currencyMap.get(transaction.currency)!;
      currencyData.transactions.push(transaction);
      
      if (transaction.transactionType === 'Buy') {
        currencyData.purchased.push(transaction);
      } else {
        currencyData.sold.push(transaction);
      }
    });

    // Calculate summary for each currency
    const summaries: CurrencySummary[] = [];
    currencyMap.forEach((data, currency) => {
      const totalPurchased = data.purchased.reduce((sum, t) => sum + t.amount, 0);
      const totalSold = data.sold.reduce((sum, t) => sum + t.amount, 0);
      const currentBalance = totalPurchased - totalSold;

      // Calculate average purchase cost (weighted by amount)
      const totalPurchaseCost = data.purchased.reduce((sum, t) => sum + (t.amount * t.exchangeRate), 0);
      const avgPurchaseCost = totalPurchased > 0 ? totalPurchaseCost / totalPurchased : 0;

      // Calculate average selling rate (weighted by amount)
      const totalSellingValue = data.sold.reduce((sum, t) => sum + (t.amount * t.exchangeRate), 0);
      const avgSellingRate = totalSold > 0 ? totalSellingValue / totalSold : 0;

      // Calculate unrealized gain/loss on current balance
      // Assuming current market rate is the latest transaction rate or average selling rate
      const latestRate = data.transactions[data.transactions.length - 1]?.exchangeRate || avgSellingRate || avgPurchaseCost;
      const unrealizedGainLoss = currentBalance * (latestRate - avgPurchaseCost);

      summaries.push({
        currency,
        currencySymbol: data.transactions[0].currencySymbol,
        totalPurchased,
        totalSold,
        avgPurchaseCost,
        avgSellingRate,
        currentBalance,
        unrealizedGainLoss,
        totalTransactions: data.transactions.length
      });
    });

    return summaries.sort((a, b) => b.totalTransactions - a.totalTransactions);
  };

  const currencySummaries = calculateCurrencySummary();

  const handleExport = () => {
    if (activeTab === 'summary') {
      // Export currency summary instead
      const csvHeaders = ['Currency', 'Total Purchased', 'Total Sold', 'Avg Purchase Cost', 'Avg Selling Rate', 'Current Balance', 'Unrealized Gain/Loss (SGD)', 'Total Transactions'];
      const csvRows = currencySummaries.map(item => [
        item.currency,
        item.totalPurchased,
        item.totalSold,
        item.avgPurchaseCost.toFixed(4),
        item.avgSellingRate.toFixed(4),
        item.currentBalance,
        item.unrealizedGainLoss.toFixed(2),
        item.totalTransactions
      ]);
      const csvData = [csvHeaders, ...csvRows].map(row => row.join(',')).join('\n');
      
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `currency-summary-${dateFrom}-to-${dateTo}.csv`;
      a.click();
      return;
    }
    
    // Original export for transactions
    const csvContent = [
      ['Date', 'Transaction No', 'Currency', 'Customer', 'Type', 'Amount', 'Exchange Rate', 'Cost (SGD)', 'Revenue (SGD)', 'Gain/Loss (SGD)', 'Profit Margin (%)', 'Status'],
      ...filteredData.map(item => [
        item.date,
        item.transactionNo,
        item.currency,
        item.customer,
        item.transactionType,
        item.amount,
        item.exchangeRate,
        item.cost,
        item.revenue,
        item.gainLoss,
        item.profitMargin,
        item.status
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gain-loss-report-${dateFrom}-to-${dateTo}.csv`;
    a.click();
  };

  return (
    <div className="p-8 max-w-[1800px] mx-auto bg-gradient-to-br from-slate-50 to-white min-h-screen">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="mb-1">Gain / Loss Profit Report</h1>
            <p className="text-muted-foreground">
              Track transaction-level gains and losses across all currency exchange operations
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
              <Printer className="w-4 h-4 text-blue-600" />
              Print
            </Button>
            <Button onClick={handleExport} className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all">
              <FileDown className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Net Gain/Loss */}
        <Card className={`relative overflow-hidden ${netGainLoss >= 0 ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-red-600'} border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                {netGainLoss >= 0 ? (
                  <TrendingUp className="w-6 h-6 text-white" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-white" />
                )}
              </div>
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                {netGainLoss >= 0 ? 'Profit' : 'Loss'}
              </Badge>
            </div>
            <p className={`text-sm ${netGainLoss >= 0 ? 'text-green-50' : 'text-red-50'} mb-1`}>Net Gain / Loss</p>
            <p className="text-3xl text-white mb-1">
              {netGainLoss >= 0 ? '+' : '-'}${Math.abs(netGainLoss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className={`text-xs ${netGainLoss >= 0 ? 'text-green-100' : 'text-red-100'}`}>SGD</p>
          </div>
        </Card>

        {/* Total Gains */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">Gains</Badge>
            </div>
            <p className="text-sm text-green-50 mb-1">Total Gains</p>
            <p className="text-3xl text-white mb-1">
              +${totalGain.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-green-100">
              {mockGainLossData.filter(t => t.gainLoss > 0).length} transactions
            </p>
          </div>
        </Card>

        {/* Total Losses */}
        <Card className="relative overflow-hidden bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <Badge className="bg-red-100 text-red-700 border-0">Losses</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Losses</p>
            <p className="text-3xl text-gray-900 mb-1">
              -${totalLoss.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-gray-500">
              {mockGainLossData.filter(t => t.gainLoss < 0).length} transactions
            </p>
          </div>
        </Card>

        {/* Average Profit Margin */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">Avg</Badge>
            </div>
            <p className="text-sm text-blue-50 mb-1">Avg Profit Margin</p>
            <p className="text-3xl text-white mb-1">
              {avgProfitMargin.toFixed(2)}%
            </p>
            <p className="text-xs text-blue-100">{totalTransactions} total transactions</p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md mb-6" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <TabsTrigger value="transactions" className="gap-2">
            <DollarSign className="w-4 h-4" />
            Transaction Details
          </TabsTrigger>
          <TabsTrigger value="summary" className="gap-2">
            <Coins className="w-4 h-4" />
            Currency Summary
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="mt-0">
          {/* Filters */}
          <Card className="mb-6 shadow-md">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Date From */}
            <div className="space-y-2">
              <Label htmlFor="dateFrom">Date From</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="dateFrom"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Date To */}
            <div className="space-y-2">
              <Label htmlFor="dateTo">Date To</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="dateTo"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Currency Filter */}
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                <SelectTrigger id="currency">
                  <SelectValue placeholder="All Currencies" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Currencies</SelectItem>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                  <SelectItem value="MYR">MYR - Malaysian Ringgit</SelectItem>
                  <SelectItem value="PHP">PHP - Philippine Peso</SelectItem>
                  <SelectItem value="THB">THB - Thai Baht</SelectItem>
                  <SelectItem value="CNY">CNY - Chinese Yuan</SelectItem>
                  <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                  <SelectItem value="IDR">IDR - Indonesian Rupiah</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Transaction Type */}
            <div className="space-y-2">
              <Label htmlFor="type">Transaction Type</Label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Buy">Buy</SelectItem>
                  <SelectItem value="Sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="search"
                  placeholder="TXN No, Customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span>Date</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'date' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('transactionNo')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span>Transaction No</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'transactionNo' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('currency')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span>Currency</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'currency' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <span className="text-sm">Customer</span>
                </th>
                <th className="p-4 text-center">
                  <span className="text-sm">Type</span>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('amount')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span>Amount</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'amount' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <span className="text-sm">Exchange Rate</span>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('cost')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span>Cost (SGD)</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'cost' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('revenue')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span>Revenue (SGD)</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'revenue' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('gainLoss')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span>Gain/Loss (SGD)</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'gainLoss' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('profitMargin')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span>Profit Margin</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'profitMargin' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-center">
                  <span className="text-sm">Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr 
                  key={item.id}
                  className={`border-b border-gray-100 hover:bg-teal-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <td className="p-4 text-sm text-gray-600">{item.date}</td>
                  <td className="p-4 text-sm">{item.transactionNo}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-teal-100 to-teal-200 rounded flex items-center justify-center shadow-sm">
                        <span className="text-xs text-teal-700">{item.currency}</span>
                      </div>
                      <span className="text-sm">{item.currency}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{item.customer}</td>
                  <td className="p-4 text-center">
                    <Badge className={item.transactionType === 'Buy' ? 'bg-blue-100 text-blue-700 border-0' : 'bg-purple-100 text-purple-700 border-0'}>
                      {item.transactionType}
                    </Badge>
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className="text-gray-700">
                      {item.currencySymbol}{item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-right text-sm text-gray-600">
                    {item.exchangeRate.toFixed(4)}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-600">
                    ${item.cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="p-4 text-right text-sm text-gray-600">
                    ${item.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className={item.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {item.gainLoss >= 0 ? '+' : ''}${item.gainLoss.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className={item.profitMargin >= 3 ? 'text-green-600' : 'text-orange-600'}>
                      {item.profitMargin.toFixed(2)}%
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <Badge 
                      className={
                        item.status === 'Completed' 
                          ? 'bg-green-100 text-green-700 border-0' 
                          : item.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700 border-0'
                          : 'bg-gray-100 text-gray-700 border-0'
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-t-2 border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing <span className="text-teal-600">{filteredData.length}</span> of <span className="text-teal-600">{mockGainLossData.length}</span> transactions
            </div>
            <div className="flex items-center gap-6">
              <div className="text-sm">
                <span className="text-gray-600">Total Gain/Loss:</span>{' '}
                <span className={filteredData.reduce((sum, item) => sum + item.gainLoss, 0) >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {filteredData.reduce((sum, item) => sum + item.gainLoss, 0) >= 0 ? '+' : ''}${filteredData.reduce((sum, item) => sum + item.gainLoss, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
        </TabsContent>

        <TabsContent value="summary" className="mt-0">
          {/* Currency Summary Table */}
          <Card className="shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <tr>
                    <th className="p-4 text-left text-sm">Currency</th>
                    <th className="p-4 text-right text-sm">Total Purchased</th>
                    <th className="p-4 text-right text-sm">Total Sold</th>
                    <th className="p-4 text-right text-sm">Avg Purchase Cost</th>
                    <th className="p-4 text-right text-sm">Avg Selling Rate</th>
                    <th className="p-4 text-right text-sm">Current Balance</th>
                    <th className="p-4 text-right text-sm">Unrealized Gain/Loss</th>
                    <th className="p-4 text-center text-sm">Transactions</th>
                  </tr>
                </thead>
                <tbody>
                  {currencySummaries.map((summary, index) => (
                    <tr 
                      key={summary.currency}
                      className={`border-b border-gray-100 hover:bg-teal-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex items-center justify-center shadow-sm">
                            <span className="text-sm text-teal-700">{summary.currency}</span>
                          </div>
                          <div>
                            <div className="text-sm">{summary.currency}</div>
                            <div className="text-xs text-gray-500">{summary.currencySymbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="text-sm">
                          {summary.currencySymbol}{summary.totalPurchased.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-gray-500">Bought</div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="text-sm">
                          {summary.currencySymbol}{summary.totalSold.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-gray-500">Sold</div>
                      </td>
                      <td className="p-4 text-right text-sm text-gray-600">
                        {summary.avgPurchaseCost.toFixed(4)}
                      </td>
                      <td className="p-4 text-right text-sm text-gray-600">
                        {summary.avgSellingRate > 0 ? summary.avgSellingRate.toFixed(4) : '-'}
                      </td>
                      <td className="p-4 text-right">
                        <div className={`text-sm ${summary.currentBalance > 0 ? 'text-blue-600' : summary.currentBalance < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                          {summary.currencySymbol}{Math.abs(summary.currentBalance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-gray-500">
                          {summary.currentBalance > 0 ? 'In Stock' : summary.currentBalance < 0 ? 'Oversold' : 'Balanced'}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <span className={`text-sm ${summary.unrealizedGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {summary.unrealizedGainLoss >= 0 ? '+' : ''}${summary.unrealizedGainLoss.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <Badge className="bg-teal-100 text-teal-700 border-0">
                          {summary.totalTransactions}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gradient-to-r from-gray-100 to-gray-50 border-t-2 border-gray-300">
                  <tr>
                    <td className="p-4 text-sm">
                      <strong>Total</strong>
                    </td>
                    <td className="p-4 text-right text-sm">
                      <strong>{currencySummaries.length} Currencies</strong>
                    </td>
                    <td className="p-4 text-right text-sm"></td>
                    <td className="p-4 text-right text-sm"></td>
                    <td className="p-4 text-right text-sm"></td>
                    <td className="p-4 text-right text-sm"></td>
                    <td className="p-4 text-right text-sm">
                      <strong className={currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) >= 0 ? '+' : ''}$
                        {currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </strong>
                    </td>
                    <td className="p-4 text-center text-sm">
                      <strong>{currencySummaries.reduce((sum, s) => sum + s.totalTransactions, 0)}</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="bg-gradient-to-r from-blue-50 to-white px-6 py-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total Currencies Tracked</p>
                  <p className="text-xl text-gray-900">{currencySummaries.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total Unrealized Gain/Loss</p>
                  <p className={`text-xl ${currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) >= 0 ? '+' : ''}$
                    {currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Average Profit per Currency</p>
                  <p className={`text-xl ${(currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) / currencySummaries.length) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${(currencySummaries.reduce((sum, s) => sum + s.unrealizedGainLoss, 0) / currencySummaries.length).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

