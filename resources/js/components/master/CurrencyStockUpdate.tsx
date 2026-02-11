import React, { useState } from 'react';
import { 
  Plus, 
  Download, 
  Search, 
  Save,
  DollarSign,
  Package,
  X as XIcon,
  FileText,
  ArrowLeft
} from 'lucide-react';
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../ui/tooltip';
import { toast } from 'sonner@2.0.3';

interface StockEntry {
  id: string;
  lotId: string;
  source: string;
  currency: string;
  buyAmount: number;
  buyRate: number;
  date: string;
  remainingBalance: number;
  status: 'Open' | 'Closed' | 'Pending';
  createdAt: string;
}

const mockSources = ['ONEXC', 'MIDPOINT', 'LOCAL BANK', 'AGENT A', 'AGENT B', 'DBS', 'UOB', 'OCBC'];
const mockCurrencies = ['IDR', 'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'MYR', 'THB', 'PHP', 'INR', 'CNY', 'VND'];

// Generate Lot ID: Currency-Source-Date-Sequence@Rate
const generateLotId = (currency: string, source: string, date: string, sequence: number, rate: number): string => {
  const dateFormatted = date.replace(/-/g, '');
  const sequenceStr = String(sequence).padStart(2, '0');
  const rateFormatted = Math.round(rate * 1000);
  return `${currency}-${source}-${dateFormatted}-${sequenceStr}@${rateFormatted}`;
};

export function CurrencyStockUpdate() {
  const [activeView, setActiveView] = useState<'listing' | 'entry'>('listing');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'Open' | 'Closed' | 'Pending'>('all');
  const [filterCurrency, setFilterCurrency] = useState<string>('all');
  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);

  // Form state
  const [formData, setFormData] = useState({
    source: '',
    currency: '',
    buyAmount: '',
    buyRate: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Open' as 'Open' | 'Closed' | 'Pending',
  });

  const [stockEntries, setStockEntries] = useState<StockEntry[]>([
    {
      id: '1',
      lotId: 'IDR-ONEXC-20260118-01@13050',
      source: 'ONEXC',
      currency: 'IDR',
      buyAmount: 100000000,
      buyRate: 0.00007692,
      date: '2026-01-18',
      remainingBalance: 100000000,
      status: 'Open',
      createdAt: '2026-01-18 10:30:00'
    },
    {
      id: '2',
      lotId: 'USD-DBS-20260115-01@13500',
      source: 'DBS',
      currency: 'USD',
      buyAmount: 50000,
      buyRate: 1.35,
      date: '2026-01-15',
      remainingBalance: 32500,
      status: 'Open',
      createdAt: '2026-01-15 14:20:00'
    },
    {
      id: '3',
      lotId: 'MYR-MIDPOINT-20260110-01@3200',
      source: 'MIDPOINT',
      currency: 'MYR',
      buyAmount: 200000,
      buyRate: 0.32,
      date: '2026-01-10',
      remainingBalance: 0,
      status: 'Closed',
      createdAt: '2026-01-10 09:15:00'
    },
    {
      id: '4',
      lotId: 'PHP-AGENT A-20260112-01@2350',
      source: 'AGENT A',
      currency: 'PHP',
      buyAmount: 500000,
      buyRate: 0.0235,
      date: '2026-01-12',
      remainingBalance: 250000,
      status: 'Pending',
      createdAt: '2026-01-12 11:45:00'
    },
  ]);

  // Calculate statistics
  const totalStockValue = stockEntries
    .filter(e => e.status === 'Open')
    .reduce((sum, entry) => sum + (entry.remainingBalance * entry.buyRate), 0);
  
  const openLotsCount = stockEntries.filter(e => e.status === 'Open').length;
  const pendingLotsCount = stockEntries.filter(e => e.status === 'Pending').length;
  const totalCurrencies = new Set(stockEntries.map(e => e.currency)).size;

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Validate and save new entry
  const handleSaveEntry = () => {
    // Validation
    if (!formData.source || !formData.currency || !formData.buyAmount || !formData.buyRate || !formData.date) {
      toast.error('Please fill in all required fields');
      return;
    }

    const buyAmountNum = parseFloat(formData.buyAmount);
    const buyRateNum = parseFloat(formData.buyRate);

    if (isNaN(buyAmountNum) || buyAmountNum <= 0) {
      toast.error('Please enter a valid buy amount');
      return;
    }

    if (isNaN(buyRateNum) || buyRateNum <= 0) {
      toast.error('Please enter a valid buy rate');
      return;
    }

    // Generate sequence number (count existing entries with same currency/source/date)
    const sameEntries = stockEntries.filter(
      e => e.currency === formData.currency && e.source === formData.source && e.date === formData.date
    );
    const sequence = sameEntries.length + 1;

    // Generate Lot ID
    const lotId = generateLotId(formData.currency, formData.source, formData.date, sequence, buyRateNum);

    // Create new entry
    const newEntry: StockEntry = {
      id: String(Date.now()),
      lotId,
      source: formData.source,
      currency: formData.currency,
      buyAmount: buyAmountNum,
      buyRate: buyRateNum,
      date: formData.date,
      remainingBalance: buyAmountNum, // Initially equals buy amount
      status: formData.status,
      createdAt: new Date().toISOString(),
    };

    setStockEntries(prev => [newEntry, ...prev]);
    toast.success('Stock entry created successfully');

    // Reset form
    setFormData({
      source: '',
      currency: '',
      buyAmount: '',
      buyRate: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Open',
    });
    setActiveView('listing');
  };

  // Handle export to supplier
  const handleExportToSupplier = (entry: StockEntry) => {
    toast.success(`Exporting Lot ${entry.lotId} to supplier...`);
    // Mock API call
    console.log('Export API call:', entry);
  };

  // Handle delete
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setStockEntries(prev => prev.filter(e => e.id !== id));
      toast.success('Entry deleted successfully');
    }
  };

  // Filter entries
  let filteredEntries = stockEntries.filter(entry => {
    const matchesSearch = 
      entry.lotId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.currency.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    const matchesCurrency = filterCurrency === 'all' || entry.currency === filterCurrency;

    return matchesSearch && matchesStatus && matchesCurrency;
  });

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // Entry Form View
  if (activeView === 'entry') {
    return (
      <div className="p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="mb-1 text-2xl font-semibold">New Stock Purchase Entry</h1>
            <p className="text-muted-foreground">Record manual currency stock purchases</p>
          </div>
          <Button className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
            onClick={() => setActiveView('listing')}
            variant="outline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Listing
          </Button>
        </div>

        {/* Entry Form */}
        <Card className="p-6">
          <div className="space-y-6">
            {/* Section 1: Purchase Details */}
            <div>
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Purchase Details
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Source */}
                <div>
                  <Label htmlFor="source">
                    Source <span className="text-red-500">*</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="ml-1 text-xs text-muted-foreground cursor-help">(i)</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Select the supplier or exchange source</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Select value={formData.source} onValueChange={(val) => handleInputChange('source', val)}>
                    <SelectTrigger id="source" className="mt-2">
                      <SelectValue placeholder="Select Source" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockSources.map(source => (
                        <SelectItem key={source} value={source}>{source}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Currency */}
                <div>
                  <Label htmlFor="currency">
                    Currency <span className="text-red-500">*</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="ml-1 text-xs text-muted-foreground cursor-help">(i)</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Select the currency being purchased</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Select value={formData.currency} onValueChange={(val) => handleInputChange('currency', val)}>
                    <SelectTrigger id="currency" className="mt-2">
                      <SelectValue placeholder="Select Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockCurrencies.map(curr => (
                        <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div>
                  <Label htmlFor="date">
                    Purchase Date <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="mt-2"
                  />
                </div>

                {/* Buy Amount */}
                <div>
                  <Label htmlFor="buyAmount">
                    Buy Amount <span className="text-red-500">*</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="ml-1 text-xs text-muted-foreground cursor-help">(i)</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Enter the total amount of foreign currency purchased</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Input 
                    id="buyAmount"
                    type="number"
                    placeholder="e.g., 100000000"
                    value={formData.buyAmount}
                    onChange={(e) => handleInputChange('buyAmount', e.target.value)}
                    className="mt-2"
                    min="0"
                    step="0.01"
                  />
                </div>

                {/* Buy Rate */}
                <div>
                  <Label htmlFor="buyRate">
                    Buy Rate (SGD) <span className="text-red-500">*</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="ml-1 text-xs text-muted-foreground cursor-help">(i)</span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Enter the exchange rate at which the currency was purchased</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Input 
                    id="buyRate"
                    type="number"
                    placeholder="e.g., 0.00007692"
                    value={formData.buyRate}
                    onChange={(e) => handleInputChange('buyRate', e.target.value)}
                    className="mt-2"
                    min="0"
                    step="0.00000001"
                  />
                </div>

                {/* Status */}
                <div>
                  <Label htmlFor="status">
                    Status <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.status} onValueChange={(val) => handleInputChange('status', val)}>
                    <SelectTrigger id="status" className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Calculated Fields Display */}
            {formData.buyAmount && formData.buyRate && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-sm text-muted-foreground mb-3">Calculated Values</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Remaining Balance (Initial)</p>
                    <p className="text-lg font-medium text-foreground">
                      {formatNumber(parseFloat(formData.buyAmount || '0'))} {formData.currency}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total Cost (SGD)</p>
                    <p className="text-lg font-medium text-foreground">
                      SGD {formatNumber(parseFloat(formData.buyAmount || '0') * parseFloat(formData.buyRate || '0'))}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Lot ID (Preview)</p>
                    <p className="text-sm font-mono text-blue-600">
                      {formData.currency && formData.source && formData.date && formData.buyRate
                        ? generateLotId(formData.currency, formData.source, formData.date, 1, parseFloat(formData.buyRate))
                        : 'Will be generated'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button 
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                variant="outline"
                onClick={() => {
                  setFormData({
                    source: '',
                    currency: '',
                    buyAmount: '',
                    buyRate: '',
                    date: new Date().toISOString().split('T')[0],
                    status: 'Open',
                  });
                }}
              >
                <XIcon className="w-4 h-4 mr-2" />
                Clear
              </Button>
              <Button 
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={handleSaveEntry}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Entry
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Listing View
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-1 text-2xl font-semibold">Currency Stock Update</h1>
            <p className="text-muted-foreground">Manage manual currency stock purchases and inventory</p>
          </div>
          <Button 
            onClick={() => setActiveView('entry')}
            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            New Purchase Entry
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-5 border-blue-200 bg-blue-50/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Stock Value</p>
              <p className="text-xl font-semibold text-foreground">SGD {formatNumber(totalStockValue)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <Label htmlFor="search">Search</Label>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                id="search"
                placeholder="Search by Lot ID, Source, or Currency..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Currency Filter */}
          <div>
            <Label htmlFor="currency-filter">Currency</Label>
            <Select value={filterCurrency} onValueChange={setFilterCurrency}>
              <SelectTrigger id="currency-filter" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Currencies</SelectItem>
                {mockCurrencies.map(curr => (
                  <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div>
            <Label htmlFor="status-filter">Status</Label>
            <Select value={filterStatus} onValueChange={(val: any) => setFilterStatus(val)}>
              <SelectTrigger id="status-filter" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </Card>

      {/* Stock Entries Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="sticky top-0 bg-table-header z-10">
              <tr>
                <th className="p-3 border-b">S.No.</th>
                <th className="p-3 border-b text-left">Lot ID</th>
                <th className="p-3 border-b text-left">Source</th>
                <th className="p-3 border-b text-left">Currency</th>
                <th className="p-3 border-b text-right">Buy Amount</th>
                <th className="p-3 border-b text-right">Buy Rate</th>
                <th className="p-3 border-b text-left">Date</th>
                <th className="p-3 border-b text-right">Remaining Balance</th>
                <th className="p-3 border-b">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-8 text-muted-foreground">
                    No stock entries found
                  </td>
                </tr>
              ) : (
                filteredEntries.map((entry, index) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="p-3 text-center border-b">{index + 1}</td>
                    <td className="p-3 border-b">
                      <span className="font-mono text-xs">{entry.lotId}</span>
                    </td>
                    <td className="p-3 border-b">{entry.source}</td>
                    <td className="p-3 border-b">
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded text-xs">
                        {entry.currency}
                      </span>
                    </td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.buyAmount)}</td>
                    <td className="p-3 text-right border-b">{entry.buyRate.toFixed(8)}</td>
                    <td className="p-3 border-b">{entry.date}</td>
                    <td className="p-3 text-right border-b">
                      <span
                        className={
                          entry.remainingBalance === 0
                            ? 'text-red-600'
                            : 'text-green-600'
                        }
                      >
                        {formatNumber(entry.remainingBalance)}
                      </span>
                    </td>
                    <td className="p-3 text-center border-b">
                      <span
                        className={
                          entry.status === 'Open'
                            ? 'bg-green-100 text-green-700 border border-green-200 px-2 py-1 rounded text-xs'
                            : entry.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700 border border-yellow-200 px-2 py-1 rounded text-xs'
                            : 'bg-gray-100 text-gray-700 border border-gray-200 px-2 py-1 rounded text-xs'
                        }
                      >
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary Footer */}
      <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
        <p>Showing {filteredEntries.length} of {stockEntries.length} entries</p>
        <p>Last updated: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
}