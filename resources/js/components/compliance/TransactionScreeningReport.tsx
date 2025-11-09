import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { 
  Shield,
  Search,
  Calendar as CalendarIcon,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Ban
} from 'lucide-react';
import { toast } from 'sonner';

interface ScreeningResult {
  id: string;
  transactionId: string;
  screeningDate: string;
  customerName: string;
  customerId: string;
  transactionAmount: string;
  currency: string;
  destinationCountry: string;
  beneficiaryName: string;
  screeningStatus: 'Clear' | 'Potential Match' | 'Confirmed Match' | 'Escalated';
  matchType: string | null;
  matchScore: number | null;
  listType: string | null;
  reviewedBy: string | null;
  reviewDate: string | null;
  action: 'Approved' | 'Rejected' | 'Pending Review' | 'Escalated';
}

export default function TransactionScreeningReport() {
  const [fromDate, setFromDate] = useState<Date>(new Date(new Date().setDate(new Date().getDate() - 7)));
  const [toDate, setToDate] = useState<Date>(new Date());
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScreening, setSelectedScreening] = useState<ScreeningResult | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'escalate'>('approve');

  // Mock data
  const [screenings] = useState<ScreeningResult[]>([
    {
      id: '1',
      transactionId: 'TXN-2025-10001',
      screeningDate: '2025-10-29T09:15:00',
      customerName: 'Ahmad Hassan',
      customerId: 'CC-2024-5643',
      transactionAmount: '75,000.00',
      currency: 'SGD',
      destinationCountry: 'Syria',
      beneficiaryName: 'Hassan Trading Co',
      screeningStatus: 'Potential Match',
      matchType: 'Sanctions List',
      matchScore: 85,
      listType: 'OFAC SDN',
      reviewedBy: null,
      reviewDate: null,
      action: 'Pending Review'
    },
    {
      id: '2',
      transactionId: 'TXN-2025-10002',
      screeningDate: '2025-10-29T10:30:00',
      customerName: 'Global Exports Ltd',
      customerId: 'CP-2024-8821',
      transactionAmount: '250,000.00',
      currency: 'USD',
      destinationCountry: 'Iran',
      beneficiaryName: 'Tehran Industrial Corp',
      screeningStatus: 'Confirmed Match',
      matchType: 'Sanctioned Entity',
      matchScore: 98,
      listType: 'UN Sanctions',
      reviewedBy: 'David Tan',
      reviewDate: '2025-10-29T11:00:00',
      action: 'Rejected'
    },
    {
      id: '3',
      transactionId: 'TXN-2025-10003',
      screeningDate: '2025-10-29T11:45:00',
      customerName: 'Sarah Johnson',
      customerId: 'CC-2024-3421',
      transactionAmount: '15,000.00',
      currency: 'SGD',
      destinationCountry: 'United Kingdom',
      beneficiaryName: 'Johnson Family Trust',
      screeningStatus: 'Clear',
      matchType: null,
      matchScore: null,
      listType: null,
      reviewedBy: 'System Auto',
      reviewDate: '2025-10-29T11:45:00',
      action: 'Approved'
    },
    {
      id: '4',
      transactionId: 'TXN-2025-10004',
      screeningDate: '2025-10-29T13:20:00',
      customerName: 'Diamond Trading International',
      customerId: 'CP-2024-1289',
      transactionAmount: '500,000.00',
      currency: 'EUR',
      destinationCountry: 'North Korea',
      beneficiaryName: 'State Trading Corp',
      screeningStatus: 'Confirmed Match',
      matchType: 'High Risk Jurisdiction',
      matchScore: 100,
      listType: 'FATF High Risk',
      reviewedBy: 'Sarah Lim',
      reviewDate: '2025-10-29T14:00:00',
      action: 'Escalated'
    },
    {
      id: '5',
      transactionId: 'TXN-2025-10005',
      screeningDate: '2025-10-29T14:10:00',
      customerName: 'Michael Chen',
      customerId: 'CC-2025-0102',
      transactionAmount: '8,500.00',
      currency: 'SGD',
      destinationCountry: 'Australia',
      beneficiaryName: 'Chen Properties Pty Ltd',
      screeningStatus: 'Clear',
      matchType: null,
      matchScore: null,
      listType: null,
      reviewedBy: 'System Auto',
      reviewDate: '2025-10-29T14:10:00',
      action: 'Approved'
    },
    {
      id: '6',
      transactionId: 'TXN-2025-10006',
      screeningDate: '2025-10-29T15:00:00',
      customerName: 'Viktor Petrov',
      customerId: 'CC-2024-7899',
      transactionAmount: '125,000.00',
      currency: 'USD',
      destinationCountry: 'Russia',
      beneficiaryName: 'Petrov Industries LLC',
      screeningStatus: 'Potential Match',
      matchType: 'PEP List',
      matchScore: 72,
      listType: 'World-Check PEP',
      reviewedBy: null,
      reviewDate: null,
      action: 'Pending Review'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Clear':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Potential Match':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Confirmed Match':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Escalated':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Rejected':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Pending Review':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Escalated':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-red-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-yellow-600';
  };

  const filteredScreenings = screenings.filter(screening => {
    const matchesStatus = statusFilter === 'all' || screening.screeningStatus === statusFilter;
    const matchesAction = actionFilter === 'all' || screening.action === actionFilter;
    const matchesSearch = 
      screening.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      screening.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      screening.beneficiaryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesAction && matchesSearch;
  });

  const handleViewDetails = (screening: ScreeningResult) => {
    setSelectedScreening(screening);
    setShowDetailsModal(true);
  };

  const handleStartReview = () => {
    setShowDetailsModal(false);
    setShowReviewModal(true);
  };

  const handleCompleteReview = () => {
    const actionText = reviewAction === 'approve' ? 'approved' : 
                      reviewAction === 'reject' ? 'rejected' : 'escalated';
    
    toast.success(`Transaction ${actionText}`, {
      description: `Transaction ${selectedScreening?.transactionId} has been ${actionText}.`
    });
    
    setShowReviewModal(false);
    setReviewNotes('');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-sidebar-foreground">Transaction Screening Report</h1>
              <p className="text-sm text-muted-foreground">
                Monitor sanctions and PEP screening results for all transactions
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Screened</p>
                <p className="text-2xl">{screenings.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Clear</p>
                <p className="text-2xl text-green-600">
                  {screenings.filter(s => s.screeningStatus === 'Clear').length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Potential Match</p>
                <p className="text-2xl text-yellow-600">
                  {screenings.filter(s => s.screeningStatus === 'Potential Match').length}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Confirmed Match</p>
                <p className="text-2xl text-red-600">
                  {screenings.filter(s => s.screeningStatus === 'Confirmed Match').length}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Review</p>
                <p className="text-2xl text-orange-600">
                  {screenings.filter(s => s.action === 'Pending Review').length}
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg">
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">From Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full h-11 rounded-lg justify-start text-left border-gray-300">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {fromDate.toLocaleDateString('en-SG', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={fromDate} onSelect={(date) => date && setFromDate(date)} />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">To Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full h-11 rounded-lg justify-start text-left border-gray-300">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {toDate.toLocaleDateString('en-SG', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={toDate} onSelect={(date) => date && setToDate(date)} />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Transaction ID, Customer, Beneficiary..."
                    className="h-11 rounded-lg pl-10 border-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Screening Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-11 rounded-lg border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Clear">Clear</SelectItem>
                    <SelectItem value="Potential Match">Potential Match</SelectItem>
                    <SelectItem value="Confirmed Match">Confirmed Match</SelectItem>
                    <SelectItem value="Escalated">Escalated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Action</Label>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="h-11 rounded-lg border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                    <SelectItem value="Pending Review">Pending Review</SelectItem>
                    <SelectItem value="Escalated">Escalated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">&nbsp;</Label>
                <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 gap-2">
                  <Download className="w-4 h-4" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Screenings Table */}
        <Card className="shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Transaction ID</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Beneficiary</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Match Score</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Action</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Review</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredScreenings.map((screening) => (
                  <tr key={screening.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm">{screening.transactionId}</span>
                      <div className="text-xs text-gray-500">
                        {new Date(screening.screeningDate).toLocaleDateString('en-SG')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{screening.customerName}</div>
                        <div className="text-sm text-gray-500">{screening.customerId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-sm">{screening.beneficiaryName}</div>
                        <div className="text-xs text-gray-500">{screening.destinationCountry}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{screening.currency} {screening.transactionAmount}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getStatusColor(screening.screeningStatus)} border`}>
                        {screening.screeningStatus}
                      </Badge>
                      {screening.listType && (
                        <div className="text-xs text-gray-500 mt-1">{screening.listType}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {screening.matchScore !== null ? (
                        <div className={`font-medium ${getMatchScoreColor(screening.matchScore)}`}>
                          {screening.matchScore}%
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getActionColor(screening.action)} border`}>
                        {screening.action}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        onClick={() => handleViewDetails(screening)}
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
            Showing {filteredScreenings.length} of {screenings.length} screening results
          </div>
        </Card>

        {/* Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Screening Details - {selectedScreening?.transactionId}
              </DialogTitle>
              <DialogDescription>Detailed screening information and match analysis</DialogDescription>
            </DialogHeader>

            {selectedScreening && (
              <div className="space-y-6 py-4 max-h-[600px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">Screening Date</Label>
                    <p className="mt-1">{new Date(selectedScreening.screeningDate).toLocaleString('en-SG')}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Screening Status</Label>
                    <div className="mt-1">
                      <Badge className={`${getStatusColor(selectedScreening.screeningStatus)} border`}>
                        {selectedScreening.screeningStatus}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-4">Transaction Details</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label className="text-xs text-muted-foreground">Customer Name</Label>
                      <p className="mt-1">{selectedScreening.customerName}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Customer ID</Label>
                      <p className="mt-1 font-mono text-sm">{selectedScreening.customerId}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Amount</Label>
                      <p className="mt-1 font-medium">{selectedScreening.currency} {selectedScreening.transactionAmount}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Destination Country</Label>
                      <p className="mt-1">{selectedScreening.destinationCountry}</p>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-xs text-muted-foreground">Beneficiary Name</Label>
                      <p className="mt-1">{selectedScreening.beneficiaryName}</p>
                    </div>
                  </div>
                </div>

                {selectedScreening.matchScore !== null && (
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-4">Screening Results</h4>
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <Label className="text-xs text-muted-foreground">Match Type</Label>
                        <p className="mt-1">{selectedScreening.matchType}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">List Type</Label>
                        <p className="mt-1">{selectedScreening.listType}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Match Score</Label>
                        <p className={`mt-1 font-medium ${getMatchScoreColor(selectedScreening.matchScore)}`}>
                          {selectedScreening.matchScore}%
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-700 mt-0.5" />
                        <div>
                          <p className="font-medium text-red-900">Potential Risk Detected</p>
                          <p className="text-sm text-red-800 mt-1">
                            This transaction has been flagged for {selectedScreening.matchType}. 
                            Please review carefully before proceeding.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedScreening.reviewedBy && (
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-4">Review Information</h4>
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <Label className="text-xs text-muted-foreground">Reviewed By</Label>
                        <p className="mt-1">{selectedScreening.reviewedBy}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Review Date</Label>
                        <p className="mt-1">
                          {selectedScreening.reviewDate 
                            ? new Date(selectedScreening.reviewDate).toLocaleDateString('en-SG')
                            : '-'}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Action Taken</Label>
                        <div className="mt-1">
                          <Badge className={`${getActionColor(selectedScreening.action)} border`}>
                            {selectedScreening.action}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <DialogFooter>
              {selectedScreening?.action === 'Pending Review' && (
                <Button
                  onClick={handleStartReview}
                  className="bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Start Review
                </Button>
              )}
              <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Review Modal */}
        <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Review Screening Result</DialogTitle>
              <DialogDescription>
                Complete the screening review for transaction {selectedScreening?.transactionId}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Review Action <span className="text-red-600">*</span></Label>
                <Select value={reviewAction} onValueChange={(val) => setReviewAction(val as any)}>
                  <SelectTrigger className="h-11 rounded-lg border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approve">Approve Transaction</SelectItem>
                    <SelectItem value="reject">Reject Transaction</SelectItem>
                    <SelectItem value="escalate">Escalate for Further Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Review Notes <span className="text-red-600">*</span></Label>
                <Textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder="Document your review decision and rationale..."
                  rows={6}
                  className="resize-none"
                />
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Important:</strong> All screening reviews are logged and auditable for compliance purposes.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCompleteReview} 
                className={`gap-2 ${
                  reviewAction === 'reject' ? 'bg-red-600 hover:bg-red-700' :
                  reviewAction === 'escalate' ? 'bg-orange-600 hover:bg-orange-700' :
                  'bg-green-600 hover:bg-green-700'
                }`}
              >
                {reviewAction === 'approve' && <CheckCircle2 className="w-4 h-4" />}
                {reviewAction === 'reject' && <Ban className="w-4 h-4" />}
                {reviewAction === 'escalate' && <AlertTriangle className="w-4 h-4" />}
                Complete Review
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
