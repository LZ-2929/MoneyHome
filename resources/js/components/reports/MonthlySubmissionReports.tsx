import React, { useState } from 'react';
import { FileText, Download, ChevronRight, Eye, CalendarIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';

interface ReportData {
  id: number;
  description: string;
  totalValue: number;
  totalCount: number;
}

interface DailyReportData {
  date: string;
  relevantMoneys: number;
  notes: string;
}

export function MonthlySubmissionReports() {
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
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedRowDetails, setSelectedRowDetails] = useState<ReportData | null>(null);

  // Mock data for Form 2A - Domestic Money Transfer
  const form2AData: ReportData[] = [
    {
      id: 1,
      description: 'Payment transactions accepted, processed or executed, for the month, for the purposes of domestic money transfer services',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Mock data for Form 3A - Cross-border Money Transfer
  const form3AData: ReportData[] = [
    {
      id: 1,
      description: 'Payment transactions accepted, processed or executed, for the month, for the purposes of cross-border money transfer services',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Mock data for Form 8 - Safeguarding/Relevant Moneys
  const form8Data: DailyReportData[] = [
    { date: '2025-11-01', relevantMoneys: 0.00, notes: '' },
    { date: '2025-11-02', relevantMoneys: 0.00, notes: '' },
    { date: '2025-11-03', relevantMoneys: 0.00, notes: '' },
  ];

  const handleSubmit = () => {
    console.log('Submitting report with:', {
      form: activeTab,
      year: selectedYear,
      month: selectedMonth,
      fromDate: enableDateRange ? fromDate : null,
      toDate: enableDateRange ? toDate : null
    });
    alert(`${activeTab.toUpperCase()} report submitted successfully`);
  };

  const handleGeneratePDF = () => {
    console.log('Generating PDF report for', activeTab);
    alert(`PDF report for ${activeTab.toUpperCase()} generated successfully`);
  };

  const handleViewDetails = (row: ReportData) => {
    setSelectedRowDetails(row);
    setShowDetailsDialog(true);
  };

  const getFormTitle = () => {
    switch (activeTab) {
      case 'form2a':
        return 'Form 2A – Domestic Money Transfer Service';
      case 'form3a':
        return 'Form 3A – Cross-Border Money Transfer Service';
      case 'form8':
        return 'Form 8 – Safeguarding of Relevant Moneys';
      default:
        return '';
    }
  };

  const getFormDescription = () => {
    switch (activeTab) {
      case 'form2a':
        return 'Monthly submission report for domestic money transfer services';
      case 'form3a':
        return 'Monthly submission report for cross-border money transfer services';
      case 'form8':
        return 'Daily safeguarding report for relevant moneys received';
      default:
        return '';
    }
  };

  const getCurrentReportData = () => {
    switch (activeTab) {
      case 'form2a':
        return form2AData;
      case 'form3a':
        return form3AData;
      default:
        return [];
    }
  };

  const renderFilterSection = () => (
    <div className="space-y-6 mb-8">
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
  );

  const renderForm2A3ATable = (data: ReportData[]) => (
  <div className="rounded-md border overflow-x-auto">
    <table className="w-full border-collapse">
      <thead className="sticky top-0 bg-table-header z-10">
        <tr>
          <th className="w-12 px-2 py-2 text-left">#</th>
          <th className="px-2 py-2 text-left">Description</th>
          <th className="px-2 py-2 text-right">
            Total value of payment transactions for the reporting period
          </th>
          <th className="px-2 py-2 text-right">
            Total number of payment transactions for the reporting period
          </th>
          <th className="w-24 px-2 py-2 text-center">Details</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td className="px-2 py-2">{row.id}</td>
            <td className="px-2 py-2 max-w-md">{row.description}</td>
            <td className="px-2 py-2 text-right">{row.totalValue.toFixed(2)}</td>
            <td className="px-2 py-2 text-right">{row.totalCount}</td>
            <td className="px-2 py-2 text-center">
              <button
                onClick={() => handleViewDetails(row)}
                className="text-blue-600 hover:text-blue-700 p-1"
              >
                <Eye className="w-4 h-4" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

  const renderForm8Table = () => (
  <div className="rounded-md border overflow-x-auto">
    <table className="w-full border-collapse">
      <thead className="sticky top-0 bg-table-header z-10">
        <tr>
          <th className="px-2 py-2 text-left">
            Daily Total amonut of relevent moneys for the purposes of domestic money transfer services, 
            cross border money transfer services, and merchant acquisition services
          </th>
          <th className="w-32 px-2 py-2 text-left">Date</th>
          <th className="px-2 py-2 text-right">
            Daily Balance
          </th>
        </tr>
      </thead>
      <tbody>
        {form8Data.map((row, index) => (
          <tr key={index}>
            <td className="px-2 py-2">{row.notes || ' '}</td>
            <td className="px-2 py-2">{row.date}</td>
            <td className="px-2 py-2 text-right">{row.relevantMoneys.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

  return (
    <div className="max-w-[1920px] mx-auto">
      {/* Form Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-fit grid-cols-3 mb-4">
          <TabsTrigger value="form2a">Form 2A</TabsTrigger>
          <TabsTrigger value="form3a">Form 3A</TabsTrigger>
          <TabsTrigger value="form8">Form 8</TabsTrigger>
        </TabsList>

        {/* Header */}
        <div className="mb-4">
          <h2 className="mb-1">{getFormTitle()}</h2>
          <p className="text-muted-foreground">
            {getFormDescription()}
          </p>
        </div>

        {/* Tab Content */}
        <TabsContent value="form2a" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            {renderForm2A3ATable(form2AData)}
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reporting Period</p>
                  <p className="text-xl">
                    {selectedMonth} {selectedYear}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-xl">
                    {form2AData.reduce((sum, row) => sum + row.totalCount, 0).toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Value</p>
                  <p className="text-xl">
                    SGD {form2AData.reduce((sum, row) => sum + row.totalValue, 0).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Download className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="form3a" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            {renderForm2A3ATable(form3AData)}
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reporting Period</p>
                  <p className="text-xl">
                    {selectedMonth} {selectedYear}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-xl">
                    {form3AData.reduce((sum, row) => sum + row.totalCount, 0).toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Value</p>
                  <p className="text-xl">
                    SGD {form3AData.reduce((sum, row) => sum + row.totalValue, 0).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Download className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="form8" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            {renderForm8Table()}
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reporting Period</p>
                  <p className="text-xl">
                    {selectedMonth} {selectedYear}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Days Tracked</p>
                  <p className="text-xl">
                    {form8Data.length}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Average Daily Amount</p>
                  <p className="text-xl">
                    SGD {(form8Data.reduce((sum, row) => sum + row.relevantMoneys, 0) / form8Data.length).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Download className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
          </DialogHeader>
          {selectedRowDetails && (
            <div className="space-y-4">
              <div>
                <Label className="text-sm text-muted-foreground">Description</Label>
                <p className="mt-1">{selectedRowDetails.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Total Value</Label>
                  <p className="mt-1">{selectedRowDetails.totalValue.toFixed(2)}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Total Count</Label>
                  <p className="mt-1">{selectedRowDetails.totalCount}</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-md">
                <p className="text-sm text-muted-foreground">
                  Detailed breakdown and transaction list will be available here. This includes all individual transactions that contribute to the aggregated totals shown above.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}