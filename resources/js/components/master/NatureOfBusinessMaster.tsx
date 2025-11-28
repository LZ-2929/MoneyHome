import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner@2.0.3';

interface NatureOfBusiness {
  id: number;
  name: string;
  active: boolean;
}

export default function NatureOfBusinessMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    active: true,
  });

  // Mock data
  const [businessList, setBusinessList] = useState<NatureOfBusiness[]>([
    { id: 1, name: 'ACCOUNTING/TAX SERVICES', active: false },
    { id: 2, name: 'ADULT DAY CARE/NON MEDICAL', active: false },
    { id: 3, name: 'ADVERTISING-NEWSPAPER', active: false },
    { id: 4, name: 'AGRICULTURAL/FARM EQUIPMENT', active: false },
    { id: 5, name: 'AIR CONDITIONING (SEE HEATING & AC)', active: false },
    { id: 6, name: 'AIRCRAFT SALES & SERVICE', active: false },
    { id: 7, name: 'ALTERATIONS', active: false },
    { id: 8, name: 'AMUSEMENT PARKS', active: false },
    { id: 9, name: 'APARTMENT (SEE ATTORNEYS/LEGAL)', active: false },
    { id: 10, name: 'APPLIANCES', active: true },
    { id: 11, name: 'ATTORNEY/LEGAL SERVICES', active: true },
    { id: 12, name: 'AUTOMOBILE DEALERS', active: true },
    { id: 13, name: 'AUTOMOBILE PARTS & SUPPLIES', active: true },
    { id: 14, name: 'AUTOMOBILE REPAIR', active: true },
    { id: 15, name: 'BAKERY', active: true },
    { id: 16, name: 'BANKING & FINANCE', active: true },
    { id: 17, name: 'BARBER SHOPS', active: true },
    { id: 18, name: 'BEAUTY SALONS', active: true },
    { id: 19, name: 'BICYCLE SHOPS', active: true },
    { id: 20, name: 'BOOK STORES', active: true },
  ]);

  // Filter data
  const filteredList = businessList.filter((entry) =>
    entry.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({
      name: '',
      active: true,
    });
    setActiveTab('create');
  };

  const handleEdit = (entry: NatureOfBusiness) => {
    setIsEditMode(true);
    setSelectedId(entry.id);
    setFormData({
      name: entry.name,
      active: entry.active,
    });
    setActiveTab('create');
  };

  const handleRowClick = (entry: NatureOfBusiness) => {
    handleEdit(entry);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a nature of business name');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setBusinessList((prev) =>
        prev.map((entry) =>
          entry.id === selectedId
            ? { ...entry, ...formData }
            : entry
        )
      );
      toast.success('Nature of business updated successfully');
    } else {
      // Create new
      const newEntry: NatureOfBusiness = {
        id: Math.max(...businessList.map((e) => e.id), 0) + 1,
        ...formData,
      };
      setBusinessList((prev) => [...prev, newEntry]);
      toast.success('Nature of business created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this nature of business?')) {
      setBusinessList((prev) => prev.filter((entry) => entry.id !== selectedId));
      toast.success('Nature of business deleted successfully');
      handleClear();
      setActiveTab('listing');
    }
  };

  const handleClear = () => {
    setFormData({
      name: '',
      active: true,
    });
    setIsEditMode(false);
    setSelectedId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div>
            <h1 className="mb-1">Nature of Business</h1>
            <p className="text-muted-foreground">
              Manage nature of business types and configurations
            </p>
          </div>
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
                      placeholder="Search by name..."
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
                    New Entry
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="w-32">Active</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredList.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            No nature of business types found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredList.map((entry, index) => (
                          <TableRow
                            key={entry.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(entry)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{entry.name}</TableCell>
                            <TableCell>
                              <Badge
                                variant="secondary"
                                className={entry.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                              >
                                {entry.active ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(entry);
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
                                    setSelectedId(entry.id);
                                    if (window.confirm('Are you sure you want to delete this nature of business?')) {
                                      setBusinessList((prev) => prev.filter((e) => e.id !== entry.id));
                                      toast.success('Nature of business deleted successfully');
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
                    Showing {filteredList.length} of {businessList.length} nature of business types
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
                        {isEditMode ? 'Edit Nature of Business' : 'Create New Nature of Business'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the nature of business information below'
                          : 'Enter the details for the new nature of business'}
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
                        placeholder="ENTER NAME"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the nature of business type (e.g., ACCOUNTING/TAX SERVICES, RETAIL, etc.)
                      </p>
                    </div>

                    {/* Active */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="active"
                          checked={formData.active}
                          onCheckedChange={(checked) => handleInputChange('active', checked as boolean)}
                        />
                        <Label
                          htmlFor="active"
                          className="text-sm cursor-pointer"
                        >
                          Active ?
                        </Label>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Check this box to make the nature of business available for selection
                      </p>
                    </div>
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
                        <strong>Tip:</strong> Nature of business types are used to categorize
                        customer business activities for compliance and reporting purposes.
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
