import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { toast } from 'sonner';

interface AlertListEntry {
  id: number;
  name: string;
  nricNo: string;
  nationality: string;
  country: string;
  type: 'Corporate' | 'Individual';
  dob: string;
  description: string;
}

export default function HaratanAlertList() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    nricNo: '',
    nationality: '',
    country: '',
    type: 'Individual' as 'Corporate' | 'Individual',
    dob: '',
    description: '',
  });

  // Mock data
  const [alertList, setAlertList] = useState<AlertListEntry[]>([
    {
      id: 1,
      name: 'CHEN EH EE',
      nricNo: 'S1416946F',
      nationality: 'Singapore',
      country: 'Singapore',
      type: 'Individual',
      dob: '1985-05-15',
      description: 'High risk individual'
    },
    {
      id: 2,
      name: 'LEONG SAU LIN',
      nricNo: 'S2583173Z',
      nationality: 'Singapore',
      country: 'Singapore',
      type: 'Individual',
      dob: '1978-08-22',
      description: 'Monitor transactions'
    },
    {
      id: 3,
      name: 'FAWZIAH BINTE MAHMOOD',
      nricNo: 'S1583572I',
      nationality: 'Singapore',
      country: 'Singapore',
      type: 'Individual',
      dob: '1990-03-10',
      description: 'PEP screening required'
    },
    {
      id: 4,
      name: 'HISH SHU CHEN',
      nricNo: 'S7410167D',
      nationality: 'Singapore',
      country: 'Singapore',
      type: 'Individual',
      dob: '1982-11-28',
      description: 'Enhanced due diligence'
    },
    {
      id: 5,
      name: 'GOON WAI LENG GILLIAN',
      nricNo: 'S1504875A',
      nationality: 'Singapore',
      country: 'Singapore',
      type: 'Individual',
      dob: '1988-07-05',
      description: 'Sanctions list check'
    },
  ]);

  // Filter data
  const filteredList = alertList.filter((entry) =>
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.nricNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({
      name: '',
      nricNo: '',
      nationality: '',
      country: '',
      type: 'Individual',
      dob: '',
      description: '',
    });
    setActiveTab('create');
  };

  const handleEdit = (entry: AlertListEntry) => {
    setIsEditMode(true);
    setSelectedId(entry.id);
    setFormData({
      name: entry.name,
      nricNo: entry.nricNo,
      nationality: entry.nationality,
      country: entry.country,
      type: entry.type,
      dob: entry.dob,
      description: entry.description,
    });
    setActiveTab('create');
  };

  const handleRowClick = (entry: AlertListEntry) => {
    handleEdit(entry);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a name');
      return;
    }
    if (!formData.nricNo.trim()) {
      toast.error('Please enter Customer P.No/NRIC');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setAlertList((prev) =>
        prev.map((entry) =>
          entry.id === selectedId
            ? { ...entry, ...formData }
            : entry
        )
      );
      toast.success('Alert list entry updated successfully');
    } else {
      // Create new
      const newEntry: AlertListEntry = {
        id: Math.max(...alertList.map((e) => e.id), 0) + 1,
        ...formData,
      };
      setAlertList((prev) => [...prev, newEntry]);
      toast.success('Alert list entry created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this entry?')) {
      setAlertList((prev) => prev.filter((entry) => entry.id !== selectedId));
      toast.success('Alert list entry deleted successfully');
      handleClear();
      setActiveTab('listing');
    }
  };

  const handleClear = () => {
    setFormData({
      name: '',
      nricNo: '',
      nationality: '',
      country: '',
      type: 'Individual',
      dob: '',
      description: '',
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
            <h1 className="mb-1">HARATAN Alert List</h1>
            <p className="text-muted-foreground">
              Manage HARATAN alert list entries and configurations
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
                    className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Plus className="w-4 h-4" />
                    New Entry
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full border-collapse">
                    <thead className="sticky top-0 bg-table-header z-10">
                      <tr className="bg-[#001f3d] text-white">
                        <th className="w-20 px-3 py-2 text-left text-sm">S.No.</th>
                        <th className="px-3 py-2 text-left text-sm">Name</th>
                        <th className="px-3 py-2 text-left text-sm">NRIC/P.No</th>
                        <th className="px-3 py-2 text-left text-sm">Nationality</th>
                        <th className="px-3 py-2 text-left text-sm">Country</th>
                        <th className="w-32 px-3 py-2 text-left text-sm">Type</th>
                        <th className="w-32 px-3 py-2 text-center text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredList.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-center py-8 text-muted-foreground"
                          >
                            No entries found
                          </td>
                        </tr>
                      ) : (
                        filteredList.map((entry, index) => (
                          <tr
                            key={entry.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(entry)}
                          >
                            <td className="px-3 py-2">{index + 1}</td>
                            <td className="px-3 py-2">{entry.name}</td>
                            <td className="px-3 py-2">{entry.nricNo}</td>
                            <td className="px-3 py-2">{entry.nationality}</td>
                            <td className="px-3 py-2">{entry.country}</td>
                            <td className="px-3 py-2">
                              <span
                                className={
                                  entry.type === "Individual"
                                    ? "inline-block px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs"
                                    : "inline-block px-2 py-1 rounded bg-purple-100 text-purple-800 text-xs"
                                }
                              >
                                {entry.type}
                              </span>
                            </td>
                            <td className="px-3 py-2">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(entry);
                                  }}
                                  className="h-8 w-8 flex items-center justify-center rounded hover:bg-gray-100"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedId(entry.id);
                                    if (
                                      window.confirm("Are you sure you want to delete this entry?")
                                    ) {
                                      setAlertList((prev) =>
                                        prev.filter((e) => e.id !== entry.id)
                                      );
                                      toast.success("Alert list entry deleted successfully");
                                    }
                                  }}
                                  className="h-8 w-8 flex items-center justify-center rounded text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    Showing {filteredList.length} of {alertList.length} entries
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
                        {isEditMode ? 'Edit Alert List Entry' : 'Create New Alert List Entry'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the alert list entry information below'
                          : 'Enter the details for the new alert list entry'}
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
                        Enter the full name of the individual or corporate entity
                      </p>
                    </div>

                    {/* NRIC/Passport No */}
                    <div className="space-y-2">
                      <Label htmlFor="nricNo" className="text-sm">
                        Customer P.No/NRIC <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="nricNo"
                        value={formData.nricNo}
                        onChange={(e) => handleInputChange('nricNo', e.target.value.toUpperCase())}
                        placeholder="ENTER P.NO / NRIC"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the NRIC or passport number
                      </p>
                    </div>

                    {/* Nationality */}
                    <div className="space-y-2">
                      <Label htmlFor="nationality" className="text-sm">
                        Nationality
                      </Label>
                      <Select
                        value={formData.nationality}
                        onValueChange={(value) => handleInputChange('nationality', value)}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select Nationality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Singapore">Singapore</SelectItem>
                          <SelectItem value="Malaysia">Malaysia</SelectItem>
                          <SelectItem value="Indonesia">Indonesia</SelectItem>
                          <SelectItem value="China">China</SelectItem>
                          <SelectItem value="India">India</SelectItem>
                          <SelectItem value="Philippines">Philippines</SelectItem>
                          <SelectItem value="Thailand">Thailand</SelectItem>
                          <SelectItem value="Vietnam">Vietnam</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Country */}
                    <div className="space-y-2">
                      <Label htmlFor="country" className="text-sm">
                        Country
                      </Label>
                      <Select
                        value={formData.country}
                        onValueChange={(value) => handleInputChange('country', value)}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select Country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Singapore">Singapore</SelectItem>
                          <SelectItem value="Malaysia">Malaysia</SelectItem>
                          <SelectItem value="Indonesia">Indonesia</SelectItem>
                          <SelectItem value="China">China</SelectItem>
                          <SelectItem value="India">India</SelectItem>
                          <SelectItem value="Philippines">Philippines</SelectItem>
                          <SelectItem value="Thailand">Thailand</SelectItem>
                          <SelectItem value="Vietnam">Vietnam</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Type */}
                    <div className="space-y-2">
                      <Label className="text-sm">Type</Label>
                      <RadioGroup
                        value={formData.type}
                        onValueChange={(value: 'Corporate' | 'Individual') => handleInputChange('type', value)}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Corporate" id="corporate" />
                          <Label htmlFor="corporate" className="cursor-pointer">Corporate</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Individual" id="individual" />
                          <Label htmlFor="individual" className="cursor-pointer">Individual</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* DOB */}
                    <div className="space-y-2">
                      <Label htmlFor="dob" className="text-sm">
                        Date of Birth
                      </Label>
                      <Input
                        id="dob"
                        type="date"
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                      />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm">
                        Description
                      </Label>
                      <Input
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Enter description or notes"
                      />
                      <p className="text-xs text-muted-foreground">
                        Add any relevant notes or description about this entry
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
                      className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      <XIcon className="w-4 h-4" />
                      Exit
                    </Button>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={handleNew}
                        className="gap-2 bg-white shadow-sm hover:shadow-md transition-shadow"
                      >
                        <Plus className="w-4 h-4" />
                        New
                      </Button>
                      <Button
                        onClick={handleSave}
                        className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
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
                        <strong>Tip:</strong> HARATAN Alert List helps identify and monitor
                        individuals or entities that require enhanced due diligence or special attention.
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
