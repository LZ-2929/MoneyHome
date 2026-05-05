import React, { useState, useEffect } from 'react';

import Select2 from 'react-select';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

import { 
  LockKeyholeOpen,
  LockKeyhole,
  Trash2,
  Plus, 
  Download, 
  Search, 
  Save,
  DollarSign,
  Package,
  X as XIcon,
  FileText,
  ArrowLeft,
  Calendar as CalendarIcon,
  Info,
} from 'lucide-react';
import { Calendar } from '../ui/calendar';

import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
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

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { apiService } from '@/services/api';
import stockService from '@/services/stockService';

import { formatDateFull, formatDateShort } from '../../utils/dateUtils';
import { formatMoneyInput, formatNumber, formatMoney, stripMoneyFormat, formatRateInput } from '../../utils/numberUtils';
import { handleApiResponse } from '../../utils/apiResponse';

import Swal from 'sweetalert2';

import { useGlobal } from '@/hooks/useGlobal';
import { getPermissionByModule } from '@/lib/utils'
import { PermissionView } from '@/components/PermissionView'

type StatusCode = 0 | 1 | 2;
const STATUS_LABEL: Record<StatusCode, 'Pending' | 'Open' | 'Closed'> = {
  0: 'Pending',
  1: 'Open',
  2: 'Closed',
};
const STATUS_BADGE_CLASS: Record<'Pending' | 'Open' | 'Closed', string> = {
  Open: 'bg-green-100 text-green-700 border border-green-200 px-2 py-1 rounded text-xs',
  Pending: 'bg-yellow-100 text-yellow-700 border border-yellow-200 px-2 py-1 rounded text-xs',
  Closed: 'bg-gray-100 text-gray-700 border border-gray-200 px-2 py-1 rounded text-xs',
};

type StatusFilter = 'all' | StatusCode;

type StockEntry = {
  id: number;
  stock_code: string;
  agent_id: number;
  sell_curr: number;
  sell_amount: string;
  buy_curr: number;
  buy_amount: string;
  buy_rate: string;
  balance: string;
  status: number;
  created_at: string;
  buy_currency_code?: string;
  sell_currency_code?: string;
};


type CurrencyOption = {
  id: number;
  name: string; // from your CurrencyListingResource: name = code
};

type SellCurrencyOption = {
  id: number;
  name: string; // from your CurrencyListingResource: name = code
};

type FilterCurrencyOption = {
  id: number;
  name: string; // from your CurrencyListingResource: name = code
};

type FormData = {
	date: string; // yyyy-mm-dd
	agentId: string;
  agentCode: string;
	sellCurrency: string;
	buyCurrency: string;
	buyAmount: string;
	inputRate: string;
  rateExchange: string;
  rateConversion: string;  
	status: StatusCode;
};

//formatting rate 
const formatRateForLot = (rateConversion: number) => {
  if (!rateConversion || rateConversion <= 0) return '0';

  if (rateConversion < 1) {
    return rateConversion.toFixed(6); // keeps 0.xxxxxx
  }

  return String(Math.round(rateConversion));
};

// Generate Lot ID: Currency-agentId-Date-Sequence@Rate
const generateLotId = (buyCurrency: string, agentCode: string, date: string, sequence: number, rateConversion: number): string => {
  const safeAgentCode = agentCode.replace(/\s+/g, '').toUpperCase();
  const dateFormatted = date.replace(/-/g, '');
  const sequenceStr = String(sequence).padStart(2, '0');
  // const rateFormatted = Math.round(rate * 1000);
  const rateFormatted = formatRateForLot(rateConversion);
  return `${buyCurrency}-${safeAgentCode}-${dateFormatted}-${sequenceStr}@${rateFormatted}`;
};

