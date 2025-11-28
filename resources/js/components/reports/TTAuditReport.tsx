import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon,
  Search as SearchIcon,
  FileSpreadsheet,
  History,
  Eye,
  Filter,
  Download,
  Clock,
  User,
  AlertCircle,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Shield
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

// Audit Log Entry Interface
interface AuditLogEntry {
  id: string;
  timestamp: string;
  transactionNo: string;
  actionType: 'create' | 'edit' | 'approve' | 'post' | 'delete' | 'void';
  performedBy: string;
  details: string;
  status: 'completed' | 'pending' | 'failed';
  ipAddress: string;
  reason?: string;
}

// Transaction History Interface
interface TransactionHistory {
  id: string;
  transactionNo: string;
  date: string;
  customer: string;
  currency: string;
  amount: number;
  status: 'draft' | 'pending' | 'approved' | 'posted' | 'deleted' | 'voided';
  createdBy: string;
  createdAt: string;
  lastModified: string;
  modifiedBy: string;
  lifecycle: LifecycleEvent[];
}

interface LifecycleEvent {
  timestamp: string;
  action: string;
  user: string;
  oldValue?: string;
  newValue?: string;
  remarks?: string;
}

// Mock Audit Log Data
const mockAuditLogs: AuditLogEntry[] = [
  {
    id: 'AUD-001',
    timestamp: '2025-11-17 14:32:15',
    transactionNo: 'TT-131609',
    actionType: 'create',
    performedBy: 'Amanda Lee',
    details: 'Created new TT transaction for IDR 19,222,038.00',
    status: 'completed',
    ipAddress: '192.168.1.105'
  },
  {
    id: 'AUD-002',
    timestamp: '2025-11-17 14:35:22',
    transactionNo: 'TT-131609',
    actionType: 'edit',
    performedBy: 'Amanda Lee',
    details: 'Updated beneficiary details',
    status: 'completed',
    ipAddress: '192.168.1.105'
  },
  {
    id: 'AUD-003',
    timestamp: '2025-11-17 14:38:45',
    transactionNo: 'TT-131609',
    actionType: 'approve',
    performedBy: 'Admin User',
    details: 'Approved transaction for processing',
    status: 'completed',
    ipAddress: '192.168.1.100'
  },
  {
    id: 'AUD-004',
    timestamp: '2025-11-17 14:40:12',
    transactionNo: 'TT-131609',
    actionType: 'post',
    performedBy: 'Admin User',
    details: 'Posted transaction to ledger',
    status: 'completed',
    ipAddress: '192.168.1.100'
  },
  {
    id: 'AUD-005',
    timestamp: '2025-11-17 13:15:30',
    transactionNo: 'TT-131590',
    actionType: 'delete',
    performedBy: 'Amanda Lee',
    details: 'Deleted transaction',
    status: 'completed',
    ipAddress: '192.168.1.105',
    reason: 'Customer requested cancellation before approval'
  },
  {
    id: 'AUD-006',
    timestamp: '2025-11-17 12:45:18',
    transactionNo: 'TT-131585',
    actionType: 'void',
    performedBy: 'Admin User',
    details: 'Voided posted transaction',
    status: 'completed',
    ipAddress: '192.168.1.100',
    reason: 'Duplicate entry detected - original transaction TT-131580'
  },
  {
    id: 'AUD-007',
    timestamp: '2025-11-17 11:20:45',
    transactionNo: 'TT-131570',
    actionType: 'create',
    performedBy: 'Staff User 1',
    details: 'Created new TT transaction for MYR 8,229.84',
    status: 'completed',
    ipAddress: '192.168.1.110'
  },
  {
    id: 'AUD-008',
    timestamp: '2025-11-17 11:25:30',
    transactionNo: 'TT-131570',
    actionType: 'approve',
    performedBy: 'Admin User',
    details: 'Approved transaction for processing',
    status: 'completed',
    ipAddress: '192.168.1.100'
  }
];

