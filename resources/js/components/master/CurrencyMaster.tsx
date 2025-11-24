import React, { useState } from 'react';
import { Search, Plus, DollarSign, Edit, Trash2, FileDown, FileUp, Filter } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';

interface Currency {
  id: string;
  code: string;
  name: string;
  symbol: string;
  country: string;
  buyRate: number;
  sellRate: number;
  status: 'active' | 'inactive';
  lastUpdated: string;
}

const mockCurrencies: Currency[] = [
  { id: '1', code: 'USD', name: 'US Dollar', symbol: '$', country: 'United States', buyRate: 1.35, sellRate: 1.37, status: 'active', lastUpdated: '2025-10-29' },
  { id: '2', code: 'EUR', name: 'Euro', symbol: '€', country: 'European Union', buyRate: 1.45, sellRate: 1.47, status: 'active', lastUpdated: '2025-10-29' },
  { id: '3', code: 'GBP', name: 'British Pound', symbol: '£', country: 'United Kingdom', buyRate: 1.65, sellRate: 1.68, status: 'active', lastUpdated: '2025-10-29' },
  { id: '4', code: 'JPY', name: 'Japanese Yen', symbol: '¥', country: 'Japan', buyRate: 0.0091, sellRate: 0.0093, status: 'active', lastUpdated: '2025-10-29' },
  { id: '5', code: 'AUD', name: 'Australian Dollar', symbol: 'A$', country: 'Australia', buyRate: 0.88, sellRate: 0.90, status: 'active', lastUpdated: '2025-10-29' },
  { id: '6', code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', country: 'Malaysia', buyRate: 0.29, sellRate: 0.31, status: 'active', lastUpdated: '2025-10-29' },
  { id: '7', code: 'THB', name: 'Thai Baht', symbol: '฿', country: 'Thailand', buyRate: 0.037, sellRate: 0.039, status: 'active', lastUpdated: '2025-10-29' },
  { id: '8', code: 'INR', name: 'Indian Rupee', symbol: '₹', country: 'India', buyRate: 0.016, sellRate: 0.018, status: 'inactive', lastUpdated: '2025-10-28' },
];

export function CurrencyMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredCurrencies = mockCurrencies.filter(currency => 
    currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCurrencies = mockCurrencies.filter(c => c.status === 'active').length;

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-sidebar-foreground mb-2">Currency Master</h1>
        <p className="text-muted-foreground">
          Manage supported currencies, exchange rates, and currency configurations for remittance operations.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-teal-50 to-white border-teal-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Currencies</span>
            <DollarSign className="w-5 h-5 text-teal-600" />
          </div>
          <p className="text-sidebar-foreground">{mockCurrencies.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Supported worldwide</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-green-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Active</span>
            <div className="w-2 h-2 bg-green-500 rounded-full" />
          </div>
          <p className="text-sidebar-foreground">{activeCurrencies}</p>
          <p className="text-xs text-muted-foreground mt-1">Currently trading</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Major Pairs</span>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
            </div>
          </div>
          <p className="text-sidebar-foreground">5</p>
          <p className="text-xs text-muted-foreground mt-1">USD, EUR, GBP, JPY, AUD</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-white border-purple-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Last Update</span>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
          </div>
          <p className="text-sidebar-foreground">Today</p>
          <p className="text-xs text-muted-foreground mt-1">10:30 AM SGT</p>
        </Card>
      </div>

      {/* Action Bar */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex-1 w-full lg:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by currency code, name, or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button variant="outline" className="gap-2">
              <FileUp className="w-4 h-4" />
              Import Rates
            </Button>
            <Button variant="outline" className="gap-2">
              <FileDown className="w-4 h-4" />
              Export
            </Button>
            {selectedCurrencies.length > 0 && (
              <Button variant="destructive" className="gap-2">
                <Trash2 className="w-4 h-4" />
                Delete ({selectedCurrencies.length})
              </Button>
            )}
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-teal-600 hover:bg-teal-700">
                  <Plus className="w-4 h-4" />
                  Add Currency
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Currency</DialogTitle>
                  <DialogDescription>
                    Configure a new currency for remittance operations.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="code">Currency Code *</Label>
                      <Input id="code" placeholder="e.g., USD" maxLength={3} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="symbol">Symbol *</Label>
                      <Input id="symbol" placeholder="e.g., $" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Currency Name *</Label>
                    <Input id="name" placeholder="e.g., US Dollar" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input id="country" placeholder="e.g., United States" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="buyRate">Buy Rate (SGD) *</Label>
                      <Input id="buyRate" type="number" step="0.0001" placeholder="0.0000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sellRate">Sell Rate (SGD) *</Label>
                      <Input id="sellRate" type="number" step="0.0001" placeholder="0.0000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status *</Label>
                    <select className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                  <Button className="bg-teal-600 hover:bg-teal-700" onClick={() => setShowAddDialog(false)}>
                    Save Currency
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 text-left">
                  <Checkbox />
                </th>
                <th className="p-4 text-left text-sm text-muted-foreground">Code</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Currency</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Symbol</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Country</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Buy Rate (SGD)</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Sell Rate (SGD)</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Last Updated</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Status</th>
                <th className="p-4 text-left text-sm text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCurrencies.map((currency) => (
                <tr key={currency.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <Checkbox />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                        <span className="text-xs text-teal-700">{currency.code}</span>
                      </div>
                      <span className="text-sm">{currency.code}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{currency.name}</td>
                  <td className="p-4 text-sm">{currency.symbol}</td>
                  <td className="p-4 text-sm">{currency.country}</td>
                  <td className="p-4 text-sm">{currency.buyRate.toFixed(4)}</td>
                  <td className="p-4 text-sm">{currency.sellRate.toFixed(4)}</td>
                  <td className="p-4 text-sm text-muted-foreground">{currency.lastUpdated}</td>
                  <td className="p-4">
                    <Badge className={currency.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {currency.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t">
          <div className="text-sm text-muted-foreground">
            Showing {filteredCurrencies.length} of {mockCurrencies.length} currencies
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="outline" size="sm" className="bg-teal-600 text-white hover:bg-teal-700">1</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
