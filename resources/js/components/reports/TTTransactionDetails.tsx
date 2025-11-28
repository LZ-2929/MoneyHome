import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon,
  Download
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

interface TransactionDetail {
  id: string;
  transNo: string;
  transDate: string;
  currency: string;
  fAmount: number;
  rate: number;
  lAmount: number;
  comm: number;
  totalAmt: number;
  agentName: string;
  agentAmount: number;
  agentRate: number;
  agentComm: number;
  agentTotal: number;
  profit: number;
  ttTransType: string;
  custCode: string;
  custName: string;
  beneName: string;
}

const mockTransactionDetails: TransactionDetail[] = [
  {
    id: '1',
    transNo: '131608',
    transDate: '11-11-2025',
    currency: 'THB',
    fAmount: 7163.00,
    rate: 0.0404858300,
    lAmount: 290.00,
    comm: 10.00,
    totalAmt: 300.00,
    agentName: 'ONE X C CORPORATION',
    agentAmount: 287.67,
    agentRate: 0.0401606426,
    agentComm: 0.00,
    agentTotal: 287.67,
    profit: 12.33,
    ttTransType: 'OU',
    custCode: 'CASH',
    custName: 'VINCENTKU KEE MOM',
    beneName: 'CHIRASAK PHAIROJTAMONCHAI'
  }
];

