import React, { useState } from 'react';
import {
  Download,
  FileText,
  Calendar as CalendarIcon
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'sonner@2.0.3';

interface TTHistoryData {
  id: string;
  tranNo: string;
  type: string;
  remarks: string;
  createdBy: string;
  date: string;
}

const mockHistoryData: TTHistoryData[] = [
  {
    id: '1',
    tranNo: '99652',
    type: 'Funds Returned',
    remarks: 'Bank rejected due to insufficient details',
    createdBy: 'admin123',
    date: '11-11-2025'
  },
  {
    id: '2',
    tranNo: 'S1031',
    type: 'Amendment',
    remarks: 'Amend receipt',
    createdBy: 'AMANDA',
    date: '11-11-2025'
  },
  {
    id: '3',
    tranNo: '91075',
    type: 'Amendment',
    remarks: 'Amend receipt',
    createdBy: 'AMANDA',
    date: '11-11-2025'
  },
  {
    id: '4',
    tranNo: '89234',
    type: 'Cancelled',
    remarks: 'Customer requested cancellation',
    createdBy: 'admin123',
    date: '10-11-2025'
  },
  {
    id: '5',
    tranNo: 'S1045',
    type: 'Amendment',
    remarks: 'Update beneficiary details',
    createdBy: 'AMANDA',
    date: '10-11-2025'
  }
];

export default function TTHistoryReport() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [includingDate, setIncludingDate] = useState(false);
  const [type, setType] = useState('');

  // Filter data
  const filteredData = mockHistoryData.filter(item => {
    const matchesType = !type || item.type === type;
    return matchesType;
  });

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${filteredData.length} history records`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT History Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['TranNo', 'Type', 'Remarks', 'Created By'],
      ...filteredData.map(item => [
        item.tranNo,
        item.type,
        item.remarks,
        item.createdBy
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tt-history-report-${fromDate}-to-${toDate}.csv`;
    a.click();

    toast.success('CSV Export', {
      description: `${filteredData.length} records exported to CSV`
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT History Report</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-end gap-4">
              <div>
                <label className="block mb-2">Date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[180px] border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 opacity-0">To</label>
                <div className="relative">
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white w-[180px] border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex items-center gap-2 h-10">
                <Checkbox 
                  id="includingDate" 
                  checked={includingDate}
                  onCheckedChange={(checked) => setIncludingDate(checked as boolean)}
                  className="border-gray-300"
                />
                <label htmlFor="includingDate" className="cursor-pointer select-none">
                  Including Date
                </label>
              </div>

              <div>
                <label className="block mb-2">Type</label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="bg-white border-gray-300 w-[180px]">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Funds Returned">Funds Returned</SelectItem>
                    <SelectItem value="Amendment">Amendment</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                    <SelectItem value="Updated">Updated</SelectItem>
                  </SelectContent>
                </Select>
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
              <Button
                className="bg-cyan-500 hover:bg-cyan-600"
                onClick={handleExportCSV}
              >
                CSV
              </Button>
            </div>
          </div>
        </Card>

        {/* Table Card */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4">TranNo</th>
                  <th className="text-left p-4">Type</th>
                  <th className="text-left p-4">Remarks</th>
                  <th className="text-left p-4">Created By</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12">
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-12 h-12 text-gray-300" />
                        <p className="text-muted-foreground">No data available in table</p>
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
                        <span className="text-sm">{item.tranNo}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.type}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.remarks}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-sm">{item.createdBy}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}