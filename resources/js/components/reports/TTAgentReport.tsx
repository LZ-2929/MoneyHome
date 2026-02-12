import React, { useState, useEffect } from 'react';
import { Search, FileDown, CheckCircle2, RotateCw } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '../ui/select';
import { toast } from 'sonner';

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
  },
  {
    id: '9',
    tranDate: '10/11/2025',
    tranNo: '131587',
    fromAccount: [
      'DYNAMIC MANPOWER',
      'SOLUTIONS',
      'CASH',
      'MYR'
    ],
    payee: [
      'FATIMAH BINTI HASSAN',
      'CIMB BANK',
      '998877665544'
    ],
    originator: '',
    fAmount: [
      'MYR (0.30115)2,800.00/',
      'SGD 843.22'
    ],
    lAmount: [
      '850.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.30050',
      'Amount : 841.40'
    ]
  },
  {
    id: '10',
    tranDate: '10/11/2025',
    tranNo: '131588',
    fromAccount: [
      'RELIABLE EMPLOY',
      'MENT SERVICES',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'BUDI SANTOSO',
      'BANK MANDIRI',
      '334455667788'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007848)9,800,000.00/',
      'SGD 769.00'
    ],
    lAmount: [
      '775.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.00007820',
      'Amount : 766.36'
    ]
  },
  {
    id: '11',
    tranDate: '10/11/2025',
    tranNo: '131589',
    fromAccount: [
      'STAR RECRUITMENT',
      'PTE LTD',
      'CASH',
      'MYR'
    ],
    payee: [
      'NURUL AISYAH',
      'PUBLIC BANK',
      '223344556677'
    ],
    originator: '',
    fAmount: [
      'MYR (0.30125)4,200.00/',
      'SGD 1,265.25'
    ],
    lAmount: [
      '1,270.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.30050',
      'Amount : 1,262.10'
    ]
  },
  {
    id: '12',
    tranDate: '10/11/2025',
    tranNo: '131590',
    fromAccount: [
      'PROFESSIONAL HEL',
      'PERS PTE LTD',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'WATI SURYANI',
      'BANK BNI',
      '445566778899'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007858)18,500,000.00/',
      'SGD 1,454.00'
    ],
    lAmount: [
      '1,460.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.00007820',
      'Amount : 1,446.70'
    ]
  },
  {
    id: '13',
    tranDate: '10/11/2025',
    tranNo: '131591',
    fromAccount: [
      'METRO SERVICES',
      'PTE LTD',
      'CASH',
      'MYR'
    ],
    payee: [
      'MOHD RIZAL',
      'RHB BANK',
      '667788990011'
    ],
    originator: '',
    fAmount: [
      'MYR (0.30108)1,500.00/',
      'SGD 451.62'
    ],
    lAmount: [
      '455.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.30050',
      'Amount : 450.75'
    ]
  },
  {
    id: '14',
    tranDate: '10/11/2025',
    tranNo: '131592',
    fromAccount: [
      'TRUSTED MANPOWER',
      'AGENCY',
      'CORPORATE',
      'IDR'
    ],
    payee: [
      'LINA MARLINA',
      'BANK RAKYAT INDONESIA',
      '889900112233'
    ],
    originator: '',
    fAmount: [
      'IDR (0.00007852)22,400,000.00/',
      'SGD 1,759.00'
    ],
    lAmount: [
      '1,765.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.00007820',
      'Amount : 1,751.68'
    ]
  },
  {
    id: '15',
    tranDate: '10/11/2025',
    tranNo: '131593',
    fromAccount: [
      'GOLDEN OPPORTUNI',
      'TIES PTE LTD',
      'CASH',
      'MYR'
    ],
    payee: [
      'SITI NURHALIZA',
      'HONG LEONG BANK',
      '112233445577'
    ],
    originator: '',
    fAmount: [
      'MYR (0.30130)5,600.00/',
      'SGD 1,687.28'
    ],
    lAmount: [
      '1,695.00'
    ],
    agentDetails: [
      'Code :OXC',
      'Rate :0.30050',
      'Amount : 1,682.80'
    ]
  }
];

interface TTAgentReportProps {
  onNavigate?: (page: string) => void;
}