export default function TTTransactionDetails() {
  const [tranNo, setTranNo] = useState('');
  const [receiptNo, setReceiptNo] = useState('');
  const [custCode, setCustCode] = useState('');
  const [cashNRICNo, setCashNRICNo] = useState('');
  const [fromDate, setFromDate] = useState('11-11-2025');
  const [toDate, setToDate] = useState('11-11-2025');
  const [currency, setCurrency] = useState('');
  const [agent, setAgent] = useState('');
  const [benName, setBenName] = useState('');
  const [beneBank, setBeneBank] = useState('');
  const [beneBankAcc, setBeneBankAcc] = useState('');
  const [amount, setAmount] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [user, setUser] = useState('all');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');

  const calculateTotals = () => {
    return mockTransactionDetails.reduce((acc, item) => ({
      lAmount: acc.lAmount + item.lAmount,
      comm: acc.comm + item.comm,
      totalAmt: acc.totalAmt + item.totalAmt,
      agentAmount: acc.agentAmount + item.agentAmount,
      agentComm: acc.agentComm + item.agentComm,
      agentTotal: acc.agentTotal + item.agentTotal,
      profit: acc.profit + item.profit
    }), {
      lAmount: 0,
      comm: 0,
      totalAmt: 0,
      agentAmount: 0,
      agentComm: 0,
      agentTotal: 0,
      profit: 0
    });
  };

  const totals = calculateTotals();

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${mockTransactionDetails.length} transactions`,
    });
  };

  const handleClearFilter = () => {
    setTranNo('');
    setReceiptNo('');
    setCustCode('');
    setCashNRICNo('');
    setFromDate('11-11-2025');
    setToDate('11-11-2025');
    setCurrency('');
    setAgent('');
    setBenName('');
    setBeneBank('');
    setBeneBankAcc('');
    setAmount('');
    setSwiftCode('');
    setUser('all');
    setStatus('');
    setType('');
    toast.info('Filters Cleared');
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT Transaction Details exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Trans No', 'Trans date', 'Currency', 'FAmount', 'Rate', 'LAmount', 'Comm', 'Total Amt', 'Agent Name', 'Agent Amount', 'Agent Rate', 'Agent Comm', 'Agent Total', 'Profit', 'TT TransType', 'Cust Code', 'Cust Name', 'Bene Name'],
      ...mockTransactionDetails.map(item => [
        item.transNo,
        item.transDate,
        item.currency,
        item.fAmount.toFixed(2),
        item.rate.toFixed(10),
        item.lAmount.toFixed(2),
        item.comm.toFixed(2),
        item.totalAmt.toFixed(2),
        item.agentName,
        item.agentAmount.toFixed(2),
        item.agentRate.toFixed(10),
        item.agentComm.toFixed(2),
        item.agentTotal.toFixed(2),
        item.profit.toFixed(2),
        item.ttTransType,
        item.custCode,
        item.custName,
        item.beneName
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tt-transaction-details-${fromDate}-to-${toDate}.csv`;
    a.click();

    toast.success('CSV Export', {
      description: `${mockTransactionDetails.length} records exported to CSV`
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">TT Transaction Detail</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            {/* Row 1 */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block mb-2 font-semibold">Tran No</label>
                <Input
                  value={tranNo}
                  onChange={(e) => setTranNo(e.target.value)}
                  placeholder="TranNo"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Receipt No</label>
                <Input
                  value={receiptNo}
                  onChange={(e) => setReceiptNo(e.target.value)}
                  placeholder="Receipt No"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Cust Code</label>
                <Input
                  value={custCode}
                  onChange={(e) => setCustCode(e.target.value)}
                  placeholder="Customer Code"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Cash-NRIC No</label>
                <Input
                  value={cashNRICNo}
                  onChange={(e) => setCashNRICNo(e.target.value)}
                  placeholder="Cash/NRIC"
                  className="bg-white border-gray-300"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block mb-2 font-semibold">From Date</label>
                <div className="relative">
                  <Input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold">To Date</label>
                <div className="relative">
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="DD-MM-YYYY"
                    className="bg-white border-gray-300"
                  />
                  <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Currency</label>
                <Input
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  placeholder="currency_code"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Agent</label>
                <Input
                  value={agent}
                  onChange={(e) => setAgent(e.target.value)}
                  placeholder="Agent"
                  className="bg-white border-gray-300"
                />
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block mb-2 font-semibold">Ben Name</label>
                <Input
                  value={benName}
                  onChange={(e) => setBenName(e.target.value)}
                  placeholder="Ben Name"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Bene Bank</label>
                <Input
                  value={beneBank}
                  onChange={(e) => setBeneBank(e.target.value)}
                  placeholder="bene Bank"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Bene Bank Acc</label>
                <Input
                  value={beneBankAcc}
                  onChange={(e) => setBeneBankAcc(e.target.value)}
                  placeholder="bene Bank Acc"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Amount</label>
                <Input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Famt/Lamt/TotalAmt"
                  className="bg-white border-gray-300"
                />
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block mb-2 font-semibold">Swift Code</label>
                <Input
                  value={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                  placeholder="Swift Code"
                  className="bg-white border-gray-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">User</label>
                <Select value={user} onValueChange={setUser}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="All User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All User</SelectItem>
                    <SelectItem value="user1">User 1</SelectItem>
                    <SelectItem value="user2">User 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Status</label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Type</label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="Select an Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="remittance">Remittance</SelectItem>
                    <SelectItem value="exchange">Exchange</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleSubmit}
              >
                Submit
              </Button>
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
                onClick={handleClearFilter}
              >
                Clear Filter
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
        <Card className="shadow-sm mb-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-3 text-xs">Trans<br/>No</th>
                  <th className="text-left p-3 text-xs">Trans<br/>date</th>
                  <th className="text-left p-3 text-xs">Currency</th>
                  <th className="text-right p-3 text-xs">FAmount</th>
                  <th className="text-right p-3 text-xs">Rate</th>
                  <th className="text-right p-3 text-xs">LAmount</th>
                  <th className="text-right p-3 text-xs">Comm</th>
                  <th className="text-right p-3 text-xs">Total<br/>Amt</th>
                  <th className="text-left p-3 text-xs">Agent Name</th>
                  <th className="text-right p-3 text-xs">Agent<br/>Amount</th>
                  <th className="text-right p-3 text-xs">Agent<br/>Rate</th>
                  <th className="text-right p-3 text-xs">Agent<br/>Comm</th>
                  <th className="text-right p-3 text-xs">Agent<br/>Total</th>
                  <th className="text-right p-3 text-xs">Profit</th>
                  <th className="text-left p-3 text-xs">TT<br/>TransType</th>
                  <th className="text-left p-3 text-xs">Cust<br/>Code</th>
                  <th className="text-left p-3 text-xs">Cust Name</th>
                  <th className="text-left p-3 text-xs">Bene Name</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactionDetails.length === 0 ? (
                  <tr>
                    <td colSpan={18} className="text-center py-12">
                      <p className="text-muted-foreground">No data available in table</p>
                    </td>
                  </tr>
                ) : (
                  <>
                    {mockTransactionDetails.map((item, index) => (
                      <tr
                        key={item.id}
                        className={`border-b hover:bg-gray-50 transition-colors ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                        }`}
                      >
                        <td className="p-3">
                          <span className="text-sm">{item.transNo}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.transDate}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.currency}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.fAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.rate.toFixed(10)}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.lAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.comm.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.totalAmt.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.agentName}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.agentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.agentRate.toFixed(10)}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.agentComm.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm">{item.agentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="text-sm text-green-600">{item.profit.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.ttTransType}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.custCode}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.custName}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm">{item.beneName}</span>
                        </td>
                      </tr>
                    ))}
                    {/* Grand Total Row */}
                    <tr className="bg-gray-200">
                      <td className="p-3" colSpan={5}>
                        <span className="text-sm">Grand Total</span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.lAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.comm.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.totalAmt.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3"></td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.agentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3"></td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.agentComm.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-sm">{totals.agentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-sm text-green-600">{totals.profit.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </td>
                      <td className="p-3" colSpan={4}></td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Amount Summary */}
        {mockTransactionDetails.length > 0 && (
          <Card className="shadow-sm p-4">
            <div>
              <p className="text-sm mb-2">Amount Summary</p>
              <div className="flex gap-2 items-center">
                <span className="text-sm">Total THB :</span>
                <span className="text-sm">
                  {mockTransactionDetails[0].fAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} - 
                  (SGD {mockTransactionDetails[0].lAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })})
                </span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}