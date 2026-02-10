import React, { useState } from 'react';
import { Search, Download, FileDown, Filter, ChevronDown, ChevronRight, Clock, User, FileText, Printer, AlertCircle, CalendarIcon, Eraser } from 'lucide-react';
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
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';

interface AuditLog {
  id: number;
  transactionNo: string;
  customerName: string;
  amount: string;
  currency: string;
  actionType: 'Create' | 'Edit' | 'Delete' | 'Posted' | 'Screening Rejected' | 'Assigned to Agent' | 'Converted' | 'Unposted' | 'Cancelled';
  oldValue?: string;
  newValue?: string;
  user: string;
  dateTime: string;
  ipAddress?: string;
  details?: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
}

export function TTAuditHistory() {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [transactionNo, setTransactionNo] = useState('');
  const [customerFilter, setCustomerFilter] = useState('');
  const [agentFilter, setAgentFilter] = useState('');
  const [actionTypeFilter, setActionTypeFilter] = useState('all');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());

  // Mock audit log data
  const mockAuditLogs: AuditLog[] = [
    {
      id: 1,
      transactionNo: 'TT2025001234',
      customerName: 'JOHN DOE',
      amount: '5,000.00',
      currency: 'SGD',
      actionType: 'Create',
      user: 'admin@haratan.com',
      dateTime: '14-11-2025 09:15:23',
      ipAddress: '192.168.1.100',
      details: [
        { field: 'Transaction No', oldValue: '-', newValue: 'TT2025001234' },
        { field: 'Customer Name', oldValue: '-', newValue: 'JOHN DOE' },
        { field: 'Amount', oldValue: '-', newValue: 'SGD 5,000.00' },
        { field: 'Status', oldValue: '-', newValue: 'Draft' },
      ]
    },
    {
      id: 2,
      transactionNo: 'TT2025001234',
      customerName: 'JOHN DOE',
      amount: '5,000.00',
      currency: 'SGD',
      actionType: 'Edit',
      oldValue: 'Amount: SGD 5,000.00',
      newValue: 'Amount: SGD 5,500.00',
      user: 'supervisor@haratan.com',
      dateTime: '14-11-2025 09:25:45',
      ipAddress: '192.168.1.101',
      details: [
        { field: 'Amount', oldValue: 'SGD 5,000.00', newValue: 'SGD 5,500.00' },
        { field: 'Exchange Rate', oldValue: '1.3500', newValue: '1.3550' },
      ]
    },
    {
      id: 3,
      transactionNo: 'TT2025001234',
      customerName: 'JOHN DOE',
      amount: '5,500.00',
      currency: 'SGD',
      actionType: 'Assigned to Agent',
      oldValue: 'Agent: Unassigned',
      newValue: 'Agent: Sarah Tan',
      user: 'manager@haratan.com',
      dateTime: '14-11-2025 09:30:12',
      ipAddress: '192.168.1.102',
      details: [
        { field: 'Assigned Agent', oldValue: 'Unassigned', newValue: 'Sarah Tan (AG001)' },
        { field: 'Assignment Date', oldValue: '-', newValue: '14-11-2025 09:30:12' },
      ]
    },
    {
      id: 4,
      transactionNo: 'TT2025001234',
      customerName: 'JOHN DOE',
      amount: '5,500.00',
      currency: 'SGD',
      actionType: 'Posted',
      oldValue: 'Status: Draft',
      newValue: 'Status: Posted',
      user: 'supervisor@haratan.com',
      dateTime: '14-11-2025 10:15:30',
      ipAddress: '192.168.1.101',
      details: [
        { field: 'Status', oldValue: 'Draft', newValue: 'Posted' },
        { field: 'Posted Date', oldValue: '-', newValue: '14-11-2025 10:15:30' },
        { field: 'Posted By', oldValue: '-', newValue: 'supervisor@haratan.com' },
      ]
    },
    {
      id: 5,
      transactionNo: 'TT2025001235',
      customerName: 'MARY LIM',
      amount: '3,200.00',
      currency: 'SGD',
      actionType: 'Create',
      user: 'admin@haratan.com',
      dateTime: '14-11-2025 10:30:00',
      ipAddress: '192.168.1.100',
      details: [
        { field: 'Transaction No', oldValue: '-', newValue: 'TT2025001235' },
        { field: 'Customer Name', oldValue: '-', newValue: 'MARY LIM' },
        { field: 'Amount', oldValue: '-', newValue: 'SGD 3,200.00' },
      ]
    },
    {
      id: 6,
      transactionNo: 'TT2025001235',
      customerName: 'MARY LIM',
      amount: '3,200.00',
      currency: 'SGD',
      actionType: 'Screening Rejected',
      oldValue: 'Screening Status: Pending',
      newValue: 'Screening Status: Rejected',
      user: 'compliance@haratan.com',
      dateTime: '14-11-2025 10:45:15',
      ipAddress: '192.168.1.105',
      details: [
        { field: 'Screening Status', oldValue: 'Pending', newValue: 'Rejected' },
        { field: 'Rejection Reason', oldValue: '-', newValue: 'Customer on sanctions list' },
        { field: 'Reviewed By', oldValue: '-', newValue: 'compliance@haratan.com' },
      ]
    },
    {
      id: 7,
      transactionNo: 'TT2025001236',
      customerName: 'PETER TAN',
      amount: '10,000.00',
      currency: 'SGD',
      actionType: 'Create',
      user: 'admin@haratan.com',
      dateTime: '14-11-2025 11:00:00',
      ipAddress: '192.168.1.100',
    },
    {
      id: 8,
      transactionNo: 'TT2025001236',
      customerName: 'PETER TAN',
      amount: '10,000.00',
      currency: 'SGD',
      actionType: 'Delete',
      oldValue: 'Transaction Active',
      newValue: 'Transaction Deleted',
      user: 'supervisor@haratan.com',
      dateTime: '14-11-2025 11:15:20',
      ipAddress: '192.168.1.101',
      details: [
        { field: 'Status', oldValue: 'Draft', newValue: 'Deleted' },
        { field: 'Deletion Reason', oldValue: '-', newValue: 'Customer requested cancellation' },
        { field: 'Deleted By', oldValue: '-', newValue: 'supervisor@haratan.com' },
      ]
    },
    {
      id: 9,
      transactionNo: 'TT2025001237',
      customerName: 'ALICE WONG',
      amount: '7,800.00',
      currency: 'SGD',
      actionType: 'Create',
      user: 'admin@haratan.com',
      dateTime: '14-11-2025 11:30:00',
      ipAddress: '192.168.1.100',
    },
    {
      id: 10,
      transactionNo: 'TT2025001237',
      customerName: 'ALICE WONG',
      amount: '7,800.00',
      currency: 'SGD',
      actionType: 'Converted',
      oldValue: 'Type: Remittance',
      newValue: 'Type: Buy/Sell',
      user: 'admin@haratan.com',
      dateTime: '14-11-2025 11:45:30',
      ipAddress: '192.168.1.100',
      details: [
        { field: 'Transaction Type', oldValue: 'Remittance', newValue: 'Buy/Sell' },
        { field: 'Converted By', oldValue: '-', newValue: 'admin@haratan.com' },
        { field: 'Conversion Reason', oldValue: '-', newValue: 'Customer changed request' },
      ]
    },
  ];

  const [auditLogs] = useState<AuditLog[]>(mockAuditLogs);

  // Filter audit logs
  const filteredLogs = auditLogs.filter((log) => {
    const matchesTransaction = !transactionNo || log.transactionNo.toLowerCase().includes(transactionNo.toLowerCase());
    const matchesCustomer = !customerFilter || log.customerName.toLowerCase().includes(customerFilter.toLowerCase());
    const matchesAgent = !agentFilter || log.user.toLowerCase().includes(agentFilter.toLowerCase());
    const matchesActionType = actionTypeFilter === 'all' || log.actionType === actionTypeFilter;

    return matchesTransaction && matchesCustomer && matchesAgent && matchesActionType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / parseInt(entriesPerPage));
  const startIndex = (currentPage - 1) * parseInt(entriesPerPage);
  const endIndex = startIndex + parseInt(entriesPerPage);
  const currentLogs = filteredLogs.slice(startIndex, endIndex);

  const toggleRowExpansion = (id: number) => {
    const newExpandedRows = new Set(expandedRows);
    if (newExpandedRows.has(id)) {
      newExpandedRows.delete(id);
    } else {
      newExpandedRows.add(id);
    }
    setExpandedRows(newExpandedRows);
  };

  const getActionTypeBadge = (actionType: string) => {
    const config = {
      'Create': { bg: 'bg-blue-100 text-blue-800 border-blue-300', icon: '✓' },
      'Edit': { bg: 'bg-yellow-100 text-yellow-800 border-yellow-300', icon: '✎' },
      'Delete': { bg: 'bg-red-100 text-red-800 border-red-300', icon: '✕' },
      'Posted': { bg: 'bg-green-100 text-green-800 border-green-300', icon: '✓' },
      'Screening Rejected': { bg: 'bg-red-100 text-red-800 border-red-300', icon: '!' },
      'Assigned to Agent': { bg: 'bg-purple-100 text-purple-800 border-purple-300', icon: '→' },
      'Converted': { bg: 'bg-orange-100 text-orange-800 border-orange-300', icon: '⟲' },
      'Unposted': { bg: 'bg-gray-100 text-gray-800 border-gray-300', icon: '↶' },
      'Cancelled': { bg: 'bg-red-100 text-red-800 border-red-300', icon: '✕' },
    };

    const style = config[actionType as keyof typeof config] || { bg: 'bg-gray-100 text-gray-800 border-gray-300', icon: '•' };

    return (
      <Badge className={`${style.bg} border font-medium`}>
        <span className="mr-1">{style.icon}</span>
        {actionType}
      </Badge>
    );
  };

  const handleExport = (type: 'pdf' | 'csv') => {
    console.log(`Exporting audit logs to ${type.toUpperCase()}...`);
    alert(`Export ${type.toUpperCase()} functionality would be implemented here`);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write('<html><head><title>TT Audit & History Report</title>');
      printWindow.document.write('<style>');
      printWindow.document.write('body { font-family: Arial, sans-serif; margin: 20px; }');
      printWindow.document.write('h1 { color: #333; margin-bottom: 10px; }');
      printWindow.document.write('.info { color: #666; margin-bottom: 20px; font-size: 14px; }');
      printWindow.document.write('table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }');
      printWindow.document.write('th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }');
      printWindow.document.write('th { background-color: #f2f2f2; font-weight: bold; }');
      printWindow.document.write('.badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; }');
      printWindow.document.write('.badge-create { background-color: #dbeafe; color: #1e40af; }');
      printWindow.document.write('.badge-edit { background-color: #fef3c7; color: #92400e; }');
      printWindow.document.write('.badge-delete { background-color: #fee2e2; color: #991b1b; }');
      printWindow.document.write('.badge-posted { background-color: #d1fae5; color: #065f46; }');
      printWindow.document.write('@media print { button { display: none; } }');
      printWindow.document.write('</style></head><body>');
      printWindow.document.write('<h1>TT Audit & History Report</h1>');
      printWindow.document.write('<div class="info">');
      printWindow.document.write('<p><strong>Report Generated:</strong> ' + new Date().toLocaleString() + '</p>');
      printWindow.document.write('<p><strong>Total Records:</strong> ' + filteredLogs.length + '</p>');
      printWindow.document.write('<p><strong>Filters Applied:</strong> ' + (actionTypeFilter !== 'all' ? actionTypeFilter : 'All Action Types') + '</p>');
      printWindow.document.write('</div>');
      printWindow.document.write('<table>');
      printWindow.document.write('<thead><tr>');
      printWindow.document.write('<th>Transaction No</th>');
      printWindow.document.write('<th>Customer Name</th>');
      printWindow.document.write('<th>Amount</th>');
      printWindow.document.write('<th>Action Type</th>');
      printWindow.document.write('<th>Change Details</th>');
      printWindow.document.write('<th>User</th>');
      printWindow.document.write('<th>Date/Time</th>');
      printWindow.document.write('</tr></thead><tbody>');
      
      filteredLogs.forEach((log) => {
        printWindow.document.write('<tr>');
        printWindow.document.write('<td>' + log.transactionNo + '</td>');
        printWindow.document.write('<td>' + log.customerName + '</td>');
        printWindow.document.write('<td>' + log.currency + ' ' + log.amount + '</td>');
        printWindow.document.write('<td>' + log.actionType + '</td>');
        printWindow.document.write('<td>' + (log.oldValue && log.newValue ? log.oldValue + ' → ' + log.newValue : '-') + '</td>');
        printWindow.document.write('<td>' + log.user + '</td>');
        printWindow.document.write('<td>' + log.dateTime + '</td>');
        printWindow.document.write('</tr>');
      });
      
      printWindow.document.write('</tbody></table>');
      printWindow.document.write('<div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 11px; color: #666;">');
      printWindow.document.write('<p><strong>Note:</strong> This is an immutable audit trail record for compliance purposes. All records are timestamped and cannot be modified.</p>');
      printWindow.document.write('</div>');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={currentPage === i ? 'default' : 'outline'}
          size="sm"
          onClick={() => setCurrentPage(i)}
          className="h-8 w-8 p-0"
        >
          {i}
        </Button>
      );
    }

    return pages;
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="mb-1 text-2xl font-semibold">TT Audit & History</h1>
        </div>
        <p className="text-muted-foreground">
          Complete audit trail and history log of all transaction activities for compliance and review
        </p>
      </div>

      {/* Immutable Log Notice */}
      <Card className="border-blue-200 bg-blue-50 mb-6">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm">
                <strong>Immutable Audit Trail:</strong> All records displayed are immutable and timestamped for compliance purposes. 
                These logs provide complete traceability of all transaction operations and cannot be modified or deleted.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Card */}
      <Card className="mb-6">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Audit Filters
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            {/* Row 1: Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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
                <Label htmlFor="transactionNo">Transaction No</Label>
                <Input
                  id="transactionNo"
                  placeholder="Enter TT number"
                  value={transactionNo}
                  onChange={(e) => setTransactionNo(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer">Customer Name</Label>
                <Input
                  id="customer"
                  placeholder="Enter customer name"
                  value={customerFilter}
                  onChange={(e) => setCustomerFilter(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent">User/Agent</Label>
                <Input
                  id="agent"
                  placeholder="Enter user email"
                  value={agentFilter}
                  onChange={(e) => setAgentFilter(e.target.value)}
                />
              </div>
            </div>

            {/* Row 2: Action Type */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label htmlFor="actionType">Action Type</Label>
                <Select value={actionTypeFilter} onValueChange={setActionTypeFilter}>
                  <SelectTrigger id="actionType">
                    <SelectValue placeholder="All Actions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="Create">Create</SelectItem>
                    <SelectItem value="Edit">Edit</SelectItem>
                    <SelectItem value="Delete">Delete</SelectItem>
                    <SelectItem value="Posted">Posted</SelectItem>
                    <SelectItem value="Unposted">Unposted</SelectItem>
                    <SelectItem value="Screening Rejected">Screening Rejected</SelectItem>
                    <SelectItem value="Assigned to Agent">Assigned to Agent</SelectItem>
                    <SelectItem value="Converted">Converted</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                  onClick={() => {
                    setDateFrom('');
                    setDateTo('');
                    setTransactionNo('');
                    setCustomerFilter('');
                    setAgentFilter('');
                    setActionTypeFilter('all');
                    setCurrentPage(1);
                  }}
                >
                  <Eraser className="h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrint}
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleExport('pdf')}
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                >
                  <FileText className="h-4 w-4" />
                  Export PDF
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleExport('csv')}
                  className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold tracking-tight">Audit Records</CardTitle>
            <div className="flex items-center gap-2">
              <Label htmlFor="entries" className="text-sm text-muted-foreground">
                Show
              </Label>
              <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                <SelectTrigger id="entries" className="w-20 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">entries</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr>
                  <th className="w-12 border-b"></th>
                  <th className="p-3 border-b text-left">Transaction No</th>
                  <th className="p-3 border-b text-left">Customer Name</th>
                  <th className="p-3 border-b text-left">Amount</th>
                  <th className="p-3 border-b text-left">Action Type</th>
                  <th className="p-3 border-b text-left">Change Details</th>
                  <th className="p-3 border-b text-left">User</th>
                  <th className="p-3 border-b text-left">Date/Time</th>
                </tr>
              </thead>

              <tbody>
                {currentLogs.length > 0 ? (
                  currentLogs.map((log) => (
                    <React.Fragment key={log.id}>
                      <tr
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => toggleRowExpansion(log.id)}
                      >
                        <td className="p-3 border-b">
                          {log.details && log.details.length > 0 && (
                            <button className="p-1 hover:bg-gray-100 rounded">
                              {expandedRows.has(log.id) ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                            </button>
                          )}
                        </td>
                        <td className="p-3 border-b">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">{log.transactionNo}</span>
                          </div>
                        </td>
                        <td className="p-3 border-b">{log.customerName}</td>
                        <td className="p-3 border-b">
                          <span className="font-medium">
                            {log.currency} {log.amount}
                          </span>
                        </td>
                        <td className="p-3 border-b">{getActionTypeBadge(log.actionType)}</td>
                        <td className="p-3 border-b">
                          {log.oldValue && log.newValue ? (
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-red-600 line-through">{log.oldValue}</span>
                              <span className="text-gray-400">→</span>
                              <span className="text-green-600">{log.newValue}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="p-3 border-b">
                          <div className="flex items-center gap-2 text-sm">
                            <User className="h-3 w-3 text-gray-400" />
                            {log.user}
                          </div>
                        </td>
                        <td className="p-3 border-b">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {log.dateTime}
                          </div>
                        </td>
                      </tr>

                      {/* Expanded Row - Detailed Changes */}
                      {expandedRows.has(log.id) && log.details && log.details.length > 0 && (
                        <tr className="bg-blue-50">
                          <td colSpan={8} className="p-0">
                            <div className="p-4">
                              <div className="mb-2 flex items-center gap-2">
                                <FileText className="h-4 w-4 text-blue-600" />
                                <span className="text-sm">Detailed Change History</span>
                              </div>
                              <div className="bg-white rounded border border-blue-200 overflow-hidden">
                                <table className="w-full text-sm border-collapse">
                                  <thead>
                                    <tr>
                                      <th className="p-2 bg-blue-100 text-left">Field</th>
                                      <th className="p-2 bg-blue-100 text-left">Old Value</th>
                                      <th className="p-2 bg-blue-100 text-left">New Value</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {log.details.map((detail, idx) => (
                                      <tr key={idx}>
                                        <td className="p-2 font-medium border-b">{detail.field}</td>
                                        <td className="p-2 border-b">
                                          <span className="text-red-600">
                                            {detail.oldValue === '-' ? '-' : detail.oldValue}
                                          </span>
                                        </td>
                                        <td className="p-2 border-b">
                                          <span className="text-green-600 font-medium">
                                            {detail.newValue}
                                          </span>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                              {log.ipAddress && (
                                <div className="mt-2 text-xs text-muted-foreground">
                                  IP Address: {log.ipAddress}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="text-center h-32 text-muted-foreground">
                      No audit logs found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredLogs.length > 0 && (
            <div className="flex items-center justify-between border-t px-6 py-4">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredLogs.length)} of{' '}
                {filteredLogs.length} entries
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                {renderPagination()}
                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <>
                    <span className="px-1">...</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(totalPages)}
                      className="h-8 w-8 p-0"
                    >
                      {totalPages}
                    </Button>
                  </>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
