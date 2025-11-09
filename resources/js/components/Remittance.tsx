import React, { useState } from 'react';
import { Camera, Upload, FileText, Search, Download, ScanLine, Check, X, Edit2, Trash2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { TransactionListing } from './TransactionListing';

interface RemittanceTransaction {
  id: string;
  refNo: string;
  ddNo: string;
  appDate: string;
  country: string;
  beneficiaryName: string;
  amount: number;
  currency: string;
  status: string;
}

export function Remittance() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('create');
  const [transactionType, setTransactionType] = useState('outward');
  const [notApplicable, setNotApplicable] = useState(false);
  
  // Scan and Upload states
  const [showScanDialog, setShowScanDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [scanningActive, setScanningActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scannedData, setScannedData] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);
  
  // Customer document states
  const [showCustomerDocsDialog, setShowCustomerDocsDialog] = useState(false);
  const [showPastTransactionsDialog, setShowPastTransactionsDialog] = useState(false);
  const [customerDocs, setCustomerDocs] = useState({
    nricFront: null as File | null,
    nricBack: null as File | null,
    customerFace: null as File | null,
    addressProof: null as File | null,
    momDoc: null as File | null,
    additionalDoc: null as File | null,
  });

  // Search filters for Listing tab
  const [searchFilters, setSearchFilters] = useState({
    refNo: '',
    ddNo: '',
    fromDate: '29-10-2025',
    toDate: '29-10-2025',
    country: '',
    beneficiary: '',
    includeDate: true,
  });

  // Sample transactions data
  const [transactions] = useState<RemittanceTransaction[]>([
    {
      id: '1',
      refNo: 'REM-001',
      ddNo: 'DD-12345',
      appDate: '29/10/2025',
      country: 'Singapore',
      beneficiaryName: 'John Doe',
      amount: 5000.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '2',
      refNo: 'REM-002',
      ddNo: 'DD-12346',
      appDate: '28/10/2025',
      country: 'Indonesia',
      beneficiaryName: 'Jane Smith',
      amount: 3000.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '3',
      refNo: 'REM-003',
      ddNo: 'DD-12347',
      appDate: '29/10/2025',
      country: 'Malaysia',
      beneficiaryName: 'Ahmad Ibrahim',
      amount: 15000.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '4',
      refNo: 'REM-004',
      ddNo: 'DD-12348',
      appDate: '27/10/2025',
      country: 'Philippines',
      beneficiaryName: 'Maria Santos',
      amount: 800.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '5',
      refNo: 'REM-005',
      ddNo: 'DD-12349',
      appDate: '29/10/2025',
      country: 'Thailand',
      beneficiaryName: 'Somchai Patel',
      amount: 12500.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '6',
      refNo: 'REM-006',
      ddNo: 'DD-12350',
      appDate: '26/10/2025',
      country: 'India',
      beneficiaryName: 'Rajesh Kumar',
      amount: 450.50,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '7',
      refNo: 'REM-007',
      ddNo: 'DD-12351',
      appDate: '29/10/2025',
      country: 'Vietnam',
      beneficiaryName: 'Nguyen Van Anh',
      amount: 7200.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '8',
      refNo: 'REM-008',
      ddNo: 'DD-12352',
      appDate: '28/10/2025',
      country: 'China',
      beneficiaryName: 'Li Wei',
      amount: 25000.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '9',
      refNo: 'REM-009',
      ddNo: 'DD-12353',
      appDate: '29/10/2025',
      country: 'Bangladesh',
      beneficiaryName: 'Mohammed Hassan',
      amount: 1500.75,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '10',
      refNo: 'REM-010',
      ddNo: 'DD-12354',
      appDate: '25/10/2025',
      country: 'Myanmar',
      beneficiaryName: 'Aung San',
      amount: 320.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '11',
      refNo: 'REM-011',
      ddNo: 'DD-12355',
      appDate: '29/10/2025',
      country: 'Singapore',
      beneficiaryName: 'Tan Ah Kow',
      amount: 9800.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '12',
      refNo: 'REM-012',
      ddNo: 'DD-12356',
      appDate: '28/10/2025',
      country: 'Indonesia',
      beneficiaryName: 'Budi Santoso',
      amount: 4200.50,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '13',
      refNo: 'REM-013',
      ddNo: 'DD-12357',
      appDate: '29/10/2025',
      country: 'Malaysia',
      beneficiaryName: 'Lee Ming',
      amount: 18500.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '14',
      refNo: 'REM-014',
      ddNo: 'DD-12358',
      appDate: '27/10/2025',
      country: 'Philippines',
      beneficiaryName: 'Jose Rizal',
      amount: 650.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '15',
      refNo: 'REM-015',
      ddNo: 'DD-12359',
      appDate: '29/10/2025',
      country: 'Thailand',
      beneficiaryName: 'Chanida Wong',
      amount: 11000.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '16',
      refNo: 'REM-016',
      ddNo: 'DD-12360',
      appDate: '26/10/2025',
      country: 'India',
      beneficiaryName: 'Priya Sharma',
      amount: 2750.25,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '17',
      refNo: 'REM-017',
      ddNo: 'DD-12361',
      appDate: '29/10/2025',
      country: 'Vietnam',
      beneficiaryName: 'Tran Minh',
      amount: 8900.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '18',
      refNo: 'REM-018',
      ddNo: 'DD-12362',
      appDate: '28/10/2025',
      country: 'China',
      beneficiaryName: 'Wang Fang',
      amount: 30000.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '19',
      refNo: 'REM-019',
      ddNo: 'DD-12363',
      appDate: '29/10/2025',
      country: 'Bangladesh',
      beneficiaryName: 'Fatima Rahman',
      amount: 1850.50,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '20',
      refNo: 'REM-020',
      ddNo: 'DD-12364',
      appDate: '24/10/2025',
      country: 'Myanmar',
      beneficiaryName: 'Min Thu',
      amount: 580.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '21',
      refNo: 'REM-021',
      ddNo: 'DD-12365',
      appDate: '29/10/2025',
      country: 'Singapore',
      beneficiaryName: 'David Lim',
      amount: 22000.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '22',
      refNo: 'REM-022',
      ddNo: 'DD-12366',
      appDate: '28/10/2025',
      country: 'Indonesia',
      beneficiaryName: 'Siti Nurhaliza',
      amount: 3600.75,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '23',
      refNo: 'REM-023',
      ddNo: 'DD-12367',
      appDate: '29/10/2025',
      country: 'Malaysia',
      beneficiaryName: 'Kumar Raj',
      amount: 16800.00,
      currency: 'SGD',
      status: 'Completed'
    },
    {
      id: '24',
      refNo: 'REM-024',
      ddNo: 'DD-12368',
      appDate: '27/10/2025',
      country: 'Philippines',
      beneficiaryName: 'Anna Cruz',
      amount: 950.00,
      currency: 'SGD',
      status: 'Pending'
    },
    {
      id: '25',
      refNo: 'REM-025',
      ddNo: 'DD-12369',
      appDate: '29/10/2025',
      country: 'Thailand',
      beneficiaryName: 'Niran Patel',
      amount: 13200.50,
      currency: 'SGD',
      status: 'Completed'
    }
  ]);

  const handleSearchFilterChange = (field: string, value: any) => {
    setSearchFilters(prev => ({ ...prev, [field]: value }));
  };

  // Scan and Upload handlers
  const handleScan = () => {
    setShowScanDialog(true);
  };

  const handleStartScanning = () => {
    setScanningActive(true);
    // Simulate scanning process
    setTimeout(() => {
      const mockScannedData = {
        customerData: 'CASH',
        identity: 'S1234567A',
        birthDate: '1990-01-01',
        nationality: 'sg',
        address1: '123 MAIN STREET',
        phoneNo: '+65 9123 4567'
      };
      setScannedData(mockScannedData);
      setPendingData(mockScannedData);
      setScanningActive(false);
      setShowScanDialog(false);
      setShowConfirmDialog(true);
    }, 2000);
  };

  const handleUpload = () => {
    setShowUploadDialog(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate file processing
      setTimeout(() => {
        const mockUploadedData = {
          customerData: 'CASH',
          identity: 'S7654321B',
          birthDate: '1985-05-15',
          nationality: 'sg',
          address1: '456 ORCHARD ROAD',
          phoneNo: '+65 8765 4321',
          country: 'Singapore'
        };
        setPendingData(mockUploadedData);
        setShowUploadDialog(false);
        setShowConfirmDialog(true);
      }, 1500);
    }
  };

  const handleDownloadTemplate = () => {
    // Create a simple CSV template
    const template = 'RefNo,DDNo,Country,Customer Data,Identity,Birth Date,Nationality,Address,Phone No\\n';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Remittance_Form_Template.csv';
    a.click();
  };

  const handleConfirmData = () => {
    // Populate the form with scanned/uploaded data
    if (pendingData) {
      // Here you would update your form fields with the pending data
      setShowConfirmDialog(false);
      setActiveTab('create');
      setPendingData(null);
    }
  };

  const handleCancelConfirm = () => {
    setShowConfirmDialog(false);
    setPendingData(null);
  };

  // Customer document handlers
  const handleCustomerDocsClick = () => {
    setShowCustomerDocsDialog(true);
  };

  const handleDocumentUpload = (docType: keyof typeof customerDocs, file: File | null) => {
    setCustomerDocs(prev => ({
      ...prev,
      [docType]: file
    }));
  };

  const handleViewPastTransactions = () => {
    setShowPastTransactionsDialog(true);
  };

  const handleScreeningClick = () => {
    // Placeholder for screening functionality
    console.log('Screening feature - to be implemented');
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header with Tabs */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="text-sidebar-foreground">Transaction</h1>
            <div className="flex gap-2">
              <Button 
                variant={activeTab === 'listing' ? 'default' : 'link'} 
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('listing')}
              >
                Listing
              </Button>
              <span className="text-muted-foreground">|</span>
              <Button 
                variant={activeTab === 'create' ? 'default' : 'link'}
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('create')}
              >
                Create
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scan and Upload buttons */}
        {activeTab === 'create' && (
          <div className="flex gap-3">
            <Button onClick={handleScan} className="bg-blue-600 hover:bg-blue-700">
              <ScanLine className="w-4 h-4 mr-2" />
              Scan
            </Button>
            <Button onClick={handleUpload} className="bg-blue-600 hover:bg-blue-700">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>
        )}
      </div>

      {/* Listing Tab */}
      {activeTab === 'listing' && (
        <TransactionListing />
      )}

      {/* Create Tab */}
      {activeTab === 'create' && (
        <>
          {/* Transaction Section */}
          <Card className="p-6 mb-6">


            {/* First Row - RefNo, DDNo, Dates, Radio Buttons */}
            <div className="grid grid-cols-12 gap-4 items-center mb-4">
              <div className="col-span-1">
                <Label className="text-sm">RefNo</Label>
              </div>
              <div className="col-span-2">
                <Input className="h-9" />
              </div>

              <div className="col-span-1">
                <Label className="text-sm">DDNo</Label>
              </div>
              <div className="col-span-2">
                <Input className="h-9" />
              </div>

              <div className="col-span-1">
                <Label className="text-sm">App.Date</Label>
              </div>
              <div className="col-span-2">
                <Input type="date" defaultValue="2025-10-29" className="h-9" />
              </div>

              <div className="col-span-1">
                <Label className="text-sm">Agent.Date</Label>
              </div>
              <div className="col-span-2">
                <Input type="date" defaultValue="2025-10-29" className="h-9" />
              </div>
            </div>

            {/* Icon Buttons and Radio Buttons Row */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1"></div>
              <div className="flex gap-2 justify-center flex-1">
                <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleCustomerDocsClick} title="Upload Customer Documents">
                  <Camera className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleViewPastTransactions} title="View Past Transactions">
                  <Upload className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleScreeningClick} title="Screening">
                  <FileText className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex-1 flex justify-end">
                <RadioGroup value={transactionType} onValueChange={setTransactionType} className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="outward" id="outward" />
                    <Label htmlFor="outward" className="text-sm">Outward</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="inward" id="inward" />
                    <Label htmlFor="inward" className="text-sm">Inward</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-3">
              {/* Country Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1"></div>
                <div className="col-span-2"></div>
                <div className="col-span-1"></div>
                <div className="col-span-2"></div>
                <div className="col-span-1">
                  <Label className="text-sm">Country *</Label>
                </div>
                <div className="col-span-5">
                  <div className="relative">
                    <Input placeholder="Select Country" className="h-9 pr-10" />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Customer Data and Postal Code Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <Label className="text-sm">Customer Data *</Label>
                </div>
                <div className="col-span-2">
                  <Input placeholder="CASH" className="h-9" />
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-2"></div>
                <div className="col-span-1">
                  <Label className="text-sm">Postal Code</Label>
                </div>
                <div className="col-span-5">
                  <Input placeholder="Enter postal code" className="h-9" />
                </div>
              </div>

              {/* File/Plan and Address1 Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <Label className="text-sm">File / Plan *</Label>
                </div>
                <div className="col-span-5">
                  <Input placeholder="Enter file/plan" className="h-9" />
                </div>
                <div className="col-span-1">
                  <Label className="text-sm">Address1</Label>
                </div>
                <div className="col-span-5">
                  <Input placeholder="Enter address" className="h-9" />
                </div>
              </div>

              {/* Empty and Address2 Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1"></div>
                <div className="col-span-5"></div>
                <div className="col-span-1">
                  <Label className="text-sm">Address2</Label>
                </div>
                <div className="col-span-5">
                  <Input placeholder="Enter address" className="h-9" />
                </div>
              </div>

              {/* Birth Date, Nationality, Identity Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <Label className="text-sm">Birth Date *</Label>
                </div>
                <div className="col-span-2">
                  <Input type="date" className="h-9" />
                </div>
                <div className="col-span-1">
                  <Label className="text-sm">Nationality *</Label>
                </div>
                <div className="col-span-2">
                  <Select>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select Nationality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sg">🇸🇬 Singapore</SelectItem>
                      <SelectItem value="id">🇮🇩 Indonesia</SelectItem>
                      <SelectItem value="my">🇲🇾 Malaysia</SelectItem>
                      <SelectItem value="ph">🇵🇭 Philippines</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-1">
                  <Label className="text-sm">Identity *</Label>
                </div>
                <div className="col-span-4">
                  <Input className="h-9" />
                </div>
                <div className="col-span-1 flex items-center justify-end">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="notApplicable" 
                      checked={notApplicable}
                      onCheckedChange={(checked) => setNotApplicable(checked as boolean)}
                    />
                    <Label htmlFor="notApplicable" className="text-xs whitespace-nowrap">Not Applicable</Label>
                  </div>
                </div>
              </div>

              {/* Identifier Type, CODE and Phone No Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <Label className="text-sm">Identifier Type *</Label>
                </div>
                <div className="col-span-2">
                  <Select>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nric">NRIC</SelectItem>
                      <SelectItem value="passport">Passport</SelectItem>
                      <SelectItem value="fin">FIN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-1 flex justify-end">
                  <Button variant="outline" size="sm" className="h-9 text-xs">
                    CODE
                  </Button>
                </div>
                <div className="col-span-2"></div>
                <div className="col-span-1">
                  <Label className="text-sm">Phone No</Label>
                </div>
                <div className="col-span-5">
                  <Input placeholder="Enter phone number" className="h-9" />
                </div>
              </div>

              {/* Beneficiary Type and Customer Type Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <Label className="text-sm">Beneficiary Type *</Label>
                </div>
                <div className="col-span-2">
                  <Select>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-2"></div>
                <div className="col-span-1">
                  <Label className="text-sm">Customer Type *</Label>
                </div>
                <div className="col-span-5">
                  <Select>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select Customer Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Blank Row */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1"></div>
                <div className="col-span-5"></div>
                <div className="col-span-1"></div>
                <div className="col-span-5"></div>
              </div>
            </div>
          </Card>

          {/* Beneficiary Information Section */}
          <Card className="p-6 mt-6">
            <div className="space-y-4">
              {/* Header */}
              <div className="mb-2">
                <h3 className="text-sm">Beneficiary Information</h3>
              </div>

              {/* Payment Method Radio Buttons */}
              <RadioGroup defaultValue="default" className="flex gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="default" id="beneficiary-default" />
                  <Label htmlFor="beneficiary-default" className="text-sm">Default Payments</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="bank" id="beneficiary-bank" />
                  <Label htmlFor="beneficiary-bank" className="text-sm">Bank Transfer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="beneficiary-cash" />
                  <Label htmlFor="beneficiary-cash" className="text-sm">Cash Pickup</Label>
                </div>
              </RadioGroup>

              {/* Beneficiary Screenshot */}
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="beneficiaryScreenshot" />
                  <Label htmlFor="beneficiaryScreenshot" className="text-sm">Beneficiary Screenshot</Label>
                </div>
                <Button variant="outline" size="sm" className="h-8 px-4">
                  SCREENSHOT
                </Button>
              </div>

              {/* Icons Row */}
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-10 w-10 bg-orange-50 border-orange-200">
                  <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10 bg-red-50 border-red-200">
                  <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10 bg-pink-50 border-pink-200">
                  <svg className="w-5 h-5 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="h-10 w-10 bg-blue-50 border-blue-200">
                  <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </Button>
              </div>

              {/* Main Form Grid */}
              <div className="grid grid-cols-2 gap-x-8">
                {/* Left Section */}
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Name</Label>
                    <div className="relative mt-1">
                      <Input className="h-9 pr-10" />
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm">Address</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Beneficiary Relation</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Source of Fund</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Country *</Label>
                      <div className="relative mt-1">
                        <Input className="h-9 pr-10" />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm">Bank *</Label>
                      <div className="relative mt-1">
                        <Input className="h-9 pr-10" />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Swift Code</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Branch</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Account Number</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">IFSC/BSB code</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm">Intermediary Bank/IBAN(Optional)</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-center">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="chargingCode" />
                      <Label htmlFor="chargingCode" className="text-sm">Charging Code</Label>
                    </div>
                    <div>
                      <Input className="h-9" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-center">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="originatorScreening" />
                      <Label htmlFor="originatorScreening" className="text-sm">Originator Screening</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="originatorNameConfirmed" />
                      <Label htmlFor="originatorNameConfirmed" className="text-sm">Originator name is confirmed</Label>
                    </div>
                  </div>
                </div>

                {/* Right Section - Receiver */}
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Relation *</Label>
                    <Input className="h-9 mt-1" placeholder="DEPOSIT" />
                  </div>

                  <div>
                    <Label className="text-sm">Mutual Funds Information</Label>
                    <Input className="h-9 mt-1" placeholder="DEPOSIT" />
                  </div>

                  <div>
                    <Label className="text-sm">Remarks</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div>
                    <Label className="text-sm">Receiver No</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  {/* Icons at bottom of receiver section */}
                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" size="icon" className="h-10 w-10 bg-blue-50 border-blue-200">
                      <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </Button>
                    <Button variant="outline" size="icon" className="h-10 w-10 bg-blue-50 border-blue-200">
                      <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                      </svg>
                    </Button>
                    <Button variant="outline" size="icon" className="h-10 w-10 bg-pink-50 border-pink-200">
                      <svg className="w-5 h-5 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                    </Button>
                    <Button variant="outline" size="icon" className="h-10 w-10 bg-blue-50 border-blue-200">
                      <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Transaction Details Section */}
          <Card className="p-6 mt-6">
            <div className="space-y-4">
              {/* Transaction Details Header */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm">Transaction Details</h3>
                <div className="flex items-center space-x-2">
                  <Checkbox id="examinBenchmark" />
                  <Label htmlFor="examinBenchmark" className="text-sm">Examin Benchmark</Label>
                </div>
              </div>

              {/* Transaction Grid */}
              <div className="grid grid-cols-2 gap-x-8">
                {/* Left Column */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Location *</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Currency *</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm">Amount *</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label className="text-sm">In Rate *</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Ex Rate *</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">By Rate *</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Cost (SGD)</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Cost Rate</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">SGD Amount</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">SGD Amount</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-sm">Source</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                    <div>
                      <Label className="text-sm">Total (SG)</Label>
                      <Input className="h-9 mt-1" />
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-3">
                  <div className="h-9"></div>
                  
                  <div>
                    <Label className="text-sm">Sell Amount *</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div>
                    <Label className="text-sm">Profit Margin</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div className="h-9"></div>

                  <div>
                    <Label className="text-sm">Ex Rate *</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div>
                    <Label className="text-sm">Profit</Label>
                    <Input className="h-9 mt-1" />
                  </div>

                  <div>
                    <Label className="text-sm">Total USD</Label>
                    <Input className="h-9 mt-1" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Agent Details Section */}
          <Card className="p-6 mt-6">
            <div className="space-y-4">
              {/* Header */}
              <div className="mb-2">
                <h3 className="text-sm">Agent Details</h3>
              </div>

              {/* Agent Input Fields */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm">Agent Code *</Label>
                  <Input className="h-9 mt-1" placeholder="Enter agent code" />
                </div>
                <div>
                  <Label className="text-sm">Agent Name</Label>
                  <Input className="h-9 mt-1" placeholder="Enter agent name" />
                </div>
                <div>
                  <Label className="text-sm">Agent Type</Label>
                  <Input className="h-9 mt-1" placeholder="Enter agent type" />
                </div>
              </div>

              {/* Tables Row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Left Table */}
                <div>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-100">
                          <TableHead className="h-9">RefNo</TableHead>
                          <TableHead className="h-9">Valid Till</TableHead>
                          <TableHead className="h-9">Receiving Amt</TableHead>
                          <TableHead className="h-9">Rate</TableHead>
                          <TableHead className="h-9">Balance</TableHead>
                          <TableHead className="h-9">Gross Amount</TableHead>
                          <TableHead className="h-9 w-20">
                            <div className="flex gap-1 justify-center">
                              <Edit2 className="w-3 h-3 text-blue-500" />
                              <Trash2 className="w-3 h-3 text-red-500" />
                            </div>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell colSpan={7} className="h-20 text-center text-muted-foreground text-sm">
                            No data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Right Table */}
                <div>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-100">
                          <TableHead className="h-9">RefNo</TableHead>
                          <TableHead className="h-9">Valid Till</TableHead>
                          <TableHead className="h-9">Receiving Amt</TableHead>
                          <TableHead className="h-9">Rate</TableHead>
                          <TableHead className="h-9">Balance</TableHead>
                          <TableHead className="h-9">Gross Amount</TableHead>
                          <TableHead className="h-9 w-20">
                            <div className="flex gap-1 justify-center">
                              <Edit2 className="w-3 h-3 text-blue-500" />
                              <Trash2 className="w-3 h-3 text-red-500" />
                            </div>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell colSpan={7} className="h-20 text-center text-muted-foreground text-sm">
                            No data available
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>

              {/* Agent Information Panel */}
              <div className="bg-gray-700 rounded-lg p-4 text-white">
                <div className="grid grid-cols-2 gap-x-8">
                  {/* Left Section */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Code</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Name</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Currency / Amount</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Swift Code</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Intermediary Swift Code</div>
                      <div className="text-sm">:</div>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Name</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Address 1</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Bank</div>
                      <div className="text-sm">:</div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                      <div className="text-sm">Account</div>
                      <div className="text-sm">:</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline">Cancel</Button>
            <Button className="bg-cyan-500 hover:bg-cyan-600">Update</Button>
            <Button className="bg-blue-500 hover:bg-blue-600">Save</Button>
            <Button className="bg-blue-500 hover:bg-blue-600">Reset</Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Print</Button>
          </div>
        </>
      )}

      {/* Scan Dialog */}
      <Dialog open={showScanDialog} onOpenChange={setShowScanDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Scan NRIC / Barcode</DialogTitle>
            <DialogDescription>
              Position the NRIC or barcode within the camera frame to scan customer information.
            </DialogDescription>
          </DialogHeader>
          <div className="py-8">
            {!scanningActive ? (
              <div className="text-center">
                <div className="mb-6">
                  <Camera className="w-24 h-24 mx-auto text-blue-600 mb-4" />
                  <p className="text-muted-foreground">
                    Position the NRIC or barcode within the camera frame
                  </p>
                </div>
                <Button onClick={handleStartScanning} className="bg-blue-600 hover:bg-blue-700">
                  <ScanLine className="w-4 h-4 mr-2" />
                  Start Scanning
                </Button>
              </div>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="border-4 border-blue-600 border-t-transparent rounded-full w-16 h-16 animate-spin"></div>
                  </div>
                  <p className="text-muted-foreground">Scanning in progress...</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScanDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upload Remittance Form</DialogTitle>
            <DialogDescription>
              Upload a CSV, XLSX, or PDF file with remittance details, or download the template to get started.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-6">
            {/* Template Download Section */}
            <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 bg-blue-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-medium">Remittance Form Template</p>
                    <p className="text-sm text-muted-foreground">Download the template to fill in remittance details</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleDownloadTemplate}
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="mb-2">Drop your file here or click to browse</p>
              <p className="text-sm text-muted-foreground mb-4">Supported formats: CSV, XLSX, PDF</p>
              <input
                type="file"
                id="fileUpload"
                className="hidden"
                accept=".csv,.xlsx,.pdf"
                onChange={handleFileUpload}
              />
              <Button 
                onClick={() => document.getElementById('fileUpload')?.click()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Choose File
              </Button>
            </div>

            {uploadedFile && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <Check className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">File uploaded successfully</p>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Confirm Data - Review Before Saving</DialogTitle>
            <DialogDescription>
              Please review the captured information below. You can edit any field before confirming.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <p className="text-sm text-muted-foreground mb-4">
              Please review the captured information below. You can edit any field before confirming.
            </p>
            
            {pendingData && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm">Customer Data</Label>
                  <Input
                    value={pendingData.customerData || ''}
                    onChange={(e) => setPendingData({...pendingData, customerData: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Identity</Label>
                  <Input
                    value={pendingData.identity || ''}
                    onChange={(e) => setPendingData({...pendingData, identity: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Birth Date</Label>
                  <Input
                    type="date"
                    value={pendingData.birthDate || ''}
                    onChange={(e) => setPendingData({...pendingData, birthDate: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Nationality</Label>
                  <Input
                    value={pendingData.nationality || ''}
                    onChange={(e) => setPendingData({...pendingData, nationality: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Address</Label>
                  <Input
                    value={pendingData.address1 || ''}
                    onChange={(e) => setPendingData({...pendingData, address1: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Phone No</Label>
                  <Input
                    value={pendingData.phoneNo || ''}
                    onChange={(e) => setPendingData({...pendingData, phoneNo: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Country</Label>
                  <Input
                    value={pendingData.country || ''}
                    onChange={(e) => setPendingData({...pendingData, country: e.target.value})}
                    className="mt-1"
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancelConfirm}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleConfirmData} className="bg-blue-600 hover:bg-blue-700">
              <Check className="w-4 h-4 mr-2" />
              Confirm & Populate Form
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Customer Documents Dialog (View IC) */}
      <Dialog open={showCustomerDocsDialog} onOpenChange={setShowCustomerDocsDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>View IC</DialogTitle>
            <DialogDescription>
              Upload customer identification documents including NRIC, proof of address, and other supporting documents.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <div className="grid grid-cols-3 gap-8">
              {/* NRIC Front */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block">Nric front :</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.nricFront ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.nricFront)} 
                        alt="NRIC Front" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="nricFront"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('nricFront', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('nricFront')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>

              {/* NRIC Back */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block">Nric back :</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.nricBack ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.nricBack)} 
                        alt="NRIC Back" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="nricBack"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('nricBack', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('nricBack')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>

              {/* Customer Face */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block">Customer face :</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.customerFace ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.customerFace)} 
                        alt="Customer Face" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="customerFace"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('customerFace', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('customerFace')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>

              {/* Address Proof */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block uppercase">Addressproof doc:</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.addressProof ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.addressProof)} 
                        alt="Address Proof" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="addressProof"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('addressProof', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('addressProof')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>

              {/* MOM Doc */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block uppercase">Mom doc:</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.momDoc ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.momDoc)} 
                        alt="MOM Doc" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="momDoc"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('momDoc', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('momDoc')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>

              {/* Additional Doc */}
              <div className="text-center">
                <Label className="text-sm text-muted-foreground mb-3 block uppercase">Additional doc:</Label>
                <div className="relative group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-gray-300">
                    {customerDocs.additionalDoc ? (
                      <img 
                        src={URL.createObjectURL(customerDocs.additionalDoc)} 
                        alt="Additional Doc" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="additionalDoc"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleDocumentUpload('additionalDoc', e.target.files?.[0] || null)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => document.getElementById('additionalDoc')?.click()}
                  >
                    Upload
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCustomerDocsDialog(false)}>
              Close
            </Button>
            <Button onClick={() => setShowCustomerDocsDialog(false)} className="bg-blue-600 hover:bg-blue-700">
              Save Documents
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Past Transactions Dialog */}
      <Dialog open={showPastTransactionsDialog} onOpenChange={setShowPastTransactionsDialog}>
        <DialogContent className="max-w-[90vw] w-full max-h-[85vh]">
          <DialogHeader>
            <DialogTitle>Past Transactions</DialogTitle>
            <DialogDescription>
              View the customer's transaction history including remittance details and status.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 overflow-auto max-h-[calc(85vh-180px)]">
            <div className="mb-4">
              <Label className="text-sm text-muted-foreground">Customer: CASH</Label>
            </div>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Ref No</TableHead>
                    <TableHead className="whitespace-nowrap">DD No</TableHead>
                    <TableHead className="whitespace-nowrap">Date</TableHead>
                    <TableHead className="whitespace-nowrap">Country</TableHead>
                    <TableHead className="whitespace-nowrap">Beneficiary</TableHead>
                    <TableHead className="whitespace-nowrap">Amount</TableHead>
                    <TableHead className="whitespace-nowrap">Currency</TableHead>
                    <TableHead className="whitespace-nowrap">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="whitespace-nowrap">{transaction.refNo}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.ddNo}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.appDate}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.country}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.beneficiaryName}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.amount.toFixed(2)}</TableCell>
                      <TableCell className="whitespace-nowrap">{transaction.currency}</TableCell>
                      <TableCell>
                        <Badge variant={transaction.status === 'Completed' ? 'default' : 'secondary'}>
                          {transaction.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPastTransactionsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
