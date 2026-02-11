import React, { useState } from 'react';
import { FileText, Download, ChevronRight, Eye, CalendarIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';

interface Form2BData {
  id: string;
  description: string;
  totalValue: number;
  totalCount: number;
  subsections?: Form2BData[];
}

interface Form3BSection5Data {
  id: string;
  description: string;
  totalValue: number;
  totalCount: number;
  entityCount?: number;
  entityName?: string;
}

interface Form3BCountryData {
  rank: number;
  country: string;
  totalValue: number;
  totalCount?: number;
}

export function HalfYearlySubmissionReports() {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const today = new Date();
  const currentYear = today.getFullYear().toString();
  const currentMonth = months[today.getMonth()]; // getMonth() returns 0–11

  const [activeTab, setActiveTab] = useState('form2b');
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [fromDate, setFromDate] = useState<Date>(new Date());
  const [toDate, setToDate] = useState<Date>(new Date());
  const [enableDateRange, setEnableDateRange] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedRowDetails, setSelectedRowDetails] = useState<Form2BData | null>(null);

  // Mock data for Form 2B - Domestic Money Transfer (Semi-annual)
  const form2BData: Form2BData[] = [
    {
      id: '1',
      description: 'From persons resident in Singapore who are:',
      totalValue: 0.00,
      totalCount: 0,
      subsections: [
        {
          id: '1a',
          description: '(a) Natural persons',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '1b',
          description: '(b) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 0.00,
          totalCount: 0
        }
      ]
    },
    {
      id: '2',
      description: 'From persons resident outside Singapore who are:',
      totalValue: 0.00,
      totalCount: 0,
      subsections: [
        {
          id: '2a',
          description: '(a) Natural persons',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '2b',
          description: '(b) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 0.00,
          totalCount: 0
        }
      ]
    },
    {
      id: '3',
      description: 'Payment transactions by higher risk customers',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Mock data for Form 3B - Cross-border Money Transfer (Semi-annual)
  const form3BData: Form2BData[] = [
    {
      id: '1',
      description: 'Persons resident in Singapore',
      totalValue: 1214613.77,
      totalCount: 980,
      subsections: [
        {
          id: '1a',
          description: '(a) that are financial institutions',
          totalValue: 67085.53,
          totalCount: 36
        },
        {
          id: '1b',
          description: '(b) that are not financial institutions',
          totalValue: 1147528.24,
          totalCount: 944
        },
        {
          id: '1c',
          description: '(c) natural persons',
          totalValue: 478789.98,
          totalCount: 636
        },
        {
          id: '1d',
          description: '(d) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 668738.26,
          totalCount: 308
        }
      ]
    },
    {
      id: '2',
      description: 'Persons resident outside Singapore',
      totalValue: 235119.64,
      totalCount: 16,
      subsections: [
        {
          id: '2a',
          description: '(a) that are financial institutions',
          totalValue: 229735.64,
          totalCount: 6
        },
        {
          id: '2b',
          description: '(b) that are not financial institutions',
          totalValue: 5384.00,
          totalCount: 10
        },
        {
          id: '2c',
          description: '(c) natural persons',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '2d',
          description: '(d) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 5384.00,
          totalCount: 10
        }
      ]
    },
    {
      id: '3',
      description: 'Persons resident in Singapore',
      totalValue: 0.00,
      totalCount: 0,
      subsections: [
        {
          id: '3a',
          description: '(a) that are financial institutions',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '3b',
          description: '(b) that are not financial institutions',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '3c',
          description: '(c) natural persons',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '3d',
          description: '(d) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 0.00,
          totalCount: 0
        }
      ]
    },
    {
      id: '4',
      description: 'Persons resident outside Singapore',
      totalValue: 0.00,
      totalCount: 0,
      subsections: [
        {
          id: '4a',
          description: '(a) that are financial institutions',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '4b',
          description: '(b) that are not financial institutions',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '4c',
          description: '(c) natural persons',
          totalValue: 0.00,
          totalCount: 0
        },
        {
          id: '4d',
          description: '(d) other persons (includes any company or association or body of persons, corporate or unincorporated)',
          totalValue: 0.00,
          totalCount: 0
        }
      ]
    }
  ];

  // Form 3B Section 5 - Outward cross-border money transfer services
  const form3BSection5Data: Form3BSection5Data[] = [
    {
      id: '5a',
      description: '(a) a bank, a foreign-incorporated bank which does not hold a licence under section 7 of the Banking Act, or any exempt payment service provider',
      totalValue: 257030.82,
      totalCount: 228
    },
    {
      id: '5b',
      description: '(b) Other financial institutions outside Singapore',
      totalValue: 0.00,
      totalCount: 0
    },
    {
      id: '5c',
      description: '(c) Other holders of a license',
      totalValue: 0.00,
      totalCount: 0
    },
    {
      id: '5d',
      description: '(d) Others (please specify)',
      totalValue: 1183995.50,
      totalCount: 768
    }
  ];

  // Form 3B Section 6 - Inward cross-border money transfer services
  const form3BSection6Data: Form3BSection5Data[] = [
    {
      id: '6a',
      description: '(a) a bank, a foreign-incorporated bank which does not hold a licence under section 7 of the Banking Act, or any exempt payment service provider',
      totalValue: 0.00,
      totalCount: 0
    },
    {
      id: '6b',
      description: '(b) Other financial institutions outside Singapore',
      totalValue: 0.00,
      totalCount: 0
    },
    {
      id: '6c',
      description: '(c) Other holders of a license in Singapore',
      totalValue: 0.00,
      totalCount: 0
    },
    {
      id: '6d',
      description: '(d) Others (please specify)',
      totalValue: 0.00,
      totalCount: 0
    }
  ];

  // Form 3B Section 7 - Top 10 countries
  const form3BSection7Data: Form3BCountryData[] = [
    { rank: 1, country: 'INDONESIA / 794,883.36', totalValue: 794883.36, totalCount: 866 },
    { rank: 2, country: 'MALAYSIA / 243,347.76', totalValue: 243347.76, totalCount: 95 },
    { rank: 3, country: 'THAILAND / 200,894.63', totalValue: 200894.63, totalCount: 11 },
    { rank: 4, country: 'SINGAPORE / 83,134.68', totalValue: 83134.68, totalCount: 1 },
    { rank: 5, country: 'TAIWAN REGION / 43,607.56', totalValue: 43607.56, totalCount: 6 },
    { rank: 6, country: 'AUSTRALIA / 12,691.00', totalValue: 12691.00, totalCount: 2 },
    { rank: 7, country: 'MAINLAND CHINA / 7,276.00', totalValue: 7276.00, totalCount: 1 },
    { rank: 8, country: 'VIETNAM / 7,196.73', totalValue: 7196.73, totalCount: 6 },
    { rank: 9, country: 'PHILIPPINES / 6,426.00', totalValue: 6426.00, totalCount: 5 },
    { rank: 10, country: 'INDIA / 1,651.01', totalValue: 1651.01, totalCount: 2 }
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

  const handleViewDetails = (row: Form2BData) => {
    setSelectedRowDetails(row);
    setShowDetailsDialog(true);
  };

  const getFormTitle = () => {
    switch (activeTab) {
      case 'form2b':
        return 'Form 2B – Domestic Money Transfer service (semi-annual submission)';
      case 'form3b':
        return 'Form 3B – Cross-Border Money Transfer service (semi-annual submission)';
      default:
        return '';
    }
  };

  const getFormDescription = () => {
    switch (activeTab) {
      case 'form2b':
        return 'Semi-annual submission report for domestic money transfer services';
      case 'form3b':
        return 'Semi-annual submission report for cross-border money transfer services';
      default:
        return '';
    }
  };

  const getCurrentReportData = () => {
    switch (activeTab) {
      case 'form2b':
        return form2BData;
      case 'form3b':
        return form3BData;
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

  const renderForm2B3BTable = (data: Form2BData[]) => {
    const headerText = activeTab === 'form2b' 
      ? 'Moneys accepted for the purpose of conducting domestic money transfers:'
      : 'Moneys accepted for the purpose of conducting cross-border money transfers:';
    
    return (
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-table-header z-10">
            <tr>
              <th className="w-12 px-2 py-2 text-left">#</th>
              <th className="w-[45%] px-2 py-2 text-left">{headerText}</th>
              <th className="text-right w-[20%] px-2 py-2">
                Total value of payment transactions for the reporting period
              </th>
              <th className="text-right w-[20%] px-2 py-2">
                Total number of payment transactions for the reporting period
              </th>
              <th className="w-24 text-center px-2 py-2">Details</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <React.Fragment key={row.id}>
                <tr className={row.subsections ? "bg-muted/30" : ""}>
                  <td className="px-2 py-2">{row.id}</td>
                  <td className="px-2 py-2"><strong>{row.description}</strong></td>
                  <td className="py-2 text-right">{row.totalValue.toFixed(2)}</td>
                  <td className="py-2 text-right">{row.totalCount}</td>
                  <td className="px-2 py-2 text-center">
                    <button
                      onClick={() => handleViewDetails(row)}
                      className="text-primary hover:text-primary/80 p-1"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>

                {row.subsections &&
                  row.subsections.map((sub) => (
                    <tr key={sub.id} className="bg-white">
                      <td></td>
                      <td className="pl-12">{sub.description}</td>
                      <td className="text-right">{sub.totalValue.toFixed(2)}</td>
                      <td className="text-right">{sub.totalCount}</td>
                      <td className="text-center">
                        <button
                          onClick={() => handleViewDetails(sub)}
                          className="text-primary hover:text-primary/80 p-1"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderForm3BSection5 = () => (
  <div className="rounded-md border mt-8 overflow-x-auto">
    <table className="w-full border-collapse mb-6">
      <thead className="sticky top-0 bg-table-header z-10">
        <tr>
          <th className="w-12 px-2 py-2 text-center">5</th>
          <th className="w-[40%] px-2 py-2 text-left">
            In respect of outward cross-border money transfer services, please provide the total value of payment transactions executed, total number of payment transactions, and name of entity (applicable), where money was transmitted to the licensee through:
          </th>
          <th className="text-right w-[18%] px-2 py-2">
            Total value of payment transactions for the reporting period
          </th>
          <th className="text-right w-[15%] px-2 py-2">
            Total number of entity payment transactions for the reporting period
          </th>
            <th className="w-[15%] px-2 py-2">Name of entity</th>
            <th className="w-12 text-center px-2 py-2">Details</th>
        </tr>
      </thead>
      <tbody>
        {form3BSection5Data.map((row, idx) => (
          <tr key={row.id} className="border-t">
            <td></td>
            <td className="px-2 py-2">{row.description}</td>
            <td className="text-right px-2 py-2">{row.totalValue.toFixed(2)}</td>
            <td className="text-right px-2 py-2">{row.totalCount}</td>
            <td className="px-2 py-2 text-center">{row.entityName || "-"}</td>
            <td className="text-center px-2 py-2">
              {row.totalCount > 0 ? (
                <button
                  onClick={() => handleViewDetails(row)}
                  className="text-primary hover:text-primary/80 p-1"
                >
                  <Eye className="w-4 h-4" />
                </button>
              ) : (
                "-"
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

  const renderForm3BSection6 = () => (
    <div className="rounded-md border mt-8 overflow-x-auto">
      <table className="w-full border-collapse mb-6">
        <thead className="sticky top-0 bg-table-header z-10">
          <tr>
            <th className="w-12 px-2 py-2 text-center">6</th>
            <th className="w-[40%] px-2 py-2 text-left">
              In respect of inward cross-border money transfer services, please provide the total value of payment transactions executed, total number of payment transactions, and name of entity (applicable), where money was transmitted by the licensee through:
            </th>
            <th className="text-right w-[18%] px-2 py-2">Total value</th>
            <th className="text-right w-[15%] px-2 py-2">Total number</th>
            <th className="w-[15%] px-2 py-2 text-center">Name of entity</th>
            <th className="w-12 text-center px-2 py-2">Details</th>
          </tr>
        </thead>
        <tbody>
          {form3BSection6Data.map((row) => (
            <tr key={row.id} className="border-t">
              <td></td>
              <td className="px-2 py-2">{row.description}</td>
              <td className="text-right px-2 py-2">{row.totalValue.toFixed(2)}</td>
              <td className="text-right px-2 py-2">{row.totalCount}</td>
              <td className="px-2 py-2 text-center">{row.entityName || "-"}</td>
              <td className="text-center">
                <button
                  onClick={() => handleViewDetails(row as any)}
                  className="text-primary hover:text-primary/80 p-1"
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

  const renderForm3BSection7 = () => (
  <div className="rounded-md border mt-8 overflow-x-auto">
    <table className="w-full border-collapse mb-6">
      <thead className="sticky top-0 bg-table-header z-10">
        <tr>
          <th className="w-12 px-2 py-2 text-center">7</th>
          <th className="w-[40%] px-2 py-2 text-left">
            Please provide the top 10 countries / jurisdictions that<br />
            <span className="normal-case">
              (a) money is transmitted to, in respect of outward cross-border money transfer services
            </span>
          </th>
          <th></th>
          <th className="w-[15%] px-2 py-2 text-left">Beneficiary country / jurisdiction</th>
          <th className="text-right w-[15%] px-2 py-2">Total value of payment transactions</th>
          <th className="w-24 text-center px-2 py-2">Details</th>
        </tr>
      </thead>
      <tbody>
        {form3BSection7Data.map((row) => (
          <tr key={row.rank} className="border-t">
            <td></td>
            <td className="px-2 py-2">
              {row.rank === 1 &&
                "All money is transmitted to, in respect of outward cross-border money transfer services"}
            </td>
            <td className="w-12 px-2 py-2">{row.rank}</td>
            <td className="px-2 py-2">{row.country}</td>
            <td className="text-right px-2 py-2">{row.totalValue?.toFixed(2) ?? "-"}</td>
            <td className="text-center px-2 py-2">
              {row.totalValue > 0 ? (
                <button
                  onClick={() => handleViewDetails(row)}
                  className="text-primary hover:text-primary/80 p-1"
                >
                  <Eye className="w-4 h-4" />
                </button>
              ) : (
                "-"
              )}
            </td>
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
        <TabsList className="grid w-fit grid-cols-2 mb-6">
          <TabsTrigger value="form2b">Form 2B</TabsTrigger>
          <TabsTrigger value="form3b">Form 3B</TabsTrigger>
        </TabsList>

        {/* Header */}
        <div className="mb-6">
          <h2>{getFormTitle()}</h2>
          <p className="text-muted-foreground">
            {getFormDescription()}
          </p>
        </div>

        {/* Tab Content - Form 2B */}
        <TabsContent value="form2b" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            {renderForm2B3BTable(form2BData)}
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground mb-1">Reporting Period</p>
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
                  <p className="text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-xl">
                    {form2BData.reduce((sum, row) => {
                      const mainCount = row.totalCount;
                      const subCount = row.subsections?.reduce((s, sub) => s + sub.totalCount, 0) || 0;
                      return sum + mainCount + subCount;
                    }, 0).toLocaleString()}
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
                  <p className="text-muted-foreground mb-1">Total Value</p>
                  <p className="text-xl">
                    SGD {form2BData.reduce((sum, row) => {
                      const mainValue = row.totalValue;
                      const subValue = row.subsections?.reduce((s, sub) => s + sub.totalValue, 0) || 0;
                      return sum + mainValue + subValue;
                    }, 0).toFixed(2)}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Download className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Tab Content - Form 3B */}
        <TabsContent value="form3b" className="mt-0">
          <Card className="p-6">
            {renderFilterSection()}
            
            {/* Section 1-2: Outward cross-border transfers */}
            <div className="mb-8">
              <p className="mb-4">
                In respect of outward cross-border money transfer services, please provide the total value of payment transactions executed and total number of payment transactions, where money was accepted from the following:
              </p>
              <div className="rounded-md border overflow-x-auto">
                <table className="w-full border-collapse mb-6">
                  <thead className="sticky top-0 bg-table-header z-10">
                    <tr>
                      <th className="w-12 px-2 py-2 text-left">#</th>
                      <th className="w-[45%] px-2 py-2 text-left">
                        Moneys accepted for the purpose of conducting cross-border money transfers:
                      </th>
                      <th className="text-right w-[20%] px-2 py-2">
                        Total value of payment transactions for the reporting period
                      </th>
                      <th className="text-right w-[20%] px-2 py-2">
                        Total number of payment transactions for the reporting period
                      </th>
                      <th className="w-24 text-center px-2 py-2">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {form3BData.slice(0, 2).map((row) => (
                      <React.Fragment key={row.id}>
                        <tr className={row.subsections ? "bg-muted/30" : ""}>
                          <td className="px-2 py-2">{row.id}</td>
                          <td className="px-2 py-2"><strong>{row.description}</strong></td>
                          <td className="text-right px-2 py-2">{row.totalValue.toFixed(2)}</td>
                          <td className="text-right px-2 py-2">{row.totalCount}</td>
                          <td className="text-center px-2 py-2">
                            <button
                              onClick={() => handleViewDetails(row)}
                              className="text-primary hover:text-primary/80 p-1"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>

                        {row.subsections &&
                          row.subsections.map((sub) => (
                            <tr key={sub.id} className="bg-white border-t">
                              <td className="w-12"></td>
                              <td className="w-[45%] pl-12">{sub.description}</td>
                              <td className="w-[20%] text-right px-2 py-2">{sub.totalValue.toFixed(2)}</td>
                              <td className="w-[20%] text-right px-2 py-2">{sub.totalCount}</td>
                              <td className="w-24 text-center px-2 py-2">
                                <button
                                  onClick={() => handleViewDetails(sub)}
                                  className="text-primary hover:text-primary/80 p-1"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 3-4: Inward cross-border transfers */}
            <div className="mb-8">
            <p className="mb-4">
              In respect of inward cross-border money transfer services, please provide the total value of payment transactions executed and total number of payment transactions, where money was transmitted to the licensee from the following:
            </p>
            <div className="rounded-md border overflow-x-auto">
              <table className="w-full border-collapse mb-6">
                <thead className="sticky top-0 bg-table-header z-10">
                  <tr>
                    <th className="w-12 px-2 py-2 text-left">#</th>
                    <th className="w-[45%] px-2 py-2 text-left">
                      Moneys accepted for the purpose of conducting cross-border money transfers:
                    </th>
                    <th className="text-right w-[20%] px-2 py-2">
                      Total value of payment transactions for the reporting period
                    </th>
                    <th className="text-right w-[20%] px-2 py-2">
                      Total number of payment transactions for the reporting period
                    </th>
                    <th className="w-24 text-center px-2 py-2">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {form3BData.slice(2, 4).map((row) => (
                    <React.Fragment key={row.id}>
                      <tr className={row.subsections ? "bg-muted/30" : ""}>
                        <td className="w-12 px-2 py-2">{row.id}</td>
                        <td className="w-[45%] px-2 py-2"><strong>{row.description}</strong></td>
                        <td className="w-[20%] text-right px-2 py-2">{row.totalValue.toFixed(2)}</td>
                        <td className="w-[20%] text-right px-2 py-2">{row.totalCount}</td>
                        <td className="w-24 text-center px-2 py-2">
                          <button
                            onClick={() => handleViewDetails(row)}
                            className="text-primary hover:text-primary/80 p-1"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>

                      {row.subsections &&
                        row.subsections.map((sub) => (
                          <tr key={sub.id} className="bg-white border-t">
                            <td className="w-12"></td>
                            <td className="w-[45%] pl-12">{sub.description}</td>
                            <td className="w-[20%] text-right px-2 py-2">{sub.totalValue.toFixed(2)}</td>
                            <td className="w-[20%] text-right px-2 py-2">{sub.totalCount}</td>
                            <td className="w-24 text-center px-2 py-2">
                              <button
                                onClick={() => handleViewDetails(sub)}
                                className="text-primary hover:text-primary/80 p-1"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

            {/* Section 5: Outward transfers - entity details */}
            {renderForm3BSection5()}

            {/* Section 6: Inward transfers - entity details */}
            {renderForm3BSection6()}

            {/* Section 7: Top 10 countries */}
            {renderForm3BSection7()}
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground mb-1">Reporting Period</p>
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
                  <p className="text-muted-foreground mb-1">Total Transactions</p>
                  <p className="text-xl">
                    {form3BData.reduce((sum, row) => {
                      const mainCount = row.totalCount;
                      const subCount = row.subsections?.reduce((s, sub) => s + sub.totalCount, 0) || 0;
                      return sum + mainCount + subCount;
                    }, 0).toLocaleString()}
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
                  <p className="text-muted-foreground mb-1">Total Value</p>
                  <p className="text-xl">
                    SGD {form3BData.reduce((sum, row) => {
                      const mainValue = row.totalValue;
                      const subValue = row.subsections?.reduce((s, sub) => s + sub.totalValue, 0) || 0;
                      return sum + mainValue + subValue;
                    }, 0).toFixed(2)}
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
                <Label className="text-muted-foreground">Description</Label>
                <p className="mt-1">{selectedRowDetails.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Total Value</Label>
                  <p className="mt-1">{selectedRowDetails.totalValue.toFixed(2)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Total Count</Label>
                  <p className="mt-1">{selectedRowDetails.totalCount}</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-md">
                <p className="text-muted-foreground">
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
