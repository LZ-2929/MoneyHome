import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

interface SettlementMode {
  id: string;
  code: string;
  description: string;
}

export default function SettlementModeMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    description: '',
  });

  // Mock data
  const [settlementModes, setSettlementModes] = useState<SettlementMode[]>([
    {
      id: '1',
      code: 'BANK',
      description: 'BANK TRANSFER & PAYNOW',
    },
    {
      id: '2',
      code: 'CASH',
      description: 'CASH',
    },
    {
      id: '3',
      code: 'NETS',
      description: 'NETS',
    },
  ]);

  // Filter settlement modes based on search
  const filteredModes = settlementModes.filter(mode =>
    mode.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mode.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle form input change
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle New
  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({
      code: '',
      description: '',
    });
    setActiveTab('create');
    toast.info('Ready to create new settlement mode');
  };

  // Handle Edit
  const handleEdit = (mode: SettlementMode) => {
    setIsEditMode(true);
    setSelectedId(mode.id);
    setFormData({
      code: mode.code,
      description: mode.description,
    });
    setActiveTab('create');
    toast.info(`Editing: ${mode.code}`);
  };

  // Handle Save
  const handleSave = () => {
    if (!formData.code.trim()) {
      toast.error('Settlement Code is required');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Description is required');
      return;
    }

    if (isEditMode && selectedId) {
      // Update existing
      setSettlementModes(prev =>
        prev.map(mode =>
          mode.id === selectedId
            ? { ...mode, code: formData.code, description: formData.description }
            : mode
        )
      );
      toast.success('Settlement mode updated successfully');
    } else {
      // Create new
      const newMode: SettlementMode = {
        id: (settlementModes.length + 1).toString(),
        code: formData.code,
        description: formData.description,
      };
      setSettlementModes(prev => [...prev, newMode]);
      toast.success('Settlement mode created successfully');
    }

    // Reset form
    handleClear();
    setActiveTab('listing');
  };

  // Handle Delete
  const handleDelete = () => {
    if (!selectedId) {
      toast.error('Please select a settlement mode to delete');
      return;
    }

    setSettlementModes(prev => prev.filter(mode => mode.id !== selectedId));
    toast.success('Settlement mode deleted successfully');
    handleClear();
    setActiveTab('listing');
  };

  // Handle Clear
  const handleClear = () => {
    setFormData({
      code: '',
      description: '',
    });
    setIsEditMode(false);
    setSelectedId(null);
  };

  // Handle row click
  const handleRowClick = (mode: SettlementMode) => {
    handleEdit(mode);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Settlement Mode Master</h1>
          <p className="text-muted-foreground">
            Manage settlement mode configurations and definitions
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
                      placeholder="Search by code or description..."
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
                    New Settlement Mode
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead className="w-64">Settlement Code</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredModes.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            No settlement modes found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredModes.map((mode, index) => (
                          <TableRow
                            key={mode.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(mode)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="font-mono">
                                {mode.code}
                              </Badge>
                            </TableCell>
                            <TableCell>{mode.description}</TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(mode);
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
                                    if (window.confirm(`Are you sure you want to delete settlement mode "${mode.code}"?`)) {
                                      setSettlementModes(prev => prev.filter(m => m.id !== mode.id));
                                      toast.success('Settlement mode deleted successfully');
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
                    Showing {filteredModes.length} of {settlementModes.length} settlement modes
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
                  {/* Back Button and Form Header */}
                  <div className="space-y-4">
                    <Button
                      variant="outline"
                      onClick={() => setActiveTab('listing')}
                      className="gap-2"
                    >
                      <XIcon className="w-4 h-4" />
                      Back to Listing
                    </Button>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg">
                          {isEditMode ? 'Edit Settlement Mode' : 'Create New Settlement Mode'}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {isEditMode
                            ? 'Update the settlement mode information below'
                            : 'Enter the details for the new settlement mode'}
                        </p>
                      </div>
                      {isEditMode && selectedId && (
                        <Badge variant="secondary">
                          Editing ID: {selectedId}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {/* Settlement Code */}
                    <div className="space-y-2">
                      <Label htmlFor="code" className="text-sm">
                        Settlement Code <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                        placeholder="ENTER SETTLEMENT CODE"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter a unique code for the settlement mode (e.g., BANK, CASH, NETS)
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
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="ENTER DESCRIPTION"
                        rows={4}
                        className="resize-none"
                      />
                      <p className="text-xs text-muted-foreground">
                        Provide a detailed description of the settlement mode
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={handleClear}
                      className="gap-2"
                    >
                      <XIcon className="w-4 h-4" />
                      Clear
                    </Button>
                    <div className="flex gap-3">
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
                        <strong>Tip:</strong> Settlement modes define how payments are settled in the system. 
                        Common modes include Bank Transfer, Cash, and NETS payments.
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