import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';

export function RemitBIReport() {
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  // Sample data from the image
  const reportData = [
    { sno: 1, custCode: 'OXC', custName: 'ONE X C CORPORATION', transactions: 995, amount: '60579057.61' },
    { sno: 2, custCode: 'BLUE PELAGOS', custName: 'BLUE PELAGOS PTE. LTD.', transactions: 126, amount: '13074574.72' },
    { sno: 3, custCode: 'ISLAND MAIDS', custName: 'ISLAND MAIDS (GROUP) PTE LTD', transactions: 5440, amount: '12036367.94' },
    { sno: 4, custCode: 'WHITE MANTA', custName: 'WHITE MANTA DIVING PTE LTD', transactions: 643, amount: '10694481.75' },
    { sno: 5, custCode: 'YIKA', custName: 'YIKA PTE.LTD.', transactions: 123, amount: '9212324.75' },
    { sno: 6, custCode: 'YSW', custName: 'YSW MARINE AND ENGINEERING PTE. LTD.', transactions: 40, amount: '6499321.83' },
    { sno: 7, custCode: 'NG AI FOOD', custName: 'NG AI FOOD INDUSTRIES PTE LTD', transactions: 24, amount: '6297590.37' },
    { sno: 8, custCode: 'JOES', custName: "JOE'S OUTLETS PTE. LTD.", transactions: 80, amount: '6217758.45' },
    { sno: 9, custCode: 'DERICK', custName: 'DERICK PTE. LTD.', transactions: 89, amount: '4597630.71' },
    { sno: 10, custCode: 'MOSS', custName: 'MOSS FASHION PTE.LTD.', transactions: 110, amount: '3724512.68' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-semibold">Remit BI Report</h1>
      </div>

      {/* Filters - First Row */}
      <div className="mb-4 grid grid-cols-[200px_250px_250px] gap-4">
        <div>
          <Label htmlFor="top">Top</Label>
          <Select defaultValue="10">
            <SelectTrigger id="top" className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="from-date">From Date</Label>
          <Input 
            id="from-date"
            type="date"
            placeholder="dd/mm/yyyy"
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="to-date">To Date</Label>
          <Input 
            id="to-date"
            type="date"
            placeholder="dd/mm/yyyy"
            className="mt-2"
          />
        </div>
      </div>

      {/* Filters - Second Row */}
      <div className="mb-6 grid grid-cols-[200px_250px_250px_auto] gap-4 items-end">
        <div>
          <Label htmlFor="report-type">Report Type</Label>
          <Select defaultValue="top-customer">
            <SelectTrigger id="report-type" className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="top-customer">Top Customer Report</SelectItem>
              <SelectItem value="top-transaction">Top Transaction Report</SelectItem>
              <SelectItem value="top-agent">Top Agent Report</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="transaction-type">Transaction Type</Label>
          <Select>
            <SelectTrigger id="transaction-type" className="mt-2">
              <SelectValue placeholder="Select Transaction Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Transactions</SelectItem>
              <SelectItem value="remittance">Remittance</SelectItem>
              <SelectItem value="buy-sell">Buy/Sell</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="customer-type">Customer Type</Label>
          <Select defaultValue="corporate">
            <SelectTrigger id="customer-type" className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="corporate">Corporate Customer</SelectItem>
              <SelectItem value="cash">Cash Customer</SelectItem>
              <SelectItem value="all">All Customers</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Submit
          </Button>
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            PDF
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            CSV
          </Button>
        </div>
      </div>

      {/* Show entries selector */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-sm">Show</span>
        <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
          <SelectTrigger className="w-20">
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

      {/* Report Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="w-[80px]">Sno.</TableHead>
              <TableHead className="w-[150px]">Cust Code</TableHead>
              <TableHead className="w-[300px]">Cust Name</TableHead>
              <TableHead className="w-[180px] text-right">No.of Transaction</TableHead>
              <TableHead className="w-[200px] text-right">Amount in SGD</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reportData.map((row) => (
              <TableRow key={row.sno}>
                <TableCell>{row.sno}</TableCell>
                <TableCell>{row.custCode}</TableCell>
                <TableCell>{row.custName}</TableCell>
                <TableCell className="text-right">{row.transactions}</TableCell>
                <TableCell className="text-right">{row.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
