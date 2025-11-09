import React, { useState } from 'react';
import { CreditCard, Fingerprint, FileText, List, Plus, Users, IdCard, Search, Upload, ScanLine, Download, Camera, FileUp, Check, X, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Separator } from './ui/separator';

interface Transaction {
  id: string;
  post: string;
  tranDate: string;
  receiptNo: string;
  fromAccount: string;
  payee: string;
  currency: string;
  localAmount: number;
  foreignAmount: number;
  rate: string;
  comm: number;
  totalAmount: number;
  paidStatus: string;
}

export function Remit() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create' | 'mass-create'>('create');
  const [showScanDialog, setShowScanDialog] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [scanningActive, setScanningActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scannedData, setScannedData] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);
  
  // Mass Create states
  const [receiverType, setReceiverType] = useState('individual');
  const [massCreateFile, setMassCreateFile] = useState<File | null>(null);
  
  const [transactionType, setTransactionType] = useState('outward');
  const [notApplicable, setNotApplicable] = useState(false);
  const [collectPayment, setCollectPayment] = useState('bank');
  const [beneficiaryScreening, setBeneficiaryScreening] = useState(false);
  const [originatorScreening, setOriginatorScreening] = useState(false);
  const [originatorSameAsCustomer, setOriginatorSameAsCustomer] = useState(false);
  const [provideIntermediateBank, setProvideIntermediateBank] = useState(false);
  const [sgdAmount, setSgdAmount] = useState(false);
  
  // Search filters for Listing tab
  const [searchFilters, setSearchFilters] = useState({
    receiptNo: '',
    fromDate: '29-10-2025',
    toDate: '29-10-2025',
    currency: '',
    custCode: '',
    cashNricNo: '',
    user: '',
    commissionMode: 'All',
    amount: '',
    benName: '',
    beneBank: '',
    includeDate: true,
    screeningUnapproved: false
  });

  // Sample transactions data
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      post: 'Post',
      tranDate: '29/10/2025',
      receiptNo: '125637',
      fromAccount: 'SUGIATI BT SADIKN SUROSO CASH IDR',
      payee: 'SUGIATI BANK RAKYAT INDONESIA 5710010444423539',
      currency: 'SGD',
      localAmount: 200.00,
      foreignAmount: 2560000.00,
      rate: 'IDR Ex.Rate :0.00007813 Conv.Rate:12,800.00',
      comm: 10.00,
      totalAmount: 210.00,
      paidStatus: 'Express'
    }
  ]);
  const [formData, setFormData] = useState({
    refNo: '',
    receiptNo: '124637',
    appDate: '29-10-2025',
    printDate: '29-10-2025',
    customerCode: 'CASH',
    name: '',
    pNoNric: '',
    birthDate: '',
    nationality: '',
    identifierType: '',
    doe: '',
    contacts: '',
    remarks: '',
    country: '',
    postalCode: '',
    address1: '',
    address2: '',
    unitNo: '',
    phoneNo: '',
    customerType: '',
    threshold: '',
    // Beneficiary Information
    beneficiaryName: '',
    beneficiaryTelephone: '',
    beneficiaryAddress: '',
    beneficiaryRelation: '',
    sourceOfFund: '',
    beneficiaryCountry: '',
    swiftCode: '',
    bank: '',
    branch: '',
    accountNo: '',
    ttClearingCode: '',
    originator: '',
    beneficiaryRemarks: '',
    // Transaction Details
    purpose: '',
    purposeReason: '',
    transactionRemarks: '',
    currency: '',
    amount: '',
    exRate: '',
    convRate: '',
    sgdAmountValue: '',
    comm: '5.00',
    total: '',
    commissionMode: 'Normal',
    // Agent Details
    agentCode: '',
    agentName: '',
    agentType: '',
    agentDetailsCode: '',
    agentDetailsName: '',
    agentCurrency: '',
    agentAmount: '',
    agentDetailsName2: '',
    agentAddress1: '',
    agentAddress2: '',
    agentAddress3: '',
    agentBank: '',
    agentAccount: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSearchFilterChange = (field: string, value: any) => {
    setSearchFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleScan = () => {
    setShowScanDialog(true);
  };

  const handleStartScanning = () => {
    setScanningActive(true);
    // Simulate scanning after 2 seconds
    setTimeout(() => {
      const mockScannedData = {
        name: 'JOHN DOE',
        pNoNric: 'S1234567A',
        birthDate: '01-01-1990',
        nationality: 'singaporean',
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
          name: 'JANE SMITH',
          pNoNric: 'S7654321B',
          birthDate: '15-05-1985',
          nationality: 'singaporean',
          address1: '456 ORCHARD ROAD',
          phoneNo: '+65 8765 4321',
          customerType: 'individual'
        };
        setPendingData(mockUploadedData);
        setShowUploadDialog(false);
        setShowConfirmDialog(true);
      }, 1500);
    }
  };

  const handleDownloadTemplate = () => {
    // Create a simple CSV template
    const template = 'Name,NRIC,Birth Date,Nationality,Address,Phone No,Customer Type\n';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KYC_Form_Template.csv';
    a.click();
  };

  const handleConfirmData = () => {
    // Populate the form with scanned/uploaded data
    if (pendingData) {
      setFormData(prev => ({ ...prev, ...pendingData }));
      setShowConfirmDialog(false);
      setActiveTab('create');
      setPendingData(null);
    }
  };

  const handleCancelConfirm = () => {
    setShowConfirmDialog(false);
    setPendingData(null);
  };

  const handleSaveTransaction = () => {
    // Create new transaction from form data
    const newTransaction: Transaction = {
      id: String(transactions.length + 1),
      post: 'Post',
      tranDate: formData.appDate,
      receiptNo: formData.receiptNo,
      fromAccount: `${formData.name} ${formData.customerCode}`,
      payee: `${formData.beneficiaryName} ${formData.bank}`,
      currency: formData.currency || 'SGD',
      localAmount: parseFloat(formData.amount) || 0,
      foreignAmount: parseFloat(formData.sgdAmountValue) || 0,
      rate: `Ex.Rate: ${formData.exRate} Conv.Rate: ${formData.convRate}`,
      comm: parseFloat(formData.comm) || 0,
      totalAmount: parseFloat(formData.total) || 0,
      paidStatus: 'Express'
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setActiveTab('listing');
    
    // Optionally reset form
    // setFormData({ ... initial values ... });
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="text-sidebar-foreground">DD/TT Unpost Search</h1>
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
              <span className="text-muted-foreground">|</span>
              <Button 
                variant={activeTab === 'mass-create' ? 'default' : 'link'}
                className="h-auto p-2 text-sm"
                onClick={() => setActiveTab('mass-create')}
              >
                Mass Create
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
        <>
          {/* Search Filters */}
          <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 1 */}
              <div>
                <Label htmlFor="searchReceiptNo" className="text-sm">Receipt No</Label>
                <Input
                  id="searchReceiptNo"
                  value={searchFilters.receiptNo}
                  onChange={(e) => handleSearchFilterChange('receiptNo', e.target.value)}
                  placeholder="Unpost Rec No"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="fromDate" className="text-sm">From Date</Label>
                <Input
                  id="fromDate"
                  value={searchFilters.fromDate}
                  onChange={(e) => handleSearchFilterChange('fromDate', e.target.value)}
                  placeholder="29-10-2025"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="toDate" className="text-sm">To Date</Label>
                <Input
                  id="toDate"
                  value={searchFilters.toDate}
                  onChange={(e) => handleSearchFilterChange('toDate', e.target.value)}
                  placeholder="29-10-2025"
                  className="mt-1"
                />
              </div>
              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="includeDate" 
                    checked={searchFilters.includeDate}
                    onCheckedChange={(checked) => handleSearchFilterChange('includeDate', checked)}
                  />
                  <Label htmlFor="includeDate" className="cursor-pointer text-sm">
                    Include Date
                  </Label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 2 */}
              <div>
                <Label htmlFor="currency" className="text-sm">Currency</Label>
                <Input
                  id="currency"
                  value={searchFilters.currency}
                  onChange={(e) => handleSearchFilterChange('currency', e.target.value)}
                  placeholder="Currency Code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="custCode" className="text-sm">Cust Code</Label>
                <Input
                  id="custCode"
                  value={searchFilters.custCode}
                  onChange={(e) => handleSearchFilterChange('custCode', e.target.value)}
                  placeholder="Customer Code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cashNricNo" className="text-sm">Cash-NRIC No</Label>
                <Input
                  id="cashNricNo"
                  value={searchFilters.cashNricNo}
                  onChange={(e) => handleSearchFilterChange('cashNricNo', e.target.value)}
                  placeholder="Cash/NRIC/ID"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="benName" className="text-sm">Ben Name</Label>
                <Input
                  id="benName"
                  value={searchFilters.benName}
                  onChange={(e) => handleSearchFilterChange('benName', e.target.value)}
                  placeholder="Ben Name"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Row 3 */}
              <div>
                <Label htmlFor="user" className="text-sm">User</Label>
                <select
                  id="user"
                  value={searchFilters.user}
                  onChange={(e) => handleSearchFilterChange('user', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select User</option>
                  <option value="admin">Admin</option>
                  <option value="user1">User 1</option>
                  <option value="user2">User 2</option>
                </select>
              </div>
              <div>
                <Label htmlFor="commissionMode" className="text-sm">Commission Mode</Label>
                <Input
                  id="commissionMode"
                  value={searchFilters.commissionMode}
                  onChange={(e) => handleSearchFilterChange('commissionMode', e.target.value)}
                  placeholder="All"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="amount" className="text-sm">Amount</Label>
                <Input
                  id="amount"
                  value={searchFilters.amount}
                  onChange={(e) => handleSearchFilterChange('amount', e.target.value)}
                  placeholder="Amount/LAmount"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="beneBank" className="text-sm">Bene Bank</Label>
                <Input
                  id="beneBank"
                  value={searchFilters.beneBank}
                  onChange={(e) => handleSearchFilterChange('beneBank', e.target.value)}
                  placeholder="Bene Bank"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Checkbox and Buttons */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="screeningUnapproved" 
                  checked={searchFilters.screeningUnapproved}
                  onCheckedChange={(checked) => handleSearchFilterChange('screeningUnapproved', checked)}
                />
                <Label htmlFor="screeningUnapproved" className="cursor-pointer text-sm">
                  Screening UnApproved
                </Label>
              </div>
              
              <div className="flex gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Convert Post
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Export
                </Button>
              </div>
            </div>
          </Card>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">Total Transaction : </span>
                <span>36</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Transaction Amount : </span>
                <span>107,270.62</span>
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">Total Transaction Amount Paid : </span>
                <span>106,810.62</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Transaction Amount Not Paid : </span>
                <span>460.00</span>
              </div>
            </div>
          </div>

          <div className="flex gap-6 text-sm mb-6">
            <div>
              <span className="text-muted-foreground">CASH : </span>
              <span>9,339.00</span>
            </div>
            <div>
              <span className="text-muted-foreground">BANK : </span>
              <span>97,471.62</span>
            </div>
          </div>

          {/* Transactions Table */}
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Post</TableHead>
                  <TableHead>Tran Date</TableHead>
                  <TableHead>Receipt No</TableHead>
                  <TableHead>From Account</TableHead>
                  <TableHead>Payee</TableHead>
                  <TableHead>LAmount/FAmount</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Comm</TableHead>
                  <TableHead>Total Amount</TableHead>
                  <TableHead>Paid Status</TableHead>
                  <TableHead>Receipt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <Button variant="link" className="h-auto p-0 text-sm text-blue-600">
                        {transaction.post}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div>{transaction.tranDate}</div>
                      <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <Check className="w-3 h-3" />
                        <Check className="w-3 h-3" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-blue-600">{transaction.receiptNo}</div>
                      <div className="text-xs mt-1">MAX</div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs">{transaction.fromAccount}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {transaction.currency}
                        </Badge>
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs text-[10px] text-left">{transaction.payee}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs bg-green-50">
                          {transaction.currency}
                        </Badge>
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">
                        <div>{transaction.currency}</div>
                        <div>{transaction.localAmount.toFixed(2)}</div>
                        <div className="mt-1">{transaction.currency}</div>
                        <div>{transaction.foreignAmount.toLocaleString()}.00</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {transaction.rate}
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">{transaction.comm.toFixed(2)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">{transaction.totalAmount.toFixed(2)}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                        {transaction.paidStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <FileText className="w-4 h-4 text-red-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <div className="text-blue-600">📄</div>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Camera className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <FileUp className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </>
      )}

      {/* Create Tab */}
      {activeTab === 'create' && (
        <>
          {/* Top Section with RefNo, Receipt No, Dates, and Radio Buttons */}
          <Card className="p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
          <div>
            <Label htmlFor="refNo" className="text-sm">RefNo</Label>
            <Input
              id="refNo"
              value={formData.refNo}
              onChange={(e) => handleInputChange('refNo', e.target.value)}
              placeholder="ENTER REF NO"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="receiptNo" className="text-sm">Receipt No</Label>
            <Input
              id="receiptNo"
              value={formData.receiptNo}
              onChange={(e) => handleInputChange('receiptNo', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="appDate" className="text-sm">App Date</Label>
            <Input
              id="appDate"
              value={formData.appDate}
              onChange={(e) => handleInputChange('appDate', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="printDate" className="text-sm">Print Date</Label>
            <Input
              id="printDate"
              value={formData.printDate}
              onChange={(e) => handleInputChange('printDate', e.target.value)}
              className="mt-1"
            />
          </div>
          <div className="flex flex-col justify-center">
            <RadioGroup value={transactionType} onValueChange={setTransactionType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="outward" id="outward" />
                <Label htmlFor="outward" className="cursor-pointer">Outward</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="inward" id="inward" />
                <Label htmlFor="inward" className="cursor-pointer">Inward</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* Main Form - Two Column Layout */}
      <Card className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="customerCode" className="text-sm">
                Customer Code <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="customerCode"
                  value={formData.customerCode}
                  onChange={(e) => handleInputChange('customerCode', e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" size="icon" className="shrink-0">
                  <CreditCard className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="ENTER NAME"
              />
            </div>

            <div>
              <Label htmlFor="pNoNric" className="text-sm">
                P.No / Nric <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="pNoNric"
                  value={formData.pNoNric}
                  onChange={(e) => handleInputChange('pNoNric', e.target.value)}
                  placeholder="ENTER P.NO / NRIC"
                  className="flex-1"
                />
                <Button variant="outline" size="icon" className="shrink-0">
                  <FileText className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birthDate" className="text-sm">
                  Birth Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="birthDate"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange('birthDate', e.target.value)}
                  placeholder="dd-mm-yyyy"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="nationality" className="text-sm">
                  Nationality <span className="text-red-500">*</span>
                </Label>
                <select
                  id="nationality"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange('nationality', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select Nationality</option>
                  <option value="pakistani">Pakistani</option>
                  <option value="indian">Indian</option>
                  <option value="american">American</option>
                  <option value="british">British</option>
                  <option value="canadian">Canadian</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="identifierType" className="text-sm">Identifier Type</Label>
                <select
                  id="identifierType"
                  value={formData.identifierType}
                  onChange={(e) => handleInputChange('identifierType', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                >
                  <option value="">Select Identifier Type</option>
                  <option value="passport">Passport</option>
                  <option value="national_id">National ID</option>
                  <option value="driving_license">Driving License</option>
                </select>
              </div>
              <div>
                <Label htmlFor="doe" className="text-sm">DOE</Label>
                <Input
                  id="doe"
                  value={formData.doe}
                  onChange={(e) => handleInputChange('doe', e.target.value)}
                  placeholder="dd-mm-yyyy"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contacts" className="text-sm">
                Contacts <span className="text-red-500">*</span>
              </Label>
              <Input
                id="contacts"
                value={formData.contacts}
                onChange={(e) => handleInputChange('contacts', e.target.value)}
                placeholder="ENTER CONTACTS"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="remarks" className="text-sm">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks}
                onChange={(e) => handleInputChange('remarks', e.target.value)}
                placeholder="REMARKS"
                className="mt-1 min-h-[100px]"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="country" className="text-sm">
                Country <span className="text-red-500">*</span>
              </Label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
              >
                <option value="">Select Country</option>
                <option value="pakistan">Pakistan</option>
                <option value="india">India</option>
                <option value="usa">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="uae">UAE</option>
                <option value="saudi_arabia">Saudi Arabia</option>
              </select>
            </div>

            <div>
              <Label htmlFor="postalCode" className="text-sm">Postal Code</Label>
              <Input
                id="postalCode"
                value={formData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="ENTER POSTAL CODE"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address1" className="text-sm">Address1</Label>
              <Input
                id="address1"
                value={formData.address1}
                onChange={(e) => handleInputChange('address1', e.target.value)}
                placeholder="ENTER ADDRESS1"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address2" className="text-sm">Address2</Label>
              <Input
                id="address2"
                value={formData.address2}
                onChange={(e) => handleInputChange('address2', e.target.value)}
                placeholder="ENTER ADDRESS2"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="unitNo" className="text-sm">
                UnitNo <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-4 items-center mt-1">
                <Input
                  id="unitNo"
                  value={formData.unitNo}
                  onChange={(e) => handleInputChange('unitNo', e.target.value)}
                  placeholder="ENTER UNIT NO"
                  className="flex-1"
                  disabled={notApplicable}
                />
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="notApplicable" 
                    checked={notApplicable}
                    onCheckedChange={(checked) => setNotApplicable(checked as boolean)}
                  />
                  <Label htmlFor="notApplicable" className="cursor-pointer text-sm">
                    Not Applicable
                  </Label>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="phoneNo" className="text-sm">Phone No</Label>
              <Input
                id="phoneNo"
                value={formData.phoneNo}
                onChange={(e) => handleInputChange('phoneNo', e.target.value)}
                placeholder="ENTER PHONE NO"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="customerType" className="text-sm">
                Customer Type <span className="text-red-500">*</span>
              </Label>
              <select
                id="customerType"
                value={formData.customerType}
                onChange={(e) => handleInputChange('customerType', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
              >
                <option value="">Select Customer Type</option>
                <option value="individual">Individual</option>
                <option value="corporate">Corporate</option>
                <option value="vip">VIP</option>
              </select>
            </div>

            <div>
              <Label htmlFor="threshold" className="text-sm">Threshold</Label>
              <Input
                id="threshold"
                value={formData.threshold}
                onChange={(e) => handleInputChange('threshold', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Beneficiary Information and Transaction Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Left Column - Beneficiary Information */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-sidebar-foreground mb-4 pb-2 border-b">Beneficiary Information</h3>
              
              {/* Collect Payment */}
              <div className="mb-4">
                <Label className="text-sm mb-2 block">Collect Payment *</Label>
                <RadioGroup value={collectPayment} onValueChange={setCollectPayment} className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bank" id="bankTransfer" />
                    <Label htmlFor="bankTransfer" className="cursor-pointer">Bank Transfer</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cashPickup" />
                    <Label htmlFor="cashPickup" className="cursor-pointer">Cash Pickup</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Beneficiary Screening */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="beneficiaryScreening" 
                    checked={beneficiaryScreening}
                    onCheckedChange={(checked) => setBeneficiaryScreening(checked as boolean)}
                  />
                  <Label htmlFor="beneficiaryScreening" className="cursor-pointer text-sm">
                    Beneficiary Screening
                  </Label>
                </div>
                <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">
                  CORPORATE
                </Button>
              </div>

              {/* Name with Icons */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryName" className="text-sm">Name</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="beneficiaryName"
                    value={formData.beneficiaryName}
                    onChange={(e) => handleInputChange('beneficiaryName', e.target.value)}
                    placeholder="ENTER NAME"
                    className="flex-1"
                  />
                  <Button variant="outline" size="icon">
                    <CreditCard className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <IdCard className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <FileText className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Fingerprint className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Telephone */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryTelephone" className="text-sm">Telephone</Label>
                <Input
                  id="beneficiaryTelephone"
                  value={formData.beneficiaryTelephone}
                  onChange={(e) => handleInputChange('beneficiaryTelephone', e.target.value)}
                  placeholder="ENTER TELEPHONE"
                  className="mt-1"
                />
              </div>

              {/* Address */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryAddress" className="text-sm">Address</Label>
                <Input
                  id="beneficiaryAddress"
                  value={formData.beneficiaryAddress}
                  onChange={(e) => handleInputChange('beneficiaryAddress', e.target.value)}
                  placeholder="ENTER ADDRESS1"
                  className="mt-1"
                />
              </div>

              {/* Beneficiary Relation and Source of Fund */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="beneficiaryRelation" className="text-sm">Beneficiary Relation *</Label>
                  <select
                    id="beneficiaryRelation"
                    value={formData.beneficiaryRelation}
                    onChange={(e) => handleInputChange('beneficiaryRelation', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Relation With Remitter</option>
                    <option value="spouse">Spouse</option>
                    <option value="parent">Parent</option>
                    <option value="child">Child</option>
                    <option value="sibling">Sibling</option>
                    <option value="friend">Friend</option>
                    <option value="business">Business</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="sourceOfFund" className="text-sm">Source of Fund *</Label>
                  <select
                    id="sourceOfFund"
                    value={formData.sourceOfFund}
                    onChange={(e) => handleInputChange('sourceOfFund', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Source Of Fund</option>
                    <option value="salary">Salary</option>
                    <option value="business">Business</option>
                    <option value="savings">Savings</option>
                    <option value="investment">Investment</option>
                  </select>
                </div>
              </div>

              {/* Country */}
              <div className="mb-4">
                <Label htmlFor="beneficiaryCountry" className="text-sm">Country *</Label>
                <Input
                  id="beneficiaryCountry"
                  value={formData.beneficiaryCountry}
                  onChange={(e) => handleInputChange('beneficiaryCountry', e.target.value)}
                  placeholder="COUNTRY"
                  className="mt-1"
                />
              </div>

              {/* Swift Code */}
              <div className="mb-4">
                <Label htmlFor="swiftCode" className="text-sm">Swift Code</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id="swiftCode"
                    value={formData.swiftCode}
                    onChange={(e) => handleInputChange('swiftCode', e.target.value)}
                    placeholder="SWIFT CODE"
                    className="flex-1"
                  />
                  <Button variant="outline" size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Bank */}
              <div className="mb-4">
                <Label htmlFor="bank" className="text-sm">Bank *</Label>
                <Input
                  id="bank"
                  value={formData.bank}
                  onChange={(e) => handleInputChange('bank', e.target.value)}
                  placeholder="ENTER BANK"
                  className="mt-1"
                />
              </div>

              {/* Branch and Account No */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="branch" className="text-sm">Branch *</Label>
                  <Input
                    id="branch"
                    value={formData.branch}
                    onChange={(e) => handleInputChange('branch', e.target.value)}
                    placeholder="BRANCH ADDRESS"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="accountNo" className="text-sm">Account No *</Label>
                  <Input
                    id="accountNo"
                    value={formData.accountNo}
                    onChange={(e) => handleInputChange('accountNo', e.target.value)}
                    placeholder="ACCOUNT NO"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Provide Intermediate Bank Details */}
              <div className="mb-4 flex items-center space-x-2">
                <Checkbox 
                  id="provideIntermediateBank" 
                  checked={provideIntermediateBank}
                  onCheckedChange={(checked) => setProvideIntermediateBank(checked as boolean)}
                />
                <Label htmlFor="provideIntermediateBank" className="cursor-pointer text-sm">
                  Provide Intermediate Bank Details
                </Label>
              </div>

              {/* TT Clearing Code */}
              <div className="mb-4">
                <Label htmlFor="ttClearingCode" className="text-sm">TT Clearing Code</Label>
                <Input
                  id="ttClearingCode"
                  value={formData.ttClearingCode}
                  onChange={(e) => handleInputChange('ttClearingCode', e.target.value)}
                  placeholder="ENTER TT CLEARING CODE"
                  className="mt-1"
                />
              </div>

              {/* Originator Screening */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="originatorScreening" 
                    checked={originatorScreening}
                    onCheckedChange={(checked) => setOriginatorScreening(checked as boolean)}
                  />
                  <Label htmlFor="originatorScreening" className="cursor-pointer text-sm">
                    Originator Screening
                  </Label>
                </div>
                <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">
                  CORPORATE
                </Button>
              </div>

              {/* Originator same as customer */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="originatorSameAsCustomer" 
                    checked={originatorSameAsCustomer}
                    onCheckedChange={(checked) => setOriginatorSameAsCustomer(checked as boolean)}
                  />
                  <Label htmlFor="originatorSameAsCustomer" className="cursor-pointer text-sm">
                    Originator same as customer
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Users className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <IdCard className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Fingerprint className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Originator */}
              <div className="mb-4">
                <Label htmlFor="originator" className="text-sm">Originator</Label>
                <Input
                  id="originator"
                  value={formData.originator}
                  onChange={(e) => handleInputChange('originator', e.target.value)}
                  placeholder="ENTER ORIGINATOR"
                  className="mt-1"
                />
              </div>

              {/* Remarks */}
              <div>
                <Label htmlFor="beneficiaryRemarks" className="text-sm">Remarks</Label>
                <Input
                  id="beneficiaryRemarks"
                  value={formData.beneficiaryRemarks}
                  onChange={(e) => handleInputChange('beneficiaryRemarks', e.target.value)}
                  placeholder="REMARKS"
                  className="mt-1"
                />
              </div>
            </Card>
          </div>

          {/* Right Column - Purpose and Transaction Details */}
          <div className="space-y-6">
            {/* Purpose Section */}
            <Card className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="purpose" className="text-sm">Purpose *</Label>
                  <select
                    id="purpose"
                    value={formData.purpose}
                    onChange={(e) => handleInputChange('purpose', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
                  >
                    <option value="">Select Purpose</option>
                    <option value="family_support">Family Support</option>
                    <option value="education">Education</option>
                    <option value="medical">Medical</option>
                    <option value="investment">Investment</option>
                    <option value="business">Business</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="purposeReason" className="text-sm">Purpose Reason</Label>
                  <Input
                    id="purposeReason"
                    value={formData.purposeReason}
                    onChange={(e) => handleInputChange('purposeReason', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Remarks */}
              <div>
                <Label htmlFor="transactionRemarks" className="text-sm">Remarks</Label>
                <Textarea
                  id="transactionRemarks"
                  value={formData.transactionRemarks}
                  onChange={(e) => handleInputChange('transactionRemarks', e.target.value)}
                  placeholder="REMARKS"
                  className="mt-1 min-h-[100px]"
                />
                <p className="text-xs text-muted-foreground mt-1 text-right">
                  Remaining characters: {150 - formData.transactionRemarks.length}
                </p>
              </div>
            </Card>

            {/* Transaction Details */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4 pb-2 border-b">
                <h3 className="text-sidebar-foreground">Transaction Details</h3>
                <div className="flex items-center gap-2">
                  <Label className="text-sm">Commission Mode</Label>
                  <Input
                    value={formData.commissionMode}
                    onChange={(e) => handleInputChange('commissionMode', e.target.value)}
                    className="w-32"
                  />
                </div>
              </div>

              {/* Currency */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="currency" className="text-sm">Currency *</Label>
                  <Input
                    id="currency"
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    placeholder="ENTER CURRENCY CODE"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Input
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    placeholder="ENTER CURRENCY NAME"
                    className="mt-6"
                  />
                </div>
              </div>

              {/* Amount */}
              <div className="mb-4">
                <Label htmlFor="amount" className="text-sm">Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  placeholder="0.00"
                  className="mt-1"
                />
              </div>

              {/* SGD Amount Checkbox */}
              <div className="mb-4 flex items-center space-x-2">
                <Checkbox 
                  id="sgdAmount" 
                  checked={sgdAmount}
                  onCheckedChange={(checked) => setSgdAmount(checked as boolean)}
                />
                <Label htmlFor="sgdAmount" className="cursor-pointer text-sm">
                  SGD Amount
                </Label>
              </div>

              {/* Customer */}
              <div className="mb-4">
                <Label className="text-sm">Customer</Label>
                <div className="h-10 border border-input rounded-md mt-1"></div>
              </div>

              {/* Ex.Rate */}
              <div className="mb-4">
                <Label htmlFor="exRate" className="text-sm">Ex.Rate *</Label>
                <Input
                  id="exRate"
                  type="number"
                  value={formData.exRate}
                  onChange={(e) => handleInputChange('exRate', e.target.value)}
                  placeholder="0.000000000"
                  className="mt-1 text-right"
                />
              </div>

              {/* Conv.Rate */}
              <div className="mb-4">
                <Label htmlFor="convRate" className="text-sm">Conv.Rate *</Label>
                <Input
                  id="convRate"
                  type="number"
                  value={formData.convRate}
                  onChange={(e) => handleInputChange('convRate', e.target.value)}
                  placeholder="0.00"
                  className="mt-1 text-right"
                />
              </div>

              {/* SGD Amount */}
              <div className="mb-4">
                <Label htmlFor="sgdAmountValue" className="text-sm">SGD Amount</Label>
                <Input
                  id="sgdAmountValue"
                  type="number"
                  value={formData.sgdAmountValue}
                  onChange={(e) => handleInputChange('sgdAmountValue', e.target.value)}
                  placeholder="Amount"
                  className="mt-1"
                />
              </div>

              {/* Comm */}
              <div className="mb-4">
                <Label htmlFor="comm" className="text-sm">Comm</Label>
                <Input
                  id="comm"
                  type="number"
                  value={formData.comm}
                  onChange={(e) => handleInputChange('comm', e.target.value)}
                  className="mt-1 text-right"
                />
              </div>

              {/* Total */}
              <div>
                <Label htmlFor="total" className="text-sm">Total (sS)</Label>
                <Input
                  id="total"
                  type="number"
                  value={formData.total}
                  onChange={(e) => handleInputChange('total', e.target.value)}
                  placeholder="Total"
                  className="mt-1"
                />
              </div>
            </Card>
          </div>
        </div>

        {/* Agent Details Section */}
        <div className="mt-6">
          <h3 className="text-sidebar-foreground mb-4">Agent Details</h3>
          
          {/* Agent Code, Name, Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <Label htmlFor="agentCode" className="text-sm text-blue-600">Agent Code</Label>
              <Input
                id="agentCode"
                value={formData.agentCode}
                onChange={(e) => handleInputChange('agentCode', e.target.value)}
                placeholder="PLEASE ENTER AGENT CODE"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="agentName" className="text-sm">Agent Name</Label>
              <Input
                id="agentName"
                value={formData.agentName}
                onChange={(e) => handleInputChange('agentName', e.target.value)}
                placeholder="PLEASE ENTER AGENT NAME"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="agentType" className="text-sm">Agent Type</Label>
              <Input
                id="agentType"
                value={formData.agentType}
                onChange={(e) => handleInputChange('agentType', e.target.value)}
                placeholder="AGENT TYPE"
                className="mt-1"
              />
            </div>
          </div>

          {/* Agent Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
            {/* Left Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Code</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsCode}
                  onChange={(e) => handleInputChange('agentDetailsCode', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Name</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsName}
                  onChange={(e) => handleInputChange('agentDetailsName', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Currency</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentCurrency}
                  onChange={(e) => handleInputChange('agentCurrency', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Amount</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAmount}
                  onChange={(e) => handleInputChange('agentAmount', e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Name</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentDetailsName2}
                  onChange={(e) => handleInputChange('agentDetailsName2', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 1</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress1}
                  onChange={(e) => handleInputChange('agentAddress1', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 2</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress2}
                  onChange={(e) => handleInputChange('agentAddress2', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Address 3</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAddress3}
                  onChange={(e) => handleInputChange('agentAddress3', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Bank</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentBank}
                  onChange={(e) => handleInputChange('agentBank', e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex items-center gap-4">
                <Label className="text-sm w-24">Account</Label>
                <span className="text-muted-foreground">:</span>
                <Input
                  value={formData.agentAccount}
                  onChange={(e) => handleInputChange('agentAccount', e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Agent Details Action Buttons */}
          <div className="flex justify-end gap-3 mb-6">
            <Button type="button" className="bg-blue-500 hover:bg-blue-600">
              Update
            </Button>
            <Button type="button" className="bg-blue-500 hover:bg-blue-600">
              Save
            </Button>
            <Button type="button" className="bg-blue-500 hover:bg-blue-600">
              Clear
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="button" variant="outline">
            Reset
          </Button>
          <Button type="button" onClick={handleSaveTransaction}>
            Save Transaction
          </Button>
        </div>
      </Card>
        </>
      )}

      {/* Mass Create Tab */}
      {activeTab === 'mass-create' && (
        <div className="space-y-6">
          {/* Header Card */}
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-white border-l-4 border-l-blue-600">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600 rounded-lg">
                <FileSpreadsheet className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg mb-2">Bulk Customer Upload</h2>
                <p className="text-muted-foreground text-sm">
                  Upload multiple customers at once using our Excel template. This streamlined process allows you to add individual or corporate senders efficiently.
                </p>
              </div>
            </div>
          </Card>

          {/* Step 1: Download Template */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                <span>1</span>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="mb-2">Download Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Select the appropriate template based on your receiver type and download it to get started.
                  </p>
                </div>
                
                <Separator />
                
                <div className="flex items-center gap-3">
                  <div className="flex-1 max-w-md">
                    <Label htmlFor="receiverType" className="text-sm mb-2 block">Receiver Type</Label>
                    <select 
                      id="receiverType"
                      value={receiverType}
                      onChange={(e) => setReceiverType(e.target.value)}
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="individual">Individual Senders</option>
                      <option value="corporate">Corporate Senders</option>
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-11"
                      onClick={() => {
                        // Download template logic
                        const link = document.createElement('a');
                        link.href = '#'; // Replace with actual template URL
                        link.download = `${receiverType}_senders_template.xlsx`;
                        // link.click();
                        console.log('Downloading template for:', receiverType);
                      }}
                    >
                      <Download className="w-4 h-4" />
                      Download Template
                    </Button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p className="text-blue-900">Template includes the following fields:</p>
                      <p className="text-blue-700">Customer Name, NRIC/Passport, Contact Number, Address, Nationality, and more.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Step 2: Upload Template */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                <span>2</span>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="mb-2">Upload Completed Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Fill out the downloaded template with customer information and upload it here. Only one file can be processed at a time.
                  </p>
                </div>
                
                <Separator />
                
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    massCreateFile 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50'
                  }`}
                >
                  {!massCreateFile ? (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="p-4 bg-white rounded-full shadow-sm">
                          <Upload className="w-8 h-8 text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <p className="mb-2">
                          Drag and drop your file here or click to browse
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Accepted formats: .xls, .xlsx • Maximum size: 1MB
                        </p>
                      </div>
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = '.xls,.xlsx';
                          input.onchange = (e: any) => {
                            const file = e.target?.files?.[0];
                            if (file) {
                              if (file.size > 1024 * 1024) {
                                alert('File size must be less than 1MB');
                                return;
                              }
                              setMassCreateFile(file);
                            }
                          };
                          input.click();
                        }}
                      >
                        <FileUp className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="p-4 bg-blue-600 rounded-full">
                          <Check className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div>
                        <p className="mb-1">File ready for upload</p>
                        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                          <FileSpreadsheet className="w-4 h-4" />
                          {massCreateFile.name}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setMassCreateFile(null)}
                        className="border-blue-600 text-blue-600 hover:bg-blue-50"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove File
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Submit Section */}
          <Card className="p-6 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="mb-1">Ready to process?</h3>
                <p className="text-sm text-muted-foreground">
                  {massCreateFile 
                    ? `Your file "${massCreateFile.name}" will be processed and customers will be created in bulk.`
                    : 'Upload a completed template to proceed with bulk customer creation.'
                  }
                </p>
              </div>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 gap-2"
                disabled={!massCreateFile}
                onClick={() => {
                  if (massCreateFile) {
                    console.log('Submitting file:', massCreateFile.name);
                    // Handle bulk upload logic here
                    alert(`Processing ${massCreateFile.name} for bulk customer creation`);
                  }
                }}
              >
                Process Upload
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Scan Dialog */}
      <Dialog open={showScanDialog} onOpenChange={setShowScanDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Scan NRIC / Barcode</DialogTitle>
            <DialogDescription>
              Scan customer identification document or barcode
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
            <DialogTitle>Upload KYC Form</DialogTitle>
            <DialogDescription>
              Upload customer KYC documentation for verification
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-6">
            {/* Template Download Section */}
            <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 bg-blue-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-medium">KYC Form Template</p>
                    <p className="text-sm text-muted-foreground">Download the template to fill in customer details</p>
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
              Review and confirm transaction details before submission
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <p className="text-sm text-muted-foreground mb-4">
              Please review the captured information below. You can edit any field before confirming.
            </p>
            
            {pendingData && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm">Name</Label>
                  <Input
                    value={pendingData.name || ''}
                    onChange={(e) => setPendingData({...pendingData, name: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">NRIC / Passport No</Label>
                  <Input
                    value={pendingData.pNoNric || ''}
                    onChange={(e) => setPendingData({...pendingData, pNoNric: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm">Birth Date</Label>
                  <Input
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
                <div className="col-span-2">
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
                {pendingData.customerType && (
                  <div>
                    <Label className="text-sm">Customer Type</Label>
                    <Input
                      value={pendingData.customerType || ''}
                      onChange={(e) => setPendingData({...pendingData, customerType: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancelConfirm}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleConfirmData} className="bg-green-600 hover:bg-green-700">
              <Check className="w-4 h-4 mr-2" />
              Confirm & Add to Create Form
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
