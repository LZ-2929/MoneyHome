import React, { useState, useEffect } from 'react';
import {
  Search,
  RotateCw,
  FileDown,
  CheckCircle2,
  Download,
  Mail,
  FileText,
  Eye,
  Lock,
  Send,
  Loader2,
  CheckSquare,
  CalendarIcon
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';

interface TTAgentTransaction {
  id: string;
  tranDate: string;
  tranNo: string;
  fromAccount: string[];
  payee: string[];
  originator: string;
  fAmount: string[];
  lAmount: string[];
  agentDetails: string[];
  exported?: boolean;
}

interface AgentReportData {
  id: string;
  agentCode: string;
  currencyCode: string;
  count: number;
  totalAmount: number;
  pdfGenerated?: boolean;
  exportDate?: string;
  transactions?: any[];
}

const mockTransactions: TTAgentTransaction[] = [
  {
    id: '1',
    tranDate: '10/11/2025',
    tranNo: '131579',
    fromAccount: [
      'TECH BRIDGING EMP',
      'LOYMENT AGENCY P',
      'TE LTD',
      'TECH BRIDGING EMP',
      'LOYMENT',
      'IDR'
    ],
    payee: [
      'MARNINAH',
      'BANK RAKYAT INDONESIA',
      '412901038083539'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007862)10,773,840.00/',
      'SGD 847.00'
    ],
    lAmount: [
      '850.00'
    ],
    agentDetails: [
      'Code :BSI',
      'Rate :0.00007814',
      'Amount : 842.90'
    ]
  },
  {
    id: '2',
    tranDate: '10/11/2025',
    tranNo: '131580',
    fromAccount: [
      'RESTU ANGRAINI PU',
      'SPITA',
      'CASH',
      'IDR'
    ],
    payee: [
      'ALEX PURWANTO',
      'BANK RAKYAT INDONESIA',
      '617201025536536'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007837)6,380,000.00/',
      'SGD 500.00'
    ],
    lAmount: [
      '510.00'
    ],
    agentDetails: [
      'Code :BSI',
      'Rate :0.00007814',
      'Amount : 499.55'
    ]
  },
  {
    id: '3',
    tranDate: '10/11/2025',
    tranNo: '131581',
    fromAccount: [
      'WONDERFUL HELPE',
      'R PRIVATE LIMITED',
      'WONDERFUL HELPE',
      'R PRI',
      'IDR'
    ],
    payee: [
      'KHANIFAH',
      'BANK CENTRAL ASIA',
      '4069005725'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007862)34,216,800.00/',
      'SGD 2,690.00'
    ],
    lAmount: [
      '2,700.00'
    ],
    agentDetails: [
      'Code :BSI',
      'Rate :0.00007814',
      'Amount : 2,674.81'
    ]
  },
  {
    id: '4',
    tranDate: '10/11/2025',
    tranNo: '131582',
    fromAccount: [
      'SINGAPORE TECH',
      'SOLUTIONS PTE LTD',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'SITI AMINAH',
      'BANK MANDIRI',
      '1234567890'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007850)5,100,000.00/',
      'SGD 400.35'
    ],
    lAmount: [
      '405.00'
    ],
    agentDetails: [
      'Code :BSI',
      'Rate :0.00007814',
      'Amount : 398.51'
    ]
  },
  {
    id: '5',
    tranDate: '10/11/2025',
    tranNo: '131583',
    fromAccount: [
      'GLOBAL MANPOWER',
      'SERVICES LTD',
      'CASH',
      'IDR'
    ],
    payee: [
      'DEWI LESTARI',
      'BANK BNI',
      '9876543210'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007845)8,920,000.00/',
      'SGD 700.00'
    ],
    lAmount: [
      '710.00'
    ],
    agentDetails: [
      'Code :BSI',
      'Rate :0.00007814',
      'Amount : 697.09'
    ]
  },
  {
    id: '6',
    tranDate: '10/11/2025',
    tranNo: '131584',
    fromAccount: [
      'ASIA WORKFORCE',
      'MANAGEMENT PTE LTD',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'RINI SUSANTI',
      'BANK RAKYAT INDONESIA',
      '556789012345'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007855)12,500,000.00/',
      'SGD 982.00'
    ],
    lAmount: [
      '990.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.00007820',
      'Amount : 977.50'
    ]
  },
  {
    id: '7',
    tranDate: '10/11/2025',
    tranNo: '131585',
    fromAccount: [
      'PREMIER SERVICES',
      'PTE LTD',
      'CASH',
      'MYR'
    ],
    payee: [
      'AHMAD BIN IBRAHIM',
      'MAYBANK',
      '112233445566'
    ],
    originator: '',
    fAmount: [
      'MYR (0.30120)3,500.00/',
      'SGD 1,054.20'
    ],
    lAmount: [
      '1,060.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.30050',
      'Amount : 1,051.75'
    ]
  },
  {
    id: '8',
    tranDate: '10/11/2025',
    tranNo: '131586',
    fromAccount: [
      'EXCELLENCE EMPLO',
      'YMENT AGENCY',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'SRI WAHYUNI',
      'BANK CENTRAL ASIA',
      '7788990011'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007865)15,800,000.00/',
      'SGD 1,243.00'
    ],
    lAmount: [
      '1,250.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.00007820',
      'Amount : 1,235.56'
    ]
  }
];

