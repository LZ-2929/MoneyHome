import { useEffect, useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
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
import alertService from '@/services/alertServices';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

interface AlertListEntry {
  id: number;
  name: string;
  nric: string;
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
  const [targetList, setTargetList] = useState<'haratan' | 'mas' | 'both'>('haratan');
  const [activeListTab, setActiveListTab] = useState<'haratan' | 'mas'>('haratan');

  
  const [formData, setFormData] = useState({
    name: '',
    nric: '',
    nationality: '',
    country: '',
    type: 'Individual' as 'Corporate' | 'Individual',
    dob: '',
    description: '',
  });

  const [alertList, setAlertList] = useState<AlertListEntry[]>([]);

  useEffect(() => {
    alertService.getAlerts(activeListTab).then(setAlertList);
  }, [activeListTab]);

  // Filter data
  const filteredList = alertList.filter((entry) =>{
    const name = entry?.name ?? "";
    const nric = entry?.nric ?? "";
    const query = searchQuery ?? "";

    return (
      name.toLowerCase().includes(query.toLowerCase()) ||
      nric.toLowerCase().includes(query.toLowerCase())
    );
  });

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({
      name: '',
      nric: '',
      nationality: '',
      country: '',
      type: 'Individual',
      dob: '',
      description: '',
    });
    setActiveTab('create');
  };

  const handleEdit = (entry: AlertListEntry & { list_type?: 'haratan' | 'mas' }) => {
    setFormData({
      name: entry.name || '',
      nric: entry.nric || '',
      nationality: entry.nationality || '',
      country: entry.country || '',
      type: entry.type || '',
      dob: entry.dob || '',
      description: entry.description || '',
    });
    if (entry.list_type) {
      setTargetList(entry.list_type);
    }
    setIsEditMode(true);
    setSelectedId(entry.id);
    setActiveTab("create");
  };

  const handleRowClick = (entry: AlertListEntry) => {
    handleEdit(entry);
  };

  const handleSave = async () => {
  if (!formData.name.trim()) {
    toast.error('Please enter a name');
    return;
  }

  const payload = {
    ...formData,
    type: formData.type || null,
    dob: formData.dob || null,
    nric: formData.nric || null,
    nationality: formData.nationality || null,
    country: formData.country || null,
    description: formData.description || null,
    list_type: targetList,
  };

  try {
    if (isEditMode && selectedId !== null) {
      await alertService.updateAlert(selectedId, { ...payload, list_type: targetList });
      toast.success('Alert updated successfully');
    } else {
      if (targetList === 'haratan') {
        await alertService.createAlert(payload, 'haratan');
        toast.success('Haratan alert created');
      } else if (targetList === 'mas') {
        await alertService.createAlert(payload, 'mas');
        toast.success('MAS alert created');
      } else if (targetList === 'both') {
        await Promise.all([
          alertService.createAlert({ ...payload, list_type: 'haratan' }),
          alertService.createAlert({ ...payload, list_type: 'mas' }),
        ]);
        toast.success('Alert created in both lists');
      }
    }

    // Refresh listing based on active tab, not targetList
    const refreshed = await alertService.getAlerts(activeListTab);
    setAlertList(refreshed);

    setActiveTab('listing');
    } catch {
      toast.error(isEditMode ? 'Update failed' : 'Create failed');
    }
  };

  const handleDelete = () => {
  if (selectedId === null) return;

  if (window.confirm('Are you sure you want to delete this entry?')) {
    alertService.deleteAlert(selectedId)
      .then((res) => {
      console.log('Delete result:', res);
      toast.success('Alert deleted successfully');
      handleClear();
      setActiveTab('listing');
      })
    .catch((err) => {
      console.error('Delete error:', err);
      toast.error('Delete failed');
    })
    .finally(() => {
      alertService.getAlerts(targetList).then((res) => setAlertList(res));
    });
  }
  };

  const handleClear = () => {
    setFormData({
      name: '',
      nric: '',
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
            <h1 className="mb-1">
              {targetList === 'haratan' ? 'HARATAN Alert List' : 'MAS Alert List'}
            </h1>
            <p className="text-muted-foreground">
              {targetList === 'haratan'
                ? 'Manage HARATAN alert list entries and configurations'
                : 'Manage MAS alert list entries and configurations'}
            </p>
          </div>
        </div>

        {/* Alert Type Tabs and New Entry Button */}
        <div className="flex items-center justify-between mb-4">
        <Tabs value={activeListTab} onValueChange={(value: 'haratan' | 'mas') => setActiveListTab(value)}>
          <TabsList className="grid w-[600px] grid-cols-2">
            <TabsTrigger value="haratan">Haratan Alerts</TabsTrigger>
            <TabsTrigger value="mas">MAS Alerts</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button
          onClick={handleNew}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          New Entry
        </Button>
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
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>NRIC/P.No</TableHead>
                        <TableHead>Nationality</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead className="w-32">Type</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredList.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                            No entries found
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
                            <TableCell>{entry.nric}</TableCell>
                            <TableCell>{entry.nationality}</TableCell>
                            <TableCell>{entry.country}</TableCell>
                            <TableCell>
                              <Badge
                                variant="secondary"
                                className={entry.type === 'Individual' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}
                              >
                                {entry.type}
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
                                    if (window.confirm('Are you sure you want to delete this entry?')) {
                                      alertService.deleteAlert(entry.id)
                                        .then(() => {
                                          toast.success('Alert deleted successfully');
                                          return alertService.getAlerts(targetList); // reload from backend
                                        })
                                        .then((data) => setAlertList(data))
                                        .catch(() => toast.error('Delete failed'));
                                      handleClear();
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
                      <Label htmlFor="nric" className="text-sm">
                        Customer P.No/NRIC <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="nric"
                        value={formData.nric}
                        onChange={(e) => handleInputChange('nric', e.target.value.toUpperCase())}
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
                    <div className="space-y-2">
                      <Label className="text-sm">Add to Alert List <span className="text-red-500">*</span></Label>
                      <RadioGroup
                        value={targetList}
                        onValueChange={(value) => setTargetList(value as 'haratan' | 'mas' | 'both')}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="haratan" id="haratan" />
                          <Label htmlFor="haratan" className="cursor-pointer">Haratan Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="mas" id="mas" />
                          <Label htmlFor="mas" className="cursor-pointer">MAS Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="both" id="both" />
                          <Label htmlFor="both" className="cursor-pointer">Both Lists</Label>
                        </div>
                      </RadioGroup>
                      <p className="text-xs text-muted-foreground">
                        Select which alert list(s) this entry should be added to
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
