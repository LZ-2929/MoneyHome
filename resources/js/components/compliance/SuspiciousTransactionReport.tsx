import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog';
import { 
  AlertTriangle,
  Search,
  Calendar as CalendarIcon,
  Download,
  Eye,
  FileText,
  Shield,
  Clock,
  CheckCircle2,
  XCircle,
  Send
} from 'lucide-react';
import { toast } from 'sonner';

interface STRReport {
  id: string;
  reportNumber: string;
  customerName: string;
  customerId: string;
  transactionDate: string;
  amount: string;
  currency: string;
  description: string;
  status: 'Pending Review' | 'Under Investigation' | 'Reported to Authority' | 'Closed';
  priority: 'High' | 'Medium' | 'Low';
  flaggedBy: string;
  flaggedDate: string;
  indicators: string[];
}

export default function SuspiciousTransactionReport() {
  const [fromDate, setFromDate] = useState<Date>(new Date(new Date().setDate(new Date().getDate() - 30)));
  const [toDate, setToDate] = useState<Date>(new Date());
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<STRReport | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionNotes, setSubmissionNotes] = useState('');

  // Mock data
  const [reports] = useState<STRReport[]>([
    {
      id: '1',
      reportNumber: 'STR-2025-0001',
      customerName: 'John Anderson',
      customerId: 'CC-2024-1234',
      transactionDate: '2025-10-25T14:30:00',
      amount: '85,000.00',
      currency: 'SGD',
      description: 'Multiple large cash deposits in short timeframe',
      status: 'Under Investigation',
      priority: 'High',
      flaggedBy: 'System Auto-Detection',
      flaggedDate: '2025-10-25T15:00:00',
      indicators: ['Rapid Succession', 'Structuring Pattern', 'No Business Justification']
    },
    {
      id: '2',
      reportNumber: 'STR-2025-0002',
      customerName: 'Global Trading Ltd',
      customerId: 'CP-2024-5678',
      transactionDate: '2025-10-20T10:15:00',
      amount: '150,000.00',
      currency: 'USD',
      description: 'Unusual transaction pattern with high-risk jurisdiction',
      status: 'Pending Review',
      priority: 'High',
      flaggedBy: 'Compliance Officer',
      flaggedDate: '2025-10-20T16:30:00',
      indicators: ['High Risk Country', 'Unusual Pattern', 'Large Amount']
    },
    {
      id: '3',
      reportNumber: 'STR-2025-0003',
      customerName: 'Sarah Chen',
      customerId: 'CC-2024-2345',
      transactionDate: '2025-10-15T09:00:00',
      amount: '45,000.00',
      currency: 'SGD',
      description: 'Transaction inconsistent with customer profile',
      status: 'Reported to Authority',
      priority: 'Medium',
      flaggedBy: 'System Auto-Detection',
      flaggedDate: '2025-10-15T11:00:00',
      indicators: ['Profile Mismatch', 'Sudden Large Transaction']
    },
    {
      id: '4',
      reportNumber: 'STR-2024-0098',
      customerName: 'Tech Innovations Pte Ltd',
      customerId: 'CP-2024-9012',
      transactionDate: '2025-09-28T16:45:00',
      amount: '200,000.00',
      currency: 'EUR',
      description: 'Complex transaction structure with unclear beneficiary',
      status: 'Closed',
      priority: 'Low',
      flaggedBy: 'Compliance Team',
      flaggedDate: '2025-09-29T10:00:00',
      indicators: ['Complex Structure', 'Unclear Beneficiary']
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending Review':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Under Investigation':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Reported to Authority':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Closed':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Medium':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || report.priority === priorityFilter;
    const matchesSearch = 
      report.reportNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.customerId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const handleViewDetails = (report: STRReport) => {
    setSelectedReport(report);
    setShowDetailsModal(true);
  };

  const handleSubmitToAuthority = () => {
    toast.success('STR submitted to authority successfully', {
      description: `Report ${selectedReport?.reportNumber} has been filed.`
    });
    setShowSubmitModal(false);
    setSubmissionNotes('');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
            <div>
              <h1 className="mb-1">Suspicious Transaction Report (STR)</h1>
              <p className="text-muted-foreground">
                Monitor and manage suspicious transaction reports for AML compliance
              </p>
            </div>
          </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Review</p>
                <p className="text-2xl">1</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Under Investigation</p>
                <p className="text-2xl">1</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Reported</p>
                <p className="text-2xl">1</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total This Month</p>
                <p className="text-2xl">4</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <FileText className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg">
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-4">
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
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Report #, Customer name, ID..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Pending Review">Pending Review</SelectItem>
                    <SelectItem value="Under Investigation">Under Investigation</SelectItem>
                    <SelectItem value="Reported to Authority">Reported to Authority</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className=" text-[#6B7280]">&nbsp;</Label>
                <Button 
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <Download className="w-4 h-4" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Reports Table */}
        <Card className="shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr>
                  <th className="px-6 py-4 text-left tracking-wider">Report #</th>
                  <th className="px-6 py-4 text-left tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left tracking-wider">Transaction Date</th>
                  <th className="px-6 py-4 text-left tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left tracking-wider">Priority</th>
                  <th className="px-6 py-4 text-left tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left tracking-wider">Flagged By</th>
                  <th className="px-6 py-4 text-left tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span>{report.reportNumber}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{report.customerName}</div>
                        <div className="text-sm text-gray-500">{report.customerId}</div>
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      {new Date(report.transactionDate).toLocaleDateString('en-SG')}
                    </td>
                    <td className="px-6 py-4">
                      <div>{report.currency} {report.amount}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getPriorityColor(report.priority)} border`}>
                        {report.priority}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getStatusColor(report.status)} border`}>
                        {report.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>{report.flaggedBy}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(report.flaggedDate).toLocaleDateString('en-SG')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        onClick={() => handleViewDetails(report)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
            Showing {filteredReports.length} of {reports.length} reports
          </div>
        </Card>

        {/* Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                STR Details - {selectedReport?.reportNumber}
              </DialogTitle>
              <DialogDescription>Detailed information about this suspicious transaction report</DialogDescription>
            </DialogHeader>

            {selectedReport && (
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">Customer Name</Label>
                    <p className="mt-1">{selectedReport.customerName}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Customer ID</Label>
                    <p className="mt-1">{selectedReport.customerId}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Transaction Date</Label>
                    <p className="mt-1">{new Date(selectedReport.transactionDate).toLocaleString('en-SG')}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Amount</Label>
                    <p className="mt-1">{selectedReport.currency} {selectedReport.amount}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Priority</Label>
                    <div className="mt-1">
                      <Badge className={`${getPriorityColor(selectedReport.priority)} border`}>
                        {selectedReport.priority}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Status</Label>
                    <div className="mt-1">
                      <Badge className={`${getStatusColor(selectedReport.status)} border`}>
                        {selectedReport.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Description</Label>
                  <p className="mt-1 p-3 bg-gray-50 rounded-lg border">{selectedReport.description}</p>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Red Flag Indicators</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedReport.indicators.map((indicator, index) => (
                      <Badge key={index} variant="outline" className="bg-red-50 text-red-700 border-red-300">
                        {indicator}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">Flagged By</Label>
                    <p className="mt-1">{selectedReport.flaggedBy}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Flagged Date</Label>
                    <p className="mt-1">{new Date(selectedReport.flaggedDate).toLocaleString('en-SG')}</p>
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              {selectedReport?.status === 'Pending Review' || selectedReport?.status === 'Under Investigation' ? (
                <Button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setShowSubmitModal(true);
                  }}
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                  Submit to Authority
                </Button>
              ) : null}
              <Button variant="outline" 
              className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetailsModal(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Submit to Authority Modal */}
        <Dialog open={showSubmitModal} onOpenChange={setShowSubmitModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit STR to Authority</DialogTitle>
              <DialogDescription>
                You are about to submit this suspicious transaction report to the regulatory authority.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Important:</strong> This action will officially file the STR with the relevant authority. 
                  Please ensure all information is accurate before proceeding.
                </p>
              </div>

              <div className="space-y-2">
                <Label>Additional Notes (Optional)</Label>
                <Textarea
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  placeholder="Add any additional context or notes for the authority..."
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitToAuthority} className="bg-red-600 hover:bg-red-700 gap-2">
                <Send className="w-4 h-4" />
                Confirm Submission
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}