import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { toast } from 'sonner@2.0.3';

interface MASAlertRecord {
  id: number;
  name: string;
  nricNo: string;
  customerPNo: string;
  nationality: string;
  country: string;
  type: 'Corporate' | 'Individual';
  dob?: string;
  description: string;
  addToHaratan: boolean;
}

const mockData: MASAlertRecord[] = [
  {
    id: 1,
    name: 'KHUDAIBAH',
    nricNo: 'G2454126L',
    customerPNo: 'G2454126L',
    nationality: 'Singapore',
    country: 'Singapore',
    type: 'Individual',
    dob: '1990-05-15',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 2,
    name: 'LALA NILAWATI',
    nricNo: 'G8738214T',
    customerPNo: 'G8738214T',
    nationality: 'Indonesia',
    country: 'Indonesia',
    type: 'Individual',
    dob: '1985-08-22',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 3,
    name: 'SITI HANDAYANI_1',
    nricNo: 'G570300K',
    customerPNo: 'G570300K',
    nationality: 'Indonesia',
    country: 'Indonesia',
    type: 'Individual',
    dob: '1988-03-10',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 4,
    name: 'IBRAHIM ABDULLAH SALEH ALJAWDAH',
    nricNo: 'G1041045U',
    customerPNo: 'G1041045U',
    nationality: 'Yemen',
    country: 'Yemen',
    type: 'Individual',
    dob: '1982-11-05',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 5,
    name: 'LIM GEOK BOON',
    nricNo: 'S0138111C',
    customerPNo: 'S0138111C',
    nationality: 'Singapore',
    country: 'Singapore',
    type: 'Individual',
    dob: '1960-01-11',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 6,
    name: 'DROBINSKI ALIOCHA',
    nricNo: 'G5178958Q',
    customerPNo: 'G5178958Q',
    nationality: 'France',
    country: 'France',
    type: 'Individual',
    dob: '1995-07-20',
    description: 'MAS Alert',
    addToHaratan: false,
  },
  {
    id: 7,
    name: 'ENAMUL HAG HARUNUR RASHID',
    nricNo: 'G8056075W',
    customerPNo: 'G8056075W',
    nationality: 'Bangladesh',
    country: 'Bangladesh',
    type: 'Individual',
    dob: '1978-12-30',
    description: 'MAS Alert',
    addToHaratan: false,
  },
];

