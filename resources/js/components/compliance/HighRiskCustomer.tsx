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
  AlertTriangle,
  Search,
  Download,
  Eye,
  UserX,
  TrendingUp,
  MapPin,
  Building2,
  Calendar,
  DollarSign,
  Shield
} from 'lucide-react';
import { toast } from 'sonner';

interface HighRiskCustomer {
  id: string;
  customerId: string;
  name: string;
  type: 'Individual' | 'Corporate';
  riskLevel: 'High' | 'Very High' | 'Critical';
  country: string;
  totalTransactions: number;
  totalVolume: string;
  lastTransaction: string;
  riskFactors: string[];
  onboardingDate: string;
  complianceOfficer: string;
  reviewDue: string;
  isPEP: boolean;
  sanctions: boolean;
}

export default function HighRiskCustomer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState<HighRiskCustomer | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');

  // Mock data
  const [customers] = useState<HighRiskCustomer[]>([
    {
      id: '1',
      customerId: 'CC-2024-8901',
      name: 'Marcus Wong',
      type: 'Individual',
      riskLevel: 'Critical',
      country: 'Myanmar',
      totalTransactions: 45,
      totalVolume: '2,450,000.00',
      lastTransaction: '2025-10-28T14:30:00',
      riskFactors: ['PEP', 'High Risk Jurisdiction', 'Large Cash Transactions', 'Frequent Transactions'],
      onboardingDate: '2024-03-15',
      complianceOfficer: 'Sarah Lim',
      reviewDue: '2025-11-15',
      isPEP: true,
      sanctions: false
    },
    {
      id: '2',
      customerId: 'CP-2024-3421',
      name: 'Global Imports Export LLC',
      type: 'Corporate',
      riskLevel: 'Very High',
      country: 'UAE',
      totalTransactions: 128,
      totalVolume: '8,900,000.00',
      lastTransaction: '2025-10-27T11:20:00',
      riskFactors: ['High Risk Industry', 'Complex Ownership Structure', 'Offshore Entity'],
      onboardingDate: '2023-08-20',
      complianceOfficer: 'David Tan',
      reviewDue: '2025-10-30',
      isPEP: false,
      sanctions: false
    },
    {
      id: '3',
      customerId: 'CC-2024-7652',
      name: 'Ahmed Al-Rashid',
      type: 'Individual',
      riskLevel: 'High',
      country: 'Iran',
      totalTransactions: 23,
      totalVolume: '780,000.00',
      lastTransaction: '2025-10-25T09:15:00',
      riskFactors: ['Sanctioned Country', 'Unable to Verify Source of Funds', 'Adverse Media'],
      onboardingDate: '2024-06-10',
      complianceOfficer: 'Sarah Lim',
      reviewDue: '2025-11-05',
      isPEP: false,
      sanctions: true
    },
    {
      id: '4',
      customerId: 'CP-2024-1289',
      name: 'Diamond Trading International',
      type: 'Corporate',
      riskLevel: 'Very High',
      country: 'Congo',
      totalTransactions: 67,
      totalVolume: '5,200,000.00',
      lastTransaction: '2025-10-20T16:45:00',
      riskFactors: ['High Risk Industry', 'Conflict Zone', 'Complex Payment Patterns'],
      onboardingDate: '2023-11-05',
      complianceOfficer: 'Michael Chen',
      reviewDue: '2025-11-20',
      isPEP: false,
      sanctions: false
    },
    {
      id: '5',
      customerId: 'CC-2025-0034',
      name: 'Patricia Fernandez',
      type: 'Individual',
      riskLevel: 'High',
      country: 'Venezuela',
      totalTransactions: 19,
      totalVolume: '620,000.00',
      lastTransaction: '2025-10-26T13:30:00',
      riskFactors: ['High Risk Country', 'PEP Family Member', 'Rapid Transaction Growth'],
      onboardingDate: '2025-01-12',
      complianceOfficer: 'Sarah Lim',
      reviewDue: '2025-11-12',
      isPEP: true,
      sanctions: false
    },
  ]);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Critical':
        return 'bg-red-600 text-white border-red-700';
      case 'Very High':
        return 'bg-orange-600 text-white border-orange-700';
      case 'High':
        return 'bg-yellow-600 text-white border-yellow-700';
      default:
        return 'bg-gray-600 text-white border-gray-700';
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesRisk = riskFilter === 'all' || customer.riskLevel === riskFilter;
    const matchesType = typeFilter === 'all' || customer.type === typeFilter;
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.customerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRisk && matchesType && matchesSearch;
  });

  const handleViewDetails = (customer: HighRiskCustomer) => {
    setSelectedCustomer(customer);
    setShowDetailsModal(true);
  };

  const handleCompleteReview = () => {
    toast.success('Customer review completed', {
      description: `Risk assessment for ${selectedCustomer?.name} has been updated.`
    });
    setShowReviewModal(false);
    setReviewNotes('');
  };

  const getReviewStatus = (reviewDue: string) => {
    const due = new Date(reviewDue);
    const today = new Date();
    const daysUntilDue = Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilDue < 0) return { label: 'Overdue', color: 'text-red-600' };
    if (daysUntilDue <= 7) return { label: `Due in ${daysUntilDue} days`, color: 'text-orange-600' };
    return { label: `Due in ${daysUntilDue} days`, color: 'text-green-600' };
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <UserX className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-sidebar-foreground">High Risk Customer Management</h1>
              <p className="text-sm text-muted-foreground">
                Monitor and manage high-risk customers for enhanced due diligence
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total High Risk</p>
                <p className="text-2xl">5</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Critical</p>
                <p className="text-2xl text-red-600">1</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">PEP</p>
                <p className="text-2xl">2</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <UserX className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Sanctions</p>
                <p className="text-2xl">1</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Review Due</p>
                <p className="text-2xl text-orange-600">3</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <Calendar className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg">
          <div className="p-6">
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Name, ID, Country..."
                    className="h-11 rounded-lg pl-10 border-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Risk Level</Label>
                <Select value={riskFilter} onValueChange={setRiskFilter}>
                  <SelectTrigger className="h-11 rounded-lg border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk Levels</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="Very High">Very High</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">Customer Type</Label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="h-11 rounded-lg border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Individual">Individual</SelectItem>
                    <SelectItem value="Corporate">Corporate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[#6B7280]">&nbsp;</Label>
                <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 gap-2">
                  <Download className="w-4 h-4" />
                  Export List
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Customers Table */}
        <Card className="shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Risk Level</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Country</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Total Volume</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Flags</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Review Due</th>
                  <th className="px-6 py-4 text-left text-xs text-[#6B7280] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-gray-500 font-mono">{customer.customerId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="gap-1">
                        {customer.type === 'Corporate' ? (
                          <Building2 className="w-3 h-3" />
                        ) : (
                          <UserX className="w-3 h-3" />
                        )}
                        {customer.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getRiskColor(customer.riskLevel)} border`}>
                        {customer.riskLevel}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {customer.country}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <div className="font-medium">SGD {customer.totalVolume}</div>
                          <div className="text-xs text-gray-500">{customer.totalTransactions} transactions</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        {customer.isPEP && (
                          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-300 text-xs">
                            PEP
                          </Badge>
                        )}
                        {customer.sanctions && (
                          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300 text-xs">
                            Sanctions
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`text-sm ${getReviewStatus(customer.reviewDue).color}`}>
                        {getReviewStatus(customer.reviewDue).label}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(customer.reviewDue).toLocaleDateString('en-SG')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        onClick={() => handleViewDetails(customer)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
            Showing {filteredCustomers.length} of {customers.length} high-risk customers
          </div>
        </Card>

        {/* Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                High Risk Customer Details - {selectedCustomer?.name}
              </DialogTitle>
              <DialogDescription>Enhanced due diligence information and risk assessment</DialogDescription>
            </DialogHeader>

            {selectedCustomer && (
              <div className="space-y-6 py-4 max-h-[600px] overflow-y-auto">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">Customer ID</Label>
                    <p className="mt-1 font-mono text-sm">{selectedCustomer.customerId}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Customer Type</Label>
                    <div className="mt-1">
                      <Badge variant="outline" className="gap-1">
                        {selectedCustomer.type === 'Corporate' ? (
                          <Building2 className="w-3 h-3" />
                        ) : (
                          <UserX className="w-3 h-3" />
                        )}
                        {selectedCustomer.type}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Risk Level</Label>
                    <div className="mt-1">
                      <Badge className={`${getRiskColor(selectedCustomer.riskLevel)} border`}>
                        {selectedCustomer.riskLevel}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Country</Label>
                    <p className="mt-1">{selectedCustomer.country}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Onboarding Date</Label>
                    <p className="mt-1">{new Date(selectedCustomer.onboardingDate).toLocaleDateString('en-SG')}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Compliance Officer</Label>
                    <p className="mt-1">{selectedCustomer.complianceOfficer}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">Total Transactions</Label>
                    <p className="mt-1 font-medium">{selectedCustomer.totalTransactions}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Total Volume</Label>
                    <p className="mt-1 font-medium">SGD {selectedCustomer.totalVolume}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Last Transaction</Label>
                    <p className="mt-1">{new Date(selectedCustomer.lastTransaction).toLocaleDateString('en-SG')}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Risk Factors</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedCustomer.riskFactors.map((factor, index) => (
                      <Badge key={index} variant="outline" className="bg-orange-50 text-orange-700 border-orange-300">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-xs text-muted-foreground">PEP Status</Label>
                    <div className="mt-1">
                      {selectedCustomer.isPEP ? (
                        <Badge className="bg-purple-100 text-purple-700 border-purple-300 border">
                          Politically Exposed Person
                        </Badge>
                      ) : (
                        <Badge variant="outline">Not PEP</Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Sanctions Status</Label>
                    <div className="mt-1">
                      {selectedCustomer.sanctions ? (
                        <Badge className="bg-red-100 text-red-700 border-red-300 border">
                          Sanctions Related
                        </Badge>
                      ) : (
                        <Badge variant="outline">No Sanctions</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-yellow-700 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-900">Next Review Due</p>
                      <p className="text-sm text-yellow-800">
                        {new Date(selectedCustomer.reviewDue).toLocaleDateString('en-SG', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-yellow-700 mt-1">
                        {getReviewStatus(selectedCustomer.reviewDue).label}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              <Button
                onClick={() => {
                  setShowDetailsModal(false);
                  setShowReviewModal(true);
                }}
                className="bg-orange-600 hover:bg-orange-700 gap-2"
              >
                <Shield className="w-4 h-4" />
                Complete Review
              </Button>
              <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Review Modal */}
        <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Complete Customer Review</DialogTitle>
              <DialogDescription>
                Document the enhanced due diligence review for {selectedCustomer?.name}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Review Notes</Label>
                <Textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder="Document your findings, risk assessment updates, and any actions taken..."
                  rows={6}
                  className="resize-none"
                />
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  This review will update the customer's next review date and compliance records.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleCompleteReview} className="bg-blue-600 hover:bg-blue-700">
                Complete Review
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