// Mock Transaction History Data
const mockTransactionHistory: TransactionHistory[] = [
  {
    id: 'TXN-001',
    transactionNo: 'TT-131609',
    date: '2025-11-17',
    customer: 'John Doe',
    currency: 'IDR',
    amount: 19222038.00,
    status: 'posted',
    createdBy: 'Amanda Lee',
    createdAt: '2025-11-17 14:32:15',
    lastModified: '2025-11-17 14:40:12',
    modifiedBy: 'Admin User',
    lifecycle: [
      {
        timestamp: '2025-11-17 14:32:15',
        action: 'Created',
        user: 'Amanda Lee',
        remarks: 'Initial transaction creation'
      },
      {
        timestamp: '2025-11-17 14:35:22',
        action: 'Edited',
        user: 'Amanda Lee',
        oldValue: 'Bank: ABC Bank',
        newValue: 'Bank: XYZ Bank',
        remarks: 'Updated beneficiary bank details'
      },
      {
        timestamp: '2025-11-17 14:38:45',
        action: 'Approved',
        user: 'Admin User',
        remarks: 'Transaction approved for processing'
      },
      {
        timestamp: '2025-11-17 14:40:12',
        action: 'Posted',
        user: 'Admin User',
        remarks: 'Posted to ledger - Ref: LED-2025-001234'
      }
    ]
  },
  {
    id: 'TXN-002',
    transactionNo: 'TT-131590',
    date: '2025-11-17',
    customer: 'Jane Smith',
    currency: 'THB',
    amount: 7163.00,
    status: 'deleted',
    createdBy: 'Amanda Lee',
    createdAt: '2025-11-17 13:10:20',
    lastModified: '2025-11-17 13:15:30',
    modifiedBy: 'Amanda Lee',
    lifecycle: [
      {
        timestamp: '2025-11-17 13:10:20',
        action: 'Created',
        user: 'Amanda Lee',
        remarks: 'Initial transaction creation'
      },
      {
        timestamp: '2025-11-17 13:15:30',
        action: 'Deleted',
        user: 'Amanda Lee',
        remarks: 'Customer requested cancellation before approval'
      }
    ]
  },
  {
    id: 'TXN-003',
    transactionNo: 'TT-131585',
    date: '2025-11-17',
    customer: 'Robert Chen',
    currency: 'MYR',
    amount: 8229.84,
    status: 'voided',
    createdBy: 'Staff User 1',
    createdAt: '2025-11-17 12:30:15',
    lastModified: '2025-11-17 12:45:18',
    modifiedBy: 'Admin User',
    lifecycle: [
      {
        timestamp: '2025-11-17 12:30:15',
        action: 'Created',
        user: 'Staff User 1',
        remarks: 'Initial transaction creation'
      },
      {
        timestamp: '2025-11-17 12:35:20',
        action: 'Approved',
        user: 'Admin User',
        remarks: 'Transaction approved'
      },
      {
        timestamp: '2025-11-17 12:40:10',
        action: 'Posted',
        user: 'Admin User',
        remarks: 'Posted to ledger'
      },
      {
        timestamp: '2025-11-17 12:45:18',
        action: 'Voided',
        user: 'Admin User',
        remarks: 'Duplicate entry detected - original transaction TT-131580'
      }
    ]
  }
];

