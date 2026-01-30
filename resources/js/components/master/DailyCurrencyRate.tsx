import React, { useState, useEffect } from 'react';
import { RefreshCw, Search, Info, Save, X, Eraser, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../ui/popover';
import { Calendar } from '../ui/calendar';

interface CurrencyRate {
  code: string;
  name: string;
  exchangeRate: string;
  conversionRate: string;
  status: 'updated' | 'pending' | 'manual';
  trend: number; // percentage change
}

const mockCurrencyData: CurrencyRate[] = [
  { code: 'USD', name: 'US Dollar', exchangeRate: '1.3500', conversionRate: '0.7407', status: 'updated', trend: 0.5 },
  { code: 'EUR', name: 'Euro', exchangeRate: '1.4800', conversionRate: '0.6757', status: 'updated', trend: -0.2 },
  { code: 'GBP', name: 'British Pound', exchangeRate: '1.7200', conversionRate: '0.5814', status: 'updated', trend: 0.8 },
  { code: 'JPY', name: 'Japanese Yen', exchangeRate: '0.0091', conversionRate: '109.8901', status: 'updated', trend: -0.3 },
  { code: 'AUD', name: 'Australian Dollar', exchangeRate: '0.8900', conversionRate: '1.1236', status: 'pending', trend: 0.1 },
  { code: 'CNY', name: 'Chinese Yuan', exchangeRate: '0.1870', conversionRate: '5.3476', status: 'updated', trend: 0.4 },
  { code: 'MYR', name: 'Malaysian Ringgit', exchangeRate: '0.3000', conversionRate: '3.3333', status: 'manual', trend: 0.0 },
  { code: 'THB', name: 'Thai Baht', exchangeRate: '0.0380', conversionRate: '26.3158', status: 'updated', trend: -0.1 },
  { code: 'INR', name: 'Indian Rupee', exchangeRate: '0.0162', conversionRate: '61.7284', status: 'updated', trend: 0.3 },
  { code: 'PHP', name: 'Philippine Peso', exchangeRate: '0.0238', conversionRate: '42.0168', status: 'pending', trend: 0.2 },
];

const locations = [
  { code: 'SG-MAIN', name: 'Singapore Main Branch' },
  { code: 'SG-ORCHARD', name: 'Orchard Road Branch' },
  { code: 'SG-JURONG', name: 'Jurong East Branch' },
];

export function DailyCurrencyRate() {
  const [selectedLocation, setSelectedLocation] = useState('SG-MAIN');
  const [date, setDate] = useState<Date>(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [currencyData, setCurrencyData] = useState<CurrencyRate[]>(mockCurrencyData);
  const [isSyncing, setIsSyncing] = useState(false);

  const locationName = locations.find(loc => loc.code === selectedLocation)?.name || '';

  const handleSyncRates = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      // Simulate rate updates
      setCurrencyData(prev => prev.map(item => ({
        ...item,
        status: 'updated' as const
      })));
    }, 2000);
  };

  const handleRateChange = (code: string, field: 'exchangeRate' | 'conversionRate', value: string) => {
    setCurrencyData(prev =>
      prev.map(item =>
        item.code === code ? { ...item, [field]: value, status: 'manual' as const } : item
      )
    );
  };

  const handleSave = () => {
    console.log('Saving currency rates:', currencyData);
  };

  const handleClear = () => {
    setCurrencyData(mockCurrencyData);
  };

  const filteredData = currencyData.filter(item =>
    item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'F7') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'F3') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Close action
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currencyData]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'updated':
        return <Badge className="bg-green-100 text-green-800 text-xs">Updated Today</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 text-xs">Pending</Badge>;
      case 'manual':
        return <Badge className="bg-blue-100 text-blue-800 text-xs">Manual</Badge>;
      default:
        return null;
    }
  };

  const getTrendIndicator = (trend: number) => {
    if (trend === 0) return null;
    const color = trend > 0 ? 'text-green-600' : 'text-red-600';
    const arrow = trend > 0 ? '↑' : '↓';
    return (
      <span className={`text-xs ${color} flex items-center gap-1`}>
        {arrow} {Math.abs(trend)}%
      </span>
    );
  };

  return (
    <div className="p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="mb-1 text-2xl font-semibold">Daily Currency Rate</h1>
            <p className="text-muted-foreground">
              Manage and update exchange rates for all supported currencies
            </p>
          </div>
          <Button
            onClick={handleSyncRates}
            disabled={isSyncing}
            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Syncing...' : 'Sync Latest Rates'}
          </Button>
        </div>

        {/* Filter Panel */}
        <Card className="p-4 mb-6">
          <div className="p-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Location Code */}
              <div>
                <Label htmlFor="location">Location Code</Label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger id="location" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map(loc => (
                      <SelectItem key={loc.code} value={loc.code}>{loc.code}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>         

              {/* Location Name (Read-only) */}
              <div>
                  <Label htmlFor="locationName">Location Name</Label>
                  <Input 
                    id="locationName" 
                    value={locationName}
                    readOnly
                    className="mt-2"
                  />
              </div>

              {/* Date Picker */}
               <div className="space-y-2">
                <Label htmlFor="date">
                  Date
                </Label>
                <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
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
            </div>
          </div>
        </Card>

        {/* Data Table */}
        <Card className="shadow-lg rounded-2xl border-0 mb-24">
          <div className="overflow-hidden">
            <div className="overflow-x-auto max-h-[600px]">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm">
                      Currency Code
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      Currency Name
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Exchange Rate
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Rate to convert from SGD to foreign currency</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Conversion Rate
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Rate to convert from foreign currency to SGD</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      Trend
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((currency, index) => (
                    <tr
                      key={currency.code}
                      className={`border-b transition-colors hover:bg-blue-50 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="text-sm">{currency.code}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-muted-foreground">{currency.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Input
                          type="number"
                          step="0.0001"
                          value={currency.exchangeRate}
                          onChange={(e) => handleRateChange(currency.code, 'exchangeRate', e.target.value)}
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <Input
                          type="number"
                          step="0.0001"
                          value={currency.conversionRate}
                          onChange={(e) => handleRateChange(currency.code, 'conversionRate', e.target.value)}
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {getTrendIndicator(currency.trend)}
                          {currency.trend !== 0 && (
                            <TrendingUp className={`w-3 h-3 ${currency.trend > 0 ? 'text-green-600' : 'text-red-600 rotate-180'}`} />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(currency.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Total Currencies: <span className="text-sidebar-foreground">{filteredData.length}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Last Updated: <span className="text-sidebar-foreground">{date.toLocaleString('en-SG', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Fixed Action Buttons */}
        <div className="fixed bottom-8 right-8 flex gap-3 z-20">
          <Button
            variant="outline"
            onClick={handleClear}
            className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
          >
            <Eraser className="w-4 h-4" />
            Clear
          </Button>
          <Button
            variant="outline"
            className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
          >
            <X className="w-4 h-4" />
            Close
          </Button>
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}