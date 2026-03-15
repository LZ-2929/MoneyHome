import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon,
  Search as SearchIcon,
  BarChart3,
  TrendingUp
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
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Label } from '../ui/label';
import { Calendar } from '../ui/calendar';

// Interfaces
interface RemittanceBreakdown {
  description: string;
  bank: number;
  cash: number;
  nets: number;
  total: number;
}

interface RemittanceCollectionBreakdown {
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

// Mock Data for Daily Summary
const mockDailySummaryData: RemittanceBreakdown[] = [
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

// Mock Data for Daily Collection
const mockDailyCollectionData: RemittanceCollectionBreakdown[] = [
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

export default function TTDailyOperation() {
  const [activeTab, setActiveTab] = useState('summary');
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [user, setUser] = useState('all');

  // Daily Summary Stats
  const summaryStats = {
    totalTransactions: 22,
    fcAmount: 26289.00,
    localAmount: 204.00,
    svc: 0.00,
    misc: 0.00,
    sgdAmount: 26493.00,
    receivedOverseasRemittance: 26289.00,
    serviceCharges: 204.00,
    grandTotal: 26493.00
  };

  // Daily Collection Stats
  const collectionStats = {
    totalTransactions: 38,
    fcAmount: 37796.00,
    localAmount: 333.00,
    svc: 0.00,
    misc: 0.00,
    sgdAmount: 38129.00,
    receivedOverseasRemittance: 37796.00,
    serviceCharges: 333.00,
    grandTotal: 38129.00
  };

  const handleSearch = () => {
    const stats = activeTab === 'summary' ? summaryStats : collectionStats;
    toast.success('Search Completed', {
      description: `Found ${stats.totalTransactions} transactions`,
    });
  };

  const handleExportPDF = () => {
    const reportName = activeTab === 'summary' ? 'TT Daily Summary Report' : 'TT Daily Collection Report';
    toast.success('PDF Export', {
      description: `${reportName} exported successfully`,
      icon: <FileText className="w-4 h-4" />
    });
  };

  const renderDailySummary = () => {
    const remittanceTotals = {
      bank: mockDailySummaryData.reduce((sum, item) => sum + item.bank, 0),
      cash: mockDailySummaryData.reduce((sum, item) => sum + item.cash, 0),
      nets: mockDailySummaryData.reduce((sum, item) => sum + item.nets, 0),
      total: mockDailySummaryData.reduce((sum, item) => sum + item.total, 0)
    };

    return (
      <div className="space-y-6 max-w-[1800px] mx-auto">
        {/* Summary Statistics and Company Summary */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            {/* Column Headers */}
            <div className="flex justify-end mb-3 overflow-x-auto">
              <div className="flex gap-16 md:gap-8">
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">FC Amount</p>
                </div>
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">Local<br/>Amount</p>
                </div>
                <div className="text-center min-w-[90px] md:min-w-[70px]">
                  <p className="text-sm">SVC</p>
                </div>
                <div className="text-center min-w-[90px] md:min-w-[70px]">
                  <p className="text-sm">Misc</p>
                </div>
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">SGD<br/>Amount</p>
                </div>
              </div>
            </div>

            {/* Summary Statistics */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm">Total No. of Transactions : {summaryStats.totalTransactions}</p>
                </div>
              </div>
              <div className="flex items-start justify-between overflow-x-auto">
                <div className="flex-1">
                  <p className="text-sm">Grand Total</p>
                </div>
                <div className="flex gap-16 md:gap-8">
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{summaryStats.fcAmount.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{summaryStats.localAmount.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px] md:min-w-[70px]">
                    <p className="text-sm">{summaryStats.svc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px] md:min-w-[70px]">
                    <p className="text-sm">{summaryStats.misc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{summaryStats.sgdAmount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Summary */}
            <div>
              <h2 className="mb-4">SUMMARY OF HARATAN SERVICING PTE LTD (CITY PLAZA) FOR {fromDate.toLocaleDateString('en-SG')} To {toDate.toLocaleDateString('en-SG')}</h2>
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b gap-2 sm:gap-0">
                  <span className="text-sm">Received for Overseas Remittance</span>
                  <div className="flex gap-8 sm:gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{summaryStats.receivedOverseasRemittance.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b gap-2 sm:gap-0">
                  <span className="text-sm">Service Charges Collected</span>
                  <div className="flex gap-8 sm:gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{summaryStats.serviceCharges.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-end py-2 border-t-2 border-gray-400">
                  <span className="w-32 text-right text-sm">{summaryStats.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Type Of Remittance Breakdown */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Type Of Remittance Breakdown:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-left p-3"></th>
                    <th className="text-right p-3">BANK</th>
                    <th className="text-right p-3">CASH</th>
                    <th className="text-right p-3">NETS</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDailySummaryData.map((item, index) => (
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
                    <td className="p-3 text-sm font-medium">Total</td>
                    <td className="p-3 text-sm text-right font-medium">{remittanceTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{remittanceTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{remittanceTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{remittanceTotals.total.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Agent Breakdown - Currency */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Agent Breakdown in terms of Currencies:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-left p-3">Agent</th>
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
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Agent Breakdown in terms of Transactions:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-left p-3">Agent</th>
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
                  <tr className="border-t-2 bg-gray-100">
                    <td className="p-3 text-sm font-medium">Total Transactions</td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right font-medium">{summaryStats.totalTransactions}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const renderDailyCollection = () => {
    const unpostTotals = {
      bank: mockDailyCollectionData.reduce((sum, item) => sum + item.unpostBank, 0),
      cash: mockDailyCollectionData.reduce((sum, item) => sum + item.unpostCash, 0),
      nets: mockDailyCollectionData.reduce((sum, item) => sum + item.unpostNets, 0),
      total: mockDailyCollectionData.reduce((sum, item) => sum + item.unpostTotal, 0)
    };

    const postTotals = {
      bank: mockDailyCollectionData.reduce((sum, item) => sum + item.postBank, 0),
      cash: mockDailyCollectionData.reduce((sum, item) => sum + item.postCash, 0),
      nets: mockDailyCollectionData.reduce((sum, item) => sum + item.postNets, 0),
      total: mockDailyCollectionData.reduce((sum, item) => sum + item.postTotal, 0)
    };

    return (
      <div className="space-y-6">
        {/* Summary Statistics and Company Summary */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            {/* Column Headers */}
            <div className="flex justify-end mb-3 overflow-x-auto">
              <div className="flex gap-16 md:gap-8">
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">FC Amount</p>
                </div>
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">Local<br/>Amount</p>
                </div>
                <div className="text-center min-w-[90px] md:min-w-[70px]">
                  <p className="text-sm">SVC</p>
                </div>
                <div className="text-center min-w-[90px] md:min-w-[70px]">
                  <p className="text-sm">Misc</p>
                </div>
                <div className="text-center min-w-[110px] md:min-w-[90px]">
                  <p className="text-sm">SGD<br/>Amount</p>
                </div>
              </div>
            </div>

            {/* Summary Statistics */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm">Total No. of Transactions : {collectionStats.totalTransactions}</p>
                </div>
              </div>
              <div className="flex items-start justify-between overflow-x-auto">
                <div className="flex-1">
                  <p className="text-sm">Grand Total</p>
                </div>
                <div className="flex gap-16 md:gap-8">
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{collectionStats.fcAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                  </div>
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{collectionStats.localAmount.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px] md:min-w-[70px]">
                    <p className="text-sm">{collectionStats.svc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[90px] md:min-w-[70px]">
                    <p className="text-sm">{collectionStats.misc.toFixed(2)}</p>
                  </div>
                  <div className="text-right min-w-[110px] md:min-w-[90px]">
                    <p className="text-sm">{collectionStats.sgdAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Summary */}
            <div>
              <h2 className="mb-4">SUMMARY OF HARATAN SERVICING PTE LTD (CITY PLAZA) FOR {fromDate.toLocaleDateString('en-SG')} To {toDate.toLocaleDateString('en-SG')}</h2>
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b gap-2 sm:gap-0">
                  <span className="text-sm">Received for Overseas Remittance</span>
                  <div className="flex gap-8 sm:gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{collectionStats.receivedOverseasRemittance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b gap-2 sm:gap-0">
                  <span className="text-sm">Service Charges Collected</span>
                  <div className="flex gap-8 sm:gap-24">
                    <span className="text-muted-foreground text-sm">SGD</span>
                    <span className="w-32 text-right text-sm">{collectionStats.serviceCharges.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-end py-2 border-t-2 border-gray-400">
                  <span className="w-32 text-right text-sm">{collectionStats.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Type Of Remittance Breakdown - with Unpost/Post columns */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Type Of Remittance Breakdown:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3"></th>
                    <th colSpan={4} className="text-center p-3">Unpost</th>
                    <th colSpan={4} className="text-center p-3">Post</th>
                  </tr>
                  <tr className="sticky top-0 bg-table-header z-10">
                    <th className="text-left p-3">Description</th>
                    <th className="text-right p-3">BANK</th>
                    <th className="text-right p-3">CASH</th>
                    <th className="text-right p-3">NETS</th>
                    <th className="text-right p-3">Total</th>
                    <th className="text-right p-3 border-l">BANK</th>
                    <th className="text-right p-3">CASH</th>
                    <th className="text-right p-3">NETS</th>
                    <th className="text-right p-3">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDailyCollectionData.map((item, index) => (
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
                    <td className="p-3 text-sm font-medium">Subtotal</td>
                    <td className="p-3 text-sm text-right font-medium">{unpostTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{unpostTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{unpostTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{unpostTotals.total.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.total.toFixed(2)}</td>
                  </tr>
                  <tr className="bg-blue-50 border-t">
                    <td className="p-3 text-sm font-medium">Posted Total</td>
                    <td className="p-3 text-sm text-right" colSpan={4}></td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.bank.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.cash.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.nets.toFixed(2)}</td>
                    <td className="p-3 text-sm text-right font-medium">{postTotals.total.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Agent Breakdown - Currency */}
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Agent Breakdown in terms of Currencies:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-left p-3">Agent</th>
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
        <Card className="shadow-sm">
          <div className="p-6 lg:p-6 md:p-4">
            <h3 className="mb-4">Agent Breakdown in terms of Transactions:</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="text-left p-3">Agent</th>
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
                  <tr className="border-t-2 bg-gray-100">
                    <td className="p-3 text-sm font-medium">Total Transactions</td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right"></td>
                    <td className="p-3 text-sm text-right font-medium">{collectionStats.totalTransactions}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Daily Operation</h1>
          <p className="text-muted-foreground">Daily summary and collection reports for transaction monitoring</p>
        </div>

        {/* Filter Card - Shared across both tabs */}
        <Card className="shadow-sm mb-6">
          <div className="p-6 lg:p-6 md:p-4">
            <div className="grid grid-cols-4 gap-6">
              {/* From Date Picker */}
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

              {/* To Date Picker */}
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
                <Label htmlFor="staff">Staff</Label>
                <Select value={user} onValueChange={setUser}>
                  <SelectTrigger id="staff">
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
              </div>

              <div className="flex justify-end gap-3">
              <Button 
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={handleSearch}
              >
                <SearchIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
              </Button>
              <Button
                variant="outline"
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white"
                onClick={handleExportPDF}
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Export PDF</span>
              </Button>
              </div>
            
          </div>
        </Card>

        {/* Tabs for Daily Summary and Daily Collection */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="summary" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Daily Summary
            </TabsTrigger>
            <TabsTrigger value="collection" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Daily Collection
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary">
            {renderDailySummary()}
          </TabsContent>

          <TabsContent value="collection">
            {renderDailyCollection()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