export default function TTAuditReport() {
  const [activeTab, setActiveTab] = useState('audit-log');
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('17-11-2025');
  const [user, setUser] = useState('all');
  const [actionType, setActionType] = useState('all');
  const [transactionNo, setTransactionNo] = useState('');
  const [status, setStatus] = useState('all');
  const [selectedTransaction, setSelectedTransaction] = useState<TransactionHistory | null>(null);

  const handleSearch = () => {
    toast.success('Search Completed', {
      description: `Found ${mockAuditLogs.length} audit entries`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Audit & History Log exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleExportExcel = () => {
    toast.success('Excel Export', {
      description: 'TT Audit & History Log exported successfully',
      icon: <FileSpreadsheet className="w-4 h-4" />
    });
  };

  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case 'create': return <CheckCircle className="w-4 h-4" />;
      case 'edit': return <Edit className="w-4 h-4" />;
      case 'approve': return <Shield className="w-4 h-4" />;
      case 'post': return <CheckCircle className="w-4 h-4" />;
      case 'delete': return <Trash2 className="w-4 h-4" />;
      case 'void': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getActionBadgeColor = (actionType: string) => {
    switch (actionType) {
      case 'create': return 'bg-blue-100 text-blue-700';
      case 'edit': return 'bg-yellow-100 text-yellow-700';
      case 'approve': return 'bg-green-100 text-green-700';
      case 'post': return 'bg-purple-100 text-purple-700';
      case 'delete': return 'bg-red-100 text-red-700';
      case 'void': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'approved': return 'bg-blue-100 text-blue-700';
      case 'posted': return 'bg-green-100 text-green-700';
      case 'deleted': return 'bg-red-100 text-red-700';
      case 'voided': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const renderAuditLog = () => {
    return (
      <div className="space-y-4">
        {/* Audit Log Table */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Timestamp</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Transaction No.</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Action Type</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Performed By</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Details</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {mockAuditLogs.map((log, index) => (
                  <tr
                    key={log.id}
                    className={`border-b hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="p-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{log.timestamp}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      <span className="text-blue-600 hover:underline cursor-pointer font-medium">
                        {log.transactionNo}
                      </span>
                    </td>
                    <td className="p-4 text-sm">
                      <Badge className={`${getActionBadgeColor(log.actionType)} gap-1.5`}>
                        {getActionIcon(log.actionType)}
                        {log.actionType.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{log.performedBy}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm max-w-md">
                      <p className="truncate" title={log.details}>{log.details}</p>
                      {log.reason && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span className="italic">Reason: {log.reason}</span>
                        </p>
                      )}
                    </td>
                    <td className="p-4 text-sm">
                      <Badge 
                        className={
                          log.status === 'completed' 
                            ? 'bg-green-100 text-green-700' 
                            : log.status === 'failed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }
                      >
                        {log.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-500">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Actions</p>
                <p className="text-2xl font-semibold mt-1">{mockAuditLogs.length}</p>
              </div>
              <History className="w-8 h-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Creates</p>
                <p className="text-2xl font-semibold mt-1">
                  {mockAuditLogs.filter(l => l.actionType === 'create').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Deletes/Voids</p>
                <p className="text-2xl font-semibold mt-1">
                  {mockAuditLogs.filter(l => l.actionType === 'delete' || l.actionType === 'void').length}
                </p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approvals</p>
                <p className="text-2xl font-semibold mt-1">
                  {mockAuditLogs.filter(l => l.actionType === 'approve').length}
                </p>
              </div>
              <Shield className="w-8 h-8 text-purple-500" />
            </div>
          </Card>
        </div>
      </div>
    );
  };

  const renderTransactionHistory = () => {
    return (
      <div className="space-y-4">
        {/* Transaction History Table */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Transaction No.</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Customer</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Currency</th>
                  <th className="text-right p-4 text-sm font-medium text-gray-600">Amount</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Created By</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Last Modified</th>
                  <th className="text-center p-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactionHistory.map((txn, index) => (
                  <tr
                    key={txn.id}
                    className={`border-b hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="p-4 text-sm">
                      <span className="text-blue-600 hover:underline cursor-pointer font-medium">
                        {txn.transactionNo}
                      </span>
                    </td>
                    <td className="p-4 text-sm">{txn.date}</td>
                    <td className="p-4 text-sm">{txn.customer}</td>
                    <td className="p-4 text-sm">
                      <Badge variant="outline">{txn.currency}</Badge>
                    </td>
                    <td className="p-4 text-sm text-right font-medium">
                      {txn.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-sm">
                      <Badge className={getStatusBadgeColor(txn.status)}>
                        {txn.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{txn.createdBy}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{txn.lastModified}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="gap-1.5"
                        onClick={() => setSelectedTransaction(txn)}
                      >
                        <Eye className="w-4 h-4" />
                        View Lifecycle
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Lifecycle Details Modal/Card */}
        {selectedTransaction && (
          <Card className="shadow-lg border-2 border-blue-200">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Transaction Lifecycle</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Transaction: <span className="font-medium text-blue-600">{selectedTransaction.transactionNo}</span>
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setSelectedTransaction(null)}
                >
                  Close
                </Button>
              </div>

              <div className="space-y-4">
                {selectedTransaction.lifecycle.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center
                        ${index === 0 ? 'bg-blue-100' : 
                          index === selectedTransaction.lifecycle.length - 1 ? 'bg-green-100' : 
                          'bg-gray-100'}
                      `}>
                        {getActionIcon(event.action.toLowerCase())}
                      </div>
                      {index < selectedTransaction.lifecycle.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-300 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-medium">{event.action}</span>
                        <Badge variant="outline" className="text-xs">
                          {event.user}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{event.timestamp}</p>
                      {event.oldValue && event.newValue && (
                        <div className="text-sm bg-gray-50 p-3 rounded-lg mt-2">
                          <p className="text-gray-500">
                            <span className="line-through">{event.oldValue}</span>
                            {' → '}
                            <span className="text-green-600 font-medium">{event.newValue}</span>
                          </p>
                        </div>
                      )}
                      {event.remarks && (
                        <p className="text-sm text-gray-700 mt-2 italic">"{event.remarks}"</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background p-8 lg:p-8 md:p-6 sm:p-4">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <History className="w-6 h-6 text-blue-600" />
            <h1>TT Audit & History Log</h1>
          </div>
          <p className="text-sm text-gray-600">
            Comprehensive audit trail and transaction lifecycle history for all TT operations
          </p>
        </div>

        {/* Filter Section */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-4 h-4 text-gray-600" />
              <h3 className="font-medium">Search & Filter</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-4">
              <div>
                <label className="block mb-2 text-sm">From Date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm">To Date</label>
                <div className="relative">
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm">User</label>
                <Select value={user} onValueChange={setUser}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="admin">Admin User</SelectItem>
                    <SelectItem value="amanda">Amanda Lee</SelectItem>
                    <SelectItem value="staff1">Staff User 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2 text-sm">Action Type</label>
                <Select value={actionType} onValueChange={setActionType}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="create">Create</SelectItem>
                    <SelectItem value="edit">Edit</SelectItem>
                    <SelectItem value="approve">Approve</SelectItem>
                    <SelectItem value="post">Post</SelectItem>
                    <SelectItem value="delete">Delete</SelectItem>
                    <SelectItem value="void">Void</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2 text-sm">Status</label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="posted">Posted</SelectItem>
                    <SelectItem value="deleted">Deleted</SelectItem>
                    <SelectItem value="voided">Voided</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 max-w-md">
                <Input
                  value={transactionNo}
                  onChange={(e) => setTransactionNo(e.target.value)}
                  placeholder="Search by Transaction Number..."
                  className="bg-white border-gray-300"
                />
              </div>
              
              <Button 
                className="bg-blue-600 hover:bg-blue-700 gap-2"
                onClick={handleSearch}
              >
                <SearchIcon className="w-4 h-4" />
                Search
              </Button>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={handleExportPDF}
                >
                  <FileText className="w-4 h-4" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={handleExportExcel}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Excel
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="audit-log" className="gap-2">
              <Shield className="w-4 h-4" />
              Audit Log
            </TabsTrigger>
            <TabsTrigger value="transaction-history" className="gap-2">
              <History className="w-4 h-4" />
              Transaction History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="audit-log">
            {renderAuditLog()}
          </TabsContent>

          <TabsContent value="transaction-history">
            {renderTransactionHistory()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
