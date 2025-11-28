import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon,
  Search as SearchIcon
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

interface RemittanceBreakdown {
  description: string;
  bank: number;
  cash: number;
  nets: number;
  total: number;
}

interface AgentCurrencyBreakdown {
  agent: string;
  bsi: number;
  qxc: number;
  total: number;
}

interface AgentTransactionBreakdown {
  agent: string;
  bsi: number;
  qxc: number;
  total: number;
}

const mockRemittanceData: RemittanceBreakdown[] = [
  {
    description: 'SGD Received for Remittance on THB',
    bank: 0.00,
    cash: 300.00,
    nets: 0.00,
    total: 300.00
  },
  {
    description: 'SGD Received for Remittance on IDR',
    bank: 14073.50,
    cash: 10699.00,
    nets: 0.00,
    total: 24772.50
  },
  {
    description: 'SGD Received for Remittance on MYR',
    bank: 2600.00,
    cash: 327.00,
    nets: 0.00,
    total: 2927.00
  }
];

const mockAgentCurrencyData: AgentCurrencyBreakdown[] = [
  {
    agent: 'for Express Services THB',
    bsi: 0.00,
    qxc: 7163.00,
    total: 7163.00
  },
  {
    agent: 'for Express Services IDR',
    bsi: 202279048.00,
    qxc: 92254900.00,
    total: 294533948.00
  },
  {
    agent: 'for Express Services MYR',
    bsi: 0.00,
    qxc: 9234.69,
    total: 9234.69
  }
];

const mockAgentTransactionData: AgentTransactionBreakdown[] = [
  {
    agent: 'for Express Services THB',
    bsi: 0,
    qxc: 1,
    total: 1
  },
  {
    agent: 'for Express Services IDR',
    bsi: 17,
    qxc: 2,
    total: 19
  },
  {
    agent: 'for Express Services MYR',
    bsi: 0,
    qxc: 2,
    total: 2
  }
];

export default function TTDailySummaryReport() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [user, setUser] = useState('all');

  const totalTransactions = 22;
  const fcAmount = 26289.00;
  const localAmount = 204.00;
  const svc = 0.00;
  const misc = 0.00;
  const sgdAmount = 26493.00;

  const receivedOverseasRemittance = 26289.00;
  const serviceCharges = 204.00;
  const grandTotal = 26493.00;

  const remittanceTotals = {
    bank: mockRemittanceData.reduce((sum, item) => sum + item.bank, 0),
    cash: mockRemittanceData.reduce((sum, item) => sum + item.cash, 0),
    nets: mockRemittanceData.reduce((sum, item) => sum + item.nets, 0),
    total: mockRemittanceData.reduce((sum, item) => sum + item.total, 0)
  };

  const handleSearch = () => {
    toast.success('Search Completed', {
      description: `Found ${totalTransactions} transactions`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Daily Summary Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Daily Summary Report</h1>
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
                    className="bg-white w-[180px] border-gray-300"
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
                    className="bg-white w-[180px] border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2">User</label>
                <Select value={user} onValueChange={setUser}>
                  <SelectTrigger className="bg-white border-gray-300 w-[180px]">
                    <SelectValue placeholder="Select User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="amanda">AMANDA</SelectItem>
                    <SelectItem value="staff1">Staff 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                className="bg-cyan-500 hover:bg-cyan-600 gap-2"
                onClick={handleSearch}
              >
                <SearchIcon className="w-4 h-4" />
                Search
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

        {/* Summary Statistics and Company Summary - Combined */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            {/* Column Headers */}
            <div className="flex justify-end mb-3">
              <div className="flex gap-16">
                <div className="text-center min-w-[110px]">
                  <p className="text-sm">FC Amount</p>
                </div>
                <div className="text-center min-w-[110px]">
                  <p className="text-sm">Local<br/>Amount</p>
                </div>
                <div className="text-center min-w-[90px]">
                  <p className="text-sm">SVC</p>
                </div>
                <div className="text-center min-w-[90px]">
                  <p className="text-sm">Misc</p>
                </div>
                <div className="text-center min-w-[110px]">
                  <p className="text-sm">SGD<br/>Amount</p>
                </div>
              </div>
            </div>

            {/* Summary Statistics */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm">Total No.of Transactions : {totalTransactions}</p>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm">Grand Total</p>
                </div>
                <div className="flex gap-16">
                  <div className="text-right min-w-[110px]">
                    <p className="text-sm">{fcAmount.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[110px]">
                    <p className="text-sm">{localAmount.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px]">
                    <p className="text-sm">{svc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px]">
                    <p className="text-sm">{misc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[110px]">
                    <p className="text-sm">{sgdAmount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Summary */}
            <div>
              <h2 className="mb-4">SUMMARY OF HARATAN SERVICING PTE LTD (CITY PLAZA) FOR {fromDate} To {toDate}</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Received for Overseas Remittance</span>
                  <div className="flex gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{receivedOverseasRemittance.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">Service Charges Collected</span>
                  <div className="flex gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{serviceCharges.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-end py-2 border-t-2 border-gray-400">
                  <span className="w-32 text-right text-sm">{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Type Of Remittance Breakdown */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <h3 className="mb-4">Type Of Remittance Breakdown:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3"></th>
                    <th className="text-right p-3">BANK</th>
                    <th className="text-right p-3">CASH</th>
                    <th className="text-right p-3">NETS</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {mockRemittanceData.map((item, index) => (
                    <tr
                      key={index}
                      className={`border-b ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-3 text-sm">{item.description}</td>
                      <td className="p-3 text-sm text-right">{item.bank.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.cash.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.nets.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-100 border-t-2">
                    <td className="p-3 text-sm"></td>
                    <td className="p-3 text-sm text-right">{remittanceTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{remittanceTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{remittanceTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{remittanceTotals.total.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Agent Breakdown - Currency */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <h3 className="mb-4">Agent Breakdown in terms of Currencies:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3"></th>
                    <th className="text-right p-3">BSI</th>
                    <th className="text-right p-3">QXC</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAgentCurrencyData.map((item, index) => (
                    <tr
                      key={index}
                      className={`border-b ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-3 text-sm">{item.agent}</td>
                      <td className="p-3 text-sm text-right">{item.bsi.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                      <td className="p-3 text-sm text-right">{item.qxc.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                      <td className="p-3 text-sm text-right">{item.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Agent Breakdown - Transactions */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <h3 className="mb-4">Agent Breakdown in terms of Transactions:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3"></th>
                    <th className="text-right p-3">BSI</th>
                    <th className="text-right p-3">QXC</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAgentTransactionData.map((item, index) => (
                    <tr
                      key={index}
                      className={`border-b ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-3 text-sm">{item.agent}</td>
                      <td className="p-3 text-sm text-right">{item.bsi}</td>
                      <td className="p-3 text-sm text-right">{item.qxc}</td>
                      <td className="p-3 text-sm text-right">{item.total}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2">
                    <td className="p-3 text-sm"></td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right">{totalTransactions}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}