export function CurrencyStock() {

  const [openEntryDialog, setOpenEntryDialog] = useState(false);

  // PAGING NEEDS //
  const [stockEntries, setStockEntries] = useState<StockEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);

  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  // END PAGING NEEDS //

  const [isAGSearchable, setAGIsSearchable] = useState(true);
  const [isAGLoading, setAGIsLoading] = useState(false);
  const [isAGClearable, setAGIsClearable] = useState(false);

  const [isCCSearchable, setCCIsSearchable] = useState(true);
  const [isCCClearable, setCCIsClearable] = useState(false);

  const [isSellCCSearchable, setSellCCIsSearchable] = useState(true);
  const [isSellCCClearable, setSellCCIsClearable] = useState(false);

  const [isFilterAGSearchable, setFilterAGIsSearchable] = useState(true);
  const [isFilterAGLoading, setFilterAGIsLoading] = useState(false);
  const [isFilterAGClearable, setFilterAGIsClearable] = useState(false);

  const [isFilterCCSearchable, setFilterCCIsSearchable] = useState(true);
  const [isFilterCCClearable, setFilterCCIsClearable] = useState(false);

  const [sellCurrencies, setSellCurrencies] = useState<SellCurrencyOption[]>([]);
  const [loadingSellCurrencies, setLoadingSellCurrencies] = useState<boolean>(false);

  const [currencies, setCurrencies] = useState<CurrencyOption[]>([]);
  const [loadingCurrencies, setLoadingCurrencies] = useState<boolean>(false);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isCalendarOpen, setCalendarOpen] = useState(false);
  
  const { state } = useGlobal();
  const stockPermissions = getPermissionByModule(state?.user?.permissions, 'currency_stock');

  const [activeView, setActiveView] = useState<'listing' | 'entry'>('listing');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<StatusFilter>('all');
  const [filterCurrency, setFilterCurrency] = useState<string>('all');
  const [filterAgent, setFilterAgent] = useState<string>('all');
  const [filterCurrencies, setFilterCurrencies] = useState<FilterCurrencyOption[]>([]);

  const [totalStockValue, setTotalStockValue] = useState(0);
  const [baseCurrency, setBaseCurrency] = useState<string>('SGD');

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStock, setSelectedStock] = useState<StockEntry | null>(null);
  const [dialogStatus, setDialogStatus] = useState<StatusCode>(1);

  const [openAlert, setOpenAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');  

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteStock, setDeleteStock] = useState<StockEntry | null>(null);  

  const currencyOptions = currencies.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const sellCurrencyOptions = sellCurrencies.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const filterCurrencyOptions = [
    { value: 'all', label: 'All Currencies' },
    ...filterCurrencies.map((c) => ({ value: c.id, label: c.name })),
  ];

  
  //FOR FIRST LOAD OF DATA
  useEffect(() => {
    fetchCurrencyListing();

    setFilterAGIsClearable(true);
    setFilterCCIsClearable(true);

  }, []);

  useEffect(() => {
    if (activeView !== 'listing') return;
    fetchStock();
    fetchStockSummary();
  }, [
    activeView,
    currentPage,
    itemsPerPage,
    searchTerm,
    filterStatus,
    filterCurrency,
    filterAgent
  ]);


  const currencyMap = React.useMemo(() => {
    const m = new Map<number, string>();
    currencies.forEach((c) => m.set(c.id, c.name));
    return m;
  }, [currencies]);  


  const fetchStockSummary = async () => {
    try {
      const res = await apiService.get('/stocks/summary-open', {
        params: {
          agent: filterAgent,
          currency: filterCurrency === 'all' ? '' : filterCurrency,
        },
      });

      setBaseCurrency(res.data.base_currency);
      setTotalStockValue(res.data.total_stock);

    } catch (err) {
      console.error(err);
    }
  };


  const fetchCurrencyListing = async () => {
    try {
      setLoadingCurrencies(true);
      setLoadingSellCurrencies(true);

      // setLoadingFilterCurrencies(true);
      const res = await apiService.get('/currency-listing-all');
      const list = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);

      setCurrencies(list);
      setFilterCurrencies(list);
      setSellCurrencies(list);

    } catch (error) {
      console.error('Error fetching currency listing:', error);
      setCurrencies([]);
      setSellCurrencies([]);
    } finally {
      setLoadingCurrencies(false);
      setLoadingSellCurrencies(false);
    }
  };  

  const initialFormData = {
    agentId: '',
    agentCode: '',
    sellCurrency: '',
    buyCurrency: '',
    buyAmount: '',
    inputRate: '',
    rateExchange: '',
    rateConversion: '', 
    date: new Date().toISOString().split('T')[0],
    status: 0,
  };

  const resetEntryForm = () => {
    setFormData(initialFormData);
  };

  const handleDateChange = (newDate: Date | undefined) => {
    if (!newDate) return;

    setSelectedDate(newDate); 
    setCalendarOpen(false);

    const formatted = newDate.toISOString().split('T')[0];

    setFormData(prev => ({
      ...prev,
      date: formatted
    }));
  };


  // Form state
  const [formData, setFormData] = useState<FormData>({
    date: new Date().toISOString().split('T')[0],
    agentId: '',
    agentCode: '',
    sellCurrency: '',
    buyCurrency: '',
    buyAmount: '',
    inputRate: '',
    rateExchange: '',
    rateConversion: '',
    status: 1 as 0 | 1 | 2, // 0 = Pending, 1 = Open, 2 = Closed
  });

  const [agentOptions, setAgentOptions] = useState<{ value: string, label: string }[]>([]);
  const [loadingAgents, setLoadingAgents] = useState(false);
  const agentLabel = agentOptions.find(opt => String(opt.value) === formData.agentId)?.label ?? formData.agentId;

  const fetchAgents = async () => {
    try {
      setLoadingAgents(true);
      const res = await apiService.get('/agents');
      const list = res.data?.data ?? [];
            
      const mapped = list.map((a: any) => ({
        value: String(a.value),
        label: a.code,
        code: a.code,
        name: a.label,
      }));

      setAgentOptions(mapped);
      //setAgentOptions(list);
    } catch (error) {
      console.error('Error fetching agents:', error);
      setAgentOptions([]);
    } finally {
      setLoadingAgents(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);


  const fetchStock = async () => {
    setIsLoading(true);
    try {

      const res = await apiService.get('/stocks', {
        params: {
          page: currentPage,          
          itemsPerPage,
          search: searchTerm.trim(),
          status: filterStatus === 'all' ? '' : filterStatus,
          currency: filterCurrency === 'all' ? '' : filterCurrency,
          agent: filterAgent === 'all' ? '' : filterAgent,
        },
      });

      // const data = res.data?.stock?.data ?? [];
      // const total = res.data?.stock?.total ?? 0;
      // const lastPage = res.data?.stock?.last_page ?? 1;
      const data = res.data?.data ?? [];
      const total = res.data?.meta?.total ?? 0;
      const lastPage = res.data?.meta?.last_page ?? 1;

      setStockEntries(data);
      setTotalRecords(total);
      setTotalPages(lastPage);
                    
    } catch (error) {
      console.error(error);
      toast.error('Failed to load stock listing');
    } finally {
      setIsLoading(false);
    }
  };


  // const totalStockValue = stockEntries
  //   .filter(e => e.status === 1)
  //   .reduce((sum, entry) => sum + (entry.balance * entry.buy_rate), 0);
  
  // const openLotsCount = stockEntries.filter(e => e.status === 1).length;
  // const pendingLotsCount = stockEntries.filter(e => e.status === 0).length;
  // const totalCurrencies = new Set(stockEntries.map(e => e.buy_curr)).size;

  const handleInputChange = <K extends keyof FormData>(field: K, value: FormData[K] | string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (field === 'status'
        ? (Number(value) as StatusCode)
        : (value as FormData[K])),
    }));
  };


  const handleDecimalInput = (value: string, maxDecimal = 8) => {
    let clean = value.replace(/[^\d.]/g, '');

    const parts = clean.split('.');

    if (parts.length > 2) {
      clean = parts[0] + '.' + parts.slice(1).join('');
    }

    const finalParts = clean.split('.');

    if (finalParts[1] !== undefined) {
      clean = finalParts[0] + '.' + finalParts[1].slice(0, maxDecimal);
    }

    return clean;
  };



  //These part to show correct Currency Code after Caulcation in New Entry
  const sellCurrencyCode = React.useMemo(() => {
    const id = Number(formData.sellCurrency);
    return currencyMap.get(id) ?? '';
  }, [currencyMap, formData.sellCurrency]);

  const buyCurrencyCode = React.useMemo(() => {
    const id = Number(formData.buyCurrency);
    return currencyMap.get(id) ?? '';
  }, [currencyMap, formData.buyCurrency]);


  // Validate and save new entry
  const handleSaveEntry = async () => {
    // Validation
    const missing = [];

    if (!formData.agentId) missing.push('Source');
    if (!formData.sellCurrency) missing.push('Sell Currency');
    if (!formData.buyCurrency) missing.push('Buy Currency');
    if (!formData.buyAmount) missing.push('Buy Amount');
    if (!formData.inputRate) missing.push('Buy Rate');
    if (!formData.date) missing.push('Purchase Date');

    if (missing.length > 0) {
      Swal.fire({
        title: 'Error',
        html: `Please fill in: ${missing.join(', ')}`,
        icon: 'error',
        stopKeydownPropagation: true,
        didOpen: () => {
          const container = document.querySelector('.swal2-container');
          container?.addEventListener('click', (e) => {
            e.stopPropagation();
          });
        },         
      });
      console.log('formData missing:', formData);
      return;
    }

    const buyAmount = parseFloat(formData.buyAmount);
    const inputRate = parseFloat(formData.inputRate);

    if (isNaN(buyAmount) || buyAmount <= 0) {
      toast.error('Please enter a valid buy amount');
      return;
    }

    if (isNaN(inputRate) || inputRate <= 0) {
      toast.error('Please enter a valid buy rate');
      return;
    }

    //const sellAmount = Math.round((buyAmount / inputRate) * 100) / 100;
    const rateExchange = Number(formData.rateExchange || 0);
    const sellAmount = Math.round((buyAmount * rateExchange) * 100) / 100;

    const payload = {
      agent_id: Number(formData.agentId),
      agent_code: formData.agentCode,
      sell_currency_id: Number(formData.sellCurrency), 
      sell_amount: sellAmount,
      sell_rate: 1,
      buy_currency_id: Number(formData.buyCurrency),     
      buy_amount: buyAmount,
      buy_rate: inputRate,
      rate_exchange: Number(formData.rateExchange),
      rate_conversion: Number(formData.rateConversion),      
      date: formData.date, // already yyyy-mm-dd
      status: Number(formData.status), 
    };    

    try {
      //console.log(payload);
      const res = await stockService.create(payload);
      
      toast.success("Stock entry created successfully!");

      // setActiveView('listing');
      setOpenEntryDialog(false);
      fetchStock();
      fetchStockSummary();

    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Failed to create stock entry';
      toast.error(msg);
      console.error(err);
    }
  };

  // Handle export to supplier
  const handleExportToSupplier = (entry: StockEntry) => {
    toast.success(`Exporting Lot ${entry.stock_code} to supplier...`);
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



  //PAGINATION HERE
  const startIndex = (currentPage - 1) * itemsPerPage;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(event.target.value));
    setCurrentPage(1);
  };

  const getVisiblePages = () => {
    const range = 2; // adjust to 2 or 3 based on your UI
    const start = Math.max(currentPage - range, 1);
    const end = Math.min(currentPage + range, totalPages);

    let pages: Array<number | '...'> = [];
    for (let i = start; i <= end; i++) pages.push(i);

    if (start > 1) pages = [1, '...', ...pages];
    if (end < totalPages) pages = [...pages, '...', totalPages];

    return pages;
  };  

  const openStatusDialog = (entry: StockEntry) => {
    setSelectedStock(entry);

    const status =
      entry.status === 'Open' ? 1 :
      entry.status === 'Pending' ? 0 :
      entry.status === 'Closed' ? 2 :
      Number(entry.status ?? 0);
      
    setDialogStatus((entry.status as StatusCode) ?? 0);
    setOpenDialog(true);
  };

  const confirmUpdateStockStatus = async () => {
    if (!selectedStock) return;

    try {
      const res = await apiService.patch(`/stocks/${selectedStock.id}`,{status: dialogStatus,});
      const message = res?.data?.message ?? 'Stock status updated successfully';

      const result = handleApiResponse(res);
      if (result.success) {
        setOpenDialog(false);
      }
      // /toast.success(message);

      setSelectedStock(null);
      fetchStockSummary();

      // refresh table
      fetchStock();

    } catch (err: any) {

      handleApiResponse(err, {
        onError: (message) => {
          setAlertMessage(message);
          setOpenAlert(true);
        }
      });
            
    } finally {
      // setIsLoading(false);
    }
  };

  //check if never used, can set back to PENDING
  const isUnusedStock = (entry: StockEntry) => Number(entry.buy_amount) === Number(entry.balance);

  const openDeleteConfirm = (entry: StockEntry) => {
    setDeleteStock(entry);
    setOpenDeleteDialog(true);
  };
    
  const confirmDeleteStock = async () => {
    if (!deleteStock) return;

    try {
      const res = await apiService.delete(`/stocks/${deleteStock.id}`);
      const message = res?.data?.message ?? 'Deleted successfully';

      // Success toast only (as you want)
      toast.success(message);

      setOpenDeleteDialog(false);
      setDeleteStock(null);

      // refresh
      fetchStock();
      fetchStockSummary();

    } catch (err: any) {
      // Error goes to AlertBox
      handleApiResponse(err, {
        onError: (message) => {
          setAlertMessage(message);
          setOpenAlert(true);
        },
      });
    }
  };


  const handleExport = async (type: 'pdf' | 'csv') => {

    try {
      const response = await stockService.export();

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "stocks.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();

    } catch (error) {
      console.error(error);
    }
  };


  const recalcRates = (sellCurrencyId: string, buyCurrencyId: string, inputRate: string) => {
    const rate = Number(inputRate);

    if (!sellCurrencyId || !buyCurrencyId || !rate || rate <= 0) {
      return {
        rateExchange: '',
        rateConversion: '',
      };
    }

    const sellCode = currencyMap.get(Number(sellCurrencyId));
    const buyCode = currencyMap.get(Number(buyCurrencyId));

    // SGD -> USD / USD has stronger value, user likely enters exchange rate like 1.275
    if (sellCode === baseCurrency && buyCode === 'USD') {
      return {
        rateExchange: String(rate),
        rateConversion: String(1 / rate),
      };
    }

    // SGD -> IDR/MYR/HKD, user enters conversion like 13200 / 3.4 / 6
    if (sellCode === baseCurrency && buyCode !== baseCurrency) {
      return rate > 1
        ? { rateExchange: String(1 / rate), rateConversion: String(rate) }
        : { rateExchange: String(rate), rateConversion: String(1 / rate) };
    }

    if (rate > 1) {
      return {
        rateExchange: String(1 / rate),
        rateConversion: String(rate),
      };
    }

    return {
      rateExchange: String(rate),
      rateConversion: String(1 / rate),
    };
  };

  const updateRateForm = (field: keyof FormData, value: string) => {
    setFormData(prev => {
      const updated = {
        ...prev,
        [field]: value,
      };

      const rates = recalcRates(
        updated.sellCurrency,
        updated.buyCurrency,
        updated.inputRate
      );

      return {
        ...updated,
        ...rates,
      };
    });
  };

  const showDerivedRates =
    formData.sellCurrency &&
    formData.buyCurrency &&
    formData.buyAmount &&
    formData.inputRate;
      
  // Listing View
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-1 text-2xl font-semibold">Currency Stock</h1>
            <p className="text-muted-foreground">Manage manual currency stock purchases and inventory</p>
          </div>


          <div>
          <Button
            variant="secondary"
            onClick={() => handleExport('csv')}
            className="mr-2 shadow-lg hover:shadow-md transition-all duration-200">
            <Download className="w-4 h-4 mr-0" />
            Excel
          </Button>

          <PermissionView permission="create" permissions={stockPermissions}>
          <Button 
            onClick={() => {
              resetEntryForm();
              setOpenEntryDialog(true);
              //setActiveView('entry');
            }}
            className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:text-white hover:shadow-md transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            New Purchase Entry
          </Button>
          </PermissionView>
          </div>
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
              <p className="text-sm text-muted-foreground mb-1">Total Stock Value (Estimation)</p>
              <p className="text-xl font-semibold text-foreground">{baseCurrency} {formatNumber(totalStockValue, 2)}</p>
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

          {/* Agent Filter */}
          <div>
            <Label htmlFor="currency-filter">Source</Label>
            <Select2
              className="mt-2 w-full"
              classNamePrefix="select"
              isLoading={isFilterAGLoading}
              isClearable={isFilterAGClearable}
              isSearchable={isFilterAGSearchable}
              name="filterAgent"
              options={[{ value: 'all', label: 'All Sources' }, ...agentOptions]}
              value={
                ([{ value: 'all', label: 'All Sources' }, ...agentOptions]).find(
                  (opt) => String(opt.value) === String(filterAgent)
                ) || null
              }              
              onChange={(selected) => {
                const value = selected ? String(selected.value) : 'all';
                setFilterAgent(value);
                setCurrentPage(1);
              }}
              placeholder="Select Source"                
            />
          </div>

          {/* Currency Filter */}
          <div>
            <Label htmlFor="currency-filter">Currency</Label>

            <Select2
              className="mt-2 w-full"
              classNamePrefix="select"
              // isLoading={loadingFilterCurrencies}
              isClearable={isFilterCCClearable}
              isSearchable={isFilterCCSearchable}
              options={filterCurrencyOptions}
              value={
                filterCurrencyOptions.find(
                  (opt) => String(opt.value) === String(filterCurrency)
                ) || null
              }
              onChange={(selected) => {
                const value = selected ? String(selected.value) : 'all';
                setFilterCurrency(value);
                setCurrentPage(1); // reset paging
              }}
              placeholder="Select Currency"
            />  
            
          </div>
              
          {/* Status Filter */}
          <div>
            <Label htmlFor="status-filter">Status</Label>
            {/* <Select value={filterStatus} onValueChange={(val: any) => setFilterStatus(val)}> */}
              <Select
                value={filterStatus === 'all' ? 'all' : String(filterStatus)}
                onValueChange={(val) =>
                  setFilterStatus(val === 'all' ? 'all' : (Number(val) as StatusCode))
                }
              >
              <SelectTrigger id="status-filter" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="0">Pending</SelectItem>
                <SelectItem value="1">Open</SelectItem>
                <SelectItem value="2">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
                <th className="p-3 border-b text-left">Sell Currency</th>
                <th className="p-3 border-b text-right">Sell Amount</th>
                <th className="p-3 border-b text-left">Buy Currency</th>
                <th className="p-3 border-b text-right">Buy Amount</th>
                <th className="p-3 border-b text-right">
                    <div className='flex'>
                    Buy Rate&nbsp;
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="w-4 h-4" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Input By</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>                  
                    </div>
                </th>
                <th className="p-3 border-b text-right">Rate Exchange</th>
                <th className="p-3 border-b text-right">Rate Conversion</th>
                <th className="p-3 border-b text-right">Purchased Date</th>
                <th className="p-3 border-b text-right">Created Date</th>
                <th className="p-3 border-b text-right">Remaining Balance</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b" style={{ 'width' : '90px' }}></th>
              </tr>
            </thead>

            <tbody>
              {stockEntries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-8 text-muted-foreground">
                    No stock entries found
                  </td>
                </tr>
              ) : (
                stockEntries.map((entry, index) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="p-3 text-center border-b">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td className="p-3 border-b">
                      <span className="font-mono text-xs">{entry.stock_code.replace(`-${entry.agent_id}-`,`-${entry.agent_name}-`)}</span>
                    </td>
                    <td className="p-3 border-b">{entry.agent_code}</td>
                    <td className="p-3 border-b">
                      <span className="bg-green-50 text-green-700 border border-blue-200 px-2 py-1 rounded text-xs">
                        {entry.sell_currency_code}
                      </span>
                    </td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.sell_amount, 2)}</td>
                    <td className="p-3 border-b">
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded text-xs">
                        {entry.buy_currency_code}
                      </span>
                    </td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.buy_amount, 2)}</td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.buy_rate, 10)}</td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.rate_exchange, 10)}</td>
                    <td className="p-3 text-right border-b">{formatNumber(entry.rate_conversion, 10)}</td>
                    <td className="p-3 text-right border-b">{formatDateShort(entry.purchased_date)}</td>
                    <td className="p-3 text-right border-b">{formatDateFull(entry.created_at)}</td>
                    <td className="p-3 text-right border-b">
                      <span
                        className={
                          Number(entry.balance) === 0
                            ? 'text-red-600'
                            : 'text-green-600'
                        }
                      >
                        {formatNumber(entry.balance, 2)}
                      </span>
                    </td>
                    <td className="p-3 text-center border-b">
                      <span
                        className={
                          entry.status === 1
                            ? 'bg-green-100 text-green-700 border border-green-200 px-2 py-1 rounded text-xs'
                            : entry.status === 0
                            ? 'bg-yellow-100 text-yellow-700 border border-yellow-200 px-2 py-1 rounded text-xs'
                            : 'bg-gray-100 text-gray-700 border border-gray-200 px-2 py-1 rounded text-xs'
                        }
                      >
                        {STATUS_LABEL[entry.status as StatusCode]}
                      </span>
                    </td>

                    <td className="p-3 text-right border-b">
                        <PermissionView permission="delete" permissions={stockPermissions}>
                          {entry.status === 0 && (
                              <Button
                                variant="ghost"
                                size="sm"      
                                onClick={() => openDeleteConfirm(entry)}                        
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>          
                          )}              
                        </PermissionView>

                        <PermissionView permission="edit" permissions={stockPermissions}>

                          {entry.status === 0 ? (

                              <Button
                                variant="ghost"
                                size="sm"      
                                onClick={() => openStatusDialog(entry)}                        
                                className="text-[#1E88E5] hover:text-[#1976D2] hover:bg-blue-50"
                              >
                                <LockKeyholeOpen className="h-4 w-4" />
                              </Button>

                          ) : (

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openStatusDialog(entry)}
                              className="text-[#1E88E5] hover:text-[#1976D2] hover:bg-blue-50"
                            >
                              <LockKeyhole className="h-4 w-4" />
                            </Button>
                                                      
                          )} 

                        </PermissionView>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer */}
      <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
        {/* Left Pagination */}
        {(() => {
          const from = totalRecords === 0 ? 0 : startIndex + 1;
          const to = totalRecords === 0 ? 0 : Math.min(startIndex + stockEntries.length, totalRecords);
          return <p>Showing {from} to {to} of {totalRecords} entries</p>;
        })()}

        {/* Center pagination */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="h-9 w-9 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 flex items-center justify-center"
            type="button"
          >
            ‹
          </button>

          {getVisiblePages().map((p, idx) => (
            <button
              key={idx}
              onClick={() => typeof p === 'number' && handlePageChange(p)}
              disabled={p === '...'}
              type="button"
              className={[
                'h-9 w-9 rounded-md flex items-center justify-center',
                p === currentPage ? 'bg-blue-600 text-white' : 'bg-muted hover:bg-muted/80',
                p === '...' ? 'cursor-default opacity-70' : '',
              ].join(' ')}
            >
              {p}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="h-9 w-9 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 flex items-center justify-center"
            type="button"
          >
            ›
          </button>
        </div>

        {/* Right Pagination */}
        <div className="flex items-center gap-2">
          <span>Items per page:</span>
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className="h-9 rounded-md border border-border bg-background px-3"
          >
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={200}>200</option>
          </select>
        </div>
      </div>

      {/* ===== DIALOG: Update Stock Status ===== */}
      <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Update Stock Status</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedStock ? (
                <>
                  You are about to update the status for lot{" "}
                  <span className="font-mono font-semibold">{selectedStock.stock_code}</span>.
                </>
              ) : (
                "Select a stock entry first."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          {/* Selection */}
          <div className="mt-4 space-y-2">
            <Label>Set Status</Label>

            <Select
              value={String(dialogStatus)}
              onValueChange={(val) => setDialogStatus(Number(val) as StatusCode)}
              disabled={!selectedStock}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="0">Pending</SelectItem>
                <SelectItem value="1">Open</SelectItem>
                {/* <SelectItem value="2">Closed</SelectItem> */}
              </SelectContent>
            </Select>

            {/* Optional helper text */}
            {selectedStock && dialogStatus === 2 && (
              <p className="text-xs text-muted-foreground">
                Closing will lock this lot from being used for future transactions.
              </p>
            )}
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setOpenDialog(false);
                setSelectedStock(null);
              }}
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              className="bg-blue-600 hover:bg-blue-700"
              onClick={confirmUpdateStockStatus}
              disabled={
                !selectedStock ||
                dialogStatus === (selectedStock.status as StatusCode)
              }
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={openAlert} onOpenChange={setOpenAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Error</AlertDialogTitle>
            <AlertDialogDescription>
              {alertMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <Button onClick={() => setOpenAlert(false)}>
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Stock Entry</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteStock ? (
                <>
                  Are you sure you want to delete lot{" "}
                  <span className="font-mono font-semibold">{deleteStock.stock_code}</span>?
                  <br />
                  This action cannot be undone.
                </>
              ) : (
                "Select a stock entry first."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setOpenDeleteDialog(false);
                setDeleteStock(null);
              }}
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={confirmDeleteStock}
              className="bg-red-600 hover:bg-red-700 text-white"
              disabled={!deleteStock}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>


      <Dialog open={openEntryDialog} onOpenChange={setOpenEntryDialog}>
        <DialogContent className="max-w-[650px]"
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}            
        >
          <DialogHeader>
            <DialogTitle>New Stock Purchase Entry</DialogTitle>
            <DialogDescription>
              Record manual currency stock purchases
            </DialogDescription>
          </DialogHeader>


          {/* Create Stock fields */}
          <div>

            <table className="min-w-[800px] w-full text-sm">
              <tbody>
                <tr>
                  <td>
                    <Label htmlFor="date" style={{fontSize: "14px!important"}}>
                      Purchase Date <span className="text-red-500">*</span>
                    </Label>
                  </td>

                  <td>
                    <Popover open={isCalendarOpen} onOpenChange={setCalendarOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="mt-2 w-full h-9 justify-start text-left font-normal px-3 py-0 text-[12px]"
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
                  </td>
                </tr>

                <tr>
                  <td style={{ width: '150px'}}>
                    <Label htmlFor="agentId" style={{fontSize: "14px!important"}}>
                      Source <span className="text-red-500">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-4 h-4" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select the supplier or exchange source</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                                          
                    </Label>                   
                  </td>

                  <td>
                    <Select2
                      className="mt-2 w-full"
                      classNamePrefix="select"
                      isLoading={isAGLoading}
                      isClearable={isAGClearable}
                      isSearchable={isAGSearchable}
                      name="agentId"
                      options={agentOptions}
                      placeholder="Select Source"

                      value={
                        agentOptions.find(
                          (opt: any) => String(opt.value) === String(formData.agentId)
                        ) || null
                      }
                                                                
                      onChange={(selected: any) => {
                        setFormData(prev => ({
                          ...prev,
                          agentId: selected ? String(selected.value) : '',
                          agentCode: selected?.code || selected?.label || '',
                        }));
                      }}                   
                    />
                  </td>

                  <td>

                  </td>
                </tr>

                <tr>
                  <td>
                    <Label htmlFor="sellCurrency" style={{fontSize: "14px!important"}}>
                      Sell Currency <span className="text-red-500">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-4 h-4" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select the currency used to purchased</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>                    
                    </Label>
                  </td>

                  <td>
                    <Select2
                      className="mt-2 w-full"
                      classNamePrefix="select"
                      isLoading={loadingSellCurrencies}
                      isClearable={isSellCCClearable}
                      isSearchable={isSellCCSearchable}
                      options={sellCurrencyOptions}
                      value={
                        sellCurrencyOptions.find(
                          (opt) => opt.value === Number(formData.sellCurrency)
                        ) || null
                      }
                      onChange={(selected) =>
                        updateRateForm('sellCurrency', selected ? String(selected.value) : '')
                      }
                      placeholder="Select Selling Currency"
                    />                  
                  </td>
                </tr>

                <tr>
                  <td>
                    <Label htmlFor="currency_buy" style={{fontSize: "14px!important"}}>
                      Buy Currency <span className="text-red-500">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-4 h-4" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select the currency being purchased</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>                    
                    </Label>                  
                  </td>

                  <td>
                    <Select2
                      className="mt-2 w-full"
                      classNamePrefix="select"
                      isLoading={loadingCurrencies}
                      isClearable={isCCClearable}
                      isSearchable={isCCSearchable}
                      options={currencyOptions}
                      value={
                        currencyOptions.find(
                          (opt) => opt.value === Number(formData.buyCurrency)
                        ) || null
                      }
                      onChange={(selected) =>
                        updateRateForm('buyCurrency', selected ? String(selected.value) : '')
                      }
                      placeholder="Select Buying Currency"
                    />   
                  </td>
                </tr>

                <tr>
                  <td>
                    <Label htmlFor="buyAmount" style={{fontSize: "14px!important"}}>
                      Buy Amount <span className="text-red-500">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-4 h-4" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Enter the total amount of foreign currency purchased</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider> 
                    </Label>

                  </td>

                  <td>
                    <Input 
                      id="buyAmount"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="e.g., 100000000"
                      value={formatMoney(formData.buyAmount)}
                      onChange={(e) => handleInputChange('buyAmount', handleDecimalInput(e.target.value))}
                      className="mt-2"
                      min="0"
                      step="0.01"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <Label htmlFor="inputRate" style={{fontSize: "14px!important"}}>
                      Buy Rate (SGD) <span className="text-red-500">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-4 h-4" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Enter the exchange rate at which the currency was purchased</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>                     
                    </Label>
                  </td>

                  <td>
                    <Input 
                      id="inputRate"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="e.g., 0.00007692"
                      value={formatRateInput(formData.inputRate)}
                      onChange={(e) => updateRateForm('inputRate', handleDecimalInput(e.target.value, 10))}
                      className="mt-2 "
                      min="0"
                      step="0.00000001"
                    />                  
                  </td>

                </tr>

                {showDerivedRates && (
                  <tr>
                    <td></td>
                    <td>
                      <div className="mt-2 rounded-lg border bg-gray-50 p-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rate Exchange</span>
                          <span className="font-semibold">
                            {formatNumber(formData.rateExchange || 0, 10)}
                          </span>
                        </div>

                        <div className="flex justify-between mt-1">
                          <span className="text-muted-foreground">Rate Conversion</span>
                          <span className="font-semibold">
                            {formatNumber(formData.rateConversion || 0, 10)}
                          </span>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}


                <tr>
                  <td>
                    <Label htmlFor="status" style={{fontSize: "14px!important"}}>
                      Status <span className="text-red-500">*</span>
                    </Label>
                  </td>
                  <td>
                    <Select value={String(formData.status)} onValueChange={(val) => handleInputChange('status', val)}>
                      <SelectTrigger id="status" className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Pending</SelectItem>
                        <SelectItem value="1">Open</SelectItem>
                        {/* <SelectItem value="2">Closed</SelectItem> */}
                      </SelectContent>
                    </Select>                 
                  </td>
                </tr>

                <tr>
                  <td colSpan={2}>
                    {/* Calculated Fields Display */}
                    {formData.buyAmount && formData.inputRate && (
                      <div className="mt-2 bg-gray-50 p-4 rounded-lg border border-gray-200">

                        <div className="space-y-3">
                          <div className="flex justify-between border-b pb-2">
                            <span className="text-md text-muted-foreground">Selling</span>
                            <span className="font-semibold text-right text-lg">
                              {sellCurrencyCode} {formatNumber(
                                Number(formData.buyAmount || 0) * Number(formData.rateExchange || 0),
                                2
                              )}
                            </span>
                          </div>

                          <div className="flex justify-between border-b pb-2">
                            <span className="text-md text-muted-foreground">Buying (Stock)</span>
                            <span className="font-semibold text-right text-lg">
                              {buyCurrencyCode} {formatNumber(parseFloat(formData.buyAmount || '0'), 2)}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-md text-muted-foreground">Lot ID (Preview)</span>
                            <span className="font-mono text-blue-600 text-right text-md">
                              {generateLotId(
                                buyCurrencyCode,
                                formData.agentCode,
                                formData.date,
                                1,
                                parseFloat(formData.rateConversion || '0')
                              )}
                            </span>
                          </div>
                        </div>                        
                        {/* <h3 className="text-sm text-muted-foreground mb-3">Calculated Values</h3> */}
                        {/*<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          
                           <div>
                            <p className="text-xs text-muted-foreground">Selling</p>
                            <p className="text-lg font-medium text-foreground">
                              {sellCurrencyCode} {formatNumber(
                                Number(formData.buyAmount || 0) * Number(formData.rateExchange || 0),
                                2
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Buying (Stock)</p>
                            <p className="text-lg font-medium text-foreground">
                              {buyCurrencyCode} {formatNumber(parseFloat(formData.buyAmount || '0'), 2)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Lot ID (Preview)</p>
                            <p className="text-sm font-mono text-blue-600">
                              {generateLotId(
                                buyCurrencyCode,
                                agentLabel,
                                formData.date,
                                1, // sequence placeholder
                                parseFloat(formData.inputRate || '0')
                              )}
                            </p>
                          </div> 

                        </div>*/}
                      </div>
                    )}
                  </td>
                </tr>

                <tr>
                  <td colSpan={2}>
                    {/* Action Buttons */}
                    <div className="flex gap-3 justify-end pt-4 ">
                      <Button 
                        className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                        variant="outline"
                        onClick={() => {
                          setFormData({
                            agentId: '',
                            agentCode: '',
                            sellCurrency: '',
                            buyCurrency: '',
                            buyAmount: '',
                            inputRate: '',
                            rateExchange : '',
                            rateConversion : '',
                            date: new Date().toISOString().split('T')[0],
                            status: 1,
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
                  </td>
                </tr>
              </tbody>
            </table>

          </div>              
        </DialogContent>
      </Dialog>



    </div>

  );
}