// Helper function to format agent code
const formatAgentCode = (agentCode: string): string => {
  const parts = agentCode.split('_');
  if (parts.length >= 2) {
    const prefix = parts[0].replace(/[^A-Za-z]/g, '').substring(0, 3).toUpperCase();
    const rest = agentCode.substring(agentCode.indexOf('_') - (parts[0].length - prefix.length));
    return `${prefix}(${rest})`;
  }
  return agentCode;
};

// Helper function to get agent email
const getAgentEmail = (agentCode: string, currencyCode: string): string => {
  const prefix = agentCode.replace(/[^A-Za-z]/g, '').substring(0, 3).toLowerCase();
  return `${prefix}.${currencyCode.toLowerCase()}@agent.com`;
};

// Helper function to generate serial number
const getSerialNumber = (agentCode: string, currencyCode: string, rate: string): string => {
  const key = `${agentCode}_${currencyCode}_${rate}`;
  const sentEmails = JSON.parse(localStorage.getItem('ttAgentEmailsSent') || '{}');
  const count = sentEmails[key] || 0;
  return count.toString().padStart(2, '0');
};

// Helper function to generate email subject
const generateEmailSubject = (date: string, currencyCode: string, commissionMode: string, serialNumber: string, rate: string): string => {
  const rateNumber = Math.round(parseFloat(rate) * 100000000).toString();
  return `${date} HRT-${currencyCode} ${commissionMode} ${serialNumber} (${rateNumber})`;
};

