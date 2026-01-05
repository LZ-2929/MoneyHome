import React, { useState } from 'react';
import { Calendar, FileText, Download, Eye } from 'lucide-react';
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

interface MonthlyReportData {
  month: string;
  relevantMoneys: number;
  notes: string;
}

export function AnnualSubmissionReports() {
  const [activeTab, setActiveTab] = useState('form2a');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [enableDateRange, setEnableDateRange] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedRowDetails, setSelectedRowDetails] = useState<ReportData | null>(null);

  // Mock data for Form 2A - Domestic Money Transfer
  const form2AData: ReportData[] = [
    {
      id: 1,
      description: 'Payment transactions accepted, processed or executed, for the year, for the purposes of domestic money transfer services',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Mock data for Form 3A - Cross-border Money Transfer
  const form3AData: ReportData[] = [
    {
      id: 1,
      description: 'Payment transactions accepted, processed or executed, for the year, for the purposes of cross-border money transfer services',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Mock monthly breakdown data
  const monthlyBreakdownData: MonthlyReportData[] = [
    { month: 'January 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'February 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'March 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'April 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'May 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'June 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'July 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'August 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'September 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'October 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'November 2025', relevantMoneys: 0.00, notes: 'No transactions' },
    { month: 'December 2025', relevantMoneys: 0.00, notes: 'No transactions' },
  ];

  const years = ['2025', '2024', '2023', '2022', '2021'];

  const handleSubmit = () => {
    console.log('Submitting annual report with:', {
      form: activeTab,
      year: selectedYear,
      fromDate: enableDateRange ? fromDate : null,
      toDate: enableDateRange ? toDate : null
    });
    alert(`${activeTab.toUpperCase()} annual report submitted successfully`);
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
      default:
        return '';
    }
  };

  const renderReportTable = (data: ReportData[]) => {
    return (
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="bg-gray-50">Description</TableHead>
              <TableHead className="text-right bg-gray-50">Total Value (SGD)</TableHead>
              <TableHead className="text-right bg-gray-50">Total Count</TableHead>
              <TableHead className="text-center bg-gray-50">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="max-w-md">{row.description}</TableCell>
                <TableCell className="text-right">
                  {row.totalValue.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">{row.totalCount.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewDetails(row)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h1>Annual Submission</h1>
        </div>
        <p className="text-muted-foreground">
          MAS PSN-04 annual payment services reporting
        </p>
      </div>

      {/* Filter Card */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <Label>Year</Label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full mt-1.5 px-3 py-2 border border-input rounded-md bg-background"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Switch
                checked={enableDateRange}
                onCheckedChange={setEnableDateRange}
              />
              <Label className="text-sm">Custom Date Range</Label>
            </div>
          </div>

          {enableDateRange && (
            <>
              <div>
                <Label>From Date</Label>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>To Date</Label>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="mt-1.5"
                />
              </div>
            </>
          )}

          <div className="flex gap-2">
            <Button className="flex-1" onClick={handleSubmit}>
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Forms */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="form2a">Form 2A</TabsTrigger>
            <TabsTrigger value="form3a">Form 3A</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" onClick={handleGeneratePDF}>
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>

        <TabsContent value="form2a">
          <Card className="p-6">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-foreground">{getFormTitle()}</h3>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Annual Report
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Annual report of payment transactions for domestic money transfer services
              </p>
            </div>
            {renderReportTable(form2AData)}
          </Card>
        </TabsContent>

        <TabsContent value="form3a">
          <Card className="p-6">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-foreground">{getFormTitle()}</h3>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Annual Report
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Annual report of payment transactions for cross-border money transfer services
              </p>
            </div>
            {renderReportTable(form3AData)}
          </Card>
        </TabsContent>
      </Tabs>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Monthly Breakdown - {selectedYear}</DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="bg-gray-50">Month</TableHead>
                    <TableHead className="text-right bg-gray-50">Relevant Moneys (SGD)</TableHead>
                    <TableHead className="bg-gray-50">Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthlyBreakdownData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.month}</TableCell>
                      <TableCell className="text-right">
                        {row.relevantMoneys.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{row.notes}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-gray-50">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">0.00</TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
