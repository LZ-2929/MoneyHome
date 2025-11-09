import React, { useState } from 'react';
import {
  Search,
  Download,
  Calendar,
  FileText,
  Mail,
  CheckSquare,
  Square,
  Filter,
  Send,
  Printer,
  Eye,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import { toast } from 'sonner';

interface AgentReportData {
  id: string;
  agentCode: string;
  currencyCode: string;
  count: number;
  totalAmount: number;
}

const mockReportData: AgentReportData[] = [
  { id: '1', agentCode: 'BHD10010225_123429', currencyCode: 'IDR', count: 13, totalAmount: 111179107.00 },
  { id: '2', agentCode: 'BHD10010225_183122', currencyCode: 'IDR', count: 13, totalAmount: 90142840.00 },
  { id: '3', agentCode: 'DKC12032022S_183409', currencyCode: 'MYR', count: 6, totalAmount: 34382.00 },
  { id: '4', agentCode: 'DKC12032022S_143832', currencyCode: 'INR', count: 6, totalAmount: 404823898.00 },
  { id: '5', agentCode: 'BHD10010225_183422', currencyCode: 'IDR', count: 2, totalAmount: 322141280.00 },
  { id: '6', agentCode: 'DKC15032022S_193128', currencyCode: 'MYR', count: 7, totalAmount: 48750.91 },
  { id: '7', agentCode: 'BHD10010225_193745', currencyCode: 'IDR', count: 1, totalAmount: 176268500.00 },
  { id: '8', agentCode: 'BHD10010225S_123116', currencyCode: 'IDR', count: 1, totalAmount: 960412.00 },
  { id: '9', agentCode: 'DKC12032022S_142325', currencyCode: 'MYR', count: 7, totalAmount: 62420.22 },
  { id: '10', agentCode: 'BHD10010225_143440', currencyCode: 'IDR', count: 7, totalAmount: 172321423.00 },
  { id: '11', agentCode: 'DKC12032022S_184036', currencyCode: 'IDR', count: 5, totalAmount: 261920272.00 },
  { id: '12', agentCode: 'BHD10010225_190310', currencyCode: 'IDR', count: 1, totalAmount: 25982765.00 },
  { id: '13', agentCode: 'BHD10010225_183724', currencyCode: 'IDR', count: 22, totalAmount: 549742698.00 },
  { id: '14', agentCode: 'DKC12032022S_184009', currencyCode: 'IDR', count: 17, totalAmount: 735857184.00 },
];

export function TTAgentReportExportSummary() {
  const [fromDate, setFromDate] = useState('08-10-2025');
  const [toDate, setToDate] = useState('08-10-2025');
  const [selectedAgent, setSelectedAgent] = useState('all');
  const [selectedCurrency, setSelectedCurrency] = useState('all');
  const [commissionMode, setCommissionMode] = useState('all');
  const [includeDate, setIncludeDate] = useState(true);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter data based on search and filters
  const filteredData = mockReportData.filter(item => {
    const matchesSearch = 
      item.agentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.currencyCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCurrency = selectedCurrency === 'all' || item.currencyCode === selectedCurrency;
    
    return matchesSearch && matchesCurrency;
  });

  // Toggle individual row selection
  const toggleRowSelection = (id: string) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  // Toggle all rows selection
  const toggleAllRows = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredData.map(item => item.id));
    }
  };

  // Get selected data
  const getSelectedData = () => {
    return filteredData.filter(item => selectedRows.includes(item.id));
  };

  // Send email functionality
  const handleSendEmail = async () => {
    if (selectedRows.length === 0) {
      toast.error('No records selected', {
        description: 'Please select at least one record to send via email'
      });
      return;
    }

    setIsSending(true);
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 2000));

    const selectedData = getSelectedData();
    const totalAmount = selectedData.reduce((sum, item) => sum + item.totalAmount, 0);
    const totalCount = selectedData.reduce((sum, item) => sum + item.count, 0);

    toast.success('Email sent successfully!', {
      description: `${selectedRows.length} records sent to OneXC@gmail.com`,
      icon: <Mail className="w-4 h-4" />
    });

    setIsSending(false);
    setShowEmailDialog(false);
    setSelectedRows([]);
  };

  // Export to CSV
  const handleExportCSV = () => {
    const dataToExport = selectedRows.length > 0 ? getSelectedData() : filteredData;
    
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
    a.download = `tt-agent-export-summary-${fromDate}-to-${toDate}.csv`;
    a.click();

    toast.success('Data exported successfully!', {
      description: `${dataToExport.length} records exported to CSV`
    });
  };

  // Calculate totals
  const calculateTotals = (data: AgentReportData[]) => {
    return {
      totalRecords: data.length,
      totalCount: data.reduce((sum, item) => sum + item.count, 0),
      totalAmount: data.reduce((sum, item) => sum + item.totalAmount, 0)
    };
  };

  const totals = calculateTotals(filteredData);

  return (
    <div className="p-8 max-w-[1800px] mx-auto bg-gradient-to-br from-slate-50 to-white min-h-screen">

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-sidebar-foreground mb-1">TT Agent Export Summary Report</h1>
            <p className="text-muted-foreground">TT Agent Report</p>
          </div>
          <div className="flex gap-2">
            {selectedRows.length > 0 && (
              <>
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
              </>
            )}
          </div>
        </div>
      </div>

      {/* Filters Card */}
      <Card className="mb-6 shadow-md border-gray-200">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* From Date */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">From Date</label>
              <div className="relative">
                <Input
                  type="text"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  placeholder="DD-MM-YYYY"
                  className="bg-white border-gray-300"
                />
                <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* To Date */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">To Date</label>
              <div className="relative">
                <Input
                  type="text"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  placeholder="DD-MM-YYYY"
                  className="bg-white border-gray-300"
                />
                <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Agent */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">Agent</label>
              <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                <SelectTrigger className="bg-white border-gray-300">
                  <SelectValue placeholder="Select Agent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Agents</SelectItem>
                  <SelectItem value="bhd">BHD Agent</SelectItem>
                  <SelectItem value="dkc">DKC Agent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Commission Mode */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">Commission Mode</label>
              <Select value={commissionMode} onValueChange={setCommissionMode}>
                <SelectTrigger className="bg-white border-gray-300">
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
            {/* Include Date Checkbox */}
            <div className="flex items-center gap-2 pt-6">
              <Checkbox
                id="includeDate"
                checked={includeDate}
                onCheckedChange={(checked) => setIncludeDate(checked as boolean)}
              />
              <label htmlFor="includeDate" className="text-sm cursor-pointer">
                Include Date
              </label>
            </div>

            {/* Currency */}
            <div className="lg:col-span-2">
              <label className="block text-sm mb-2 text-gray-700">Currency</label>
              <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                <SelectTrigger className="bg-white border-gray-300">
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

            {/* Action Buttons */}
            <div className="flex items-end gap-2">
              <Button 
                className="flex-1 bg-teal-600 hover:bg-teal-700 gap-2"
                onClick={() => {
                  toast.success('Search completed', {
                    description: `Found ${filteredData.length} records`
                  });
                }}
              >
                <Search className="w-4 h-4" />
                Search
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2 border-teal-600 text-teal-600 hover:bg-teal-50"
                onClick={handleExportCSV}
              >
                <Download className="w-4 h-4" />
                CSV
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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

      {/* Data Table */}
      <Card className="shadow-md border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gradient-to-r from-gray-50 to-gray-100">
                <th className="text-left p-4 w-12">
                  <Checkbox
                    checked={selectedRows.length === filteredData.length && filteredData.length > 0}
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
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <div className="flex flex-col items-center gap-2">
                      <FileText className="w-12 h-12 text-gray-300" />
                      <p className="text-muted-foreground">No records found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => (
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
                      <span className="text-sm">{item.agentCode}</span>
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
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-green-100"
                          title="Print"
                        >
                          <Printer className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-purple-100"
                          title="Export"
                          onClick={() => {
                            // Export single item
                            const csvContent = [
                              ['Agent Code', 'Currency Code', 'Count', 'Total Amount'],
                              [item.agentCode, item.currencyCode, item.count, item.totalAmount.toFixed(2)]
                            ].map(row => row.join(',')).join('\n');
                            
                            const blob = new Blob([csvContent], { type: 'text/csv' });
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `${item.agentCode}.csv`;
                            a.click();
                            
                            toast.success('Exported successfully!');
                          }}
                        >
                          <Download className="w-4 h-4 text-purple-600" />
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

      {/* Email Confirmation Dialog */}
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
                  <span>{fromDate} - {toDate}</span>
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
    </div>
  );
}
