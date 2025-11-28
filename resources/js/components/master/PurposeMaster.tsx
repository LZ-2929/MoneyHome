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

interface Purpose {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  isWebAllowed: boolean;
  createdAt: string;
  modifyDate?: string;
  modifyUser?: string;
}

export default function PurposeMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    status: 'Active' as 'Active' | 'Inactive',
    isWebAllowed: false,
  });

  // Mock data with the provided purposes
  const [purposes, setPurposes] = useState<Purpose[]>([
    { id: '1', name: 'OTHERS', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '2', name: 'SEND TO CREW MEMBER BANK ACC', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '3', name: 'EMI_PAYMENTS_FOR_REPAYMENT_OF_LOANS', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '4', name: 'FAMILY_MAINTENANCE', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '5', name: 'HOSTEL_BOARDING_FEE', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '6', name: 'PAYMENTS_FOR_PREMIUM', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '7', name: 'PAYMENTS_FOR_MUTUAL_FUND', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '8', name: 'PAYMENTS_FOR_SOCIETY_MAINTENANCE_BILLS', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '9', name: 'PAYMENTS_FOR_PURCHASE_OF_RESIDENTIAL_PROPERTY', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '10', name: 'PAYMENT_FOR_MEDICAL_TREATMENT_OF_DEPENDENTS', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '11', name: 'PAYMENT_TOWARDS_HOTEL_ACCOMODATION', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '12', name: 'PAYMENTS_FOR_TRAVEL', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '13', name: 'PAYMENTS_TO_BANKER_FOR_INVESTMENT_IN_SHARES_DEBENTURES', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '14', name: 'PAYMENTS_FOR_UTILITY_SERVICES', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '15', name: 'TRADE_TRANSACTION', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '16', name: 'TUITION_FEE', status: 'Active', isWebAllowed: false, createdAt: '26/11/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '17', name: 'GOODS AND SERVICES', status: 'Active', isWebAllowed: false, createdAt: '24/12/2020', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '18', name: 'SCHOOL FEE', status: 'Active', isWebAllowed: false, createdAt: '03/08/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '19', name: 'HOUSE LOAN PAYMENT', status: 'Active', isWebAllowed: false, createdAt: '03/08/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '20', name: 'DONATION', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '21', name: 'COMPANY INVESTMENT', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '22', name: 'EDUCATION', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '23', name: 'GOOD AND SERVICES', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '24', name: 'SEND TO MAID FAMILY BANK ACC', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '25', name: 'HELP FOR FRIEND', status: 'Active', isWebAllowed: false, createdAt: '28/10/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '26', name: 'COURSE FEES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '27', name: 'DONATION', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '28', name: 'EDUCATION', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '29', name: 'EXPENSES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '30', name: 'FLIGHT FEES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '31', name: 'GIFT', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '32', name: 'GOODS AND SERVICES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '33', name: 'INVESTMENT', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '34', name: 'LEGAL FEES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '35', name: 'LOAN PURPOSE', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '36', name: 'NURSING HOME', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '37', name: 'PROPERTY DOWNPAYMENT', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '38', name: 'PROPERTY INSTALLMENT', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '39', name: 'PROPERTY STAMP FEES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '40', name: 'SALARY', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '41', name: 'SAVINGS', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '42', name: 'SEND TO CREW MEMBER BANK ACCOUNT', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '43', name: 'SEND TO CREW MEMBER FAMILY', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '44', name: 'PROPERTY STAMP FEES', status: 'Active', isWebAllowed: false, createdAt: '14/12/2021', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
    { id: '45', name: 'BUYING/SELLING CURRENCY', status: 'Active', isWebAllowed: true, createdAt: '14/05/2024', modifyDate: '2024-03-15 10:30:00', modifyUser: 'ADMIN' },
  ]);

  // Filter purposes based on search and status
  const filteredPurposes = purposes.filter(purpose => {
    const matchesSearch = purpose.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || purpose.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle input change
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle Edit
  const handleEdit = (purpose: Purpose) => {
    setFormData({
      name: purpose.name,
      status: purpose.status,
      isWebAllowed: purpose.isWebAllowed,
    });
    setSelectedId(purpose.id);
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
    if (!formData.name.trim()) {
      toast.error('Please enter a purpose name');
      return;
    }

    if (isEditMode && selectedId) {
      // Update existing
      setPurposes(prev =>
        prev.map(purpose =>
          purpose.id === selectedId
            ? {
                ...purpose,
                name: formData.name,
                status: formData.status,
                isWebAllowed: formData.isWebAllowed,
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
            : purpose
        )
      );
      toast.success('Purpose updated successfully');
    } else {
      // Create new
      const newPurpose: Purpose = {
        id: (purposes.length + 1).toString(),
        name: formData.name,
        status: formData.status,
        isWebAllowed: formData.isWebAllowed,
        createdAt: new Date().toLocaleDateString('en-GB'),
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
      setPurposes(prev => [...prev, newPurpose]);
      toast.success('Purpose created successfully');
    }

    // Reset form
    handleClear();
    setActiveTab('listing');
  };

  // Handle Delete
  const handleDelete = () => {
    if (!selectedId) {
      toast.error('Please select a purpose to delete');
      return;
    }

    setPurposes(prev => prev.filter(purpose => purpose.id !== selectedId));
    toast.success('Purpose deleted successfully');
    handleClear();
    setActiveTab('listing');
  };

  // Handle Clear
  const handleClear = () => {
    setFormData({
      name: '',
      status: 'Active',
      isWebAllowed: false,
    });
    setIsEditMode(false);
    setSelectedId(null);
  };

  // Handle row click
  const handleRowClick = (purpose: Purpose) => {
    handleEdit(purpose);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Purpose Master</h1>
          <p className="text-muted-foreground">
            Manage transaction purpose codes and settings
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
                    {/* Status Filter */}
                    <div className="w-48">
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Search */}
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search by purpose name..."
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
                    New Purpose
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="w-32">Status</TableHead>
                        <TableHead className="w-40 text-center">isWebAllowed</TableHead>
                        <TableHead className="w-40">Created At</TableHead>
                        <TableHead className="w-32 text-center">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPurposes.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No purposes found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredPurposes.map((purpose, index) => (
                          <TableRow
                            key={purpose.id}
                            onClick={() => handleRowClick(purpose)}
                            className="cursor-pointer hover:bg-gray-50"
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{purpose.name}</TableCell>
                            <TableCell>
                              <Badge 
                                variant={purpose.status === 'Active' ? 'default' : 'secondary'}
                                className={purpose.status === 'Active' ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}
                              >
                                {purpose.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              {purpose.isWebAllowed ? (
                                <Badge variant="default" className="bg-blue-100 text-blue-800">
                                  1
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">0</span>
                              )}
                            </TableCell>
                            <TableCell>{purpose.createdAt}</TableCell>
                            <TableCell className="text-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(purpose);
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
                    Showing 1 to {filteredPurposes.length} of {purposes.length} entries
                    {statusFilter !== 'all' && ` (filtered by ${statusFilter})`}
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
                    {isEditMode ? 'Edit Purpose' : 'Create New Purpose'}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isEditMode 
                      ? 'Update the purpose information below'
                      : 'Enter the details for the new purpose'
                    }
                  </p>
                </div>

                {/* Form Fields */}
                <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm">
                      Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value.toUpperCase())}
                      placeholder="ENTER PURPOSE NAME"
                      className="uppercase"
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter the purpose of the transaction (e.g., FAMILY_MAINTENANCE, EDUCATION)
                    </p>
                  </div>

                  {/* Status */}
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-sm">
                      Status <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.status} onValueChange={(value: 'Active' | 'Inactive') => handleInputChange('status', value)}>
                      <SelectTrigger id="status">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Set the status of this purpose
                    </p>
                  </div>

                  {/* Is Web Allowed */}
                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox
                      id="isWebAllowed"
                      checked={formData.isWebAllowed}
                      onCheckedChange={(checked) => handleInputChange('isWebAllowed', checked as boolean)}
                    />
                    <Label
                      htmlFor="isWebAllowed"
                      className="text-sm cursor-pointer"
                    >
                      Is Web Allowed
                    </Label>
                    <p className="text-xs text-muted-foreground ml-2">
                      (Allow this purpose to be used in web transactions)
                    </p>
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
                            {purposes.find(p => p.id === selectedId)?.modifyDate || 'N/A'}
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
                            {purposes.find(p => p.id === selectedId)?.modifyUser || 'N/A'}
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
                          <li>• All fields marked with * are mandatory</li>
                          <li>• Purpose names should be clear and descriptive</li>
                          <li>• Use underscores (_) to separate words in purpose names</li>
                          <li>• Check "Is Web Allowed" to enable this purpose for online transactions</li>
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