export default function MASAlertList() {
  const [records, setRecords] = useState<MASAlertRecord[]>(mockData);
  const [filteredRecords, setFilteredRecords] = useState<MASAlertRecord[]>(mockData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MASAlertRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    customerPNo: '',
    nationality: '',
    country: '',
    type: 'Individual' as 'Corporate' | 'Individual',
    dob: '',
    description: '',
    addToHaratan: false,
  });

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value) {
      const filtered = records.filter(
        r =>
          r.name.toLowerCase().includes(value.toLowerCase()) ||
          r.nricNo.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredRecords(filtered);
    } else {
      setFilteredRecords(records);
    }
  };

  const handleEdit = (record: MASAlertRecord) => {
    setSelectedRecord(record);
    setFormData({
      name: record.name,
      customerPNo: record.customerPNo,
      nationality: record.nationality,
      country: record.country,
      type: record.type,
      dob: record.dob || '',
      description: record.description,
      addToHaratan: record.addToHaratan,
    });
    setShowForm(true);
  };

  const handleDelete = (record: MASAlertRecord) => {
    const updatedRecords = records.filter(r => r.id !== record.id);
    setRecords(updatedRecords);
    setFilteredRecords(updatedRecords);
    toast.success('Record deleted successfully');
  };

  const handleUpdate = () => {
    if (!selectedRecord) return;

    const updatedRecords = records.map(r =>
      r.id === selectedRecord.id
        ? { ...r, ...formData }
        : r
    );
    setRecords(updatedRecords);
    setFilteredRecords(updatedRecords);
    setShowForm(false);
    setSelectedRecord(null);
    resetForm();
    toast.success('Record updated successfully');
  };

  const handleCreate = () => {
    const newRecord: MASAlertRecord = {
      id: records.length + 1,
      name: formData.name,
      nricNo: formData.customerPNo,
      customerPNo: formData.customerPNo,
      nationality: formData.nationality,
      country: formData.country,
      type: formData.type,
      dob: formData.dob,
      description: formData.description,
      addToHaratan: formData.addToHaratan,
    };

    const updatedRecords = [...records, newRecord];
    setRecords(updatedRecords);
    setFilteredRecords(updatedRecords);
    setShowForm(false);
    resetForm();
    toast.success('Record created successfully');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      customerPNo: '',
      nationality: '',
      country: '',
      type: 'Individual',
      dob: '',
      description: '',
      addToHaratan: false,
    });
    setSelectedRecord(null);
  };

  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  const handleAddNew = () => {
    resetForm();
    setShowForm(true);
  };

  // Show form view when creating or updating
  if (showForm) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-[800px] mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="mb-1 text-2xl font-semibold">
              {selectedRecord ? 'Update MAS Alert' : 'Add MAS Alert'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {selectedRecord ? 'Update MAS alert information' : 'Add new MAS alert to the list'}
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-sm">
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="mb-2 block">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter name"
                    className="bg-white border-gray-300"
                  />
                </div>

                <div>
                  <Label htmlFor="customerPNo" className="mb-2 block">
                    Customer P.No / Nric / UEN
                  </Label>
                  <Input
                    id="customerPNo"
                    value={formData.customerPNo}
                    onChange={(e) => setFormData({ ...formData, customerPNo: e.target.value })}
                    placeholder="Enter P.No / NRIC / UEN"
                    className="bg-white border-gray-300"
                  />
                </div>

                <div>
                  <Label htmlFor="nationality" className="mb-2 block">
                    Nationality
                  </Label>
                  <Select
                    value={formData.nationality}
                    onValueChange={(value) => setFormData({ ...formData, nationality: value })}
                  >
                    <SelectTrigger className="bg-white border-gray-300">
                      <SelectValue placeholder="Select Nationality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Singapore">Singapore</SelectItem>
                      <SelectItem value="Indonesia">Indonesia</SelectItem>
                      <SelectItem value="Malaysia">Malaysia</SelectItem>
                      <SelectItem value="Thailand">Thailand</SelectItem>
                      <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="Yemen">Yemen</SelectItem>
                      <SelectItem value="France">France</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="country" className="mb-2 block">
                    Country
                  </Label>
                  <Select
                    value={formData.country}
                    onValueChange={(value) => setFormData({ ...formData, country: value })}
                  >
                    <SelectTrigger className="bg-white border-gray-300">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Singapore">Singapore</SelectItem>
                      <SelectItem value="Indonesia">Indonesia</SelectItem>
                      <SelectItem value="Malaysia">Malaysia</SelectItem>
                      <SelectItem value="Thailand">Thailand</SelectItem>
                      <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="Yemen">Yemen</SelectItem>
                      <SelectItem value="France">France</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-2 block">Type</Label>
                  <div className="border border-gray-300 rounded-md bg-white p-3">
                    <RadioGroup
                      value={formData.type}
                      onValueChange={(value: 'Corporate' | 'Individual') =>
                        setFormData({ ...formData, type: value })
                      }
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Corporate" id="corporate" />
                        <Label htmlFor="corporate" className="cursor-pointer">
                          Corporate
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Individual" id="individual" />
                        <Label htmlFor="individual" className="cursor-pointer">
                          Individual
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div>
                  <Label htmlFor="dob" className="mb-2 block">
                    DOB
                  </Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="bg-white border-gray-300"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="mb-2 block">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter description"
                    className="bg-white border-gray-300 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label className="mb-2 block">Add to Haratan Alert List</Label>
                  <div className="border border-gray-300 rounded-md bg-white p-3">
                    <RadioGroup
                      value={formData.addToHaratan ? 'yes' : 'no'}
                      onValueChange={(value) =>
                        setFormData({ ...formData, addToHaratan: value === 'yes' })
                      }
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="yes" />
                        <Label htmlFor="yes" className="cursor-pointer">
                          Yes
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="no" />
                        <Label htmlFor="no" className="cursor-pointer">
                          No
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="border-gray-300"
                  >
                    Cancel
                  </Button>
                  {selectedRecord ? (
                    <Button
                      onClick={handleUpdate}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Update MAS Alert
                    </Button>
                  ) : (
                    <Button
                      onClick={handleCreate}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Add MAS Alert
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">MAS Alert List</h1>
          <p className="text-sm text-muted-foreground">
            Manage MAS alert records and configurations
          </p>
        </div>

        {/* Main Card */}
        <Card className="shadow-sm">
          <div className="p-6">
            {/* Search and Add Button */}
            <div className="flex items-center justify-between mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search by name or NRIC..."
                  className="pl-10 bg-white border-gray-300"
                />
              </div>
              <Button
                onClick={handleAddNew}
                className="bg-blue-600 hover:bg-blue-700 gap-2"
              >
                <Plus className="w-4 h-4" />
                New Entry
              </Button>
            </div>

            {/* Table */}
            <div className="border border-gray-200 rounded-md overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-16">S.No</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>NRIC No</TableHead>
                    <TableHead>Nationality</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record, index) => (
                    <TableRow key={record.id}>
                      <TableCell className="text-sm">{index + 1}</TableCell>
                      <TableCell className="text-sm">{record.name}</TableCell>
                      <TableCell className="text-sm text-blue-600">{record.nricNo}</TableCell>
                      <TableCell className="text-sm text-gray-600">{record.nationality}</TableCell>
                      <TableCell className="text-sm text-gray-600">{record.country}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(record)}
                            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => handleDelete(record)}
                            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Footer */}
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredRecords.length} of {records.length} MAS alerts
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}