export function TTAgentProcessing() {
  const [activeTab, setActiveTab] = useState('agent-report');

  // Tab 1 States
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');
  const [selectedCommissionMode, setSelectedCommissionMode] = useState('all');
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [transactions, setTransactions] = useState<TTAgentTransaction[]>(mockTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState<TTAgentTransaction[]>(mockTransactions);
  const [hasSearched, setHasSearched] = useState(false);

  // Tab 2 States
  const [exportFromDate, setExportFromDate] = useState<Date>(new Date());
  const [exportToDate, setExportToDate] = useState<Date>(new Date());
  const [exportSelectedAgent, setExportSelectedAgent] = useState('all');
  const [exportSelectedCurrency, setExportSelectedCurrency] = useState('all');
  const [exportCommissionMode, setExportCommissionMode] = useState('all');
  const [includeDate, setIncludeDate] = useState(true);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [exportedData, setExportedData] = useState<AgentReportData[]>([]);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [showAgentEmailDialog, setShowAgentEmailDialog] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [selectedReportData, setSelectedReportData] = useState<AgentReportData | null>(null);
  const [isSending, setIsSending] = useState(false);

  // Agent email dialog form fields
  const [emailFormData, setEmailFormData] = useState({
    date: '',
    agentCode: '',
    rate: '',
    currencyCode: '',
    commissionMode: 'EXP',
    serialNumber: '',
    recipientEmail: '',
    subject: ''
  });

  // Load exported transactions from localStorage
  useEffect(() => {
    const exportedIds = JSON.parse(localStorage.getItem('exportedTTTransactions') || '[]');
    const updatedTransactions = mockTransactions.map(t => ({
      ...t,
      exported: exportedIds.includes(t.id)
    }));
    setTransactions(updatedTransactions);
    setFilteredTransactions(updatedTransactions);
  }, []);

  // Load exported data from localStorage
  useEffect(() => {
    const loadExportedData = () => {
      const storedData = JSON.parse(localStorage.getItem('ttAgentExportData') || '[]');
      setExportedData(storedData);
    };

    loadExportedData();

    // Set up an interval to check for new data periodically
    const interval = setInterval(loadExportedData, 2000);

    return () => clearInterval(interval);
  }, []);

  // Get only non-exported transactions for selection
  const availableTransactions = filteredTransactions.filter(t => !t.exported);

  // Calculate total amount of selected transactions
  const calculateSelectedTotal = () => {
    const selectedTxns = filteredTransactions.filter(t => selectedTransactions.includes(t.id));
    
    // Group by currency
    const currencyTotals: { [key: string]: number } = {};
    
    selectedTxns.forEach(t => {
      // Extract currency from fromAccount (last line is currency)
      const currency = t.fromAccount[t.fromAccount.length - 1];
      
      // Extract amount from fAmount
      const amountMatch = t.fAmount[0].match(/[\d,]+\.?\d*/);
      const amount = amountMatch ? parseFloat(amountMatch[0].replace(/,/g, '')) : 0;
      
      if (!currencyTotals[currency]) {
        currencyTotals[currency] = 0;
      }
      currencyTotals[currency] += amount;
    });
    
    return currencyTotals;
  };

  // Filter exported data
  const filteredExportData = exportedData.filter(item => {
    const matchesCurrency = exportSelectedCurrency === 'all' || item.currencyCode === exportSelectedCurrency;
    return matchesCurrency;
  });

  // TAB 1: Search handler
  const handleSearch = () => {
    if (!fromDate && !toDate && !selectedCurrency && !selectedAgent && selectedCommissionMode === 'all') {
      toast.error('Search validation failed', {
        description: 'Please enter at least one filter criteria before searching'
      });
      return;
    }

    setHasSearched(true);

    const filtered = transactions.filter(transaction => {
      if (selectedCurrency) {
        const currencyMatch = transaction.fromAccount.some(line =>
          line.toUpperCase().includes(selectedCurrency.toUpperCase())
        );
        if (!currencyMatch) return false;
      }

      if (selectedAgent) {
        const agentMatch = transaction.agentDetails.some(line =>
          line.toUpperCase().includes(selectedAgent.toUpperCase())
        );
        if (!agentMatch) return false;
      }

      return true;
    });

    setFilteredTransactions(filtered);

    if (filtered.length === 0) {
      toast.info('No records found', {
        description: 'No records found for the selected criteria'
      });
    } else {
      toast.success('Search completed', {
        description: `Found ${filtered.length} transaction(s)`
      });
    }
  };

  // TAB 1: Reset handler
  const handleReset = () => {
    setFromDate(new Date());
    setToDate(new Date());
    setSelectedCurrency('');
    setSelectedAgent('');
    setSelectedCommissionMode('all');
    setFilteredTransactions(transactions);
    setHasSearched(false);
    setSelectedTransactions([]);

    toast.success('Filters cleared', {
      description: 'All filters have been reset to default values'
    });
  };

  // TAB 1: Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // TAB 1: Select all handler
  const handleSelectAll = () => {
    if (selectedTransactions.length === availableTransactions.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(availableTransactions.map(t => t.id));
    }
  };

  // TAB 1: Select transaction handler
  const handleSelectTransaction = (id: string) => {
    setSelectedTransactions(prev =>
      prev.includes(id)
        ? prev.filter(t => t !== id)
        : [...prev, id]
    );
  };

  // TAB 1: Export handler
  const handleExport = () => {
    if (selectedTransactions.length === 0) {
      toast.error('No transactions selected', {
        description: 'Please select at least one transaction to export'
      });
      return;
    }

    // Get selected transaction details
    const selectedTxns = filteredTransactions.filter(t => selectedTransactions.includes(t.id));

    // Calculate totals
    const totalAmount = selectedTxns.reduce((sum, t) => {
      const amountMatch = t.fAmount[0].match(/[\d,]+\.?\d*/);
      const amount = amountMatch ? parseFloat(amountMatch[0].replace(/,/g, '')) : 0;
      return sum + amount;
    }, 0);

    // Group by agent and currency
    const exportGroups: { [key: string]: any } = {};

    selectedTxns.forEach(t => {
      const agentCode = t.agentDetails.find(line => line.startsWith('Code :'))?.replace('Code :', '').trim() || 'Unknown';
      const currency = t.fromAccount[t.fromAccount.length - 1];

      const groupKey = `${agentCode}_${currency}`;

      if (!exportGroups[groupKey]) {
        exportGroups[groupKey] = {
          agentCode,
          currency,
          transactions: [],
          totalAmount: 0,
          count: 0
        };
      }

      exportGroups[groupKey].transactions.push(t);
      exportGroups[groupKey].count += 1;

      const amountMatch = t.fAmount[0].match(/[\d,]+\.?\d*/);
      const amount = amountMatch ? parseFloat(amountMatch[0].replace(/,/g, '')) : 0;
      exportGroups[groupKey].totalAmount += amount;
    });

    // Store export data in localStorage
    const existingExports = JSON.parse(localStorage.getItem('ttAgentExportData') || '[]');
    const timestamp = new Date().toISOString();

    Object.values(exportGroups).forEach((group: any) => {
      existingExports.push({
        id: `export_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        agentCode: `${group.agentCode}_${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/:/g, '')}`,
        currencyCode: group.currency,
        count: group.count,
        totalAmount: group.totalAmount,
        exportDate: timestamp,
        pdfGenerated: true,
        transactions: group.transactions.map((t: any) => ({
          tranNo: t.tranNo,
          tranDate: t.tranDate,
          payeeName: t.payee[0],
          amount: t.fAmount[0],
          nricCopy: `NRIC_${t.tranNo}.pdf`
        }))
      });
    });

    localStorage.setItem('ttAgentExportData', JSON.stringify(existingExports));

    // Mark transactions as exported
    const currentExported = JSON.parse(localStorage.getItem('exportedTTTransactions') || '[]');
    const updatedExported = [...new Set([...currentExported, ...selectedTransactions])];
    localStorage.setItem('exportedTTTransactions', JSON.stringify(updatedExported));

    // Update local state
    const updatedTransactions = transactions.map(t => ({
      ...t,
      exported: updatedExported.includes(t.id)
    }));
    setTransactions(updatedTransactions);
    setFilteredTransactions(updatedTransactions.filter(t => {
      if (selectedCurrency) {
        const currencyMatch = t.fromAccount.some(line =>
          line.toUpperCase().includes(selectedCurrency.toUpperCase())
        );
        if (!currencyMatch) return false;
      }
      if (selectedAgent) {
        const agentMatch = t.agentDetails.some(line =>
          line.toUpperCase().includes(selectedAgent.toUpperCase())
        );
        if (!agentMatch) return false;
      }
      return true;
    }));

    const pdfSummary = {
      totalTransactions: selectedTransactions.length,
      totalAmount: totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }),
      exportDate: new Date().toLocaleString(),
      groups: Object.values(exportGroups)
    };

    toast.success('Export successful!', {
      description: (
        <div className="space-y-1">
          <p>{selectedTransactions.length} transaction(s) exported</p>
          <p className="text-xs">PDF generated and moved to Export Summary tab</p>
          <p className="text-xs">Total: {pdfSummary.totalAmount}</p>
        </div>
      ),
      icon: <FileDown className="w-4 h-4" />,
      duration: 5000
    });

    setSelectedTransactions([]);

    // Switch to Export Summary tab
    setTimeout(() => {
      setActiveTab('export-summary');
    }, 1500);
  };

  // TAB 2: Toggle row selection
  const toggleRowSelection = (id: string) => {
    setSelectedRows(prev =>
      prev.includes(id)
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  // TAB 2: Toggle all rows
  const toggleAllRows = () => {
    if (selectedRows.length === filteredExportData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredExportData.map(item => item.id));
    }
  };

  // TAB 2: Get selected data
  const getSelectedData = () => {
    return filteredExportData.filter(item => selectedRows.includes(item.id));
  };

  // TAB 2: Send email to OneXC
  const handleSendEmail = async () => {
    if (selectedRows.length === 0) {
      toast.error('No records selected', {
        description: 'Please select at least one record to send via email'
      });
      return;
    }

    setIsSending(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const selectedData = getSelectedData();

    toast.success('Email sent successfully!', {
      description: `${selectedRows.length} records sent to OneXC@gmail.com`,
      icon: <Mail className="w-4 h-4" />
    });

    setIsSending(false);
    setShowEmailDialog(false);
    setSelectedRows([]);
  };

  // TAB 2: Handle agent code click
  const handleAgentCodeClick = (item: AgentReportData) => {
    const rate = '0.00007814';
    const serialNumber = getSerialNumber(item.agentCode, item.currencyCode, rate);
    const recipientEmail = getAgentEmail(item.agentCode, item.currencyCode);
    const date = new Date().toLocaleDateString('en-GB');
    const subject = generateEmailSubject(date, item.currencyCode, 'EXP', serialNumber, rate);

    setEmailFormData({
      date: date,
      agentCode: item.agentCode,
      rate: rate,
      currencyCode: item.currencyCode,
      commissionMode: 'EXP',
      serialNumber: serialNumber,
      recipientEmail: recipientEmail,
      subject: subject
    });

    setShowAgentEmailDialog(true);
  };

  // TAB 2: Update email subject
  const updateEmailSubject = (updatedFormData: typeof emailFormData) => {
    const subject = generateEmailSubject(
      updatedFormData.date,
      updatedFormData.currencyCode,
      updatedFormData.commissionMode,
      updatedFormData.serialNumber,
      updatedFormData.rate
    );
    return { ...updatedFormData, subject };
  };

  // TAB 2: Send agent email
  const handleSendAgentEmail = async () => {
    setIsSending(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update localStorage to increment serial number
    const key = `${emailFormData.agentCode}_${emailFormData.currencyCode}_${emailFormData.rate}`;
    const sentEmails = JSON.parse(localStorage.getItem('ttAgentEmailsSent') || '{}');
    sentEmails[key] = (sentEmails[key] || 0) + 1;
    localStorage.setItem('ttAgentEmailsSent', JSON.stringify(sentEmails));

    toast.success('Email sent to agent!', {
      description: `Documents attached and sent to ${emailFormData.recipientEmail}`,
      icon: <Mail className="w-4 h-4" />
    });

    setIsSending(false);
    setShowAgentEmailDialog(false);
  };

  // TAB 2: Export to CSV
  const handleExportCSV = () => {
    const dataToExport = selectedRows.length > 0 ? getSelectedData() : filteredExportData;

    const csvContent = [
      ['Agent Code', 'Currency Code', 'Count', 'Total Amount'],
      ...dataToExport.map(item => [
        item.agentCode,
        item.currencyCode,
        item.count,
        item.totalAmount.toFixed(2)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tt-agent-export-summary-${exportFromDate}-to-${exportToDate}.csv`;
    a.click();

    toast.success('Data exported successfully!', {
      description: `${dataToExport.length} records exported to CSV`
    });
  };

  // TAB 2: Calculate totals
  const calculateTotals = (data: AgentReportData[]) => {
    return {
      totalRecords: data.length,
      totalCount: data.reduce((sum, item) => sum + item.count, 0),
      totalAmount: data.reduce((sum, item) => sum + item.totalAmount, 0)
    };
  };

  const totals = calculateTotals(filteredExportData);

  return (
    <div className="p-8 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-1 text-2xl font-semibold">TT Agent Processing</h1>
        <p className="text-muted-foreground">Select transactions for agent export and manage email distribution</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-2xl grid-cols-2 mb-6">
          <TabsTrigger value="agent-report">Agent Report (Select & Export)</TabsTrigger>
          <TabsTrigger value="export-summary">Export Summary (Send to Agent)</TabsTrigger>
        </TabsList>

        {/* TAB 1: Agent Report (Select & Export) */}
        <TabsContent value="agent-report" className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="grid grid-cols-4 gap-6">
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

              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Input
                  id="currency"
                  type="text"
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Currency Code"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent">Agent</Label>
                <Input
                  id="agent"
                  type="text"
                  value={selectedAgent}
                  onChange={(e) => setSelectedAgent(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Agent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="commissionMode">Commission Mode</Label>
                <Select value={selectedCommissionMode} onValueChange={setSelectedCommissionMode}>
                  <SelectTrigger id="commissionMode">
                    <SelectValue placeholder="Select mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="fixed">Fixed</SelectItem>
                    <SelectItem value="percentage">Percentage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button
                onClick={handleReset}
                variant="outline"
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
              >
                <RotateCw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button
                onClick={handleSearch}
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg border border-gray-200">
            {selectedTransactions.length > 0 && (
              <div className="p-4 border-b border-gray-200 bg-blue-50 flex items-center justify-between">
                <div className="text-sm space-y-1">
                  <div className="font-medium text-gray-900">{selectedTransactions.length} transaction(s) selected</div>
                  <div className="text-gray-700 flex flex-wrap gap-3">
                    {Object.entries(calculateSelectedTotal())
                      .filter(([currency]) => currency !== 'IDR')
                      .map(([currency, amount]) => (
                        <span key={currency}>
                          <span className="font-semibold text-blue-700">{currency} {amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </span>
                      ))}
                  </div>
                </div>
                <Button
                  onClick={handleExport}
                  variant="outline"
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                >
                  <FileDown className="w-4 h-4" />
                  Export to PDF
                </Button>
              </div>
            )}

            {filteredTransactions.length === 0 && hasSearched ? (
              <div className="p-12 text-center text-gray-500">
                <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">No records found for the selected criteria</p>
                <p className="text-sm mt-2">Try adjusting your search filters</p>
              </div>
            ) : (
              <table className="w-full border-collapse">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="w-12 p-2 text-left">
                      <Checkbox
                        checked={
                          selectedTransactions.length === availableTransactions.length &&
                          availableTransactions.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </th>
                    <th className="p-4 text-left">Tran Date</th>
                    <th className="p-4 text-left">Tran No</th>
                    <th className="p-4 text-left">From Account</th>
                    <th className="p-4 text-left">Payee</th>
                    <th className="p-4 text-left">Originator</th>
                    <th className="p-4 text-left">FAmount/LAmount</th>
                    <th className="p-4 text-left">Agent Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className={transaction.exported ? 'bg-gray-50 opacity-60' : ''}
                    >
                      <td className="p-2">
                        {transaction.exported ? (
                          <div className="flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          </div>
                        ) : (
                          <Checkbox
                            checked={selectedTransactions.includes(transaction.id)}
                            onCheckedChange={() => handleSelectTransaction(transaction.id)}
                          />
                        )}
                      </td>

                      <td className="p-4 text-gray-900">
                        <div className="flex items-center gap-2">
                          {transaction.tranDate}
                          {transaction.exported && (
                            <span className="bg-green-50 text-green-700 border border-green-200 text-xs px-2 py-0.5 rounded">
                              Exported
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="p-4 text-gray-900">{transaction.tranNo}</td>

                      <td className="p-4">
                        <div className="space-y-0">
                          {transaction.fromAccount.map((line, idx) => (
                            <div key={idx} className="text-gray-900">
                              {line}
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="space-y-0">
                          {transaction.payee.map((line, idx) => (
                            <div key={idx} className="text-gray-900">
                              {line}
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="p-4 text-gray-900">{transaction.originator}</td>

                      <td className="p-4">
                        <div className="space-y-0">
                          {transaction.fAmount.map((line, idx) => (
                            <div key={idx} className="text-gray-900">
                              {line}
                            </div>
                          ))}
                          {transaction.lAmount.map((line, idx) => (
                            <div key={idx} className="text-gray-900">
                              {line}
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="space-y-0">
                          {transaction.agentDetails.map((line, idx) => (
                            <div key={idx} className="text-gray-900">
                              {line}
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </TabsContent>

        {/* TAB 2: Export Summary (Send to Agent) */}
        <TabsContent value="export-summary" className="space-y-6">
          {/* Filters Card */}
          <Card className="shadow-md border-gray-200">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* From Date Picker */}
                <div className="space-y-2">
                  <Label htmlFor="from-date">From Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {fromDate ? (
                          fromDate.toLocaleDateString('en-SG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })
                        ) : (
                          <span>Pick a date</span>
                        )}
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

                {/* To Date Picker */}
                <div className="space-y-2">
                  <Label htmlFor="to-date">To Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {toDate ? (
                          toDate.toLocaleDateString('en-SG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })
                        ) : (
                          <span>Pick a date</span>
                        )}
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

                 <div className="space-y-2">
                  <Label htmlFor="export-agent">Agent</Label>
                  <Select value={exportSelectedAgent} onValueChange={setExportSelectedAgent}>
                    <SelectTrigger id="export-agent">
                      <SelectValue placeholder="Select Agent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Agents</SelectItem>
                      <SelectItem value="bhd">BHD Agent</SelectItem>
                      <SelectItem value="dkc">DKC Agent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="export-commission-mode">Commission Mode</Label>
                  <Select value={exportCommissionMode} onValueChange={setExportCommissionMode}>
                    <SelectTrigger id="export-commission-mode">
                      <SelectValue placeholder="Select Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="percentage">Percentage</SelectItem>
                      <SelectItem value="fixed">Fixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2 pt-6">
                  <Checkbox
                    id="includeDate"
                    checked={includeDate}
                    onCheckedChange={(checked) => setIncludeDate(checked as boolean)}
                  />
                  <Label htmlFor="includeDate" className="text-sm cursor-pointer">
                    Include Date
                  </Label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="export-currency">Currency</Label>
                  <Select value={exportSelectedCurrency} onValueChange={setExportSelectedCurrency}>
                    <SelectTrigger id="export-currency">
                      <SelectValue placeholder="Select Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Currencies</SelectItem>
                      <SelectItem value="IDR">IDR - Indonesian Rupiah</SelectItem>
                      <SelectItem value="MYR">MYR - Malaysian Ringgit</SelectItem>
                      <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end gap-2">
                  <Button
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    onClick={() => {
                      toast.success('Search completed', {
                        description: `Found ${filteredExportData.length} records`
                      });
                    }}
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                    onClick={handleExportCSV}
                  >
                    <Download className="w-4 h-4" />
                    Export CSV
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-white border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Records</p>
                  <p className="text-2xl">{totals.totalRecords}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600 opacity-70" />
              </div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-green-50 to-white border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-2xl">{totals.totalCount}</p>
                </div>
                <CheckSquare className="w-8 h-8 text-green-600 opacity-70" />
              </div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-purple-50 to-white border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Amount</p>
                  <p className="text-2xl">{totals.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <Download className="w-8 h-8 text-purple-600 opacity-70" />
              </div>
            </Card>
          </div>

          {/* Action Bar */}
          {selectedRows.length > 0 && (
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="px-3 py-1 bg-blue-50 text-blue-700 border-blue-200">
                {selectedRows.length} Selected
              </Badge>
              <Button
                onClick={() => setShowEmailDialog(true)}
                className="gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800"
              >
                <Mail className="w-4 h-4" />
                Send Email
              </Button>
            </div>
          )}

          {/* Data Table */}
          <Card className="shadow-md border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr className="border-b bg-gradient-to-r from-gray-50 to-gray-100">
                    <th className="text-left p-4 w-12">
                      <Checkbox
                        checked={selectedRows.length === filteredExportData.length && filteredExportData.length > 0}
                        onCheckedChange={toggleAllRows}
                      />
                    </th>
                    <th className="text-left p-4">Agent Code</th>
                    <th className="text-left p-4">Currency Code</th>
                    <th className="text-left p-4">Count</th>
                    <th className="text-right p-4">Total Amount</th>
                    <th className="text-center p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExportData.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12">
                        <div className="flex flex-col items-center gap-2">
                          <FileText className="w-12 h-12 text-gray-300" />
                          <p className="text-muted-foreground">No export records found</p>
                          <p className="text-sm text-muted-foreground">Export transactions from the Agent Report tab</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredExportData.map((item, index) => (
                      <tr
                        key={item.id}
                        className={`border-b hover:bg-gray-50 transition-colors ${
                          selectedRows.includes(item.id) ? 'bg-blue-50' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                        }`}
                      >
                        <td className="p-4">
                          <Checkbox
                            checked={selectedRows.includes(item.id)}
                            onCheckedChange={() => toggleRowSelection(item.id)}
                          />
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleAgentCodeClick(item)}
                            className="text-sm text-cyan-600 hover:text-cyan-800 hover:underline cursor-pointer transition-colors"
                          >
                            {formatAgentCode(item.agentCode)}
                          </button>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="bg-white">
                            {item.currencyCode}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className="text-sm">{item.count}</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm">
                            {item.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-blue-100"
                              title="View Details"
                              onClick={() => {
                                setSelectedReportData(item);
                                setShowReportDialog(true);
                              }}
                            >
                              <Eye className="w-4 h-4 text-blue-600" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-cyan-100"
                              title="Download Report PDF"
                              onClick={() => {
                                toast.success('Report PDF downloaded!', {
                                  description: `${item.agentCode} report downloaded successfully`
                                });
                              }}
                            >
                              <div className="relative">
                                <FileText className="w-4 h-4 text-cyan-600" />
                                <Download className="w-2.5 h-2.5 text-cyan-600 absolute -bottom-0.5 -right-0.5" />
                              </div>
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-purple-100"
                              title="Download NRIC PDF"
                              onClick={() => {
                                toast.success('NRIC PDF downloaded!', {
                                  description: `${item.agentCode} NRIC documents downloaded successfully`
                                });
                              }}
                            >
                              <div className="relative">
                                <FileText className="w-4 h-4 text-purple-600" />
                                <Lock className="w-2.5 h-2.5 text-purple-600 absolute -bottom-0.5 -right-0.5" />
                              </div>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Email Confirmation Dialog (Send to OneXC) */}
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-teal-600" />
              Send Report via Email
            </DialogTitle>
            <DialogDescription>
              Confirm sending selected records to OneXC@gmail.com
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-white border-blue-200">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient:</span>
                  <span>OneXC@gmail.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Selected Records:</span>
                  <span>{selectedRows.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date Range:</span>
                  <span>{exportFromDate.toLocaleDateString('en-SG')} - {exportToDate.toLocaleDateString('en-SG')}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Total Amount:</span>
                  <span className="text-teal-600">
                    {getSelectedData().reduce((sum, item) => sum + item.totalAmount, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button
                onClick={() => setShowEmailDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={isSending}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendEmail}
                className="flex-1 bg-teal-600 hover:bg-teal-700 gap-2"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Email
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Agent Email Dialog */}
      <Dialog open={showAgentEmailDialog} onOpenChange={setShowAgentEmailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-cyan-600" />
              Send Email to Agent
            </DialogTitle>
            <DialogDescription>
              Review and confirm email details before sending
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Export Details (Read-only) */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Agent Code</Label>
                <div className="font-medium">{emailFormData.agentCode}</div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Date</Label>
                <div className="font-medium">{emailFormData.date}</div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Currency</Label>
                <div className="font-medium">{emailFormData.currencyCode}</div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Rate</Label>
                <div className="font-medium">{emailFormData.rate}</div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Commission Mode</Label>
                <div className="font-medium">{emailFormData.commissionMode}</div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Serial Number</Label>
                <div className="font-medium font-mono">{emailFormData.serialNumber}</div>
              </div>
            </div>

            {/* Email Fields (Editable) */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipientEmail">Recipient Email</Label>
                <Input
                  id="recipientEmail"
                  type="email"
                  value={emailFormData.recipientEmail}
                  onChange={(e) => setEmailFormData({ ...emailFormData, recipientEmail: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emailSubject">Subject</Label>
                <Input
                  id="emailSubject"
                  value={emailFormData.subject}
                  onChange={(e) => setEmailFormData({ ...emailFormData, subject: e.target.value })}
                  className="bg-gray-50"
                  readOnly
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setShowAgentEmailDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={isSending}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendAgentEmail}
                className="flex-1 bg-cyan-600 hover:bg-cyan-700 gap-2"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Email
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}