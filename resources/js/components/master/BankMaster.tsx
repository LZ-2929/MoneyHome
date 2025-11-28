import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2, Calendar, User } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

interface Bank {
  id: number;
  name: string;
  description: string;
  modifyDate: string;
  modifyUser: string;
}

export default function BankMaster() {
  // Initial data from the image
  const [banks, setBanks] = useState<Bank[]>([
    { id: 1, name: 'ABN AMRO BANK', description: 'ABN AMRO BANK', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 2, name: 'AGRICULTURAL BANK OF CHINA', description: 'AGRICULTURAL BANK OF CHINA', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 3, name: 'BANK OF AMERICA', description: 'BANK OF AMERICA', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 4, name: 'BANK OF CHINA', description: 'BANK OF CHINA', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 5, name: 'BANK OF EAST ASIA', description: 'BANK OF EAST ASIA', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 6, name: 'BANK OF INDIA', description: 'BANK OF INDIA', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 7, name: 'BANK OF SINGAPORE', description: 'BANK OF SINGAPORE', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 8, name: 'BARCLAYS BANK PLC', description: 'BARCLAYS BANK PLC', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 9, name: 'BNP PARIBAS', description: 'BNP PARIBAS', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 10, name: 'CIMB BANK BERHAD', description: 'CIMB BANK BERHAD', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 11, name: 'CITIBANK', description: 'CITIBANK', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 12, name: 'CREDIT SUISSE AG', description: 'CREDIT SUISSE AG', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 13, name: 'DBS BANK LTD', description: 'DBS BANK LTD', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 14, name: 'DEUTSCHE BANK AG', description: 'DEUTSCHE BANK AG', modifyDate: '2024-11-04', modifyUser: 'admin' },
    { id: 15, name: 'HONGKONG AND SHANGHAI BANKING CORPORATION', description: 'HONGKONG AND SHANGHAI BANKING CORPORATION', modifyDate: '2024-11-04', modifyUser: 'admin' },
  ]);

  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  // Filter banks based on search
  const filteredBanks = banks.filter((bank) =>
    bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bank.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({ name: '', description: '' });
    setActiveTab('create');
  };

  const handleEdit = (bank: Bank) => {
    setIsEditMode(true);
    setSelectedId(bank.id);
    setFormData({
      name: bank.name,
      description: bank.description,
    });
    setActiveTab('create');
  };

  const handleRowClick = (bank: Bank) => {
    handleEdit(bank);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a bank name');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    const currentDate = new Date().toISOString().split('T')[0];
    const currentUser = 'admin'; // This would come from auth context in production

    if (isEditMode && selectedId !== null) {
      // Update existing
      setBanks((prev) =>
        prev.map((bank) =>
          bank.id === selectedId
            ? { 
                ...bank, 
                name: formData.name, 
                description: formData.description,
                modifyDate: currentDate,
                modifyUser: currentUser
              }
            : bank
        )
      );
      toast.success('Bank updated successfully');
    } else {
      // Create new
      const newBank: Bank = {
        id: Math.max(...banks.map((b) => b.id), 0) + 1,
        name: formData.name,
        description: formData.description,
        modifyDate: currentDate,
        modifyUser: currentUser,
      };
      setBanks((prev) => [...prev, newBank]);
      toast.success('Bank created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this bank?')) {
      setBanks((prev) => prev.filter((bank) => bank.id !== selectedId));
      toast.success('Bank deleted successfully');
      handleClear();
      setActiveTab('listing');
    }
  };

  const handleClear = () => {
    setFormData({ name: '', description: '' });
    setIsEditMode(false);
    setSelectedId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Bank Master</h1>
          <p className="text-muted-foreground">
            Manage bank information and configurations
          </p>
        </div>

        {/* Main Content */}
        <Card className="shadow-lg">
          {activeTab === 'listing' ? (
            <div className="p-6">
              <div className="space-y-4">
                {/* Search and Actions */}
                <div className="flex items-center justify-between">
                  <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by name or description..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    onClick={handleNew}
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    New Bank
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="w-32">Modify Date</TableHead>
                        <TableHead className="w-32">Modify User</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBanks.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No banks found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredBanks.map((bank, index) => (
                          <TableRow
                            key={bank.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(bank)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{bank.name}</TableCell>
                            <TableCell>{bank.description}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="w-3 h-3" />
                                {bank.modifyDate}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <User className="w-3 h-3" />
                                {bank.modifyUser}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(bank);
                                  }}
                                  className="h-8 w-8"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (window.confirm('Are you sure you want to delete this bank?')) {
                                      setBanks((prev) => prev.filter((b) => b.id !== bank.id));
                                      toast.success('Bank deleted successfully');
                                    }
                                  }}
                                  className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    Showing {filteredBanks.length} of {banks.length} banks
                  </div>
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                    >
                      Clear Search
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="max-w-2xl mx-auto">
                <div className="space-y-6">
                  {/* Form Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg">
                        {isEditMode ? 'Edit Bank' : 'Create New Bank'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the bank information below'
                          : 'Enter the details for the new bank'}
                      </p>
                    </div>
                    {isEditMode && selectedId && (
                      <Badge variant="secondary">
                        Editing ID: {selectedId}
                      </Badge>
                    )}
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
                        placeholder="ENTER BANK NAME"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the official bank name (e.g., DBS BANK LTD, CITIBANK)
                      </p>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm">
                        Description <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value.toUpperCase())}
                        placeholder="ENTER DESCRIPTION"
                        className="uppercase min-h-[100px]"
                      />
                      <p className="text-xs text-muted-foreground">
                        Provide additional details or full name of the bank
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
                              {banks.find(b => b.id === selectedId)?.modifyDate || 'N/A'}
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
                              {banks.find(b => b.id === selectedId)?.modifyUser || 'N/A'}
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
                      <p className="text-sm text-blue-900">
                        <strong>Tip:</strong> Bank master data is used across the system for 
                        transaction processing and customer account management.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
