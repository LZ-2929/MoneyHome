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

interface RelationshipType {
  id: number;
  name: string;
  active: boolean;
}

export default function RelationshipMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    active: true,
  });

  // Mock data
  const [relationshipList, setRelationshipList] = useState<RelationshipType[]>([
    { id: 1, name: 'FATHER', active: true },
    { id: 2, name: 'MOTHER', active: true },
    { id: 3, name: 'BROTHER', active: true },
    { id: 4, name: 'SISTER', active: true },
    { id: 5, name: 'SON', active: true },
    { id: 6, name: 'DAUGHTER', active: true },
    { id: 7, name: 'FATHER IN-LAW', active: true },
    { id: 8, name: 'OTHER', active: true },
    { id: 9, name: 'SPOUSE', active: true },
    { id: 10, name: 'PARTNER', active: true },
    { id: 11, name: 'FRIEND', active: true },
    { id: 12, name: 'COLLEAGUE', active: true },
  ]);

  // Filter data
  const filteredList = relationshipList.filter((entry) =>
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

  const handleEdit = (entry: RelationshipType) => {
    setIsEditMode(true);
    setSelectedId(entry.id);
    setFormData({
      name: entry.name,
      active: entry.active,
    });
    setActiveTab('create');
  };

  const handleRowClick = (entry: RelationshipType) => {
    handleEdit(entry);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a relationship name');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setRelationshipList((prev) =>
        prev.map((entry) =>
          entry.id === selectedId
            ? { ...entry, ...formData }
            : entry
        )
      );
      toast.success('Relationship type updated successfully');
    } else {
      // Create new
      const newEntry: RelationshipType = {
        id: Math.max(...relationshipList.map((e) => e.id), 0) + 1,
        ...formData,
      };
      setRelationshipList((prev) => [...prev, newEntry]);
      toast.success('Relationship type created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this relationship type?')) {
      setRelationshipList((prev) => prev.filter((entry) => entry.id !== selectedId));
      toast.success('Relationship type deleted successfully');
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
            <h1 className="mb-1">Relationship Type</h1>
            <p className="text-muted-foreground">
              Manage relationship types and configurations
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
                            No relationship types found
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
                                    if (window.confirm('Are you sure you want to delete this relationship type?')) {
                                      setRelationshipList((prev) => prev.filter((e) => e.id !== entry.id));
                                      toast.success('Relationship type deleted successfully');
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
                    Showing {filteredList.length} of {relationshipList.length} relationship types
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
                        {isEditMode ? 'Edit Relationship Type' : 'Create New Relationship Type'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the relationship type information below'
                          : 'Enter the details for the new relationship type'}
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
                        placeholder="ENTER RELATIONSHIP TYPE"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the relationship type name (e.g., FATHER, MOTHER, BROTHER, etc.)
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
                        Check this box to make the relationship type available for selection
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
                        <strong>Tip:</strong> Relationship types are used to define the relationship
                        between customers and their beneficiaries or contacts.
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
