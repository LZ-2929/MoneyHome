import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2, Calendar, User, ChevronDown, ChevronUp } from 'lucide-react';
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
import { toast } from 'sonner@2.0.3';
import { SORTED_CURRENCIES } from './currencyData';

interface CommissionRange {
  fromAmount: number;
  toAmount: number | string;
  onlineNormal: string;
  onlineExpress: string;
  offlineNormal: string;
  offlineExpress: string;
}

interface Commission {
  id: string;
  currencyCode: string;
  status: 'Active' | 'Inactive';
  ranges: CommissionRange[];
  modifyDate?: string;
  modifyUser?: string;
}

export default function CommissionMaster() {
  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  // Form state
  const [formData, setFormData] = useState({
    currencyCode: '',
    status: 'Active' as 'Active' | 'Inactive',
    ranges: [
      { fromAmount: 1, toAmount: 500, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      { fromAmount: 500.01, toAmount: 1000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
    ] as CommissionRange[],
  });

  // Mock data with the provided commissions
  const [commissions, setCommissions] = useState<Commission[]>([
    {
      id: '1',
      currencyCode: 'IDR',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '5.00', onlineExpress: '10.00', offlineNormal: '5.00', offlineExpress: '10.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '5.00', onlineExpress: '10.00', offlineNormal: '5.00', offlineExpress: '10.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '8.00', onlineExpress: '10.00', offlineNormal: '8.00', offlineExpress: '10.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '8.00', onlineExpress: '10.00', offlineNormal: '8.00', offlineExpress: '10.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '8.00', onlineExpress: '10.00', offlineNormal: '8.00', offlineExpress: '10.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '8.00', onlineExpress: '10.00', offlineNormal: '8.00', offlineExpress: '10.00' },
      ],
      modifyDate: '2024-03-15 10:30:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '2',
      currencyCode: 'MYR',
      status: 'Inactive',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '8.00', onlineExpress: '12.00', offlineNormal: '8.00', offlineExpress: '12.00' },
      ],
      modifyDate: '2024-03-14 14:20:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '3',
      currencyCode: 'PHP',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
      ],
      modifyDate: '2024-03-13 09:15:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '4',
      currencyCode: 'RMB',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '17.00', onlineExpress: '17.00', offlineNormal: '17.00', offlineExpress: '' },
      ],
      modifyDate: '2024-03-12 16:45:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '5',
      currencyCode: 'THB',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '14.00', onlineExpress: '14.00', offlineNormal: '14.00', offlineExpress: '14.00' },
      ],
      modifyDate: '2024-03-11 11:30:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '6',
      currencyCode: 'INR',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '3.00', onlineExpress: '3.00', offlineNormal: '3.00', offlineExpress: '3.00' },
      ],
      modifyDate: '2024-03-10 13:20:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '7',
      currencyCode: 'TWD',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
      ],
      modifyDate: '2024-03-09 15:10:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '8',
      currencyCode: 'HKD',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '25', onlineExpress: '25', offlineNormal: '25', offlineExpress: '25' },
      ],
      modifyDate: '2024-03-08 10:05:00',
      modifyUser: 'ADMIN',
    },
    {
      id: '9',
      currencyCode: 'VND',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '8.00', onlineExpress: '8.00', offlineNormal: '8.00', offlineExpress: '8.00' },
      ],
      modifyDate: '2024-03-07 08:45:00',
      modifyUser: 'ADMIN',
    },
  ]);

  // Filter commissions
  const filteredCommissions = commissions.filter(commission => {
    const matchesSearch = commission.currencyCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || commission.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Toggle row expansion
  const toggleRowExpansion = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // Handle range input change
  const handleRangeInputChange = (index: number, field: string, value: string) => {
    const newRanges = [...formData.ranges];
    newRanges[index] = {
      ...newRanges[index],
      [field]: value,
    };
    setFormData(prev => ({
      ...prev,
      ranges: newRanges,
    }));
  };

  // Handle Edit
  const handleEdit = (commission: Commission) => {
    setFormData({
      currencyCode: commission.currencyCode,
      status: commission.status,
      ranges: [...commission.ranges],
    });
    setSelectedId(commission.id);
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
    if (!formData.currencyCode) {
      toast.error('Please select a currency code');
      return;
    }

    if (isEditMode && selectedId) {
      // Update existing
      setCommissions(prev =>
        prev.map(commission =>
          commission.id === selectedId
            ? {
                ...commission,
                currencyCode: formData.currencyCode,
                status: formData.status,
                ranges: formData.ranges,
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
            : commission
        )
      );
      toast.success('Commission updated successfully');
    } else {
      // Create new
      const newCommission: Commission = {
        id: (commissions.length + 1).toString(),
        currencyCode: formData.currencyCode,
        status: formData.status,
        ranges: formData.ranges,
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
      setCommissions(prev => [...prev, newCommission]);
      toast.success('Commission created successfully');
    }

    // Reset form
    handleClear();
    setActiveTab('listing');
  };

  // Handle Delete
  const handleDelete = () => {
    if (!selectedId) {
      toast.error('Please select a commission to delete');
      return;
    }

    setCommissions(prev => prev.filter(commission => commission.id !== selectedId));
    toast.success('Commission deleted successfully');
    handleClear();
    setActiveTab('listing');
  };

  // Handle Clear
  const handleClear = () => {
    setFormData({
      currencyCode: '',
      status: 'Active',
      ranges: [
        { fromAmount: 1, toAmount: 500, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
        { fromAmount: 500.01, toAmount: 1000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
        { fromAmount: 1000.01, toAmount: 1500, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
        { fromAmount: 1500.01, toAmount: 2000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
        { fromAmount: 2000.01, toAmount: 3000, onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
        { fromAmount: 3000.01, toAmount: 'xxxx', onlineNormal: '', onlineExpress: '', offlineNormal: '', offlineExpress: '' },
      ],
    });
    setIsEditMode(false);
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Commission Master</h1>
          <p className="text-muted-foreground">
            Manage commission rates for different currencies and transaction types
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
                        placeholder="Search by currency code..."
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
                    New Commission
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead className="w-32">Code</TableHead>
                        <TableHead>Commission Amount Details</TableHead>
                        <TableHead className="w-32">Status</TableHead>
                        <TableHead className="w-20"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCommissions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No commissions found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredCommissions.map((commission, index) => (
                          <React.Fragment key={commission.id}>
                            <TableRow className="hover:bg-gray-50">
                              <TableCell>{index + 1}</TableCell>
                              <TableCell className="font-mono">{commission.currencyCode}</TableCell>
                              <TableCell>
                                <div className="text-sm text-muted-foreground">
                                  {expandedRows.has(commission.id) ? 'View commission details below' : '6 amount ranges configured'}
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge 
                                  variant={commission.status === 'Active' ? 'default' : 'secondary'}
                                  className={commission.status === 'Active' ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}
                                >
                                  {commission.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleRowExpansion(commission.id)}
                                    className="gap-1"
                                  >
                                    {expandedRows.has(commission.id) ? (
                                      <ChevronUp className="w-4 h-4" />
                                    ) : (
                                      <ChevronDown className="w-4 h-4" />
                                    )}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleEdit(commission)}
                                    className="gap-2"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                    Edit
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                            {expandedRows.has(commission.id) && (
                              <TableRow>
                                <TableCell colSpan={5} className="bg-gray-50 p-6">
                                  <div className="overflow-x-auto">
                                    <Table>
                                      <TableHeader>
                                        <TableRow className="bg-blue-500">
                                          <TableHead className="text-white">From Amount</TableHead>
                                          <TableHead className="text-white">To Amount</TableHead>
                                          <TableHead className="text-white text-center">ONLINE(Normal)</TableHead>
                                          <TableHead className="text-white text-center">ONLINE(Express)</TableHead>
                                          <TableHead className="text-white text-center">OFFLINE(Normal)</TableHead>
                                          <TableHead className="text-white text-center">OFFLINE(Express)</TableHead>
                                        </TableRow>
                                      </TableHeader>
                                      <TableBody>
                                        {commission.ranges.map((range, idx) => (
                                          <TableRow key={idx} className="bg-white">
                                            <TableCell>{range.fromAmount}</TableCell>
                                            <TableCell>{range.toAmount}</TableCell>
                                            <TableCell className="text-center">{range.onlineNormal || '-'}</TableCell>
                                            <TableCell className="text-center">{range.onlineExpress || '-'}</TableCell>
                                            <TableCell className="text-center">{range.offlineNormal || '-'}</TableCell>
                                            <TableCell className="text-center">{range.offlineExpress || '-'}</TableCell>
                                          </TableRow>
                                        ))}
                                      </TableBody>
                                    </Table>
                                  </div>
                                </TableCell>
                              </TableRow>
                            )}
                          </React.Fragment>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Table Footer */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    Showing 1 to {filteredCommissions.length} of {commissions.length} entries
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
                    {isEditMode ? 'Edit Commission' : 'Create New Commission'}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isEditMode 
                      ? 'Update the commission rates below'
                      : 'Enter the commission rates for the new currency'
                    }
                  </p>
                </div>

                {/* Form Fields */}
                <div className="space-y-6">
                  {/* Currency Code */}
                  <div className="space-y-2">
                    <Label htmlFor="currencyCode" className="text-sm">
                      Currency Code <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={formData.currencyCode} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, currencyCode: value }))}
                      disabled={isEditMode}
                    >
                      <SelectTrigger id="currencyCode">
                        <SelectValue placeholder="Select Currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {SORTED_CURRENCIES.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.code} - {currency.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amount Ranges Table */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm">
                        Amount <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex gap-[200px] pr-12">
                        <span className="text-xs">Online(APP)</span>
                        <span className="text-xs">Offline(Admin)</span>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg overflow-hidden bg-white">
                      <div className="grid grid-cols-[120px_60px_120px_repeat(4,140px)] gap-0 bg-gray-50 p-4 border-b">
                        <div className="col-span-3"></div>
                        <div className="text-center text-sm">Normal</div>
                        <div className="text-center text-sm">Express</div>
                        <div className="text-center text-sm">Normal</div>
                        <div className="text-center text-sm">Express</div>
                      </div>
                      
                      {formData.ranges.map((range, index) => (
                        <div 
                          key={index} 
                          className="grid grid-cols-[120px_60px_120px_repeat(4,140px)] gap-0 p-4 border-b last:border-b-0 items-center"
                        >
                          <div className="text-sm">{range.fromAmount}</div>
                          <div className="text-sm text-center">To</div>
                          <div className="text-sm">{range.toAmount}</div>
                          <div className="px-2">
                            <Input
                              type="text"
                              value={range.onlineNormal}
                              onChange={(e) => handleRangeInputChange(index, 'onlineNormal', e.target.value)}
                              placeholder="0"
                              className="text-center"
                            />
                          </div>
                          <div className="px-2">
                            <Input
                              type="text"
                              value={range.onlineExpress}
                              onChange={(e) => handleRangeInputChange(index, 'onlineExpress', e.target.value)}
                              placeholder="0"
                              className="text-center"
                            />
                          </div>
                          <div className="px-2">
                            <Input
                              type="text"
                              value={range.offlineNormal}
                              onChange={(e) => handleRangeInputChange(index, 'offlineNormal', e.target.value)}
                              placeholder="0"
                              className="text-center"
                            />
                          </div>
                          <div className="px-2">
                            <Input
                              type="text"
                              value={range.offlineExpress}
                              onChange={(e) => handleRangeInputChange(index, 'offlineExpress', e.target.value)}
                              placeholder="0"
                              className="text-center"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-sm">
                      Status <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.status} onValueChange={(value: 'Active' | 'Inactive') => setFormData(prev => ({ ...prev, status: value }))}>
                      <SelectTrigger id="status">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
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
                            {commissions.find(c => c.id === selectedId)?.modifyDate || 'N/A'}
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
                            {commissions.find(c => c.id === selectedId)?.modifyUser || 'N/A'}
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
                          <li>• Enter commission rates for each amount range and transaction type</li>
                          <li>• Leave fields empty if that transaction type is not supported</li>
                          <li>• The last range (3001-xxxx) applies to all amounts above 3000</li>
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
