import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2, Calendar, User } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'sonner@2.0.3';

interface SwiftCode {
  id: string;
  code: string;
  bank: string;
  bankBranch: string;
  country: string;
  isIFSC: boolean;
  modifyDate?: string;
  modifyUser?: string;
}

export default function SwiftMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    bank: '',
    bankBranch: '',
    country: '',
    isIFSC: false,
  });

  // Mock data
  const [swiftCodes, setSwiftCodes] = useState<SwiftCode[]>([
    {
      id: '1',
      code: 'BPPNIT2P050',
      bank: 'BANCA POPOLARE FRIULADRIA SPA',
      bankBranch: 'CANEVA',
      country: 'ITALY',
      isIFSC: false,
      modifyDate: '2024-03-15 10:30:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '2',
      code: 'BOTKTHHXXXX',
      bank: 'BANK OF AYUDHYA PUBLIC COMPANY LIMITED, BANGKOK SATHORN BRANCH',
      bankBranch: 'BANGKOK SATHORN BRANCH',
      country: 'THAILAND',
      isIFSC: false,
      modifyDate: '2024-03-14 14:20:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '3',
      code: 'GENODED1AAC',
      bank: 'AACHENER BANK EG',
      bankBranch: 'AACHEN',
      country: 'GERMANY',
      isIFSC: false,
      modifyDate: '2024-03-13 09:15:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '4',
      code: 'KBAGCH22XXX',
      bank: 'AARGAUISCHE KANTONALBANK',
      bankBranch: 'AARAU',
      country: 'SWITZERLAND',
      isIFSC: false,
      modifyDate: '2024-03-12 16:45:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '5',
      code: 'ABNALU2AXXX',
      bank: 'ABN AMRO BANK LUXEMBOURG S.A.',
      bankBranch: '46 AVENUE KENNEDY -1855, LUXEMBOURG',
      country: 'LUXEMBOURG',
      isIFSC: false,
      modifyDate: '2024-03-11 11:30:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '6',
      code: 'ABNANL2AXXX',
      bank: 'ABN AMRO BANK N.V.',
      bankBranch: 'AMSTERDAM CITY,NETHERLANDS',
      country: 'NETHERLANDS',
      isIFSC: false,
      modifyDate: '2024-03-10 13:20:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '7',
      code: 'ABNABE2AIDJ',
      bank: 'ABN AMRO BANK N.V. BELGIAN BRANCH',
      bankBranch: 'INTERNATIONAL DIAMOND AND JEWELRY GROUP',
      country: 'BELGIUM',
      isIFSC: false,
      modifyDate: '2024-03-09 15:10:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '8',
      code: 'ABNAHKAAIDJ',
      bank: 'ABN AMRO BANK N.V. HONG KONG SAR BRANCH',
      bankBranch: 'INTERNATIONAL DIAMOND AND JEWELRY GROUP',
      country: 'HONG KONG',
      isIFSC: false,
      modifyDate: '2024-03-08 10:05:00',
      modifyUser: 'ADMIN',
    },
  ]);

  // Get unique countries for filter
  const countries = ['all', ...Array.from(new Set(swiftCodes.map(s => s.country)))];

  // Filter swift codes based on search and country
  const filteredSwiftCodes = swiftCodes.filter(swift => {
    const matchesSearch = 
      swift.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      swift.bank.toLowerCase().includes(searchQuery.toLowerCase()) ||
      swift.bankBranch.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCountry = countryFilter === 'all' || swift.country === countryFilter;
    
    return matchesSearch && matchesCountry;
  });

  // Handle input change
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle Edit
  const handleEdit = (swift: SwiftCode) => {
    setFormData({
      code: swift.code,
      bank: swift.bank,
      bankBranch: swift.bankBranch,
      country: swift.country,
      isIFSC: swift.isIFSC,
    });
    setSelectedId(swift.id);
    setIsEditMode(true);
    setActiveTab('create');
  };

  // Handle New
  const handleNew = () => {
    handleClear();
    setActiveTab('create');
  };

  // Handle Save
  const handleSave = () => {
    // Validation
    if (!formData.code.trim()) {
      toast.error('Please enter a SWIFT code');
      return;
    }
    if (!formData.bank.trim()) {
      toast.error('Please enter a bank name');
      return;
    }
    if (!formData.bankBranch.trim()) {
      toast.error('Please enter a bank branch');
      return;
    }
    if (!formData.country) {
      toast.error('Please select a country');
      return;
    }

    if (isEditMode && selectedId) {
      // Update existing
      setSwiftCodes(prev =>
        prev.map(swift =>
          swift.id === selectedId
            ? {
                ...swift,
                code: formData.code,
                bank: formData.bank,
                bankBranch: formData.bankBranch,
                country: formData.country,
                isIFSC: formData.isIFSC,
                modifyDate: new Date().toLocaleString('en-GB', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                }).replace(/\//g, '-'),
                modifyUser: 'ADMIN',
              }
            : swift
        )
      );
      toast.success('SWIFT code updated successfully');
    } else {
      // Create new
      const newSwift: SwiftCode = {
        id: (swiftCodes.length + 1).toString(),
        code: formData.code,
        bank: formData.bank,
        bankBranch: formData.bankBranch,
        country: formData.country,
        isIFSC: formData.isIFSC,
        modifyDate: new Date().toLocaleString('en-GB', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).replace(/\//g, '-'),
        modifyUser: 'ADMIN',
      };
      setSwiftCodes(prev => [...prev, newSwift]);
      toast.success('SWIFT code created successfully');
    }

    // Reset form
    handleClear();
    setActiveTab('listing');
  };

  // Handle Delete
  const handleDelete = () => {
    if (!selectedId) {
      toast.error('Please select a SWIFT code to delete');
      return;
    }

    setSwiftCodes(prev => prev.filter(swift => swift.id !== selectedId));
    toast.success('SWIFT code deleted successfully');
    handleClear();
    setActiveTab('listing');
  };

  // Handle Clear
  const handleClear = () => {
    setFormData({
      code: '',
      bank: '',
      bankBranch: '',
      country: '',
      isIFSC: false,
    });
    setIsEditMode(false);
    setSelectedId(null);
  };

  // Handle row click
  const handleRowClick = (swift: SwiftCode) => {
    handleEdit(swift);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Swift Master</h1>
          <p className="text-muted-foreground">
            Manage SWIFT codes and bank routing information
          </p>
        </div>

        {/* Main Content */}
        <Card className="shadow-lg">
          {activeTab === 'listing' ? (
            <div className="p-6">
              <div className="space-y-4">
                {/* Search and Filters */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Country Filter */}
                    <div className="w-64">
                      <Select value={countryFilter} onValueChange={setCountryFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Countries</SelectItem>
                          {countries.filter(c => c !== 'all').map(country => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Search */}
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search by code, bank, or branch..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleNew}
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    New SWIFT Code
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead className="w-48">Code</TableHead>
                        <TableHead>Bank</TableHead>
                        <TableHead className="w-80">Bank Branch</TableHead>
                        <TableHead className="w-40">Country</TableHead>
                        <TableHead className="w-24 text-center">IFSC</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSwiftCodes.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                            No SWIFT codes found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredSwiftCodes.map((swift, index) => (
                          <TableRow
                            key={swift.id}
                            onClick={() => handleRowClick(swift)}
                            className="cursor-pointer hover:bg-gray-50"
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell className="font-mono">{swift.code}</TableCell>
                            <TableCell>{swift.bank}</TableCell>
                            <TableCell>{swift.bankBranch}</TableCell>
                            <TableCell>{swift.country}</TableCell>
                            <TableCell className="text-center">
                              {swift.isIFSC && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">
                                  IFSC
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(swift);
                                }}
                                className="gap-2"
                              >
                                <Edit2 className="w-4 h-4" />
                                Edit
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Table Footer */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    Showing 1 to {filteredSwiftCodes.length} of {swiftCodes.length} entries
                    {countryFilter !== 'all' && ` (filtered by ${countryFilter})`}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="space-y-6">
                {/* Form Header */}
                <div className="border-b pb-4">
                  <h2 className="text-xl">
                    {isEditMode ? 'Edit SWIFT Code' : 'Create New SWIFT Code'}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isEditMode 
                      ? 'Update the SWIFT code information below'
                      : 'Enter the details for the new SWIFT code'
                    }
                  </p>
                </div>

                {/* Form Fields */}
                <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                  {/* Code */}
                  <div className="space-y-2">
                    <Label htmlFor="code" className="text-sm">
                      Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="code"
                      value={formData.code}
                      onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                      placeholder="ENTER CODE"
                      className="uppercase font-mono"
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter the SWIFT/BIC code (e.g., BPPNIT2P050, ABNAHKAAIDJ)
                    </p>
                  </div>

                  {/* Bank */}
                  <div className="space-y-2">
                    <Label htmlFor="bank" className="text-sm">
                      Bank <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="bank"
                      value={formData.bank}
                      onChange={(e) => handleInputChange('bank', e.target.value.toUpperCase())}
                      placeholder="ENTER BANK NAME"
                      className="uppercase"
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter the full bank name (e.g., ABN AMRO BANK N.V.)
                    </p>
                  </div>

                  {/* Bank Branch */}
                  <div className="space-y-2">
                    <Label htmlFor="bankBranch" className="text-sm">
                      Bank Branch <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="bankBranch"
                      value={formData.bankBranch}
                      onChange={(e) => handleInputChange('bankBranch', e.target.value.toUpperCase())}
                      placeholder="ENTER BANK BRANCH NAME"
                      className="uppercase"
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter the branch name or location (e.g., AMSTERDAM CITY,NETHERLANDS)
                    </p>
                  </div>

                  {/* Country */}
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-sm">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                      <SelectTrigger id="country">
                        <SelectValue placeholder="Select Country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BELGIUM">BELGIUM</SelectItem>
                        <SelectItem value="GERMANY">GERMANY</SelectItem>
                        <SelectItem value="HONG KONG">HONG KONG</SelectItem>
                        <SelectItem value="ITALY">ITALY</SelectItem>
                        <SelectItem value="LUXEMBOURG">LUXEMBOURG</SelectItem>
                        <SelectItem value="NETHERLANDS">NETHERLANDS</SelectItem>
                        <SelectItem value="SINGAPORE">SINGAPORE</SelectItem>
                        <SelectItem value="SWITZERLAND">SWITZERLAND</SelectItem>
                        <SelectItem value="THAILAND">THAILAND</SelectItem>
                        <SelectItem value="UNITED KINGDOM">UNITED KINGDOM</SelectItem>
                        <SelectItem value="UNITED STATES">UNITED STATES</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Select the country where the bank is located
                    </p>
                  </div>

                  {/* Is IFSC */}
                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="isIFSC"
                      checked={formData.isIFSC}
                      onCheckedChange={(checked) => handleInputChange('isIFSC', checked as boolean)}
                    />
                    <Label
                      htmlFor="isIFSC"
                      className="text-sm cursor-pointer"
                    >
                      Is IFSC (Indian Financial System Code)
                    </Label>
                  </div>

                  {/* Modify Info - Only show in edit mode */}
                  {isEditMode && selectedId && (
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-300">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Modified Date
                        </Label>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>
                            {swiftCodes.find(s => s.id === selectedId)?.modifyDate || 'N/A'}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Modified By
                        </Label>
                        <div className="flex items-center gap-2 text-sm">
                          <User className="w-4 h-4 text-gray-400" />
                          <span>
                            {swiftCodes.find(s => s.id === selectedId)?.modifyUser || 'N/A'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleClear();
                      setActiveTab('listing');
                    }}
                    className="gap-2"
                  >
                    <XIcon className="w-4 h-4" />
                    Exit
                  </Button>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={handleNew}
                      className="gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      New
                    </Button>
                    {isEditMode && (
                      <Button
                        variant="destructive"
                        onClick={handleDelete}
                        className="gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    )}
                    <Button
                      onClick={handleSave}
                      className="gap-2 bg-blue-600 hover:bg-blue-700 min-w-[120px]"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </Button>
                  </div>
                </div>

                {/* Helper Info */}
                {!isEditMode && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex gap-3">
                      <div className="text-blue-600 mt-0.5">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm text-blue-900 mb-1">Quick Tips</h4>
                        <ul className="text-xs text-blue-800 space-y-1">
                          <li>• SWIFT codes are typically 8 or 11 characters long</li>
                          <li>• All fields marked with * are mandatory</li>
                          <li>• Check the "Is IFSC" option for Indian bank codes</li>
                          <li>• Click "Save" to create the new SWIFT code</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}