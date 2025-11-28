import React, { useState } from 'react';
import {
  Search,
  Download,
  FileText,
  Calendar as CalendarIcon,
  TrendingUp,
  Users,
  Wallet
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
import { toast } from 'sonner@2.0.3';

interface TransactionData {
  id: string;
  date: string;
  customerAmount: number;
  customerCommission: number;
  customerTotal: number;
  agentAmount: number;
  agentCommission: number;
  agentTotal: number;
  profitAmount: number;
  profitCommission: number;
  profitTotal: number;
  type: string;
  currencyCode: string;
  customerCode: string;
  agentCode: string;
}

const mockTransactionData: TransactionData[] = [
  {
    id: '1',
    date: '11-11-2025',
    customerAmount: 5000.00,
    customerCommission: 50.00,
    customerTotal: 5050.00,
    agentAmount: 4800.00,
    agentCommission: 48.00,
    agentTotal: 4848.00,
    profitAmount: 200.00,
    profitCommission: 2.00,
    profitTotal: 202.00,
    type: 'Remittance',
    currencyCode: 'SGD',
    customerCode: 'CUST001',
    agentCode: 'AGT001'
  },
  {
    id: '2',
    date: '11-11-2025',
    customerAmount: 3200.00,
    customerCommission: 32.00,
    customerTotal: 3232.00,
    agentAmount: 3100.00,
    agentCommission: 31.00,
    agentTotal: 3131.00,
    profitAmount: 100.00,
    profitCommission: 1.00,
    profitTotal: 101.00,
    type: 'Exchange',
    currencyCode: 'USD',
    customerCode: 'CUST002',
    agentCode: 'AGT002'
  },
];

export default function TTTransactionSummary() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [type, setType] = useState('all');
  const [currencyCode, setCurrencyCode] = useState('');
  const [customerCode, setCustomerCode] = useState('');
  const [agentCode, setAgentCode] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter data
  const filteredData = mockTransactionData.filter(item => {
    const matchesSearch = 
      item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.agentCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = type === 'all' || item.type === type;
    const matchesCurrency = !currencyCode || item.currencyCode.toLowerCase().includes(currencyCode.toLowerCase());
    const matchesCustomer = !customerCode || item.customerCode.toLowerCase().includes(customerCode.toLowerCase());
    const matchesAgent = !agentCode || item.agentCode.toLowerCase().includes(agentCode.toLowerCase());
    
    return matchesSearch && matchesType && matchesCurrency && matchesCustomer && matchesAgent;
  });

  // Calculate totals
  const calculateTotals = (data: TransactionData[]) => {
    return {
      customerAmount: data.reduce((sum, item) => sum + item.customerAmount, 0),
      customerCommission: data.reduce((sum, item) => sum + item.customerCommission, 0),
      customerTotal: data.reduce((sum, item) => sum + item.customerTotal, 0),
      agentAmount: data.reduce((sum, item) => sum + item.agentAmount, 0),
      agentCommission: data.reduce((sum, item) => sum + item.agentCommission, 0),
      agentTotal: data.reduce((sum, item) => sum + item.agentTotal, 0),
      profitAmount: data.reduce((sum, item) => sum + item.profitAmount, 0),
      profitCommission: data.reduce((sum, item) => sum + item.profitCommission, 0),
      profitTotal: data.reduce((sum, item) => sum + item.profitTotal, 0),
    };
  };

  const totals = calculateTotals(filteredData);

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${filteredData.length} transactions`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Transaction Summary exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Date', 'Customer Amount', 'Customer Commission', 'Customer Total', 'Agent Amount', 'Agent Commission', 'Agent Total', 'Profit Amount', 'Profit Commission', 'Profit Total'],
      ...filteredData.map(item => [
        item.date,
        item.customerAmount.toFixed(2),
        item.customerCommission.toFixed(2),
        item.customerTotal.toFixed(2),
        item.agentAmount.toFixed(2),
        item.agentCommission.toFixed(2),
        item.agentTotal.toFixed(2),
        item.profitAmount.toFixed(2),
        item.profitCommission.toFixed(2),
        item.profitTotal.toFixed(2)
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tt-transaction-summary-${fromDate}-to-${toDate}.csv`;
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
          <h1 className="mb-1">TT Transaction Summary</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            {/* First Row */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block mb-2">From Date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white"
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
                    className="bg-white"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2">Type</label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select an Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Remittance">Remittance</SelectItem>
                    <SelectItem value="Exchange">Exchange</SelectItem>
                    <SelectItem value="Transfer">Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="block mb-2">Cur Code</label>
                <Input
                  value={currencyCode}
                  onChange={(e) => setCurrencyCode(e.target.value)}
                  placeholder="Currency code"
                  className="bg-white"
                />
              </div>

              <div>
                <label className="block mb-2">Cust Code</label>
                <Input
                  value={customerCode}
                  onChange={(e) => setCustomerCode(e.target.value)}
                  placeholder="Customer Code"
                  className="bg-white"
                />
              </div>

              <div>
                <label className="block mb-2">Agent Code</label>
                <Input
                  value={agentCode}
                  onChange={(e) => setAgentCode(e.target.value)}
                  placeholder="Agent Code"
                  className="bg-white"
                />
              </div>

              <div className="flex items-end gap-2">
                <Button 
                  className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2"
                  onClick={handleSubmit}
                >
                  <Search className="w-4 h-4" />
                  Submit
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  onClick={handleExportPDF}
                >
                  <FileText className="w-4 h-4" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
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
        <div className="grid grid-cols-3 gap-6 py-4 px-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Customer Total</p>
            <p className="text-lg">{totals.customerTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">Agent Total</p>
            <p className="text-lg">{totals.agentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">Profit Total</p>
            <p className="text-lg text-green-600">{totals.profitTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>

        {/* Data Table */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gradient-to-r from-gray-50 to-gray-100">
                  <th className="text-left p-4 border-r border-gray-200" rowSpan={2}>Date</th>
                  <th className="text-center p-4 border-r border-gray-200" colSpan={3}>Customer</th>
                  <th className="text-center p-4 border-r border-gray-200" colSpan={3}>Agent</th>
                  <th className="text-center p-4" colSpan={3}>Profit</th>
                </tr>
                <tr className="border-b bg-gradient-to-r from-gray-50 to-gray-100">
                  <th className="text-right p-4 border-r border-gray-200">Amount</th>
                  <th className="text-right p-4 border-r border-gray-200">Commission</th>
                  <th className="text-right p-4 border-r border-gray-200">Total</th>
                  <th className="text-right p-4 border-r border-gray-200">Amount</th>
                  <th className="text-right p-4 border-r border-gray-200">Commission</th>
                  <th className="text-right p-4 border-r border-gray-200">Total</th>
                  <th className="text-right p-4 border-r border-gray-200">Profit Amount</th>
                  <th className="text-right p-4 border-r border-gray-200">Profit Commission</th>
                  <th className="text-right p-4">Profit Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-12">
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="w-12 h-12 text-gray-300" />
                        <p className="text-muted-foreground">Not Found Data!</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredData.map((item, index) => (
                      <tr
                        key={item.id}
                        className={`border-b hover:bg-gray-50 transition-colors ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                        }`}
                      >
                        <td className="p-4 border-r border-gray-200">
                          <span className="text-sm">{item.date}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.customerAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.customerCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.customerTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.agentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.agentCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm">{item.agentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm text-green-600">{item.profitAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right border-r border-gray-200">
                          <span className="text-sm text-green-600">{item.profitCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm text-green-600">{item.profitTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                      </tr>
                    ))}
                    {/* Totals Row */}
                    <tr className="bg-gradient-to-r from-blue-50 to-blue-100 border-t-2 border-blue-300">
                      <td className="p-4 border-r border-gray-200">
                        <span className="text-sm">Total</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.customerAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.customerCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.customerTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.agentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.agentCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm">{totals.agentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm text-green-600">{totals.profitAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right border-r border-gray-200">
                        <span className="text-sm text-green-600">{totals.profitCommission.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-sm text-green-600">{totals.profitTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}