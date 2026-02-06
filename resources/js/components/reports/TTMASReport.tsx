import React, { useState } from 'react';
import {
  FileText,
  Calendar as CalendarIcon
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Label } from '../ui/label';
import { Calendar } from '../ui/calendar';

interface MASReportData {
  id: string;
  transferDate: string;
  transactionDate: string;
  receivedDate: string;
  transferNo: string;
  custName: string;
  nationality: string;
  nricPassport: string;
  dob: string;
  address: string;
  localAmount: number;
  exRate: number;
  commission: number;
  currency: string;
  foreignAmt: number;
  agentName: string;
  beneficiaryDetails: string;
}

const mockMASData: MASReportData[] = [
  {
    id: '1',
    transferDate: '10-11-2025',
    transactionDate: '11-11-2025',
    receivedDate: '11-11-2025',
    transferNo: '131608',
    custName: 'VINCENT KU KEE MOH',
    nationality: 'SG',
    nricPassport: 'XXXX692C',
    dob: '20-06-1972',
    address: '',
    localAmount: 290.00,
    exRate: 0.0404858300,
    commission: 10.00,
    currency: 'THB',
    foreignAmt: 7163.00,
    agentName: 'ONE X C CORPORATION',
    beneficiaryDetails: 'CHIRASAK PHAIROJTAMONCHAI\n431 MOO 4 MAIRIN NIDONG MO AMPHOE WIHANDANG SARABURI 18150\nTHAILAND'
  },
  {
    id: '2',
    transferDate: '11-11-2025',
    transactionDate: '11-11-2025',
    receivedDate: '',
    transferNo: '131618',
    custName: 'ZAINOL ABIDIN BIN IBRAHIM',
    nationality: 'SG',
    nricPassport: 'XXXX408E',
    dob: '11-12-1973',
    address: '',
    localAmount: 100.00,
    exRate: 0.0000783699,
    commission: 10.00,
    currency: 'IDR',
    foreignAmt: 1276000.00,
    agentName: 'PT BANK SYARIAH INDONESIA',
    beneficiaryDetails: 'JAMILA\nKP.HARAPAN RT 001 RW 005 GG.MANGGA NO.20 DESA SEBONG PEREH KEC.TELUK SEBONG KAB.BINTAN PROVINSI KEPULAUAN RIAU\nINDONESIA'
  },
  {
    id: '3',
    transferDate: '11-11-2025',
    transactionDate: '11-11-2025',
    receivedDate: '11-11-2025',
    transferNo: '131617',
    custName: 'SRI UTARI',
    nationality: 'ID',
    nricPassport: 'XXXX944L',
    dob: '09-10-1979',
    address: '',
    localAmount: 500.00,
    exRate: 0.0000783699,
    commission: 10.00,
    currency: 'IDR',
    foreignAmt: 6380000.00,
    agentName: 'PT BANK SYARIAH INDONESIA',
    beneficiaryDetails: 'SRI UTARI\n\nINDONESIA'
  }
];

export default function TTMASReport() {
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());

  const handleSubmit = () => {
    toast.success('Search Completed', {
      description: `Found ${mockMASData.length} MAS records`,
    });
  };

  const handleExportPDF = () => {
    toast.success('PDF Export', {
      description: 'TT MAS Report exported successfully',
      icon: <FileText className="w-4 h-4" />
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            {/* Four equal columns */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* From Date */}
              <div className="space-y-2">
                <Label htmlFor="from-date">From Date</Label>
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
                      onSelect={(newDate) => newDate && setFromDate(newDate)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* To Date */}
              <div className="space-y-2">
                <Label htmlFor="to-date">To Date</Label>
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
                      onSelect={(newDate) => newDate && setToDate(newDate)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Submit */}
              <div className="flex items-end">
                <Button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] 
                            hover:from-[#1E88E5] hover:to-[#1976D2] 
                            text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Submit
                </Button>
              </div>

              {/* Export PDF */}
              <div className="flex items-end">
                <Button
                  onClick={handleExportPDF}
                  variant="outline"
                  className="w-full gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <FileText className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Table Card */}
        <Card className="shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr>
                  <th className="text-left p-3">
                    Date of transfer /<br/>
                    Transaction Date/<br/>
                    Recived Date/<br/>
                    Transfer No
                  </th>
                  <th className="text-left p-3">
                    CustName /<br/>
                    Nationality/<br/>
                    NRIC Passport No/<br/>
                    DOB / Address
                  </th>
                  <th className="text-left p-3">
                    Local Amount/<br/>
                    Ex Rate/<br/>
                    Commission
                  </th>
                  <th className="text-left p-3">
                    Currency/<br/>
                    Foreign Amt/<br/>
                    Agent Name
                  </th>
                  <th className="text-left p-3">
                    Beneficiary's Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockMASData.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12">
                      <p className="text-muted-foreground">No data available in table</p>
                    </td>
                  </tr>
                ) : (
                  mockMASData.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-3 align-top">
                        <div className="text-sm space-y-1">
                          <div>{item.transferDate}</div>
                          <div>{item.transactionDate}</div>
                          <div>{item.receivedDate}</div>
                          <div>{item.transferNo}</div>
                        </div>
                      </td>
                      <td className="p-3 align-top">
                        <div className="text-sm space-y-1">
                          <div>{item.custName}</div>
                          <div>{item.nationality}</div>
                          <div>{item.nricPassport}</div>
                          <div>{item.dob}</div>
                          {item.address && <div>{item.address}</div>}
                        </div>
                      </td>
                      <td className="p-3 align-top">
                        <div className="text-sm space-y-1">
                          <div>{item.localAmount.toFixed(2)}</div>
                          <div>{item.exRate.toFixed(10)}</div>
                          <div>{item.commission.toFixed(2)}</div>
                        </div>
                      </td>
                      <td className="p-3 align-top">
                        <div className="text-sm space-y-1">
                          <div>{item.currency}</div>
                          <div>{item.foreignAmt.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                          <div>{item.agentName}</div>
                        </div>
                      </td>
                      <td className="p-3 align-top">
                        <div className="text-sm whitespace-pre-line">
                          {item.beneficiaryDetails}
                        </div>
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