import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { 
  RefreshCw, 
  Search, 
  Calendar as CalendarIcon, 
  Download, 
  Clock,
  Bot,
  CheckCircle2,
  Activity,
  FileText,
  TrendingUp,
  TrendingDown,
  Eraser,
  XIcon,
  Save
} from 'lucide-react';
import { toast } from 'sonner';

// Telegram SVG Icon
const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
  </svg>
);

interface RateData {
  id: string;
  currencyCode: string;
  exchangeRate: string;
  conversionRate: string;
  source: 'Manual' | 'Agent Bot';
  lastUpdated: string;
  agentName?: string;
  isNew?: boolean;
  trend?: number;
}

interface LocationData {
  code: string;
  name: string;
}

export default function AgentDailyRates() {
  const [date, setDate] = useState<Date>(new Date());
  const [locationCode, setLocationCode] = useState('');
  const [locationName, setLocationName] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [isAutoSyncActive, setIsAutoSyncActive] = useState(true);
  const [lastSyncTime, setLastSyncTime] = useState(new Date());
  const [showSyncLog, setShowSyncLog] = useState(false);

  // Mock data for locations
  const locations: LocationData[] = [
    { code: 'L001', name: 'Singapore Central Branch' },
    { code: 'L002', name: 'Singapore East Branch' },
    { code: 'L003', name: 'Singapore West Branch' },
    { code: 'L004', name: 'Kuala Lumpur Office' },
    { code: 'L005', name: 'Bangkok Office' },
  ];

  const currencies: CurrencyData[] = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'CNY', name: 'Chinese Yuan' },
  ];

  // Mock rate data
  const [ratesData, setRatesData] = useState<RateData[]>([
    {
      id: '1',
      currencyCode: 'USD',
      exchangeRate: '1.3450',
      conversionRate: '1.3480',
      source: 'Agent Bot',
      lastUpdated: '2025-10-29T14:30:00',
      agentName: 'Agent L001',
      trend: 0.5
    },
    {
      id: '2',
      currencyCode: 'EUR',
      exchangeRate: '1.4520',
      conversionRate: '1.4550',
      source: 'Agent Bot',
      lastUpdated: '2025-10-29T14:30:00',
      agentName: 'Agent L001',
      trend: -0.3
    },
    {
      id: '3',
      currencyCode: 'GBP',
      exchangeRate: '1.6890',
      conversionRate: '1.6920',
      source: 'Manual',
      lastUpdated: '2025-10-29T13:15:00',
      trend: 0
    },
    {
      id: '4',
      currencyCode: 'JPY',
      exchangeRate: '0.0089',
      conversionRate: '0.0090',
      source: 'Agent Bot',
      lastUpdated: '2025-10-29T14:30:00',
      agentName: 'Agent L002',
      trend: 1.2
    },
    {
      id: '5',
      currencyCode: 'AUD',
      exchangeRate: '0.8750',
      conversionRate: '0.8780',
      source: 'Manual',
      lastUpdated: '2025-10-29T12:00:00',
      trend: -0.8
    },
    {
      id: '6',
      currencyCode: 'CNY',
      exchangeRate: '0.1850',
      conversionRate: '0.1860',
      source: 'Agent Bot',
      lastUpdated: '2025-10-29T14:30:00',
      agentName: 'Agent L001',
      trend: 0.2
    },
  ]);

  // Mock sync log data
  const syncLogs = [
    { time: '2025-10-29T14:30:00', agent: 'Agent L001', currencies: ['USD', 'EUR', 'CNY'], count: 3 },
    { time: '2025-10-29T14:25:00', agent: 'Agent L002', currencies: ['JPY'], count: 1 },
    { time: '2025-10-29T13:15:00', agent: 'Manual Entry', currencies: ['GBP'], count: 1 },
    { time: '2025-10-29T12:00:00', agent: 'Manual Entry', currencies: ['AUD'], count: 1 },
  ];

  // Auto-refresh simulation
  useEffect(() => {
    if (!isAutoSyncActive) return;

    const interval = setInterval(() => {
      // Simulate checking for new rates (every 2 minutes in real scenario)
      const shouldShowNotification = Math.random() > 0.7;
      
      if (shouldShowNotification) {
        toast.info('New currency rates submitted by Agent Bot', {
          description: 'Click Refresh to update view.',
          action: {
            label: 'Refresh',
            onClick: handleRefresh,
          },
          duration: 5000,
        });
      }
    }, 120000); // Check every 2 minutes

    return () => clearInterval(interval);
  }, [isAutoSyncActive]);

  // Handle location code change
  const handleLocationChange = (code: string) => {
    setLocationCode(code);
    const location = locations.find(loc => loc.code === code);
    if (location) {
      setLocationName(location.name);
    }
  };

  // Handle refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // Simulate API call
    setTimeout(() => {
      setLastSyncTime(new Date());
      setIsRefreshing(false);
      
      // Mark some rates as new
      setRatesData(prev => prev.map((rate, index) => ({
        ...rate,
        isNew: index < 2
      })));
      
      toast.success('Rates refreshed successfully', {
        description: 'Latest rates have been fetched from the system.',
      });

      // Clear "new" flag after 3 seconds
      setTimeout(() => {
        setRatesData(prev => prev.map(rate => ({ ...rate, isNew: false })));
      }, 3000);
    }, 1000);
  };

  // Handle save
  const handleSave = () => {
    toast.success('Rates saved successfully', {
      description: 'All changes have been saved to the system.',
    });
  };

  // Handle clear
  const handleClear = () => {
    setLocationCode('');
    setLocationName('');
    setDate(new Date());
    setCurrencyFilter('all');
    setSearchQuery('');
    toast.info('Filters cleared');
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'F7') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'F3') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Escape') {
        window.history.back();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Filter rates
  const filteredRates = ratesData.filter(rate => {
    const matchesCurrency = currencyFilter === 'all' || rate.currencyCode === currencyFilter;
    const matchesSearch = rate.currencyCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rate.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCurrency && matchesSearch;
  });

  // Handle rate change
  const handleRateChange = (id: string, field: 'exchangeRate' | 'conversionRate', value: string) => {
    setRatesData(prev => prev.map(rate => 
      rate.id === id ? { ...rate, [field]: value } : rate
    ));
  };

  // Get trend indicator
  const getTrendIndicator = (trend?: number) => {
    if (!trend || trend === 0) return null;
    
    return (
      <div className="flex items-center gap-1">
        {trend > 0 ? (
          <TrendingUp className="w-3 h-3 text-green-600" />
        ) : (
          <TrendingDown className="w-3 h-3 text-red-600" />
        )}
        <span className={`text-xs ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {Math.abs(trend)}%
        </span>
      </div>
    );
  };

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header Section */}
        <div className="mb-6">
          <div>
            <h1 className="mb-1">Agent Daily Rates</h1>
            <p className="text-muted-foreground">
              Manage currency rates submitted by agents via Telegram Bot
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Auto-sync indicator */}
            {isAutoSyncActive && (
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200">
                <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
                <span className="text-xs text-blue-700">Auto-sync active</span>
              </div>
            )}
            
            {/* Connect Agent Bot Button */}
            <Button
              onClick={() => setShowTelegramModal(true)}
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <TelegramIcon />
              Connect Agent Bot
            </Button>

            {/* Refresh Button */}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    size="icon"
                    variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click to fetch latest rates if updated by any agent</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Filter Section */}
        <Card className="mb-6 shadow-lg">
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-4">
              {/* Row 1 */}
              <div>
                <Label htmlFor="location-filter">Location Code</Label>
                  <Select value={locationCode} onValueChange={handleLocationChange}>
                    <SelectTrigger id="location-filter" className="mt-2">
                      <SelectValue placeholder="Choose a location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Location</SelectItem>
                      {locations.map(loc => (
                        <SelectItem key={loc.code} value={loc.code}>{loc.code}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>

              <div>
                <Label htmlFor="locationName">Location Name</Label>
                <Input
                  id="locationName" 
                  value={locationName}
                  readOnly
                  className="mt-2"
                  placeholder="Auto-filled"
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

              {/* Row 2 */}
              <div>
                <Label htmlFor="currency-filter">Currency Code</Label>
                  <Select value={currencyFilter} onValueChange={setCurrencyFilter}>
                    <SelectTrigger id="currency-filter" className="mt-2">
                      <SelectValue placeholder="Choose a currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Currencies</SelectItem>
                      {currencies.map(currency => (
                        <SelectItem key={currency.code} value={currency.code}>{currency.code}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="search">Search</Label>
                  <div className="relative mt-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="search"
                      placeholder="Search by currency code or source..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                       />
                  </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <Button
                onClick={handleSave}
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Save className="w-4 h-4" />
                Save
              </Button>
              <Button
                onClick={handleClear}
                variant="outline"
                className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <Eraser className="w-4 h-4" />
                Clear
              </Button>
              <Button
                onClick={() => window.history.back()}
                variant="outline"
                className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                Close
              </Button>
              
              <div className="ml-auto flex gap-3">
                <Button
                  onClick={() => setShowSyncLog(true)}
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <RefreshCw className="w-4 h-4" />
                  Sync Log
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Live Rate Table */}
        <Card className="shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Currency Code
                  </th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Exchange Rate
                  </th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Conversion Rate
                  </th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Trend
                  </th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">
                    Last Updated
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRates.map((rate) => (
                  <tr
                    key={rate.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      rate.isNew ? 'animate-pulse bg-blue-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span>{rate.currencyCode}</span>
                        {rate.isNew && (
                          <Badge className="bg-green-100 text-green-700 text-xs">New</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Input
                        type="number"
                        step="0.0001"
                        value={rate.exchangeRate}
                        onChange={(e) => handleRateChange(rate.id, 'exchangeRate', e.target.value)}
                        className="max-w-[150px] h-9 rounded-md border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <Input
                        type="number"
                        step="0.0001"
                        value={rate.conversionRate}
                        onChange={(e) => handleRateChange(rate.id, 'conversionRate', e.target.value)}
                        className="max-w-[150px] h-9 rounded-md border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      />
                    </td>
                    <td className="px-6 py-4">
                      {getTrendIndicator(rate.trend)}
                    </td>
                    <td className="px-6 py-4">
                      {rate.source === 'Agent Bot' ? (
                        <Badge className="bg-green-100 text-green-700 gap-1">
                          <Bot className="w-3 h-3" />
                          Agent Bot
                        </Badge>
                      ) : (
                        <Badge className="bg-blue-100 text-blue-700">
                          Manual Update
                        </Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm">
                          {new Date(rate.lastUpdated).toLocaleString('en-SG', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                        {rate.agentName && (
                          <span className="text-xs text-gray-500">{rate.agentName}</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Status Bar */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>
                  Last synced: {lastSyncTime.toLocaleDateString('en-SG', { 
                    day: '2-digit', 
                    month: '2-digit', 
                    year: 'numeric' 
                  })} — Updated by Agent L001 via Telegram Bot
                </span>
              </div>
              <div className="text-sm text-gray-600">
                Total Currencies: <span className="font-medium">{filteredRates.length}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Telegram Bot Connection Modal */}
        <Dialog open={showTelegramModal} onOpenChange={setShowTelegramModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-[#0088cc]">
                <TelegramIcon />
                Connect to Telegram Bot
              </DialogTitle>
              <DialogDescription>
                Link your Telegram account to receive and submit currency rates
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* QR Code Placeholder */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Bot className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">QR Code</p>
                    <p className="text-xs">Scan with Telegram</p>
                  </div>
                </div>
                <p className="text-sm text-center text-gray-600">
                  Scan this QR code with your Telegram app to connect
                </p>
              </div>

              {/* Bot Commands */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium">Available Commands:</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-start gap-2">
                    <code className="text-[#0088cc] font-mono">/submitrate</code>
                    <span className="text-gray-600">— Submit updated rates</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <code className="text-[#0088cc] font-mono">/getrate</code>
                    <span className="text-gray-600">— Fetch current rates</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <code className="text-[#0088cc] font-mono">/help</code>
                    <span className="text-gray-600">— View all commands</span>
                  </div>
                </div>
              </div>

              {/* Info Note */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Agents can update daily rates via Telegram. 
                  Once submitted, rates are verified and reflected here automatically.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    toast.success('Connection link copied to clipboard');
                  }}
                  className="flex-1 bg-[#0088cc] hover:bg-[#0077b3]"
                >
                  Copy Bot Link
                </Button>
                <Button
                  onClick={() => setShowTelegramModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Sync Log Modal */}
        <Dialog open={showSyncLog} onOpenChange={setShowSyncLog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Rate Sync Log
              </DialogTitle>
              <DialogDescription>
                Recent rate submissions and updates
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-4 max-h-[400px] overflow-y-auto">
              {syncLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{log.agent}</span>
                      <Badge variant="outline" className="text-xs">
                        {log.count} {log.count === 1 ? 'currency' : 'currencies'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      {new Date(log.time).toLocaleString('en-SG', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                    <div className="mt-2 flex gap-1">
                      {log.currencies.map((curr, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {curr}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setShowSyncLog(false)} variant="outline">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}