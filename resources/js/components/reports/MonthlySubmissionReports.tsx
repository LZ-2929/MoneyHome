import React, { useState } from 'react';
import { Calendar, FileText, Download, ChevronRight, Eye } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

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
  const [activeTab, setActiveTab] = useState('form2a');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedMonth, setSelectedMonth] = useState('November');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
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

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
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
        <div>
          <Label className="text-sm mb-2 block">Year</Label>
          <Input
            type="number"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            min="2020"
            max="2030"
            placeholder="2025"
          />
        </div>
        <div>
          <Label className="text-sm mb-2 block">Month</Label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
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
            <div>
              <Label className="text-sm mb-2 block">From Date</Label>
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                placeholder="From Date"
              />
            </div>
            <div>
              <Label className="text-sm mb-2 block">To Date</Label>
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                placeholder="To Date"
              />
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button 
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 gap-2"
        >
          <FileText className="w-4 h-4" />
          Submit
        </Button>
        <Button 
          onClick={handleGeneratePDF}
          variant="outline"
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          PDF
        </Button>
      </div>
    </div>
  );

  const renderForm2A3ATable = (data: ReportData[]) => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-12">#</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Total value of payment transactions<br />for the reporting period</TableHead>
            <TableHead className="text-right">Total number of payment<br />transactions for the reporting period</TableHead>
            <TableHead className="w-24 text-center">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell className="max-w-md">{row.description}</TableCell>
              <TableCell className="text-right">{row.totalValue.toFixed(2)}</TableCell>
              <TableCell className="text-right">{row.totalCount}</TableCell>
              <TableCell className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleViewDetails(row)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  const renderForm8Table = () => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-32">Date</TableHead>
            <TableHead className="text-right">Amount of Relevant Moneys<br />held at the end of each business day</TableHead>
            <TableHead>Remarks / Notes</TableHead>
            <TableHead className="w-24 text-center">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {form8Data.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.date}</TableCell>
              <TableCell className="text-right">{row.relevantMoneys.toFixed(2)}</TableCell>
              <TableCell className="text-muted-foreground">{row.notes || 'No remarks'}</TableCell>
              <TableCell className="text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  const renderInformationNote = () => {
    let noteContent = '';
    switch (activeTab) {
      case 'form2a':
        noteContent = 'This report must be submitted to MAS by the 15th of each month for the previous month\'s transactions. Ensure all data is accurate and complete before submission. The report covers all domestic money transfer services provided during the reporting period.';
        break;
      case 'form3a':
        noteContent = 'This report must be submitted to MAS by the 15th of each month for the previous month\'s transactions. Ensure all data is accurate and complete before submission. The report covers all cross-border money transfer services provided during the reporting period.';
        break;
      case 'form8':
        noteContent = 'This report tracks the daily safeguarding of relevant moneys. Report must be submitted monthly to demonstrate compliance with safeguarding requirements under the Payment Services Act.';
        break;
    }

    return (
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <div className="flex gap-3">
          <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm">
              <strong>Note:</strong> {noteContent}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Reports</span>
        <ChevronRight className="w-4 h-4" />
        <span>MAS PSN-04 Reports</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground">Monthly Submission Reports</span>
      </div>

      {/* Form Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-fit grid-cols-3 mb-6">
          <TabsTrigger value="form2a">Form 2A</TabsTrigger>
          <TabsTrigger value="form3a">Form 3A</TabsTrigger>
          <TabsTrigger value="form8">Form 8</TabsTrigger>
        </TabsList>

        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">{getFormTitle()}</h1>
          <p className="text-muted-foreground">
            {getFormDescription()}
          </p>
        </div>

        {/* Tab Content */}
        <TabsContent value="form2a" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            {renderForm2A3ATable(form2AData)}
            {renderInformationNote()}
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
                  <Calendar className="w-5 h-5 text-blue-600" />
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
            {renderInformationNote()}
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
                  <Calendar className="w-5 h-5 text-blue-600" />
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
            {renderInformationNote()}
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
                  <Calendar className="w-5 h-5 text-blue-600" />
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