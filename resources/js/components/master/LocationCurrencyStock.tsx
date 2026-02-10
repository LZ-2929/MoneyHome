import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  ArrowUpDown,
  Wallet,
  Building2,
  Users,
  TrendingUp,
  Filter,
  RefreshCw,
  ChevronDown,
  Plus,
  Save,
  Trash2,
  X as XIcon,
  ArrowLeft,
  Eraser,
  X,
  CalendarIcon
} from 'lucide-react';
import { Calendar } from '../ui/calendar';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner';
import { SORTED_CURRENCIES } from './currencyData';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

interface CurrencyStock {
  id: string;
  currency: string;
  agentBank: string;
  locationType: 'bank' | 'agent';
  buyAmount: number;
  sellAmount: number;
  netBalance: number;
  avgRate: number;
  value: number;
  lastUpdate: string;
}

interface LocationRate {
  id: string;
  locationCode: string;
  buyRate: string;
  sellRate: string;
  stock: string;
  avgCost: string;
  variance: string;
}

const mockStockData: CurrencyStock[] = [
  { id: '1', currency: 'SGD', agentBank: 'Bank A', locationType: 'bank', buyAmount: 10000, sellAmount: 0, netBalance: 10000, avgRate: 1.0000, value: 10000, lastUpdate: '27-Oct-2025' },
  { id: '2', currency: 'USD', agentBank: 'Bank B', locationType: 'bank', buyAmount: 15000, sellAmount: 0, netBalance: 3000, avgRate: 1.0000, value: 3000, lastUpdate: '27-Oct-2025' },
  { id: '3', currency: 'IDR', agentBank: 'Bank C', locationType: 'bank', buyAmount: 20000, sellAmount: 0, netBalance: 20000, avgRate: 1.0000, value: 4500, lastUpdate: '27-Oct-2025' },
  { id: '4', currency: 'PHP', agentBank: 'Agent', locationType: 'agent', buyAmount: 20000, sellAmount: 0, netBalance: 5000, avgRate: 7.0000, value: 2000, lastUpdate: '27-Oct-2025' },
  { id: '5', currency: 'THB', agentBank: 'Agent', locationType: 'agent', buyAmount: 8000, sellAmount: 0, netBalance: 1000, avgRate: 1.000, value: 1000, lastUpdate: '27-Oct-2025' },
  { id: '6', currency: 'MYR', agentBank: 'Bank D', locationType: 'bank', buyAmount: 12000, sellAmount: 0, netBalance: 6000, avgRate: 1.0000, value: 3200, lastUpdate: '27-Oct-2025' },
  { id: '7', currency: 'EUR', agentBank: 'Bank A', locationType: 'bank', buyAmount: 5000, sellAmount: 0, netBalance: 2500, avgRate: 1.0000, value: 1949, lastUpdate: '27-Oct-2025' },
  { id: '8', currency: 'GBP', agentBank: 'Bank E', locationType: 'bank', buyAmount: 7500, sellAmount: 0, netBalance: 3500, avgRate: 1.0000, value: 2800, lastUpdate: '27-Oct-2025' },
  { id: '9', currency: 'JPY', agentBank: 'Agent', locationType: 'agent', buyAmount: 30000, sellAmount: 0, netBalance: 15000, avgRate: 0.0091, value: 1365, lastUpdate: '27-Oct-2025' },
  { id: '10', currency: 'AUD', agentBank: 'Bank F', locationType: 'bank', buyAmount: 9000, sellAmount: 0, netBalance: 4500, avgRate: 1.0000, value: 2250, lastUpdate: '27-Oct-2025' },
];

