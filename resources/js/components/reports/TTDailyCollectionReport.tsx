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
  unpostBank: number;
  unpostCash: number;
  unpostNets: number;
  unpostTotal: number;
  postBank: number;
  postCash: number;
  postNets: number;
  postTotal: number;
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
    unpostBank: 7163.00,
    unpostCash: 0.00,
    unpostNets: 0.00,
    unpostTotal: 0.00,
    postBank: 0.00,
    postCash: 300.00,
    postNets: 0.00,
    postTotal: 300.00
  },
  {
    description: 'SGD Received for Remittance on IDR',
    unpostBank: 420245808.00,
    unpostCash: 7650.00,
    unpostNets: 2392.00,
    unpostTotal: 9942.00,
    postBank: 14073.50,
    postCash: 10699.00,
    postNets: 0.00,
    postTotal: 24772.50
  },
  {
    description: 'SGD Received for Remittance on MYR',
    unpostBank: 13634.69,
    unpostCash: 0.00,
    unpostNets: 1392.00,
    unpostTotal: 1392.00,
    postBank: 2600.00,
    postCash: 327.00,
    postNets: 0.00,
    postTotal: 2927.00
  },
  {
    description: 'SGD Received for Remittance on RMB',
    unpostBank: 1510.00,
    unpostCash: 302.00,
    unpostNets: 0.00,
    unpostTotal: 302.00,
    postBank: 0.00,
    postCash: 0.00,
    postNets: 0.00,
    postTotal: 0.00
  }
];

const mockAgentCurrencyData: AgentCurrencyBreakdown[] = [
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
  },
  {
    agent: 'for Express Services THB',
    bsi: 0.00,
    qxc: 7163.00,
    total: 7163.00
  }
];

const mockAgentTransactionData: AgentTransactionBreakdown[] = [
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
  },
  {
    agent: 'for Express Services THB',
    bsi: 0,
    qxc: 1,
    total: 1
  }
];

export default function TTDailyCollectionReport() {
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [user, setUser] = useState('all');

  const totalTransactions = 38;
  const fcAmount = 37796.00;
  const localAmount = 333.00;
  const svc = 0.00;
  const misc = 0.00;
  const sgdAmount = 38129.00;

  const receivedOverseasRemittance = 37796.00;
  const serviceCharges = 333.00;
  const grandTotal = 38129.00;

  // Calculate totals for remittance breakdown
  const unpostTotals = {
    bank: mockRemittanceData.reduce((sum, item) => sum + item.unpostBank, 0),
    cash: mockRemittanceData.reduce((sum, item) => sum + item.unpostCash, 0),
    nets: mockRemittanceData.reduce((sum, item) => sum + item.unpostNets, 0),
    total: mockRemittanceData.reduce((sum, item) => sum + item.unpostTotal, 0)
  };

  const postTotals = {
    bank: mockRemittanceData.reduce((sum, item) => sum + item.postBank, 0),
    cash: mockRemittanceData.reduce((sum, item) => sum + item.postCash, 0),
    nets: mockRemittanceData.reduce((sum, item) => sum + item.postNets, 0),
    total: mockRemittanceData.reduce((sum, item) => sum + item.postTotal, 0)
  };

  const handleSearch = () => {
    toast.success('Search Completed', {
      description: `Found ${totalTransactions} transactions`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Daily Collection Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Daily Collection Report</h1>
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
                    <p className="text-sm">{fcAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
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
                    <p className="text-sm">{sgdAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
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
                    <span className="w-32 text-right text-sm">{receivedOverseasRemittance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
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
                  <span className="w-32 text-right text-sm">{grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Type Of Remittance Breakdown */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3"></th>
                    <th colSpan={4} className="text-center p-3 border-b">Unpost</th>
                    <th colSpan={4} className="text-center p-3 border-b">Post</th>
                  </tr>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3">Type Of Remittance Breakdown:</th>
                    <th className="text-right p-3">BANK</th>
                    <th className="text-right p-3">CASH</th>
                    <th className="text-right p-3">NETS</th>
                    <th className="text-right p-3">Total</th>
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
                      <td className="p-3 text-sm text-right">{item.unpostBank.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.unpostCash.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.unpostNets.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.unpostTotal.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.postBank.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.postCash.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.postNets.toFixed(2)}</td>
                      <td className="p-3 text-sm text-right">{item.postTotal.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-100 border-t-2">
                    <td className="p-3 text-sm"></td>
                    <td className="p-3 text-sm text-right">{unpostTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{unpostTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{unpostTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{unpostTotals.total.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.total.toFixed(2)}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 text-sm" colSpan={5}></td>
                    <td className="p-3 text-sm text-right">{postTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right">{postTotals.total.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Agent Breakdown - Currency */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3">Agent Breakdown in terms of Currencies:</th>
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
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3">Agent Breakdown in terms of Transactions:</th>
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