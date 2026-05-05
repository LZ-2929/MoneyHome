import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw, Search, Info, Save, X, Eraser, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';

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


import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';

import { toast } from 'sonner';

import { apiService } from '@/services/api';
import rateService from '@/services/rateService';

import { useGlobal } from '@/hooks/useGlobal';
import { getPermissionByModule } from '@/lib/utils'
import { PermissionView } from '@/components/PermissionView'

import { formatDateFull, formatDateShort } from '../../utils/dateUtils';
import { formatNumber, formatMoney, stripMoneyFormat } from '../../utils/numberUtils';

type CurrencyOption = {
  id: number;
  name: string; // from your CurrencyListingResource: name = code
};

type CurrencyProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};


interface CurrencyRate {
  id: number,
  currency_id: number;
  code: string;
  name: string;
  rate_xe: number;
  rate_calc: number;
  rate: number;
  rate_exchange: number;
  rate_conversion: number;  
  active: boolean;
  trend: number,
  markup_type : boolean,
  markup_value : number,
  updated_at: string,
}


export function DailyCurrencyRate() {

  const [branches, setBranches] = useState([]);
  const [selectedBranchId, setSelectedBranchId] = useState(''); 
  const [selectedBranchName, setSelectedBranchName] = useState(''); 

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isCalendarOpen, setCalendarOpen] = useState(false);

  const [dialogStatus, setDialogStatus] = useState(false);
  const [dialogSyncRateStatus, setDialogSyncRateStatus] = useState(false);
  
  // const [date, setDate] = useState<Date>(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [currencyData, setCurrencyData] = useState<CurrencyRate[]>([]);
  const [previousCurrencyData, setPreviousCurrencyData] = useState<CurrencyRate[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSyncingAll, setIsSyncingAll] = useState(false);

  const [currencies, setCurrencies] = useState<CurrencyOption[]>([]);
  const [loadingCurrencies, setLoadingCurrencies] = useState<boolean>(false);
  const [selectedCurrencyIds, setSelectedCurrencyIds] = useState<number[]>([]);
  const [rateMargin, setRateMargin] = useState<number>(0);
  const [lastSyncTime, setLastSyncTime] = useState('Not available');

  const { state } = useGlobal();
  const userPermissions = getPermissionByModule(state?.user?.permissions, 'daily_currency_rate');
  
  useEffect(() => {
      const fetchData = async () => {
          try {
            const responseBranches = await apiService.get('/branches-listing');  
            setBranches(responseBranches.data);  
            
            if (responseBranches.data.length > 0) {
              setSelectedBranchId(responseBranches.data[0].id);
              setSelectedBranchName(responseBranches.data[0].name);
            }

            await fetchSyncTime(); 

            const responseRateMargin = await rateService.getRateMargin(); 
            setRateMargin(responseRateMargin.data.value);
          
          } catch (error) {
            console.error('Error fetching branches:', error);
          }
      };

      fetchData();

  }, []);  
  

  const handleBranchChange = (value: string) => {
    setSelectedBranchId(value);

    const branch = branches.find(branch => branch.id === value);
    setSelectedBranchName(branch ? branch.name : '');  
  };
 
 
  const fetchCurrencyRates = async (selectedBranchId, selectedDate) => {
    if (!selectedBranchId) return;

    try {
      let response;
      const today = new Date();
      const isToday = selectedDate.toLocaleDateString('en-SG') === today.toLocaleDateString('en-SG');

      if (isToday){
        response = await rateService.getAll({branch_id: selectedBranchId});
        // setCurrencyData(response.data); 
        setCurrencyData(response.data?.data ?? []);
      }else{
        response = await rateService.getHistory({branch_id: selectedBranchId, date : formatDateShort(selectedDate) });
        //setCurrencyData(response.data); 
        setCurrencyData(response.data?.data ?? []);
      }

      /* This part is for Trend, get previous day history */
      const previousDate = new Date(selectedDate);
      previousDate.setDate(previousDate.getDate() - 1);

      const previousResponse = await rateService.getHistory({
        branch_id: selectedBranchId,
        date: formatDateShort(previousDate),
      });
      setPreviousCurrencyData(previousResponse.data);

      const updatedCurrencyData = response.data.map((currency: any) => {
        const previousCurrency = previousResponse.data.find((prev: any) => prev.code === currency.code);
        const previousRate = previousCurrency ? previousCurrency.rate : 0; 
        const trend = calculateTrend(currency.rate, previousRate); 
        return { ...currency, trend }; 
      });      
      
      setCurrencyData(updatedCurrencyData);

    } catch (error) {
      console.error('Error fetching currency rates:', error);
    }
  };


  // useEffect(() => {
  //   const updatedCurrencyData = currencyData.map((currency: any) => {
  //     const baseRate = calculateBaseRate(
  //       Number(currency.rate_xe),
  //       Number(currency.markup_value),
  //       Boolean(currency.markup_type)
  //     );

  //     const displayRate = calculateDisplayRate(baseRate);
  //     const derivedRates = calculateExchangeAndConversionFromDisplayRate(
  //       Number(currency.rate_xe),
  //       Number(displayRate)
  //     );

  //     return {
  //       ...currency,
  //       rate_calc: baseRate,
  //       rate: displayRate,
  //       rate_exchange: derivedRates.rate_exchange,
  //       rate_conversion: derivedRates.rate_conversion,
  //     };
  //   });

  //   if (JSON.stringify(currencyData) !== JSON.stringify(updatedCurrencyData)) {
  //     setCurrencyData(updatedCurrencyData);
  //   }
  // }, [currencyData]);


  const calculateTrend = (currentRate: number, previousRate: number): number => {
    if (isNaN(currentRate) || isNaN(previousRate) || previousRate === 0 || currentRate === 0) {
      return 0; // If either rate is invalid or zero, return 0% trend
    }

    const trend = ((currentRate - previousRate) / previousRate) * 100;
    return isNaN(trend) ? 0 : trend;
  };

  const getTrendIndicator = (trend: number) => {
    // if (trend === 0) return null;
    const color = trend >= 0 ? 'text-green-600' : 'text-red-600';
    const arrow = trend === 0 ? '' : (trend > 0 ? '↑' : '↓');
    return (
      <span className={`text-xs ${color} flex items-center gap-1`}>
        {arrow} {Math.abs(trend).toFixed(2)}%
      </span>
    );
  };


  const fetchCurrencyListing = async () => {
    try {
      setLoadingCurrencies(true);
      const res = await apiService.get('/currency-listing');

      console.log('currency-listing response:', res.data);

      const list = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);

      setCurrencies(list);
    } catch (error) {
      console.error('Error fetching currency listing:', error);
      setCurrencies([]);
    } finally {
      setLoadingCurrencies(false);
    }
  };

  const toggleCurrency = (id: number, checked: boolean) => {
    setSelectedCurrencyIds((prev) => {
      if (checked) return prev.includes(id) ? prev : [...prev, id];
      return prev.filter((x) => x !== id);
    });
  };

  const isAllSelected = currencies.length > 0 && selectedCurrencyIds.length === currencies.length;

  const handleSelectAllCurrencies = (checked: boolean) => {
    if (!checked) {
      setSelectedCurrencyIds([]);
      return;
    }
    setSelectedCurrencyIds(currencies.map((c) => c.id));
  };  

  useEffect(() => {
    fetchCurrencyRates(selectedBranchId, selectedDate);
  }, [selectedBranchId, selectedDate]);  // Re-fetch data when selected branch changes

  useEffect(() => {
    if (dialogStatus) {
      fetchCurrencyListing();
    }
  }, [dialogStatus]);

  const handleDateChange = (newDate) => {
    if (newDate) {
      setSelectedDate(newDate); 
      setCalendarOpen(false);
    }
  };


  const handleAddCurrency = async () => {

    const activeIds = currencyData
      .filter((x: any) => x.active !== false) // or x.active === true if you have it
    .map((x: any) => Number(x.currency_id));

    setDialogStatus(true);
    setSelectedCurrencyIds(activeIds); // reset selection
    await fetchCurrencyListing();
  };

  const handleSaveCurrency = async () => {
    try {
      const payload = {
        currency_ids: selectedCurrencyIds, // [1,2,3]
      };

      await apiService.post('/currencyRates', payload);

      setDialogStatus(false);
      toast.success('Currencies status updated successfully!');
      // setSelectedCurrencyIds([]);

      // refresh table to show newly created rows
      await fetchCurrencyRates(selectedBranchId, selectedDate);
    } catch (error) {
      console.error(error);
    }
  };


  const handleSyncRates = () => { 
    setDialogSyncRateStatus(true);
  };



  const handleSaveRate = async () => {
    try{
      let isMarginExceeded = false;
      let exceededCurrenciesMessage = `Our margin threshold should be +/- ${rateMargin}%. These currencies exceeded:\n`; 

      const updatedCurrencies = currencyData.map(currency => {
        const calcRate = calculateRate(
          Number(currency.rate_xe),
          Number(currency.markup_value),
          Boolean(currency.markup_type),
          false
        );

        const derivedRates = calculateExchangeAndConversionFromDisplayRate(
          Number(currency.rate_xe),
          Number(currency.rate)
        );

        const displayCalcRate = getDisplayOrientedCalculatedRate(Number(calcRate));
        const margin = calculateMargin(Number(currency.rate), displayCalcRate);
        const marginPercent = displayCalcRate > 0 ? (Math.abs(margin) / displayCalcRate) * 100 : 0;

        if (marginPercent > rateMargin) {
          isMarginExceeded = true;
          exceededCurrenciesMessage += `${currency.code} margin is ${marginPercent.toFixed(2)}%\n`;
        }

        return {
          ...currency,
          rate_calc: parseFloat(Number(calcRate).toFixed(10)),
          rate_exchange: derivedRates.rate_exchange,
          rate_conversion: derivedRates.rate_conversion,
        };
      });
     
      
      if (isMarginExceeded) {
        alert(exceededCurrenciesMessage); 
        return; 
      }

      
      const updatedCurrenciesToSave  = updatedCurrencies.map(currency => ({
        id: currency.id,
        currency_id: currency.currency_id,
        markup_type: currency.markup_type,
        markup_value: currency.markup_value,
        rate_xe: currency.rate_xe,
        rate_calc: currency.rate_calc,
        rate: currency.rate,
        rate_exchange: currency.rate_exchange,
        rate_conversion: currency.rate_conversion,        
      }));

      const payload = {
        branch_id: selectedBranchId,  // Include the branch ID
        currencies: updatedCurrenciesToSave, // Include the updated currencies
      };

      const response = await rateService.update(selectedBranchId, payload);

      await fetchCurrencyRates(selectedBranchId, selectedDate);
      toast.success('Rates updated successfully!');
      
    } catch (error){
      console.error('Error saving currency rates:', error);
      alert('An error occurred while saving the rates.');      
    }
  };

  const safeLower = (v: any) => (v ?? '').toString().toLowerCase();

  const filteredData = currencyData.filter((item: any) =>
    safeLower(item.code).includes(searchTerm.toLowerCase()) ||
    safeLower(item.name).includes(searchTerm.toLowerCase())
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'F7') {
        e.preventDefault();
        handleSaveRate();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Close action
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currencyData]);


  const handleRateChange = (
    id: number,
    field: 'rate_xe' | 'rate_calc' | 'rate' | 'markup_value' | 'markup_type',
    value: number | boolean
  ) => {
    setCurrencyData(prev =>
      prev.map(item => {
        if (item.id !== id) return item;

        const updatedItem: any = { ...item, [field]: value };

        if (field === 'markup_value' || field === 'markup_type') {
          updatedItem.rate_calc = calculateRate(
            Number(updatedItem.rate_xe),
            Number(updatedItem.markup_value),
            Boolean(updatedItem.markup_type),
            false
          );

          updatedItem.rate = calculateRate(
            Number(updatedItem.rate_xe),
            Number(updatedItem.markup_value),
            Boolean(updatedItem.markup_type),
            true
          );

          const derivedRates = calculateExchangeAndConversionFromDisplayRate(
            Number(updatedItem.rate_xe),
            Number(updatedItem.rate)
          );

          updatedItem.rate_exchange = derivedRates.rate_exchange;
          updatedItem.rate_conversion = derivedRates.rate_conversion;
        }

        if (field === 'rate') {
          const derivedRates = calculateExchangeAndConversionFromDisplayRate(
            Number(updatedItem.rate_xe),
            Number(updatedItem.rate)
          );

          updatedItem.rate_exchange = derivedRates.rate_exchange;
          updatedItem.rate_conversion = derivedRates.rate_conversion;
        }

        return updatedItem;
      })
    );
  };


  const calculateRate = (xeRate: number, markupValue: number, markupType: boolean, display: boolean) => {
    let calc_rate;
    
    // Calculate rate_calc based on markup_type
    if (markupType) {
      calc_rate = xeRate - (xeRate * markupValue / 100); // Percentage markup
    } else {
      calc_rate = xeRate - markupValue; // Flat value markup
    }

    // If it's for Display Rate, convert if below 1
    if (display && calc_rate < 1) {
      calc_rate = 1 / calc_rate;
    }

    //return calc_rate;
    return parseFloat(calc_rate.toFixed(10));
  };



  const getDisplayOrientedCalculatedRate = (rateCalc: number) => {
    if (!rateCalc || isNaN(rateCalc) || rateCalc <= 0) return 0;
    return rateCalc < 1 ? parseFloat((1 / rateCalc).toFixed(10)) : rateCalc;
  };

  const calculateMargin = (display: number, calculated: number) => {
    if (isNaN(display) || isNaN(calculated)) return 0;
    return (display - calculated);
  };

  const calculateMarginPercent = (display: number, calculated: number) => {
    if (calculated === 0) return 0;
    return ((display - calculated) / calculated) * 100;
  };

  const formatMargin = (value: number) => {
    return value >= 0 ? `+${value.toFixed(8)}` : value.toFixed(8);
  };


  const fetchSyncTime = async () => {
    try {
      const response = await rateService.getSyncTime(); // Fetch sync time from the API
      setLastSyncTime(formatDateFull(response.data.value) || 'Not available');
    } catch (error) {
      console.error('Error fetching sync time:', error);
      setLastSyncTime('Not available');
    }
  };


  const confirmSyncRate = async () => {

    setIsSyncing(true);
    try{
      await rateService.syncCurrencyRates({
        // branch_id: selectedBranchId,
      });      

      toast.success('Rates synced successfully'); 

      await fetchCurrencyRates(selectedBranchId, selectedDate);
      fetchSyncTime();

    }catch(e){
      const message = e?.response?.data?.message || e?.message || 'Failed sync with XE API';
    }finally{
      setIsSyncing(false);
      setDialogSyncRateStatus(false);
    }
  }  

  const calculateExchangeAndConversionFromDisplayRate = (
    xeRate: number,
    displayRate: number
  ) => {
    const safeXeRate = Number(xeRate);
    const safeDisplayRate = Number(displayRate);

    if (!safeDisplayRate || isNaN(safeDisplayRate) || safeDisplayRate <= 0) {
      return {
        rate_exchange: 0,
        rate_conversion: 0,
      };
    }

    // USD-style / reversed display currencies
    if (safeXeRate < 1) {
      return {
        rate_exchange: parseFloat(safeDisplayRate.toFixed(10)),
        rate_conversion: parseFloat((1 / safeDisplayRate).toFixed(10)),
      };
    }

    // Normal currencies
    return {
      rate_exchange: parseFloat((1 / safeDisplayRate).toFixed(10)),
      rate_conversion: parseFloat(safeDisplayRate.toFixed(10)),
    };
  };


  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-1">Daily Currency Rate</h1>
            <p className="text-muted-foreground">
              Manage and update exchange rates for all supported currencies
            </p>
          </div>
          {/* <Button
            onClick={handleSyncAllRates}
            disabled={isSyncing}
            className="gap-2 bg-[#2563EB] hover:bg-[#1E40AF] shadow-md hover:shadow-lg transition-all duration-200"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncingAll ? 'Syncing...' : 'Sync Rates'}
          </Button> */}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

        {/* Filter Panel */}
        <Card className="shadow-lg rounded-2xl border-0 mb-6">
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {/* Location Code */}
              <div className="space-y-2">
                <Label htmlFor="location" className="text-xs text-muted-foreground">
                  Location Code
                </Label>
                <Select value={selectedBranchId} onValueChange={handleBranchChange}>
                  <SelectTrigger id="location" className="h-11">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {branches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>
                        {branch.location_code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location Name (Read-only) */}
              <div className="space-y-2">
                <Label htmlFor="locationName" className="text-xs text-muted-foreground">
                  Location Name
                </Label>
                <Input
                  id="locationName"
                  value={selectedBranchName}
                  readOnly
                  className="h-11 bg-gray-50"
                />
              </div>

              {/* Date Picker */}
              <div className="space-y-2">
                <Label htmlFor="date" className="text-xs text-muted-foreground">
                  Date
                </Label>
                <Popover open={isCalendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full h-11 justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? selectedDate.toLocaleDateString('en-SG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      }) : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Search Currency */}
              <div className="space-y-2">
                <Label htmlFor="search" className="text-xs text-muted-foreground">
                  Search Currency
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="search"
                    placeholder="Search code or name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-11"
                  />
                </div>
              </div>

               {/* Add Currency */}       
              <div className="space-y-2 text-right">
                <div className="flex gap-4 mt-6">
              <PermissionView permission="create" permissions={userPermissions}>
                <Label htmlFor="search" className="text-xs text-muted-foreground">&nbsp;</Label>
                  <Button  className="bg-primary hover:bg-primary-600 gap-2"
                    onClick={handleAddCurrency}>
                    <Plus className="h-4 w-4" />
                    Manage Currency
                  </Button>

                <Button
                  onClick={handleSyncRates}
                  disabled={isSyncing}
                  className="gap-2 bg-[#2563EB] hover:bg-[#1E40AF] shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                  {isSyncing ? 'Syncing...' : 'Sync Rates'}
                </Button>

              </PermissionView>
                </div>
              
              </div>

            </div>
          </div>
        </Card>

        {/* Data Table */}
        <Card className="shadow-lg rounded-2xl border-0 mb-24">
          <div className="overflow-hidden">
            {/* <div className="overflow-x-auto max-h-[600px]"> */}
            <div>
              <table className="w-full">
                <thead className="sticky top-0 bg-gradient-to-r from-[#0077B6] to-[#1E88E5] text-white z-10">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm">
                      Currency Code
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      Currency Name
                    </th>
                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        XE Rate
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Rate from XE</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>

                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                      By Percent 
                        <TooltipProvider className="x-2">
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Checked means use percent, otherwise use point</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>                     
                        </div> 
                    </th>

                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Markup Value
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>This value will be used for markup</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>

                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Calculated Rate
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>This value will be used for markup</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>

                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Margin
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Display Rate − Calculated Rate</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </th>

                    <th className="px-6 py-4 text-left text-sm">
                      <div className="flex items-center gap-2">
                        Display Rate
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Rate to display</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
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
                              <p>Inverse Rate</p>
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
                              <p>Normal calculation rate</p>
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

                    <th className="px-6 py-4 text-left text-sm">
                      Updated at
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

                      {/* XE RATE */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.rate_xe, 10)}                          
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-right" 
                          readOnly
                        />
                      </td>

                      {/* Markup Type */}
                      <td className="px-6 py-4">
                        <Checkbox
                          checked={Boolean(currency.markup_type)}
                          onCheckedChange={(checked) => handleRateChange(currency.id, 'markup_type', checked)}
                        />                      
                      </td>

                      {/* Markup Value */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.markup_value, 4)}
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-right pr-8 px-3 py-1"
                          onChange={(e) => handleRateChange(currency.id, 'markup_value', stripMoneyFormat(e.target.value))}                       
                        />
                      </td>

                      {/* Calculated Rate */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.rate_calc === Infinity ? 0 : currency.rate_calc, 10)}
                          readOnly
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-right"
                        />
                      </td>

                      {/* Margin */}
                      <td className="px-6 py-4 text-right">
                        {(() => {
                          const margin = calculateMargin(
                            Number(currency.rate),
                            getDisplayOrientedCalculatedRate(Number(currency.rate_calc))
                          );

                        const color =
                          margin === Infinity || margin === -Infinity
                            ? 'text-green-600'  // Apply green for Infinity or -Infinity
                            : margin >= 0
                            ? 'text-green-600'
                            : 'text-red-600';

                          return (
                            <span className={`text-sm font-medium ${color}`}>
                              {/* {formatMargin(margin)} */}
                              {margin === Infinity || margin === -Infinity ? '0.00000000' : formatMargin(margin)}
                            </span>
                          );
                        })()}
                      </td>

                      {/* Display Rate */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.rate, 10)}
                          className="max-w-[150px] h-9 border-gray-300 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-right"
                          onChange={(e) => {
                            handleRateChange(
                              currency.id,
                              'rate',
                              stripMoneyFormat(e.target.value)
                            );
                          }}
                        />
                      </td>

                      {/* Exchange Rate */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.rate_exchange, 10)}
                          readOnly
                          className="max-w-[150px] h-9 border-gray-300 bg-gray-50 text-right"
                        />
                      </td>

                      {/* Conversion Rate */}
                      <td className="px-6 py-4">
                        <Input
                          type="text"
                          inputMode="decimal"
                          value={formatMoney(currency.rate_conversion, 10)}
                          readOnly
                          className="max-w-[150px] h-9 border-gray-300 bg-gray-50 text-right"
                        />
                      </td>

                      {/* Trend Rate */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                        {getTrendIndicator(currency.trend)}
                        {currency.trend !== 0 && (
                          <TrendingUp
                            className={`w-3 h-3 ${currency.trend > 0 ? 'text-green-600' : 'text-red-600 rotate-180'}`}
                          />
                        )}
                      </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                          {currency.active ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}
                      </td>

                      {/* Updated at */}
                      <td className="px-6 py-4">
                        <Label>{ formatDateFull(currency.updated_at)}</Label>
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
                  Last Sync Time: <span className="text-sidebar-foreground">{lastSyncTime}</span>
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Fixed Action Buttons */}
        <div className="fixed bottom-8 right-8 flex gap-3 z-20">
          {/* <Button
            variant="outline"
            onClick={handleClear}
            className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
          >
            <Eraser className="w-4 h-4" />
            Clear (F3)
          </Button>
          <Button
            variant="outline"
            className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
          >
            <X className="w-4 h-4" />
            Close (Esc)
          </Button> */}
          <Button
            onClick={handleSaveRate}
            className="gap-2 bg-gradient-to-r from-[#0077B6] to-[#2563EB] hover:from-[#005A8C] hover:to-[#1E40AF] shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            Save (F7)
          </Button>
        </div>

        {/* Add/Edit Currency */}
        <Dialog open={dialogStatus} onOpenChange={setDialogStatus}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Add Currency
              </DialogTitle> 
            </DialogHeader>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Select Currencies</div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSelectAllCurrencies(true)}
                    disabled={loadingCurrencies || currencies.length === 0}
                  >
                    Select All
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSelectAllCurrencies(false)}
                    disabled={loadingCurrencies || selectedCurrencyIds.length === 0}
                  >
                    Clear All
                  </Button>
                </div>
              </div>

              <div className="rounded-md border overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/40">
                    <tr>
                      <th className="px-4 py-2 text-left w-[60px]">
                        <Checkbox
                          checked={isAllSelected}
                          onCheckedChange={(v) => handleSelectAllCurrencies(Boolean(v))}
                          disabled={loadingCurrencies || currencies.length === 0}
                        />
                      </th>
                      <th className="px-4 py-2 text-left">Currency</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {loadingCurrencies ? (
                      <tr>
                        <td className="px-4 py-3" colSpan={2}>Loading currencies...</td>
                      </tr>
                    ) : currencies.length === 0 ? (
                      <tr>
                        <td className="px-4 py-3" colSpan={2}>No currencies found.</td>
                      </tr>
                    ) : (
                      currencies.map((c) => (
                        <tr key={c.id} className="hover:bg-muted/30">
                          <td className="px-4 py-3">
                            <Checkbox
                              checked={selectedCurrencyIds.includes(c.id)}
                              onCheckedChange={(v) => toggleCurrency(c.id, Boolean(v))}
                            />
                          </td>
                          <td className="px-4 py-3">{c.name}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="text-xs text-muted-foreground">
                Selected: {selectedCurrencyIds.length}
              </div>              
            </div>
            
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogStatus(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveCurrency}
                className="bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"> 
                Save            
              </Button>         
            </DialogFooter>

          </DialogContent>
        </Dialog>

        {/* Sync Rate Dialog */}
        <AlertDialog open={dialogSyncRateStatus} onOpenChange={setDialogSyncRateStatus}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Sync Rate</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want sync with XE Rate? This will also update Calculated Rate across branches.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmSyncRate} className="bg-[#1E88E5] hover:bg-[#1976D2]">
                Sync
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </div>
    </div>
  );
}