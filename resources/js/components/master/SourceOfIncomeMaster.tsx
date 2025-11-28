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

interface SourceOfIncome {
  id: number;
  name: string;
  isActive: boolean;
}

export default function SourceOfIncomeMaster() {
  // Initial data
  const [sources, setSources] = useState<SourceOfIncome[]>([
    { id: 1, name: 'CURRENT INCOME', isActive: true },
    { id: 2, name: 'COMPANY FUNDS', isActive: true },
    { id: 3, name: 'INVESTMENTS', isActive: true },
    { id: 4, name: 'LOAN', isActive: true },
    { id: 5, name: 'PROPERTY', isActive: true },
    { id: 6, name: 'SAVINGS', isActive: true },
    { id: 7, name: 'OTHERS', isActive: true },
    { id: 8, name: 'SALARY', isActive: true },
    { id: 9, name: 'PERSONAL FUNDS', isActive: true },
  ]);

  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    isActive: true,
  });

  // Filter sources based on search
  const filteredSources = sources.filter((source) =>
    source.name.toLowerCase().includes(searchQuery.toLowerCase())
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

  const handleEdit = (source: SourceOfIncome) => {
    setIsEditMode(true);
    setSelectedId(source.id);
    setFormData({
      name: source.name,
      isActive: source.isActive,
    });
    setActiveTab('create');
  };

  const handleRowClick = (source: SourceOfIncome) => {
    handleEdit(source);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a source name');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setSources((prev) =>
        prev.map((source) =>
          source.id === selectedId
            ? { ...source, name: formData.name, isActive: formData.isActive }
            : source
        )
      );
      toast.success('Source of income updated successfully');
    } else {
      // Create new
      const newSource: SourceOfIncome = {
        id: Math.max(...sources.map((s) => s.id), 0) + 1,
        name: formData.name,
        isActive: formData.isActive,
      };
      setSources((prev) => [...prev, newSource]);
      toast.success('Source of income created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this source of income?')) {
      setSources((prev) => prev.filter((source) => source.id !== selectedId));
      toast.success('Source of income deleted successfully');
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
        {/* Header with Tabs */}
        <div className="mb-6">
          <div>
            <h1 className="mb-1">Source Of Income</h1>
            <p className="text-muted-foreground">
              Manage source of income types and configurations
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
                    New Source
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
                      {filteredSources.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                            No sources found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredSources.map((source, index) => (
                          <TableRow
                            key={source.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(source)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{source.name}</TableCell>
                            <TableCell className="text-center">
                              <Badge
                                variant={source.isActive ? 'default' : 'secondary'}
                                className={source.isActive ? 'bg-green-600' : ''}
                              >
                                {source.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(source);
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
                                    setSelectedId(source.id);
                                    if (window.confirm('Are you sure you want to delete this source of income?')) {
                                      setSources((prev) => prev.filter((s) => s.id !== source.id));
                                      toast.success('Source of income deleted successfully');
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
                    Showing {filteredSources.length} of {sources.length} sources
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
                        {isEditMode ? 'Edit Source of Income' : 'Create New Source of Income'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the source of income information below'
                          : 'Enter the details for the new source of income'}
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
                        Enter the name of the income source (e.g., SALARY, INVESTMENTS)
                      </p>
                    </div>

                    {/* Active Status */}
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="active" className="text-sm">
                          Active ?
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Set whether this source is currently active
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
                        <strong>Tip:</strong> Source of income helps classify where customers' funds 
                        originate from for compliance and reporting purposes.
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