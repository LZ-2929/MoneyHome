import React, { useState } from 'react';
import { Eye, Calendar as CalendarIcon, Search, Printer, FileText, Download } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner@2.0.3';

interface FormField {
  label: string;
  value: number;
  hasDetail?: boolean;
  editable?: boolean;
}

export default function Form9Report() {
  const [year, setYear] = useState('2025');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [enableDateRange, setEnableDateRange] = useState(false);

  // Income section
  const [income1Total, setIncome1Total] = useState('0.00');
  const [commissionEarned] = useState(207349.96);
  const [foreignExchange] = useState(362473.40);
  const [otherIncome, setOtherIncome] = useState('0.00');

  // Expenditure section
  const [expenditure2Total, setExpenditure2Total] = useState('0.00');
  const [commissionPaid] = useState(12944.62);
  const [staffCosts, setStaffCosts] = useState('0.00');
  const [otherExpenses, setOtherExpenses] = useState('0.00');

  // Profit/Loss
  const [profitLoss, setProfitLoss] = useState('0.00');

  // Capital section
  const [baseCapital, setBaseCapital] = useState('0.00');
  const [netHeadOffice, setNetHeadOffice] = useState('0.00');

  const handleSave = () => {
    toast.success('Form Saved', {
      description: 'Form 9 data has been saved successfully',
    });
  };

  const handlePDF = () => {
    toast.success('PDF Export', {
      description: 'Form 9 report exported successfully',
    });
  };

  const handleViewDetail = (field: string) => {
    toast.info('View Detail', {
      description: `Viewing details for ${field}`,
    });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Annual Submission Report - Form 9 (Profit/Loss Statement and Capital)</h1>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            {/* First Row - Filters */}
            <div className="flex items-end gap-4 mb-4">
              <div className="flex-1">
                <label className="block mb-2 text-sm">Year</label>
                <Input
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="YYYY"
                  className="bg-white border-gray-300"
                />
              </div>

              <div className="flex-1">
                <label className="block mb-2 text-sm">From Date</label>
                <div className="relative">
                  <Input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="mm/dd/yyyy"
                    className="bg-white border-gray-300"
                  />
                </div>
              </div>

              <div className="flex-1">
                <label className="block mb-2 text-sm">To Date</label>
                <div className="relative">
                  <Input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="mm/dd/yyyy"
                    className="bg-white border-gray-300"
                  />
                </div>
              </div>

              <Button 
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>

              <Button 
                variant="outline"
                className="border-gray-300"
                onClick={() => {
                  setYear('2025');
                  setFromDate('');
                  setToDate('');
                }}
              >
                Clear
              </Button>
            </div>

            {/* Second Row - Export Buttons */}
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline"
                className="border-gray-300"
                onClick={() => toast.success('Print', { description: 'Preparing document for printing' })}
              >
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300"
                onClick={handlePDF}
              >
                <FileText className="w-4 h-4 mr-2" />
                PDF
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300"
                onClick={() => toast.success('CSV Export', { description: 'Report exported to CSV' })}
              >
                <Download className="w-4 h-4 mr-2" />
                CSV
              </Button>
            </div>
          </div>
        </Card>

        {/* Form Content */}
        <Card className="shadow-sm">
          <div className="p-6">
            {/* Section A - Profit/Loss */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2>A. Profit / loss for the period</h2>
                <span className="text-sm text-muted-foreground">Total amount</span>
              </div>

              {/* 1. Income */}
              <div className="mb-6">
                <div className="bg-gray-100 p-4 flex justify-between items-center mb-1">
                  <span>1.Income</span>
                  <Input
                    value={income1Total}
                    onChange={(e) => setIncome1Total(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                  />
                </div>

                {/* Commission earned */}
                <div className="bg-white p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(a) Commission, charges & fees earned</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{commissionEarned.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleViewDetail('Commission earned')}
                    >
                      <Eye className="w-4 h-4 text-cyan-500" />
                    </Button>
                  </div>
                </div>

                {/* Foreign exchange */}
                <div className="bg-gray-50 p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(b) Foreign exchange gain / loss</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{foreignExchange.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleViewDetail('Foreign exchange')}
                    >
                      <Eye className="w-4 h-4 text-cyan-500" />
                    </Button>
                  </div>
                </div>

                {/* Other income */}
                <div className="bg-white p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(c) Other income</span>
                  <Input
                    value={otherIncome}
                    onChange={(e) => setOtherIncome(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                  />
                </div>
              </div>

              {/* 2. Expenditure */}
              <div className="mb-6">
                <div className="bg-gray-100 p-4 flex justify-between items-center mb-1">
                  <span>2.Expenditure</span>
                  <Input
                    value={expenditure2Total}
                    onChange={(e) => setExpenditure2Total(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                  />
                </div>

                {/* Commission paid */}
                <div className="bg-white p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(a) Commission, charges & fees paid</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{commissionPaid.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => handleViewDetail('Commission paid')}
                    >
                      <Eye className="w-4 h-4 text-cyan-500" />
                    </Button>
                  </div>
                </div>

                {/* Staff costs */}
                <div className="bg-gray-50 p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(b) Staff costs</span>
                  <Input
                    value={staffCosts}
                    onChange={(e) => setStaffCosts(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                  />
                </div>

                {/* Other expenses */}
                <div className="bg-white p-4 flex justify-between items-center border-b">
                  <span className="text-sm ml-8">(c) Other expenses</span>
                  <Input
                    value={otherExpenses}
                    onChange={(e) => setOtherExpenses(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                  />
                </div>
              </div>

              {/* 3. Profit/loss before tax */}
              <div className="bg-gray-100 p-4 flex justify-between items-center">
                <span>3.Profit / loss before tax</span>
                <Input
                  value={profitLoss}
                  onChange={(e) => setProfitLoss(e.target.value)}
                  className="w-32 text-right bg-white border-gray-300"
                />
              </div>
            </div>

            {/* Section B - Capital */}
            <div>
              <div className="flex justify-between items-center mb-4 pt-6 border-t">
                <h2>B. Capital</h2>
                <span className="text-sm text-muted-foreground">Total balance</span>
              </div>

              {/* Base capital */}
              <div className="bg-gray-50 p-4 flex justify-between items-center border-b mb-1">
                <span className="text-sm ml-8">(a) Base capital</span>
                <Input
                  value={baseCapital}
                  onChange={(e) => setBaseCapital(e.target.value)}
                  className="w-32 text-right bg-white border-gray-300"
                />
              </div>

              {/* Net head office funds */}
              <div className="bg-white p-4 flex justify-between items-center border-b">
                <span className="text-sm ml-8">(a) Net head office funds (where licensee is a foreign company)</span>
                <Input
                  value={netHeadOffice}
                  onChange={(e) => setNetHeadOffice(e.target.value)}
                  className="w-32 text-right bg-white border-gray-300"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}