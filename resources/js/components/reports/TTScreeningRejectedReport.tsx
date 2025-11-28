import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight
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

interface ScreeningRejectedData {
  id: string;
  sNo: number;
  transNo: string;
  customerName: string;
  agentName: string;
  type: string;
  currencyCode: string;
  rate: number;
  localAmt: number;
  comm: number;
  totalAmt: number;
  agentRate: number;
  agentComm: number;
  agentAmt: number;
  profit: number;
  commProfit: number;
}

const mockScreeningData: ScreeningRejectedData[] = [
  // Empty for now - would contain screening rejected transactions
];

export default function TTScreeningRejectedReport() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${mockScreeningData.length} screening rejected records`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Screening Rejected Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    const totalPages = Math.ceil(mockScreeningData.length / parseInt(entriesPerPage));
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Screening Rejected Report</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-end gap-4">
              <div>
                <label className="block mb-2">From Date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[200px] border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2">To Date</label>
                <div className="relative">
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[200px] border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <Button 
                className="bg-cyan-500 hover:bg-cyan-600"
                onClick={handleSubmit}
              >
                Submit
              </Button>
              <Button
                className="bg-cyan-500 hover:bg-cyan-600"
                onClick={handleExportPDF}
              >
                PDF
              </Button>
            </div>
          </div>
        </Card>

        {/* Entries Selector */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm">Show</span>
          <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
            <SelectTrigger className="w-20 h-9 bg-white border-gray-300">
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

        {/* Table Card */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4 whitespace-nowrap">SNo</th>
                  <th className="text-left p-4 whitespace-nowrap">Trans No</th>
                  <th className="text-left p-4 whitespace-nowrap">Customer Name</th>
                  <th className="text-left p-4 whitespace-nowrap">Agent Name</th>
                  <th className="text-left p-4 whitespace-nowrap">Type</th>
                  <th className="text-left p-4 whitespace-nowrap">Currency Code</th>
                  <th className="text-right p-4 whitespace-nowrap">Rate</th>
                  <th className="text-right p-4 whitespace-nowrap">Local Amt</th>
                  <th className="text-right p-4 whitespace-nowrap">Comm</th>
                  <th className="text-right p-4 whitespace-nowrap">Total Amt</th>
                  <th className="text-right p-4 whitespace-nowrap">Agent Rate</th>
                  <th className="text-right p-4 whitespace-nowrap">Agent Comm</th>
                  <th className="text-right p-4 whitespace-nowrap">Agent Amt</th>
                  <th className="text-right p-4 whitespace-nowrap">Profit</th>
                  <th className="text-right p-4 whitespace-nowrap">Comm Profit</th>
                </tr>
              </thead>
              <tbody>
                {mockScreeningData.length === 0 ? (
                  <tr>
                    <td colSpan={15} className="text-center py-12">
                      <p className="text-muted-foreground">No data available in table</p>
                    </td>
                  </tr>
                ) : (
                  mockScreeningData.map((item, index) => (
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
                        <span className="text-sm">{item.customerName}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.agentName}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.type}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.currencyCode}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.rate.toFixed(6)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.localAmt.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.comm.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.totalAmt.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.agentRate.toFixed(6)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.agentComm.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm">{item.agentAmt.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm text-green-600">{item.profit.toFixed(2)}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm text-green-600">{item.commProfit.toFixed(2)}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-end gap-2 p-4 border-t">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={mockScreeningData.length === 0 || currentPage >= Math.ceil(mockScreeningData.length / parseInt(entriesPerPage))}
              className="gap-1"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}