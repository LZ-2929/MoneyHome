import React, { useState } from 'react';
import { Search, Download, Users, CheckCircle2, Clock, AlertCircle, X, Check, CalendarIcon} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Calendar } from '../ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../ui/popover';
import { Checkbox } from '../ui/checkbox';
import { setDate } from 'node_modules/date-fns/setDate';  

interface RebateEntry {
  id: string;
  transactionId: string;
  transactionDate: string;
  recipientId: string;
  recipientName: string;
  recipientType: 'Cash' | 'Corporate';
  rebateType: 'point_margin' | 'fixed_amount';
  shareType?: 'amount' | 'percentage';
  shareValue: number;
  currency: string;
  rebateAmount: number;
  status: 'Pending' | 'Approved' | 'Paid';
  payoutDate?: string;
  createdBy: string;
  customerName: string;
  baseAmount: number;
}

export function RebateReport() {
  const [activeTab, setActiveTab] = useState('summary');
  const [searchTerm, setSearchTerm] = useState('');
  const [exportFormat, setExportFormat] = useState('csv');
  const [selectedSummary, setSelectedSummary] = useState<string[]>([]);
  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    statuses: [] as string[],
    recipientTypes: [] as string[],
    currencies: [] as string[]
  });
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());


  // Mock rebate data
  const [rebateEntries] = useState<RebateEntry[]>([
    {
      id: 'REB-001',
      transactionId: 'TXN-125637',
      transactionDate: '2024-11-05',
      recipientId: 'CASH-001',
      recipientName: 'Robert Martinez',
      recipientType: 'Cash',
      rebateType: 'point_margin',
      shareType: 'percentage',
      shareValue: 2.5,
      currency: 'SGD',
      rebateAmount: 25.50,
      status: 'Pending',
      createdBy: 'Admin',
      customerName: 'John Tan',
      baseAmount: 1020.00
    },
    {
      id: 'REB-002',
      transactionId: 'TXN-125638',
      transactionDate: '2024-11-05',
      recipientId: 'CORP-002',
      recipientName: 'Global Exchange Ltd',
      recipientType: 'Corporate',
      rebateType: 'fixed_amount',
      shareValue: 50.00,
      currency: 'SGD',
      rebateAmount: 50.00,
      status: 'Approved',
      createdBy: 'Admin',
      customerName: 'Sarah Lee',
      baseAmount: 2500.00
    },
    {
      id: 'REB-003',
      transactionId: 'TXN-125639',
      transactionDate: '2024-11-04',
      recipientId: 'CASH-003',
      recipientName: 'James Wilson',
      recipientType: 'Cash',
      rebateType: 'point_margin',
      shareType: 'amount',
      shareValue: 30.00,
      currency: 'SGD',
      rebateAmount: 30.00,
      status: 'Paid',
      payoutDate: '2024-11-06',
      createdBy: 'User1',
      customerName: 'Michael Chen',
      baseAmount: 1500.00
    },
    {
      id: 'REB-004',
      transactionId: 'TXN-125640',
      transactionDate: '2024-11-04',
      recipientId: 'CASH-001',
      recipientName: 'Robert Martinez',
      recipientType: 'Cash',
      rebateType: 'point_margin',
      shareType: 'percentage',
      shareValue: 3.0,
      currency: 'USD',
      rebateAmount: 18.75,
      status: 'Pending',
      createdBy: 'Admin',
      customerName: 'David Wong',
      baseAmount: 625.00
    },
    {
      id: 'REB-005',
      transactionId: 'TXN-125641',
      transactionDate: '2024-11-03',
      recipientId: 'CORP-002',
      recipientName: 'Global Exchange Ltd',
      recipientType: 'Corporate',
      rebateType: 'fixed_amount',
      shareValue: 75.00,
      currency: 'SGD',
      rebateAmount: 75.00,
      status: 'Approved',
      createdBy: 'Admin',
      customerName: 'Emily Tan',
      baseAmount: 3200.00
    }
  ]);

  // Calculate summary statistics grouped by recipient
  const recipientSummary = rebateEntries.reduce((acc, entry) => {
    const key = `${entry.recipientId}-${entry.currency}`;
    if (!acc[key]) {
      acc[key] = {
        recipientId: entry.recipientId,
        recipientName: entry.recipientName,
        recipientType: entry.recipientType,
        currency: entry.currency,
        totalRebate: 0,
        pendingAmount: 0,
        approvedAmount: 0,
        paidAmount: 0,
        transactionCount: 0
      };
    }
    acc[key].totalRebate += entry.rebateAmount;
    acc[key].transactionCount += 1;
    
    if (entry.status === 'Pending') acc[key].pendingAmount += entry.rebateAmount;
    if (entry.status === 'Approved') acc[key].approvedAmount += entry.rebateAmount;
    if (entry.status === 'Paid') acc[key].paidAmount += entry.rebateAmount;
    
    return acc;
  }, {} as Record<string, any>);

  const summaryData = Object.values(recipientSummary);

  // Calculate KPIs
  const totalPendingRebate = rebateEntries
    .filter(e => e.status === 'Pending')
    .reduce((sum, e) => sum + e.rebateAmount, 0);
  
  const totalApprovedRebate = rebateEntries
    .filter(e => e.status === 'Approved')
    .reduce((sum, e) => sum + e.rebateAmount, 0);
  
  const totalPaidRebate = rebateEntries
    .filter(e => e.status === 'Paid')
    .reduce((sum, e) => sum + e.rebateAmount, 0);
  
  const uniqueRecipients = new Set(rebateEntries.map(e => e.recipientId)).size;

  // Filter entries
  const filteredEntries = rebateEntries.filter(entry => {
    const matchesSearch = entry.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDateFrom = !filters.dateFrom || entry.transactionDate >= filters.dateFrom;
    const matchesDateTo = !filters.dateTo || entry.transactionDate <= filters.dateTo;
    const matchesStatus = !filters.statuses.length || filters.statuses.includes(entry.status);
    const matchesType = !filters.recipientTypes.length || filters.recipientTypes.includes(entry.recipientType);
    const matchesCurrency = !filters.currencies.length || filters.currencies.includes(entry.currency);

    return matchesSearch && matchesDateFrom && matchesDateTo && matchesStatus && matchesType && matchesCurrency;
  });

  const exportReport = () => {
    console.log('Exporting rebate report');
    alert('Rebate report exported successfully');
  };

  const exportSummary = () => {
    const headers = ['Recipient ID', 'Recipient Name', 'Type', 'Currency', 'Transactions', 'Total Rebate', 'Pending', 'Approved', 'Paid'];
    const rows = summaryData.map(summary => [
      summary.recipientId,
      summary.recipientName,
      summary.recipientType,
      summary.currency,
      summary.transactionCount,
      summary.totalRebate.toFixed(2),
      summary.pendingAmount.toFixed(2),
      summary.approvedAmount.toFixed(2),
      summary.paidAmount.toFixed(2)
    ]);
    
    const dateStr = new Date().toISOString().split('T')[0];
    
    if (exportFormat === 'csv') {
      // CSV Export
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `rebate_summary_${dateStr}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (exportFormat === 'excel') {
      // Excel Export (simulated with CSV for now - in production use a library like xlsx)
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'application/vnd.ms-excel' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `rebate_summary_${dateStr}.xls`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (exportFormat === 'pdf') {
      // PDF Export (simulated - in production use a library like jspdf)
      alert('PDF export functionality - Summary will be exported as PDF');
      console.log('PDF Export:', { headers, rows });
    }
  };

  const exportDetailed = () => {
    // Create CSV content for detailed entries
    const headers = [
      'Rebate ID',
      'Transaction ID',
      'Date',
      'Customer',
      'Recipient ID',
      'Recipient Name',
      'Recipient Type',
      'Rebate Type',
      'Share Value',
      'Currency',
      'Base Amount',
      'Rebate Amount',
      'Status',
      'Created By',
      'Payout Date'
    ];
    
    const rows = filteredEntries.map(entry => [
      entry.id,
      entry.transactionId,
      entry.transactionDate,
      entry.customerName,
      entry.recipientId,
      entry.recipientName,
      entry.recipientType,
      entry.rebateType === 'point_margin' ? 'Point & Margin' : 'Fixed Amount',
      entry.rebateType === 'point_margin' && entry.shareType
        ? `${entry.shareValue}${entry.shareType === 'percentage' ? '%' : ''}`
        : entry.shareValue,
      entry.currency,
      entry.baseAmount.toFixed(2),
      entry.rebateAmount.toFixed(2),
      entry.status,
      entry.createdBy,
      entry.payoutDate || ''
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `rebate_detailed_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'Approved':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200"><AlertCircle className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200"><CheckCircle2 className="w-3 h-3 mr-1" />Paid</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  // Multi-select handlers
  const toggleStatus = (status: string) => {
    setFilters(prev => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter(s => s !== status)
        : [...prev.statuses, status]
    }));
  };

  const toggleRecipientType = (type: string) => {
    setFilters(prev => ({
      ...prev,
      recipientTypes: prev.recipientTypes.includes(type)
        ? prev.recipientTypes.filter(t => t !== type)
        : [...prev.recipientTypes, type]
    }));
  };

  const toggleCurrency = (currency: string) => {
    setFilters(prev => ({
      ...prev,
      currencies: prev.currencies.includes(currency)
        ? prev.currencies.filter(c => c !== currency)
        : [...prev.currencies, currency]
    }));
  };

  const clearStatusFilters = () => {
    setFilters(prev => ({ ...prev, statuses: [] }));
  };

  const clearTypeFilters = () => {
    setFilters(prev => ({ ...prev, recipientTypes: [] }));
  };

  const clearCurrencyFilters = () => {
    setFilters(prev => ({ ...prev, currencies: [] }));
  };

  // Selection handlers for Summary
  const toggleSummarySelection = (key: string) => {
    setSelectedSummary(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const toggleAllSummary = () => {
    if (selectedSummary.length === summaryData.length) {
      setSelectedSummary([]);
    } else {
      setSelectedSummary(summaryData.map(s => `${s.recipientId}-${s.currency}`));
    }
  };

  // Selection handlers for Detailed Entries
  const toggleEntrySelection = (id: string) => {
    setSelectedEntries(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const toggleAllEntries = () => {
    if (selectedEntries.length === filteredEntries.length) {
      setSelectedEntries([]);
    } else {
      setSelectedEntries(filteredEntries.map(e => e.id));
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div>
          <h1 className="mb-1">Rebate Report</h1>
          <p className="text-muted-foreground">
            Manage and track all rebate payments and commissions
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending Rebates</p>
              <p className="text-2xl">SGD {totalPendingRebate.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Approved Rebates</p>
              <p className="text-2xl">SGD {totalApprovedRebate.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Paid Rebates</p>
              <p className="text-2xl">SGD {totalPaidRebate.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Recipients</p>
              <p className="text-2xl">{uniqueRecipients}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="summary">Recipient Summary</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Entries</TabsTrigger>
        </TabsList>

        {/* Recipient Summary Tab */}
        <TabsContent value="summary" className="space-y-4">
          <Card className="p-6">
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex gap-4 items-center justify-between">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search by recipient name or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="w-40">
                    <Select value={exportFormat} onValueChange={setExportFormat}>
                      <SelectTrigger className="bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csv">CSV Format</SelectItem>
                        <SelectItem value="excel">Excel Format</SelectItem>
                        <SelectItem value="pdf">PDF Format</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={exportSummary}
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Download className="w-4 h-4" />
                    Export Summary
                  </Button>
                </div>
              </div>
            </div>

            {/* Summary Table */}
            <div className="rounded-md border overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="w-12 text-center px-3 py-2">
                      <Checkbox
                        checked={selectedSummary.length === summaryData.length && summaryData.length > 0}
                        onCheckedChange={toggleAllSummary}
                      />
                    </th>
                    <th className="px-3 py-2 text-left">Recipient ID</th>
                    <th className="px-3 py-2 text-left">Recipient Name</th>
                    <th className="px-3 py-2 text-left">Type</th>
                    <th className="px-3 py-2 text-left">Currency</th>
                    <th className="px-3 py-2 text-right">Transactions</th>
                    <th className="px-3 py-2 text-right">Total Rebate</th>
                    <th className="px-3 py-2 text-right">Pending</th>
                    <th className="px-3 py-2 text-right">Approved</th>
                    <th className="px-3 py-2 text-right">Paid</th>
                  </tr>
                </thead>
                <tbody>
                  {summaryData.map((summary) => {
                    const key = `${summary.recipientId}-${summary.currency}`;
                    return (
                      <tr key={key} className="border-b border-gray-200">
                        <td className="w-12 text-center px-3 py-2">
                          <Checkbox
                            checked={selectedSummary.includes(key)}
                            onCheckedChange={() => toggleSummarySelection(key)}
                          />
                        </td>
                        <td className="px-3 py-2 text-left">{summary.recipientId}</td>
                        <td className="px-3 py-2 text-left">{summary.recipientName}</td>
                        <td className="px-3 py-2 text-left">
                          <span className="inline-block px-2 py-1 rounded border text-xs">
                            {summary.recipientType}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-left">{summary.currency}</td>
                        <td className="px-3 py-2 text-center">{summary.transactionCount}</td>
                        <td className="px-3 py-2 text-right">
                          {summary.currency} {summary.totalRebate.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 text-right text-yellow-600">
                          {summary.pendingAmount.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 text-right text-blue-600">
                          {summary.approvedAmount.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 text-right text-green-600">
                          {summary.paidAmount.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Detailed Entries Tab */}
        <TabsContent value="detailed" className="space-y-4">
          <Card className="p-6">
            {/* Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search by transaction ID, recipient name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button
                  onClick={exportDetailed}
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Download className="w-4 h-4" />
                  Export Entries
                </Button>
              </div>
              <div className="grid grid-cols-5 gap-4">
                {/* Date Picker */}
                <div className="space-y-2">
                <Label htmlFor="from-date">
                  From Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {fromDate ? fromDate.toLocaleDateString('en-SG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      }) : <span>Pick a date</span>}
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
                {/* Date Picker */}
                <div className="space-y-2">
                <Label htmlFor="to-date">
                  To Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {toDate ? toDate.toLocaleDateString('en-SG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      }) : <span>Pick a date</span>}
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
                <div>
                  <Label className="text-sm mb-1 block">Status</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between bg-white h-10"
                      >
                        <span className="truncate">
                          {filters.statuses.length > 0
                            ? `${filters.statuses.length} selected`
                            : 'Select statuses'}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-2">
                      <div className="space-y-2">
                        {['Pending', 'Approved', 'Paid'].map((status) => (
                          <div key={status} className="flex items-center space-x-2">
                            <Checkbox
                              id={`status-${status}`}
                              checked={filters.statuses.includes(status)}
                              onCheckedChange={() => toggleStatus(status)}
                            />
                            <label
                              htmlFor={`status-${status}`}
                              className="text-sm cursor-pointer flex-1"
                            >
                              {status}
                            </label>
                          </div>
                        ))}
                        {filters.statuses.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full text-sm"
                            onClick={clearStatusFilters}
                          >
                            Clear
                          </Button>
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label className="text-sm mb-1 block">Type</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between bg-white h-10"
                      >
                        <span className="truncate">
                          {filters.recipientTypes.length > 0
                            ? `${filters.recipientTypes.length} selected`
                            : 'Select types'}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-2">
                      <div className="space-y-2">
                        {['Cash', 'Corporate'].map((type) => (
                          <div key={type} className="flex items-center space-x-2">
                            <Checkbox
                              id={`type-${type}`}
                              checked={filters.recipientTypes.includes(type)}
                              onCheckedChange={() => toggleRecipientType(type)}
                            />
                            <label
                              htmlFor={`type-${type}`}
                              className="text-sm cursor-pointer flex-1"
                            >
                              {type}
                            </label>
                          </div>
                        ))}
                        {filters.recipientTypes.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full text-sm"
                            onClick={clearTypeFilters}
                          >
                            Clear
                          </Button>
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label className="text-sm mb-1 block">Currency</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between bg-white h-10"
                      >
                        <span className="truncate">
                          {filters.currencies.length > 0
                            ? `${filters.currencies.length} selected`
                            : 'Select currencies'}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-2">
                      <div className="space-y-2">
                        {['SGD', 'USD', 'EUR'].map((currency) => (
                          <div key={currency} className="flex items-center space-x-2">
                            <Checkbox
                              id={`currency-${currency}`}
                              checked={filters.currencies.includes(currency)}
                              onCheckedChange={() => toggleCurrency(currency)}
                            />
                            <label
                              htmlFor={`currency-${currency}`}
                              className="text-sm cursor-pointer flex-1"
                            >
                              {currency}
                            </label>
                          </div>
                        ))}
                        {filters.currencies.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full text-sm"
                            onClick={clearCurrencyFilters}
                          >
                            Clear
                          </Button>
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="rounded-md border overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="w-12 text-center px-3 py-2 text-sm">
                      <Checkbox
                        checked={selectedEntries.length === filteredEntries.length && filteredEntries.length > 0}
                        onCheckedChange={toggleAllEntries}
                      />
                    </th>
                    <th className="px-3 py-2 text-sm text-left">Rebate ID</th>
                    <th className="px-3 py-2 text-sm text-left">Transaction ID</th>
                    <th className="px-3 py-2 text-sm text-left">Date</th>
                    <th className="px-3 py-2 text-sm text-left">Customer</th>
                    <th className="px-3 py-2 text-sm text-left">Recipient</th>
                    <th className="px-3 py-2 text-sm text-left">Rebate Type</th>
                    <th className="px-3 py-2 text-sm text-left">Share</th>
                    <th className="px-3 py-2 text-sm text-right">Base Amount</th>
                    <th className="px-3 py-2 text-sm text-right">Rebate Amount</th>
                    <th className="px-3 py-2 text-sm text-left">Status</th>
                    <th className="px-3 py-2 text-sm text-left">Created By</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEntries.map((entry) => (
                    <tr key={entry.id} className="border-b border-gray-200">
                      <td className="w-12 text-center px-3 py-2">
                        <Checkbox
                          checked={selectedEntries.includes(entry.id)}
                          onCheckedChange={() => toggleEntrySelection(entry.id)}
                        />
                      </td>
                      <td className="px-3 py-2">
                        <Button variant="link" className="h-auto p-0 text-blue-600">
                          {entry.id}
                        </Button>
                      </td>
                      <td className="px-3 py-2">
                        <Button variant="link" className="h-auto p-0 text-blue-600">
                          {entry.transactionId}
                        </Button>
                      </td>
                      <td className="px-3 py-2">{entry.transactionDate}</td>
                      <td className="px-3 py-2">{entry.customerName}</td>
                      <td className="px-3 py-2">
                        <div>
                          <div>{entry.recipientName}</div>
                          <div className="text-xs text-muted-foreground">{entry.recipientId}</div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span className="inline-block px-2 py-1 rounded border text-xs">
                          {entry.rebateType === "point_margin" ? "Point & Margin" : "Fixed Amount"}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        {entry.rebateType === "point_margin" && entry.shareType
                          ? `${entry.shareValue}${entry.shareType === "percentage" ? "%" : ` ${entry.currency}`}`
                          : `${entry.shareValue} ${entry.currency}`}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {entry.currency} {entry.baseAmount.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {entry.currency} {entry.rebateAmount.toFixed(2)}
                      </td>
                      <td className="px-3 py-2">{getStatusBadge(entry.status)}</td>
                      <td className="px-3 py-2">{entry.createdBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}