import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon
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
import { toast } from 'sonner@2.0.3';

interface DeletedTransaction {
  id: string;
  sNo: number;
  transNo: string;
  tranDate: string;
  customerCode: string;
  beneficiaryName: string;
  remarks: string;
  currency: string;
  exRate: number;
  fAmount: number;
  lAmount: number;
  totalAmount: number;
}

const mockDeletedData: DeletedTransaction[] = [
  // Empty array for "No data available" state
];

export default function TTDeletedReport() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${mockDeletedData.length} deleted transactions`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Deleted Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['S.No.', 'Trans No', 'Tran Date', 'Customer Code', 'Beneficiary Name', 'Remarks', 'Currency', 'Ex.Rate', 'F.Amount', 'L.Amount', 'Total Amount'],
      ...mockDeletedData.map(item => [
        item.sNo,
        item.transNo,
        item.tranDate,
        item.customerCode,
        item.beneficiaryName,
        item.remarks,
        item.currency,
        item.exRate.toFixed(4),
        item.fAmount.toFixed(2),
        item.lAmount.toFixed(2),
        item.totalAmount.toFixed(2)
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tt-deleted-report-${fromDate}-to-${toDate}.csv`;
    a.click();

    toast.success('CSV Export', {
      description: `${mockDeletedData.length} records exported to CSV`
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Deleted Report</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-end gap-4">
              <div>
                <label className="block mb-2">From date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[180px]"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2">To date</label>
                <div className="relative">
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[180px]"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleSubmit}
              >
                Submit
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleExportPDF}
              >
                PDF
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleExportCSV}
              >
                CSV
              </Button>
            </div>
          </div>
        </Card>

        {/* Table Card */}
        <Card className="shadow-sm">
          {/* Entries selector */}
          <div className="p-4 border-b flex items-center gap-2">
            <span className="text-sm">Show</span>
            <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
              <SelectTrigger className="w-[80px] h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm">entries</span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4">S.No.</th>
                  <th className="text-left p-4">Trans No</th>
                  <th className="text-left p-4">Tran Date</th>
                  <th className="text-left p-4">Customer Code</th>
                  <th className="text-left p-4">Beneficiary Name</th>
                  <th className="text-left p-4">Remarks</th>
                  <th className="text-left p-4">Currency</th>
                  <th className="text-right p-4">Ex.Rate</th>
                  <th className="text-right p-4">F.Amount</th>
                  <th className="text-right p-4">L.Amount</th>
                  <th className="text-right p-4">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {mockDeletedData.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="text-center py-12">
                      <p className="text-muted-foreground">No data available in table</p>
                    </td>
                  </tr>
                ) : (
                  mockDeletedData.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-4">
                        <span className="text-sm">{item.sNo}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.transNo}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.tranDate}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.customerCode}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.beneficiaryName}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.remarks}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.currency}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.exRate.toFixed(4)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.fAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.lAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={mockDeletedData.length === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Next
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}