export function TTAgentReport({ onNavigate }: TTAgentReportProps = {}) {
  const [fromDate, setFromDate] = useState('10-11-2025');
  const [toDate, setToDate] = useState('10-11-2025');
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');
  const [selectedCommissionMode, setSelectedCommissionMode] = useState('all');
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [transactions, setTransactions] = useState<TTAgentTransaction[]>(mockTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState<TTAgentTransaction[]>(mockTransactions);
  const [hasSearched, setHasSearched] = useState(false);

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

  // Get only non-exported transactions for selection
  const availableTransactions = filteredTransactions.filter(t => !t.exported);

  const handleSearch = () => {
    // Validate that at least one filter is filled
    if (!fromDate && !toDate && !selectedCurrency && !selectedAgent && selectedCommissionMode === 'all') {
      toast.error('Search validation failed', {
        description: 'Please enter at least one filter criteria before searching'
      });
      return;
    }

    setHasSearched(true);

    // Filter transactions based on search criteria
    const filtered = transactions.filter(transaction => {
      // Date filtering (simplified - checking if transaction date is within range)
      if (fromDate || toDate) {
        const tranDate = transaction.tranDate;
        // In a real app, you'd do proper date comparison
        // For now, we'll just check if dates are filled
      }

      // Currency filtering (partial match)
      if (selectedCurrency) {
        const currencyMatch = transaction.fromAccount.some(line => 
          line.toUpperCase().includes(selectedCurrency.toUpperCase())
        );
        if (!currencyMatch) return false;
      }

      // Agent filtering (partial match)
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

  const handleReset = () => {
    setFromDate('10-11-2025');
    setToDate('10-11-2025');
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

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSelectAll = () => {
    if (selectedTransactions.length === availableTransactions.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(availableTransactions.map(t => t.id));
    }
  };

  const handleSelectTransaction = (id: string) => {
    setSelectedTransactions(prev => 
      prev.includes(id) 
        ? prev.filter(t => t !== id)
        : [...prev, id]
    );
  };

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
      // Extract numeric amount from fAmount string
      const amountMatch = t.fAmount[0].match(/[\d,]+\.?\d*/);
      const amount = amountMatch ? parseFloat(amountMatch[0].replace(/,/g, '')) : 0;
      return sum + amount;
    }, 0);

    // Group by agent and currency
    const exportGroups: { [key: string]: any } = {};
    
    selectedTxns.forEach(t => {
      // Extract agent code from agentDetails
      const agentCode = t.agentDetails.find(line => line.startsWith('Code :'))?.replace('Code :', '').trim() || 'Unknown';
      
      // Extract currency from fromAccount
      const currency = t.fromAccount[t.fromAccount.length - 1]; // Last line is currency
      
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
      
      // Extract numeric amount
      const amountMatch = t.fAmount[0].match(/[\d,]+\.?\d*/);
      const amount = amountMatch ? parseFloat(amountMatch[0].replace(/,/g, '')) : 0;
      exportGroups[groupKey].totalAmount += amount;
    });

    // Store export data in localStorage for the Export Summary page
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
          nricCopy: `NRIC_${t.tranNo}.pdf` // Simulated NRIC document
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
      // Reapply current filters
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

    // Generate PDF summary (simulated)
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
          <p className="text-xs">PDF generated and moved to TT Agent Export Summary</p>
          <p className="text-xs">Total: {pdfSummary.totalAmount}</p>
        </div>
      ),
      icon: <FileDown className="w-4 h-4" />,
      duration: 5000
    });

    // Clear selection
    setSelectedTransactions([]);

    // Navigate to TT Agent Export Summary page
    setTimeout(() => {
      if (onNavigate) {
        onNavigate('ttagentreportexportsummary');
      }
    }, 1500);
  };

  return (
    <div className="p-8 max-w-[1800px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-semibold">TT Agent Report</h1>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-4 gap-6">
          {/* From Date */}
          <div className="space-y-2">
            <Label htmlFor="fromDate">From Date</Label>
            <Input
              id="fromDate"
              type="text"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="DD-MM-YYYY"
            />
          </div>

          {/* To Date */}
          <div className="space-y-2">
            <Label htmlFor="toDate">To Date</Label>
            <Input
              id="toDate"
              type="text"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="DD-MM-YYYY"
            />
          </div>

          {/* Currency */}
          <div className="space-y-2">
            <Label htmlFor="currency" className="text-cyan-500">Currency</Label>
            <Input
              id="currency"
              type="text"
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Currency Code"
            />
          </div>

          {/* Agent */}
          <div className="space-y-2">
            <Label htmlFor="agent" className="text-cyan-500">Agent</Label>
            <Input
              id="agent"
              type="text"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Agent"
            />
          </div>

          {/* Commission Mode */}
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

        {/* Search and Reset Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <Button 
            onClick={handleReset}
            variant="outline"
            className="px-8"
          >
            <RotateCw className="mr-2 h-4 w-4" />
            Reset
          </Button>
          <Button 
            onClick={handleSearch}
            className="bg-cyan-500 hover:bg-cyan-600 px-8"
          >
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        {/* Export Button - Shows when transactions are selected */}
        {selectedTransactions.length > 0 && (
          <div className="p-4 border-b border-gray-200 bg-blue-50 flex items-center justify-between">
            <div className="text-sm">
              <span className="font-medium text-gray-900">{selectedTransactions.length} transaction(s) selected</span>
            </div>
            <Button 
              onClick={handleExport}
              className="bg-blue-600 hover:bg-blue-700 gap-2"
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
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">
                  <Checkbox 
                    checked={selectedTransactions.length === availableTransactions.length && availableTransactions.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Tran Date</TableHead>
                <TableHead>Tran No</TableHead>
                <TableHead>From Account</TableHead>
                <TableHead>Payee</TableHead>
                <TableHead>Originator</TableHead>
                <TableHead>FAmount/LAmount</TableHead>
                <TableHead>Agent Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id} className={transaction.exported ? 'bg-gray-50 opacity-60' : ''}>
                  <TableCell>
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
                  </TableCell>
                  <TableCell className="text-gray-900">
                    <div className="flex items-center gap-2">
                      {transaction.tranDate}
                      {transaction.exported && (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                          Exported
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-900">
                    {transaction.tranNo}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-0">
                      {transaction.fromAccount.map((line, idx) => (
                        <div key={idx} className="text-gray-900">{line}</div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-0">
                      {transaction.payee.map((line, idx) => (
                        <div key={idx} className="text-gray-900">{line}</div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-900">
                    {transaction.originator}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-0">
                      {transaction.fAmount.map((line, idx) => (
                        <div key={idx} className="text-gray-900">{line}</div>
                      ))}
                      {transaction.lAmount.map((line, idx) => (
                        <div key={idx} className="text-gray-900">{line}</div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-0">
                      {transaction.agentDetails.map((line, idx) => (
                        <div key={idx} className="text-gray-900">{line}</div>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}