export function LocationCurrencyStock() {
  const [activeView, setActiveView] = useState<'listing' | 'form'>('listing');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof CurrencyStock>('value');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [filterType, setFilterType] = useState<'all' | 'bank' | 'agent'>('all');
  const [date, setDate] = useState<Date>(new Date());

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    major: '',
    minor: '',
    variancePercent: '',
    avgCost: '',
    buyRate: '',
    sellRate: '',
    unitsFrom: '',
    sortOrder: '72',
    local: false,
    active: true,
    rateFollow: false,
    isWebAllowed: false,
  });

  const [locationRates, setLocationRates] = useState<LocationRate[]>([]);

  // Calculations
  const totalStockValue = mockStockData.reduce((sum, item) => sum + item.value, 0);
  const totalBankCurrencies = new Set(mockStockData.filter(item => item.locationType === 'bank').map(item => item.currency)).size;
  const totalAgentCurrencies = new Set(mockStockData.filter(item => item.locationType === 'agent').map(item => item.currency)).size;
  const highestHoldingCurrency = mockStockData.reduce((max, item) => item.value > max.value ? item : max, mockStockData[0]);

  // Filter and sort data
  let filteredData = mockStockData.filter(item => {
    const matchesSearch = item.currency.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.agentBank.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.locationType === filterType;
    return matchesSearch && matchesType;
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

  const handleSort = (field: keyof CurrencyStock) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Currency', 'Agent/Bank', 'Type', 'Buy Amount', 'Sell Amount', 'Net Balance', 'Avg Rate', 'Value (SGD)', 'Last Update'],
      ...filteredData.map(item => [
        item.currency,
        item.agentBank,
        item.locationType,
        item.buyAmount,
        item.sellAmount,
        item.netBalance,
        item.avgRate,
        item.value,
        item.lastUpdate
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `currency-stock-${selectedDate}.csv`;
    a.click();
  };

  const handleSave = () => {
    if (!formData.code || !formData.name) {
      toast.error('Please fill in required fields (Code and Name)');
      return;
    }
    toast.success('Currency saved successfully');
    handleClear();
    setActiveView('listing');
  };

  const handleDelete = () => {
    toast.success('Currency deleted successfully');
    handleClear();
    setActiveView('listing');
  };

  const handleClear = () => {
    setFormData({
      code: '',
      name: '',
      major: '',
      minor: '',
      variancePercent: '',
      avgCost: '',
      buyRate: '',
      sellRate: '',
      unitsFrom: '',
      sortOrder: '72',
      local: false,
      active: true,
      rateFollow: false,
      isWebAllowed: false,
    });
    setLocationRates([]);
  };

  const handleCancel = () => {
    handleClear();
    setActiveView('listing');
  };

  // Render form view
  if (activeView === 'form') {
    return (
      <div className="bg-[#F9FAFB] p-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <p className="mb-1 text-2xl font-semibold">New Currency Stock Entry</p>
            <Button
              onClick={() => setActiveView('listing')}
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>

          {/* Form Card */}
          <Card className="shadow-lg">
            <div className="p-6">
              {/* Form Fields */}
              <div className="space-y-6">
                {/* Row 1: Code */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="code">
                      Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="code"
                      placeholder="ENTER CURRENCY CODE"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      className="uppercase"
                    />
                  </div>
                </div>

                {/* Row 2: Name */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter Currency Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 3: Major / Minor */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="major">
                      Major <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="major"
                      placeholder="Enter Currency Major"
                      value={formData.major}
                      onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minor">
                      Minor <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="minor"
                      placeholder="Enter Currency Minor"
                      value={formData.minor}
                      onChange={(e) => setFormData({ ...formData, minor: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 4: Variance / Avg Cost */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="variance">Variance in (%)</Label>
                    <Input
                      id="variance"
                      placeholder="Enter Variance in (%)"
                      value={formData.variancePercent}
                      onChange={(e) => setFormData({ ...formData, variancePercent: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="avgCost">Avg Cost</Label>
                    <Input
                      id="avgCost"
                      placeholder="Enter Average Cost"
                      value={formData.avgCost}
                      onChange={(e) => setFormData({ ...formData, avgCost: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 5: Buy Rate / Sell Rate */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="buyRate">Buy Rate</Label>
                    <Input
                      id="buyRate"
                      placeholder="Enter Buy Rate"
                      value={formData.buyRate}
                      onChange={(e) => setFormData({ ...formData, buyRate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellRate">Sell Rate</Label>
                    <Input
                      id="sellRate"
                      placeholder="Enter Sell Rate"
                      value={formData.sellRate}
                      onChange={(e) => setFormData({ ...formData, sellRate: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 6: Units From / Local / Active / RateFollow */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unitsFrom">Units From</Label>
                    <Input
                      id="unitsFrom"
                      placeholder="Enter Units"
                      value={formData.unitsFrom}
                      onChange={(e) => setFormData({ ...formData, unitsFrom: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>&nbsp;</Label>
                    <div className="flex items-center space-x-2 h-10">
                      <Checkbox
                        id="local"
                        checked={formData.local}
                        onCheckedChange={(checked) => setFormData({ ...formData, local: checked as boolean })}
                      />
                      <label htmlFor="local" className="text-sm cursor-pointer">
                        Local
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>&nbsp;</Label>
                    <div className="flex items-center space-x-2 h-10">
                      <Checkbox
                        id="active"
                        checked={formData.active}
                        onCheckedChange={(checked) => setFormData({ ...formData, active: checked as boolean })}
                      />
                      <label htmlFor="active" className="text-sm cursor-pointer">
                        Active ?
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>&nbsp;</Label>
                    <div className="flex items-center space-x-2 h-10">
                      <Checkbox
                        id="rateFollow"
                        checked={formData.rateFollow}
                        onCheckedChange={(checked) => setFormData({ ...formData, rateFollow: checked as boolean })}
                      />
                      <label htmlFor="rateFollow" className="text-sm cursor-pointer">
                        RateFollow
                      </label>
                    </div>
                  </div>
                </div>

                {/* Row 7: Sort Order / isWebAllowed */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sortOrder">Sort Order</Label>
                    <Input
                      id="sortOrder"
                      placeholder="72"
                      value={formData.sortOrder}
                      onChange={(e) => setFormData({ ...formData, sortOrder: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>&nbsp;</Label>
                    <div className="flex items-center space-x-2 h-10">
                      <Checkbox
                        id="isWebAllowed"
                        checked={formData.isWebAllowed}
                        onCheckedChange={(checked) => setFormData({ ...formData, isWebAllowed: checked as boolean })}
                      />
                      <label htmlFor="isWebAllowed" className="text-sm cursor-pointer">
                        isWebAllowed
                      </label>
                    </div>
                  </div>
                </div>

                {/* Location Rates Table */}
                <div className="space-y-2 pt-4">
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="sticky top-0 bg-table-header z-10">
                        <tr>
                          <th className="p-3 text-left text-sm border-b">S.No.</th>
                          <th className="p-3 text-left text-sm border-b">Location Code</th>
                          <th className="p-3 text-left text-sm border-b">Buy Rate</th>
                          <th className="p-3 text-left text-sm border-b">Sell Rate</th>
                          <th className="p-3 text-left text-sm border-b">Stock</th>
                          <th className="p-3 text-left text-sm border-b">AvgCost</th>
                          <th className="p-3 text-left text-sm border-b">Variance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {locationRates.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-8 text-center text-muted-foreground text-sm">
                              No location rates configured
                            </td>
                          </tr>
                        ) : (
                          locationRates.map((rate, index) => (
                            <tr key={rate.id} className="border-b">
                              <td className="p-3 text-sm">{index + 1}</td>
                              <td className="p-3 text-sm">{rate.locationCode}</td>
                              <td className="p-3 text-sm">{rate.buyRate}</td>
                              <td className="p-3 text-sm">{rate.sellRate}</td>
                              <td className="p-3 text-sm">{rate.stock}</td>
                              <td className="p-3 text-sm">{rate.avgCost}</td>
                              <td className="p-3 text-sm">{rate.variance}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t">
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Save className="w-4 h-4" />
                  Save
                </Button>
                <Button
                  onClick={handleDelete}
                  variant="destructive"
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <Eraser className="w-4 h-4" />
                  Clear
                </Button>
                <Button
                  onClick={() => setActiveView('listing')}
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <X className="w-4 h-4" />
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Render listing view
  return (
    <div className="p-8 max-w-[1400px] mx-auto ">

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="mb-1 text-2xl font-semibold">Location Currency Stock</h1>
            <p className="text-muted-foreground">
              Monitor and manage currency holdings across all locations in real-time
            </p>
          </div>
          <div className="flex gap-3">
            {/* Date Picker */}
            <div className="space-y-2">
            <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal gap-2 bg-white shadow-sm hover:shadow-md transition-shadow 
                      border rounded-md px-3 py-2 cursor-pointer text-sm"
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
                    onSelect={(newDate) => {
                      if (newDate) {
                        setDate(newDate);
                      }
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <Button variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <Button 
              onClick={() => setActiveView('form')}
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              Add Currency
            </Button>
            <Button onClick={handleExport} variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
              <Download className="w-4 h-4" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Stock Value */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-500 text-white border-0">+12.5%</Badge>
            </div>
            <p className="text-sm text-blue-50 mb-1">Total Stock Value</p>
            <p className="text-3xl text-white mb-1">
              ${totalStockValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-blue-100">SGD Equivalent</p>
          </div>
        </Card>

        {/* Total Currencies Held by Banks */}
        <Card className="relative overflow-hidden bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <Badge className="bg-blue-100 text-blue-700 border-0">Bank</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-1">Bank Holdings</p>
            <p className="text-3xl text-gray-900 mb-1">{totalBankCurrencies}</p>
            <p className="text-xs text-gray-500">Currency Types</p>
          </div>
        </Card>

        {/* Total Currencies Held by Agents */}
        <Card className="relative overflow-hidden bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <Users className="w-6 h-6 text-gray-600" />
              </div>
              <Badge className="bg-gray-100 text-gray-700 border-0">Agent</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-1">Agent Holdings</p>
            <p className="text-3xl text-gray-900 mb-1">{totalAgentCurrencies}</p>
            <p className="text-xs text-gray-500">Currency Types</p>
          </div>
        </Card>

        {/* Highest Holding Currency */}
        <Card className="relative overflow-hidden bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <Badge className="bg-blue-100 text-blue-700 border-0">Top</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-1">Highest Value</p>
            <p className="text-3xl text-gray-900 mb-1">{highestHoldingCurrency?.currency}</p>
            <p className="text-xs text-gray-500">
              ${highestHoldingCurrency?.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6 shadow-md">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant={filterType === 'all' ? 'default' : 'outline'}
                onClick={() => setFilterType('all')}
                className={filterType === 'all' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white'}
              >
                All Locations
              </Button>
              <Button
                variant={filterType === 'bank' ? 'default' : 'outline'}
                onClick={() => setFilterType('bank')}
                className={filterType === 'bank' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white'}
              >
                <Building2 className="w-4 h-4 mr-2" />
                Banks Only
              </Button>
              <Button
                variant={filterType === 'agent' ? 'default' : 'outline'}
                onClick={() => setFilterType('agent')}
                className={filterType === 'agent' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white'}
              >
                <Users className="w-4 h-4 mr-2" />
                Agents Only
              </Button>
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search by currency or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-teal-500 focus:ring-teal-500"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-table-header z-10">
              <tr>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('currency')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span className="uppercase">Currency</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'currency' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('agentBank')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span className="uppercase">Location</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'agentBank' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <span className="p-4 text-sm uppercase">Type</span>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('buyAmount')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span className="uppercase">Buy Amount</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'buyAmount' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('sellAmount')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span className="uppercase">Sell Amount</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'sellAmount' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('netBalance')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span className="uppercase">Net Balance</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'netBalance' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('avgRate')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span className="uppercase">Avg Rate</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'avgRate' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-right">
                  <button 
                    onClick={() => handleSort('value')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors ml-auto group"
                  >
                    <span className="uppercase">Value (SGD)</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'value' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
                <th className="p-4 text-left">
                  <button 
                    onClick={() => handleSort('lastUpdate')}
                    className="flex items-center gap-2 text-sm hover:text-teal-600 transition-colors group"
                  >
                    <span className="uppercase">Last Update</span>
                    <ArrowUpDown className={`w-3 h-3 ${sortField === 'lastUpdate' ? 'text-teal-600' : 'text-gray-400 group-hover:text-teal-600'}`} />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr 
                  key={item.id} 
                  className={`border-b border-gray-100 hover:bg-teal-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex items-center justify-center shadow-sm">
                        <span className="text-sm text-teal-700">{item.currency}</span>
                      </div>
                      <span className="text-sm">{item.currency}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{item.agentBank}</span>
                  </td>
                  <td className="p-4">
                    <Badge 
                      className={
                        item.locationType === 'bank' 
                          ? 'bg-blue-100 text-blue-700 border-0' 
                          : 'bg-purple-100 text-purple-700 border-0'
                      }
                    >
                      {item.locationType === 'bank' ? (
                        <><Building2 className="w-3 h-3 mr-1" /> Bank</>
                      ) : (
                        <><Users className="w-3 h-3 mr-1" /> Agent</>
                      )}
                    </Badge>
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className="text-gray-700">
                      {item.buyAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className="text-gray-500">
                      {item.sellAmount === 0 ? '-' : item.sellAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className={item.netBalance > 0 ? 'text-green-600' : 'text-red-600'}>
                      {item.netBalance > 0 ? '+' : ''}{item.netBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-right text-sm text-gray-600">
                    {item.avgRate.toFixed(4)}
                  </td>
                  <td className="p-4 text-right text-sm">
                    <span className="text-teal-600">
                      ${item.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-500">
                    {item.lastUpdate}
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
              Showing <span className="text-teal-600">{filteredData.length}</span> of <span className="text-teal-600">{mockStockData.length}</span> records
            </div>
            <div className="flex items-center gap-6">
              <div className="text-sm">
                <span className="text-gray-600">Total Displayed Value:</span>{' '}
                <span className="text-teal-600">
                  ${filteredData.reduce((sum, item) => sum + item.value, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
