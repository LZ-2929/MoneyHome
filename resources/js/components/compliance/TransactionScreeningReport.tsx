import React, { useState } from 'react';
import {
  Search,
  Download,
  FileText,
  BookOpen,
  Calendar as CalendarIcon
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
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
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Label } from '../ui/label';
import { Calendar } from '../ui/calendar';

interface ScreeningRecord {
  id: string;
  receiptNo: string;
  transNo: string;
  screeningName: string;
  screeningType: 'Remit' | 'Beneficiary';
  screeningTime: string;
  matchScore: number;
  remarks: string;
  screeningStatus: 'Approved' | 'Pending' | 'Rejected';
}

const mockScreeningData: ScreeningRecord[] = [
  { id: '1', receiptNo: '126824', transNo: '131595', screeningName: 'AZHAR BIN OTHMAN', screeningType: 'Remit', screeningTime: '14/09/2025 13:35:03', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '2', receiptNo: '126824', transNo: '131595', screeningName: 'YAYAH JUARIAH', screeningType: 'Beneficiary', screeningTime: '10/11/2025 14:30:11', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '3', receiptNo: '126825', transNo: '131594', screeningName: 'WONDERFUL HELPER PRIVATE LIMITED', screeningType: 'Remit', screeningTime: '23/08/2025 13:40:05', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '4', receiptNo: '126825', transNo: '131594', screeningName: 'SURYANI', screeningType: 'Beneficiary', screeningTime: '10/11/2025 14:35:11', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '5', receiptNo: '126826', transNo: '131593', screeningName: 'ST EMPLOYMENT PTE LTD', screeningType: 'Remit', screeningTime: '20/08/2025 18:10:03', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '6', receiptNo: '126826', transNo: '131593', screeningName: 'NURKINAH', screeningType: 'Beneficiary', screeningTime: '10/11/2025 14:35:20', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '7', receiptNo: '126827', transNo: '131592', screeningName: 'LINA BINTI RAHMAN', screeningType: 'Remit', screeningTime: '15/09/2025 09:20:15', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '8', receiptNo: '126827', transNo: '131592', screeningName: 'AHMAD FAUZI', screeningType: 'Beneficiary', screeningTime: '10/11/2025 15:10:30', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
  { id: '9', receiptNo: '126828', transNo: '131591', screeningName: 'GLOBAL TRADING CO', screeningType: 'Remit', screeningTime: '18/09/2025 11:45:22', matchScore: 15, remarks: 'Minor similarity detected', screeningStatus: 'Approved' },
  { id: '10', receiptNo: '126828', transNo: '131591', screeningName: 'SITI NURHALIZA', screeningType: 'Beneficiary', screeningTime: '10/11/2025 15:20:45', matchScore: 0, remarks: '', screeningStatus: 'Approved' },
];

export default function TransactionScreeningReport() {
  const [screeningType, setScreeningType] = useState('all');
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [includeDateType, setIncludeDateType] = useState('transaction');
  const [screeningScore, setScreeningScore] = useState('all');
  const [transactionType, setTransactionType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<ScreeningRecord | null>(null);
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  // Filter data
  const filteredData = mockScreeningData.filter(item => {
    const matchesSearch = 
      item.transNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.screeningName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.receiptNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesScreeningType = screeningType === 'all' || item.screeningType === screeningType;
    const matchesTransactionType = transactionType === 'all';
    const matchesScore = screeningScore === 'all' || 
      (screeningScore === '0' && item.matchScore === 0) ||
      (screeningScore === '1-50' && item.matchScore > 0 && item.matchScore <= 50) ||
      (screeningScore === '51-100' && item.matchScore > 50);
    
    return matchesSearch && matchesScreeningType && matchesTransactionType && matchesScore;
  });

  const handleViewDetails = (record: ScreeningRecord) => {
    setSelectedRecord(record);
    setShowDetailsDialog(true);
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'Transaction screening report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleSubmit = () => {
    toast.success('Filters Applied', {
      description: `Showing ${filteredData.length} screening records`,
    });
  };

  return (
    <div className="p-8">
        {/* Filter Card */}
        <Card className="mb-6 shadow-sm">
          <div className="p-6">
            {/* First Row */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              {/* Screening Type */}
              <div className="space-y-2">
                <Label htmlFor="screening-type">Screening Type</Label>
                <Select value={screeningType} onValueChange={setScreeningType}>
                  <SelectTrigger id="screening-type">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Remit">Remit</SelectItem>
                    <SelectItem value="Beneficiary">Beneficiary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
                <div className="flex gap-2">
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
              </div>
              {/*Date Type */}
              <div className="space-y-2">
                <Label htmlFor="date-type">Date Type</Label>
                <Select value={includeDateType} onValueChange={setIncludeDateType}>
                  <SelectTrigger id="date-type">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transaction">Transaction Date</SelectItem>
                    <SelectItem value="screening">Screening Date</SelectItem>
                    <SelectItem value="created">Created Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {/* Second Row */}
            <div className="grid grid-cols-4 gap-4">
              {/* Screening Score */}
              <div className="space-y-2">
                <Label htmlFor="screening-score">Screening Score</Label>
                <Select value={screeningScore} onValueChange={setScreeningScore}>
                  <SelectTrigger id="screening-score">
                    <SelectValue placeholder="All Scores" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="0">0 (No Match)</SelectItem>
                    <SelectItem value="1-50">1-50 (Low Match)</SelectItem>
                    <SelectItem value="51-100">51-100 (High Match)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="transaction-type">Transaction Type</Label>
                <Select value={transactionType} onValueChange={setTransactionType}>
                  <SelectTrigger id="transaction-type">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="remittance">Remittance</SelectItem>
                    <SelectItem value="exchange">Money Exchange</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search By */}
              <div className="col-span-2 flex items-end gap-2">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="search-by">Search By</Label>
                  <Input
                    id="search-by"
                    placeholder="Search by Trans no / Name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-end gap-2">
                  <Button
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Submit
                  </Button>
                  <Button
                    onClick={handleExportPDF}
                    variant="outline"
                    className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Export PDF
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </Card>
        <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="location-filter">Location</Label>
            <Input 
             id="location-filter"
             defaultValue="L001"
             className="mt-2"
           />
          </div>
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
        </div>
        <div className="flex gap-2">
          <Button className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
            Submit
          </Button>
          <Button variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
          <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
          </Button>
          </div>
      </Card>

        {/* Entries Selector */}
        <div className="mb-4 flex items-center gap-2">
          <span>Show</span>
          <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
            <SelectTrigger className="w-20 h-9 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
          <span>entries</span>
        </div>

        {/* Table */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr>
                  <th className="text-left p-4">Receipt No</th>
                  <th className="text-left p-4">Trans No</th>
                  <th className="text-left p-4">Screening Name</th>
                  <th className="text-left p-4">Screening Type</th>
                  <th className="text-left p-4">Screening Time</th>
                  <th className="text-left p-4">% Match Score</th>
                  <th className="text-left p-4">Remarks</th>
                  <th className="text-left p-4">Screening Status</th>
                  <th className="text-center p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-12">
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-12 h-12 text-muted-foreground" />
                        <p className="text-muted-foreground">No screening records found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-4">
                        <span>{item.receiptNo}</span>
                      </td>
                      <td className="p-4">
                        <span>{item.transNo}</span>
                      </td>
                      <td className="p-4">
                        <span>{item.screeningName}</span>
                      </td>
                      <td className="p-4">
                        <span>{item.screeningType}</span>
                      </td>
                      <td className="p-4">
                        <span>{item.screeningTime}</span>
                      </td>
                      <td className="p-4">
                        <span className={
                          item.matchScore === 0 ? '' :
                          item.matchScore < 50 ? 'text-warning-status' :
                          'text-loss'
                        }>
                          {item.matchScore}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-muted-foreground">{item.remarks || '-'}</span>
                      </td>
                      <td className="p-4">
                        <Badge
                          className={
                            item.screeningStatus === 'Approved'
                              ? 'bg-success-light text-success-dark border-success-dark/30 border'
                              : item.screeningStatus === 'Pending'
                              ? 'bg-warning-light text-warning-dark border-warning-dark/30 border'
                              : 'bg-destructive-light text-destructive-dark border-destructive-dark/30 border'
                          }
                        >
                          {item.screeningStatus}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center">
                          <button
                            onClick={() => handleViewDetails(item)}
                            className="text-primary hover:text-primary/80 transition-colors"
                          >
                            <BookOpen className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-muted border-t text-muted-foreground">
            Showing {filteredData.length} of {mockScreeningData.length} screening records
          </div>
        </Card>

        {/* Details Dialog */}
        <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Screening Details
              </DialogTitle>
              <DialogDescription>
                Detailed information for screening record
              </DialogDescription>
            </DialogHeader>

            {selectedRecord && (
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-muted-foreground">Receipt No</label>
                    <p>{selectedRecord.receiptNo}</p>
                  </div>
                  <div>
                    <label className="block mb-1 text-muted-foreground">Transaction No</label>
                    <p>{selectedRecord.transNo}</p>
                  </div>
                  <div>
                    <label className="block mb-1 text-muted-foreground">Screening Name</label>
                    <p>{selectedRecord.screeningName}</p>
                  </div>
                  <div>
                    <label className="block mb-1 text-muted-foreground">Screening Type</label>
                    <p>{selectedRecord.screeningType}</p>
                  </div>
                  <div>
                    <label className="block mb-1 text-muted-foreground">Screening Time</label>
                    <p>{selectedRecord.screeningTime}</p>
                  </div>
                  <div>
                    <label className="block mb-1 text-muted-foreground">Match Score</label>
                    <p className={
                      selectedRecord.matchScore === 0 ? '' :
                      selectedRecord.matchScore < 50 ? 'text-warning-status' :
                      'text-loss'
                    }>
                      {selectedRecord.matchScore}%
                    </p>
                  </div>
                  <div className="col-span-2">
                    <label className="block mb-1 text-muted-foreground">Screening Status</label>
                    <Badge
                      className={
                        selectedRecord.screeningStatus === 'Approved'
                          ? 'bg-success-light text-success-dark border-success-dark/30 border'
                          : selectedRecord.screeningStatus === 'Pending'
                          ? 'bg-warning-light text-warning-dark border-warning-dark/30 border'
                          : 'bg-destructive-light text-destructive-dark border-destructive-dark/30 border'
                      }
                    >
                      {selectedRecord.screeningStatus}
                    </Badge>
                  </div>
                  {selectedRecord.remarks && (
                    <div className="col-span-2">
                      <label className="block mb-1 text-muted-foreground">Remarks</label>
                      <p>{selectedRecord.remarks}</p>
                    </div>
                  )}
                </div>

                {/* Additional Info Card */}
                <Card className="p-4 bg-muted mt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="text-gain">Screening Completed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Risk Level:</span>
                      <span className={
                        selectedRecord.matchScore === 0 ? 'text-gain' :
                        selectedRecord.matchScore < 50 ? 'text-warning-status' :
                        'text-loss'
                      }>
                        {selectedRecord.matchScore === 0 ? 'Low Risk' :
                         selectedRecord.matchScore < 50 ? 'Medium Risk' :
                         'High Risk'}
                      </span>
                    </div>
                  </div>
                </Card>

                <div className="flex gap-3 pt-2">
                  <Button
                    onClick={() => setShowDetailsDialog(false)}
                    variant="outline"
                    className="flex-1 gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      toast.success('Report Downloaded', {
                        description: 'Screening details exported to PDF',
                      });
                    }}
                    className="flex-1 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Download className="w-4 h-4" />
                    Download Report
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
  );
}