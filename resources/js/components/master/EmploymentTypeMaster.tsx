import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';

interface EmploymentType {
  id: number;
  name: string;
  isActive: boolean;
}

export default function EmploymentTypeMaster() {
  // Initial data
  const [employmentTypes, setEmploymentTypes] = useState<EmploymentType[]>([
    { id: 1, name: 'PROFESSIONAL', isActive: true },
    { id: 2, name: 'STUDENT', isActive: true },
    { id: 3, name: 'RETIRED', isActive: true },
  ]);

  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    isActive: true,
  });

  // Filter employment types based on search
  const filteredTypes = employmentTypes.filter((type) =>
    type.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({ name: '', isActive: true });
    setActiveTab('create');
  };

  const handleEdit = (type: EmploymentType) => {
    setIsEditMode(true);
    setSelectedId(type.id);
    setFormData({
      name: type.name,
      isActive: type.isActive,
    });
    setActiveTab('create');
  };

  const handleRowClick = (type: EmploymentType) => {
    handleEdit(type);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter an employment type name');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setEmploymentTypes((prev) =>
        prev.map((type) =>
          type.id === selectedId
            ? { ...type, name: formData.name, isActive: formData.isActive }
            : type
        )
      );
      toast.success('Employment type updated successfully');
    } else {
      // Create new
      const newType: EmploymentType = {
        id: Math.max(...employmentTypes.map((t) => t.id), 0) + 1,
        name: formData.name,
        isActive: formData.isActive,
      };
      setEmploymentTypes((prev) => [...prev, newType]);
      toast.success('Employment type created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this employment type?')) {
      setEmploymentTypes((prev) => prev.filter((type) => type.id !== selectedId));
      toast.success('Employment type deleted successfully');
      handleClear();
      setActiveTab('listing');
    }
  };

  const handleClear = () => {
    setFormData({ name: '', isActive: true });
    setIsEditMode(false);
    setSelectedId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Employment Type</h1>
          <p className="text-muted-foreground">
            Manage employment type classifications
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
                    New Employment Type
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="w-32 text-center">Active</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTypes.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            No employment types found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredTypes.map((type, index) => (
                          <TableRow
                            key={type.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(type)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{type.name}</TableCell>
                            <TableCell className="text-center">
                              <Badge
                                variant={type.isActive ? 'default' : 'secondary'}
                                className={type.isActive ? 'bg-green-600' : ''}
                              >
                                {type.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(type);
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
                                    setSelectedId(type.id);
                                    if (window.confirm('Are you sure you want to delete this employment type?')) {
                                      setEmploymentTypes((prev) => prev.filter((t) => t.id !== type.id));
                                      toast.success('Employment type deleted successfully');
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
                    Showing {filteredTypes.length} of {employmentTypes.length} employment types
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
                        {isEditMode ? 'Edit Employment Type' : 'Create New Employment Type'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the employment type information below'
                          : 'Enter the details for the new employment type'}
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
                        Enter the employment type name (e.g., PROFESSIONAL, STUDENT, RETIRED)
                      </p>
                    </div>

                    {/* Active Status */}
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="active" className="text-sm">
                          Active ?
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Set whether this employment type is currently active
                        </p>
                      </div>
                      <Switch
                        id="active"
                        checked={formData.isActive}
                        onCheckedChange={(checked) => handleInputChange('isActive', checked)}
                      />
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
                        <strong>Tip:</strong> Employment types help classify customers based on their 
                        occupation status for compliance and reporting purposes.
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