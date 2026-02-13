import React, { useState } from 'react';
import { toast } from 'sonner';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { FileText, Download, ChevronRight, Eye, CalendarIcon, EyeIcon } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';


export function AnnualSubmissionReports() {

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const today = new Date();
  const currentYear = today.getFullYear().toString();
  const currentMonth = months[today.getMonth()]; // getMonth() returns 0–11

  const [activeTab, setActiveTab] = useState('form2a');
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [enableDateRange, setEnableDateRange] = useState(false);

  // Income section
  const [income1Total, setIncome1Total] = useState('0.00');
  const commissionEarned = 25718.56;
  const foreignExchange = 54988.80;
  const [otherIncome, setOtherIncome] = useState('0.00');

  // Expenditure section
  const [expenditure2Total, setExpenditure2Total] = useState('0.00');
  const commissionPaid = 2423.85;
  const [staffCosts, setStaffCosts] = useState('0.00');
  const [otherExpenses, setOtherExpenses] = useState('0.00');

  // Profit/Loss
  const [profitLoss, setProfitLoss] = useState('0.00');

  // Capital section
  const [baseCapital, setBaseCapital] = useState('0.00');
  const [netHeadOffice, setNetHeadOffice] = useState('0.00');

  const handleSubmit = () => {
    toast.success('Form Submitted', {
      description: 'Form 9 - Profit/Loss Statement and Capital submitted successfully',
    });
  };

  const handleGeneratePDF = () => {
    toast.success('PDF Generated', {
      description: 'Form 9 report exported successfully',
    });
  };

  const handleViewDetail = (field: string) => {
    toast.info('View Detail', {
      description: `Viewing details for ${field}`,
    });
  };

  return (
    <div>
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="mb-1 text-lg font-semibold">Form 9 - Profit/Loss Statement and Capital (annual submission)</h2>
        </div>

        {/* Filter Card */}
        <Card className="shadow-sm mb-6">
          <div className="p-6">
            <div className="space-y-6">
              {/* Row 1: Year and Month */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="year-input">Year</Label>
                  <Input
                    type="number"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    min="2020"
                    max="2030"
                    placeholder="2025"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="month-select">Month</Label>
                  <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger id="month-select">
                      <SelectValue placeholder="Select Month" />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Row 2: Date Range with Toggle */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={enableDateRange}
                    onCheckedChange={setEnableDateRange}
                  />
                  <Label className="text-sm cursor-pointer" onClick={() => setEnableDateRange(!enableDateRange)}>
                    Enable From & To Date
                  </Label>
                </div>

                {enableDateRange && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date Picker */}
                      <div className="space-y-2">
                      <Label htmlFor="from-date">
                        From Date
                      </Label>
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
                      {/* Date Picker */}
                      <div className="space-y-2">
                      <Label htmlFor="to-date">
                        To Date
                      </Label>
                        <div className="flex gap-2">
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
                      </div>
                  </div>
                )}
              </div>
              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Submit
                </Button>
                <Button 
                  onClick={handleGeneratePDF}
                  variant="outline"
                  className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <FileText className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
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
                <div className="bg-gradient-to-r from-[#0077B6] to-[#1E88E5] p-3 flex justify-between items-center mb-1">
                  <span className="text-sm text-white">1. Income</span>
                  <Input
                    value={income1Total}
                    onChange={(e) => setIncome1Total(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                    placeholder="0.00"
                  />
                </div>

                {/* (a) Commission earned */}
                <div className="bg-white p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(a) Commission, charges & fees earned</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm w-32 text-right">
                      {commissionEarned.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Commission earned')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* (b) Foreign exchange */}
                <div className="bg-gray-50 p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(b) Foreign exchange gain / loss</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm w-32 text-right">
                      {foreignExchange.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Foreign exchange')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* (c) Other income */}
                <div className="bg-white p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(c) Other income</span>
                  <div className="flex items-center gap-2">
                    <Input
                      value={otherIncome}
                      onChange={(e) => setOtherIncome(e.target.value)}
                      className="w-32 text-right bg-white border-gray-300"
                      placeholder="0.00"
                    />
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Other income')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              {/* 2. Expenditure */}
              <div className="mb-6">
                <div className="bg-gradient-to-r from-[#0077B6] to-[#1E88E5] p-3 flex justify-between items-center mb-1">
                  <span className="text-sm text-white">2. Expenditure</span>
                  <Input
                    value={expenditure2Total}
                    onChange={(e) => setExpenditure2Total(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                    placeholder="0.00"
                  />
                </div>

                {/* (a) Commission paid */}
                <div className="bg-white p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(a) Commission, charges & fees paid</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm w-32 text-right">
                      {commissionPaid.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Commission paid')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* (b) Staff costs */}
                <div className="bg-gray-50 p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(b) Staff costs</span>
                  <div className="flex items-center gap-2">
                    <Input
                      value={staffCosts}
                      onChange={(e) => setStaffCosts(e.target.value)}
                      className="w-32 text-right bg-white border-gray-300"
                      placeholder="0.00"
                    />
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Staff costs')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* (c) Other expenses */}
                <div className="bg-white p-3 flex justify-between items-center border-b">
                  <span className="text-sm pl-8">(c) Other expenses</span>
                  <div className="flex items-center gap-2">
                    <Input
                      value={otherExpenses}
                      onChange={(e) => setOtherExpenses(e.target.value)}
                      className="w-32 text-right bg-white border-gray-300"
                      placeholder="0.00"
                    />
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-cyan-600 hover:text-cyan-700"
                      onClick={() => handleViewDetail('Other expenses')}
                    >
                      <EyeIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* 3. Profit/loss before tax */}
              <div className="bg-gradient-to-r from-[#0077B6] to-[#1E88E5] p-3 flex justify-between items-center">
                <span className="text-sm text-white">3. Profit / loss before tax</span>
                <div className="flex items-center gap-2">
                  <Input
                    value={profitLoss}
                    onChange={(e) => setProfitLoss(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            {/* Section B - Capital */}
            <div>
              <div className="flex justify-between items-center mb-4 pt-6 border-t">
                <h2>B. Capital</h2>
                <span className="text-sm text-muted-foreground">Total balance</span>
              </div>

              {/* (a) Base capital */}
              <div className="bg-gradient-to-r from-[#0077B6] to-[#1E88E5] p-3 flex justify-between items-center border-b mb-1">
                <span className="text-sm pl-8 text-white">(a) Base capital</span>
                <div className="flex items-center gap-2">
                  <Input
                    value={baseCapital}
                    onChange={(e) => setBaseCapital(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* (a) Net head office funds */}
              <div className="bg-gradient-to-r from-[#0077B6] to-[#1E88E5] p-3 flex justify-between items-center border-b">
                <span className="text-sm pl-8 text-white">(a) Net head office funds (where licensee is a foreign company)</span>
                <div className="flex items-center gap-2">
                  <Input
                    value={netHeadOffice}
                    onChange={(e) => setNetHeadOffice(e.target.value)}
                    className="w-32 text-right bg-white border-gray-300"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}