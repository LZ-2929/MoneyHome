import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { 
  Wallet,
  Search,
  Edit,
  History,
  TrendingUp,
  AlertCircle,
  Save,
  X,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

interface CustomerLimit {
  id: string;
  customerId: string;
  customerName: string;
  type: 'Individual' | 'Corporate';
  dailyLimit: string;
  monthlyLimit: string;
  yearlyLimit: string;
  currentDailyUsage: string;
  currentMonthlyUsage: string;
  currentYearlyUsage: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  lastModified: string;
  modifiedBy: string;
  status: 'Active' | 'Suspended';
}

interface LimitHistory {
  date: string;
  previousDaily: string;
  newDaily: string;
  previousMonthly: string;
  newMonthly: string;
  modifiedBy: string;
  reason: string;
}
interface CustomerType {
  value: string;
  name: string;
}

interface RiskLevel {
  value: string;
  name: string;
}

export default function SetCustomerTransactionLimit() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerLimit | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [editedDaily, setEditedDaily] = useState('');
  const [editedMonthly, setEditedMonthly] = useState('');
  const [editedYearly, setEditedYearly] = useState('');
  const [editReason, setEditReason] = useState('');

  const customerTypes: CustomerType[] = [
    { value: 'Individual', name: 'Individual' },
    { value: 'Corporate', name: 'Corporate' },
  ];
  const riskLevels: RiskLevel[] = [
    { value: 'Low', name: 'Low' },
    { value: 'Medium', name: 'Medium' },
    { value: 'High', name: 'High' },
  ];

  // Mock data
  const [customers, setCustomers] = useState<CustomerLimit[]>([
    {
      id: '1',
      customerId: 'CC-2024-1234',
      customerName: 'John Anderson',
      type: 'Individual',
      dailyLimit: '50,000.00',
      monthlyLimit: '500,000.00',
      yearlyLimit: '5,000,000.00',
      currentDailyUsage: '12,500.00',
      currentMonthlyUsage: '185,000.00',
      currentYearlyUsage: '1,250,000.00',
      riskLevel: 'Low',
      lastModified: '2025-09-15T10:30:00',
      modifiedBy: 'Sarah Lim',
      status: 'Active'
    },
    {
      id: '2',
      customerId: 'CP-2024-5678',
      customerName: 'Global Trading Ltd',
      type: 'Corporate',
      dailyLimit: '500,000.00',
      monthlyLimit: '10,000,000.00',
      yearlyLimit: '100,000,000.00',
      currentDailyUsage: '425,000.00',
      currentMonthlyUsage: '8,200,000.00',
      currentYearlyUsage: '45,000,000.00',
      riskLevel: 'High',
      lastModified: '2025-10-01T14:20:00',
      modifiedBy: 'David Tan',
      status: 'Active'
    },
    {
      id: '3',
      customerId: 'CC-2024-2345',
      customerName: 'Sarah Chen',
      type: 'Individual',
      dailyLimit: '100,000.00',
      monthlyLimit: '1,000,000.00',
      yearlyLimit: '10,000,000.00',
      currentDailyUsage: '5,000.00',
      currentMonthlyUsage: '45,000.00',
      currentYearlyUsage: '320,000.00',
      riskLevel: 'Medium',
      lastModified: '2025-08-20T09:15:00',
      modifiedBy: 'Michael Chen',
      status: 'Active'
    },
    {
      id: '4',
      customerId: 'CP-2024-9012',
      customerName: 'Tech Innovations Pte Ltd',
      type: 'Corporate',
      dailyLimit: '250,000.00',
      monthlyLimit: '5,000,000.00',
      yearlyLimit: '50,000,000.00',
      currentDailyUsage: '0.00',
      currentMonthlyUsage: '1,800,000.00',
      currentYearlyUsage: '12,500,000.00',
      riskLevel: 'Medium',
      lastModified: '2025-10-10T16:45:00',
      modifiedBy: 'Sarah Lim',
      status: 'Suspended'
    },
  ]);

  const mockHistory: LimitHistory[] = [
    {
      date: '2025-10-01T14:20:00',
      previousDaily: '250,000.00',
      newDaily: '500,000.00',
      previousMonthly: '5,000,000.00',
      newMonthly: '10,000,000.00',
      modifiedBy: 'David Tan',
      reason: 'Increased business volume, verified through financial statements'
    },
    {
      date: '2025-07-15T10:30:00',
      previousDaily: '100,000.00',
      newDaily: '250,000.00',
      previousMonthly: '2,000,000.00',
      newMonthly: '5,000,000.00',
      modifiedBy: 'Sarah Lim',
      reason: 'Customer upgraded to premium tier'
    },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Medium':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getUsagePercentage = (usage: string, limit: string) => {
    const usageNum = parseFloat(usage.replace(/,/g, ''));
    const limitNum = parseFloat(limit.replace(/,/g, ''));
    return Math.round((usageNum / limitNum) * 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-orange-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesType = typeFilter === 'all' || customer.type === typeFilter;
    const matchesRisk = riskFilter === 'all' || customer.riskLevel === riskFilter;
    const matchesSearch = 
      customer.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.customerId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesRisk && matchesSearch;
  });

  const handleEditLimit = (customer: CustomerLimit) => {
    setSelectedCustomer(customer);
    setEditedDaily(customer.dailyLimit);
    setEditedMonthly(customer.monthlyLimit);
    setEditedYearly(customer.yearlyLimit);
    setEditReason('');
    setShowEditModal(true);
  };

  const handleSaveLimit = () => {
    if (!editReason.trim()) {
      toast.error('Please provide a reason for the limit change');
      return;
    }

    setCustomers(prev => prev.map(c => 
      c.id === selectedCustomer?.id 
        ? {
            ...c,
            dailyLimit: editedDaily,
            monthlyLimit: editedMonthly,
            yearlyLimit: editedYearly,
            lastModified: new Date().toISOString(),
            modifiedBy: 'Current User'
          }
        : c
    ));

    toast.success('Transaction limits updated successfully', {
      description: `Limits for ${selectedCustomer?.customerName} have been updated.`
    });
    setShowEditModal(false);
  };

  const handleViewHistory = (customer: CustomerLimit) => {
    setSelectedCustomer(customer);
    setShowHistoryModal(true);
  };

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
            <div>
              <h1 className="mb-1">Set Customer Transaction Limit</h1>
              <p className="text-muted-foreground">
                Configure and monitor transaction limits for risk management
              </p>
            </div>
          </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Customers</p>
                <p className="text-2xl">{customers.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Wallet className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">High Risk</p>
                <p className="text-2xl text-red-600">
                  {customers.filter(c => c.riskLevel === 'High').length}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Near Limit (≥75%)</p>
                <p className="text-2xl text-orange-600">1</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Suspended</p>
                <p className="text-2xl">
                  {customers.filter(c => c.status === 'Suspended').length}
                </p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <X className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg">
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <Label htmlFor="search">Search</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                  id="search"
                  placeholder="Customer name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  />
                </div>
              </div>

              {/* Customer Type Filter */}
              <div>
                <Label htmlFor="customertype-filter">Customer Type</Label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger id="customertype-filter" className="mt-2">
                   <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {customerTypes.map(curr => (
                    <SelectItem key={curr.value} value={curr.value}>{curr.name}</SelectItem>
                     ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="customertype-filter">Risk Level</Label>
                <Select value={riskFilter} onValueChange={setRiskFilter}>
                  <SelectTrigger id="customertype-filter" className="mt-2">
                   <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                  <SelectItem value="all">All Risk Levels</SelectItem>
                  {riskLevels.map(curr => (
                        <SelectItem key={curr.value} value={curr.value}>{curr.name}</SelectItem>
                         ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </Card>

        {/* Customers Table */}
        <Card className="shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-table-header z-10">
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Daily Limit</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Monthly Limit</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Risk</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Status</th>
                  <th className="px-6 py-4 text-sm tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCustomers.map((customer) => {
                  const dailyPercentage = getUsagePercentage(customer.currentDailyUsage, customer.dailyLimit);
                  const monthlyPercentage = getUsagePercentage(customer.currentMonthlyUsage, customer.monthlyLimit);

                  return (
                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium">{customer.customerName}</div>
                          <div className="text-sm text-gray-500 font-mono">{customer.customerId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline">{customer.type}</Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-sm">SGD {customer.dailyLimit}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${getUsageColor(dailyPercentage)}`}
                                style={{ width: `${dailyPercentage}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{dailyPercentage}%</span>
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            Used: SGD {customer.currentDailyUsage}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-sm">SGD {customer.monthlyLimit}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${getUsageColor(monthlyPercentage)}`}
                                style={{ width: `${monthlyPercentage}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{monthlyPercentage}%</span>
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            Used: SGD {customer.currentMonthlyUsage}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`${getRiskColor(customer.riskLevel)} border`}>
                          {customer.riskLevel}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={customer.status === 'Active' ? 'default' : 'secondary'}>
                          {customer.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <Button
                            onClick={() => handleEditLimit(customer)}
                            variant="outline"
                            size="sm"
                            className="gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleViewHistory(customer)}
                            variant="outline"
                            size="sm"
                            className="gap-2"
                          >
                            <History className="w-4 h-4" />
                            History
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
            Showing {filteredCustomers.length} of {customers.length} customers
          </div>
        </Card>

        {/* Edit Limit Modal */}
        <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit className="w-5 h-5 text-blue-600" />
                Edit Transaction Limits - {selectedCustomer?.customerName}
              </DialogTitle>
              <DialogDescription>
                Update transaction limits for this customer
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-xs text-muted-foreground">Customer ID</Label>
                  <p className="mt-1 font-mono text-sm">{selectedCustomer?.customerId}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Customer Type</Label>
                  <p className="mt-1">{selectedCustomer?.type}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Daily Limit (SGD)</Label>
                  <Input
                    type="text"
                    value={editedDaily}
                    onChange={(e) => setEditedDaily(e.target.value)}
                    className="h-11 rounded-lg border-gray-300"
                    placeholder="50,000.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Monthly Limit (SGD)</Label>
                  <Input
                    type="text"
                    value={editedMonthly}
                    onChange={(e) => setEditedMonthly(e.target.value)}
                    className="h-11 rounded-lg border-gray-300"
                    placeholder="500,000.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Yearly Limit (SGD)</Label>
                  <Input
                    type="text"
                    value={editedYearly}
                    onChange={(e) => setEditedYearly(e.target.value)}
                    className="h-11 rounded-lg border-gray-300"
                    placeholder="5,000,000.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Reason for Change <span className="text-red-600">*</span></Label>
                  <Textarea
                    value={editReason}
                    onChange={(e) => setEditReason(e.target.value)}
                    placeholder="Provide a detailed reason for the limit change..."
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> All limit changes are logged and auditable. 
                  A reason must be provided for compliance purposes.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white" onClick={() => setShowEditModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveLimit} className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* History Modal */}
        <Dialog open={showHistoryModal} onOpenChange={setShowHistoryModal}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <History className="w-5 h-5 text-gray-600" />
                Limit Change History - {selectedCustomer?.customerName}
              </DialogTitle>
              <DialogDescription>
                View all historical limit changes for this customer
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 max-h-[500px] overflow-y-auto">
              {mockHistory.map((record, index) => (
                <div key={index} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium">
                        {new Date(record.date).toLocaleDateString('en-SG', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-sm text-gray-600">Modified by: {record.modifiedBy}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="p-3 bg-white rounded border">
                      <Label className="text-xs text-muted-foreground">Daily Limit</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-red-600 line-through">SGD {record.previousDaily}</span>
                        <span className="text-sm">→</span>
                        <span className="text-sm text-green-600 font-medium">SGD {record.newDaily}</span>
                      </div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <Label className="text-xs text-muted-foreground">Monthly Limit</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-red-600 line-through">SGD {record.previousMonthly}</span>
                        <span className="text-sm">→</span>
                        <span className="text-sm text-green-600 font-medium">SGD {record.newMonthly}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                    <Label className="text-xs text-blue-900">Reason</Label>
                    <p className="text-sm text-blue-800 mt-1">{record.reason}</p>
                  </div>
                </div>
              ))}
            </div>

            <DialogFooter>
              <Button variant="outline" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white" 
                onClick={() => setShowHistoryModal(false)}>
                <X className="w-4 h-4" />
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}