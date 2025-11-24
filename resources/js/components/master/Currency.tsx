import React, { useState } from 'react';
import { 
  Plus, 
  Save, 
  Trash2, 
  X, 
  Search,
  DollarSign,
  TrendingUp,
  MapPin,
  FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../ui/tabs';

interface CurrencyProps {
  onNavigate?: (page: string) => void;
}

interface LocationCurrencyData {
  sNo: number;
  locationCode: string;
  buyRate: number;
  sellRate: number;
  stock: number;
  avgCost: number;
  variance: number;
}

export default function Currency({ onNavigate }: CurrencyProps) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    major: '',
    minor: '',
    variance: '',
    buyRate: '',
    sellRate: '',
    avgCost: '',
    unitsFrom: '',
    sortOrder: '22',
    isLocal: false,
    isActive: true,
    rateFollow: false,
    isWebAllowed: false,
  });

  const [locationData, setLocationData] = useState<LocationCurrencyData[]>([
    { sNo: 1, locationCode: 'SG-01', buyRate: 3.15, sellRate: 3.25, stock: 50000, avgCost: 3.18, variance: 0.5 },
    { sNo: 2, locationCode: 'SG-02', buyRate: 3.14, sellRate: 3.24, stock: 35000, avgCost: 3.17, variance: 0.6 },
    { sNo: 3, locationCode: 'MY-01', buyRate: 3.16, sellRate: 3.26, stock: 42000, avgCost: 3.19, variance: 0.4 },
  ]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log('Saving currency:', formData);
    // Add save logic here
  };

  const handleDelete = () => {
    console.log('Deleting currency');
    // Add delete logic here
  };

  const handleCancel = () => {
    // Reset form
    setFormData({
      code: '',
      name: '',
      major: '',
      minor: '',
      variance: '',
      buyRate: '',
      sellRate: '',
      avgCost: '',
      unitsFrom: '',
      sortOrder: '22',
      isLocal: false,
      isActive: true,
      rateFollow: false,
      isWebAllowed: false,
    });
  };

  const handleClose = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleListing = () => {
    // Navigate to currency listing page
    console.log('Navigate to listing');
  };

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900">Currency</h1>
          <p className="text-slate-600">
            Manage currency configurations and rates
          </p>
        </div>
        <Button onClick={handleListing} className="bg-sky-500 hover:bg-sky-600">
          <FileText className="w-4 h-4 mr-2" />
          Listing
        </Button>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="currency" className="w-full">
        <TabsList className="bg-white border-b border-slate-200 w-full justify-start rounded-none h-auto p-0">
          <TabsTrigger 
            value="currency" 
            className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-b-2 data-[state=active]:border-blue-700 rounded-none px-6 py-3"
          >
            Currency
          </TabsTrigger>
        </TabsList>

        <TabsContent value="currency" className="mt-6">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-6">
              {/* Form Section */}
              <div className="space-y-6">
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="code" className="text-slate-700">
                      Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="code"
                      placeholder="Enter Currency Code"
                      value={formData.code}
                      onChange={(e) => handleInputChange('code', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-700">
                      Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter Currency Name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="major" className="text-slate-700">
                      Major <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="major"
                      placeholder="Enter Currency Major"
                      value={formData.major}
                      onChange={(e) => handleInputChange('major', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minor" className="text-slate-700">
                      Minor <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="minor"
                      placeholder="Enter Currency Minor"
                      value={formData.minor}
                      onChange={(e) => handleInputChange('minor', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="variance" className="text-slate-700">
                      Variance (in %)
                    </Label>
                    <Input
                      id="variance"
                      type="number"
                      step="0.01"
                      placeholder="Enter Variance in %"
                      value={formData.variance}
                      onChange={(e) => handleInputChange('variance', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="avgCost" className="text-slate-700">
                      Avg Cost
                    </Label>
                    <Input
                      id="avgCost"
                      type="number"
                      step="0.01"
                      placeholder="Enter Average Cost"
                      value={formData.avgCost}
                      onChange={(e) => handleInputChange('avgCost', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="buyRate" className="text-slate-700">
                      Buy Rate
                    </Label>
                    <Input
                      id="buyRate"
                      type="number"
                      step="0.0001"
                      placeholder="Enter Buy Rate"
                      value={formData.buyRate}
                      onChange={(e) => handleInputChange('buyRate', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellRate" className="text-slate-700">
                      Sell Rate
                    </Label>
                    <Input
                      id="sellRate"
                      type="number"
                      step="0.0001"
                      placeholder="Enter Sell Rate"
                      value={formData.sellRate}
                      onChange={(e) => handleInputChange('sellRate', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="unitsFrom" className="text-slate-700">
                      Units From
                    </Label>
                    <Input
                      id="unitsFrom"
                      placeholder="Enter Units"
                      value={formData.unitsFrom}
                      onChange={(e) => handleInputChange('unitsFrom', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sortOrder" className="text-slate-700">
                      Sort Order
                    </Label>
                    <Input
                      id="sortOrder"
                      type="number"
                      placeholder="22"
                      value={formData.sortOrder}
                      onChange={(e) => handleInputChange('sortOrder', e.target.value)}
                      className="border-slate-300 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Checkboxes Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-slate-200">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="local"
                      checked={formData.isLocal}
                      onCheckedChange={(checked) => handleInputChange('isLocal', checked as boolean)}
                    />
                    <Label
                      htmlFor="local"
                      className="text-slate-700 cursor-pointer"
                    >
                      Local
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="active"
                      checked={formData.isActive}
                      onCheckedChange={(checked) => handleInputChange('isActive', checked as boolean)}
                    />
                    <Label
                      htmlFor="active"
                      className="text-slate-700 cursor-pointer"
                    >
                      Active ?
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="rateFollow"
                      checked={formData.rateFollow}
                      onCheckedChange={(checked) => handleInputChange('rateFollow', checked as boolean)}
                    />
                    <Label
                      htmlFor="rateFollow"
                      className="text-slate-700 cursor-pointer"
                    >
                      RateFollow
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="webAllowed"
                      checked={formData.isWebAllowed}
                      onCheckedChange={(checked) => handleInputChange('isWebAllowed', checked as boolean)}
                    />
                    <Label
                      htmlFor="webAllowed"
                      className="text-slate-700 cursor-pointer"
                    >
                      isWebAllowed
                    </Label>
                  </div>
                </div>
              </div>

              {/* Location Currency Table */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-900">Location Currency Details</h3>
                  <Button variant="outline" size="sm" className="border-blue-500 text-blue-600 hover:bg-blue-50">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Location
                  </Button>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50">
                        <TableHead className="text-slate-700">S.No.</TableHead>
                        <TableHead className="text-slate-700">LocationCode</TableHead>
                        <TableHead className="text-slate-700">BuyRate</TableHead>
                        <TableHead className="text-slate-700">SellRate</TableHead>
                        <TableHead className="text-slate-700">Stock</TableHead>
                        <TableHead className="text-slate-700">AvgCost</TableHead>
                        <TableHead className="text-slate-700">Variance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {locationData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                            No location data available. Click "Add Location" to add entries.
                          </TableCell>
                        </TableRow>
                      ) : (
                        locationData.map((row) => (
                          <TableRow key={row.sNo} className="hover:bg-slate-50">
                            <TableCell className="text-slate-900">{row.sNo}</TableCell>
                            <TableCell className="text-slate-900">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                {row.locationCode}
                              </div>
                            </TableCell>
                            <TableCell className="text-slate-900">{row.buyRate.toFixed(4)}</TableCell>
                            <TableCell className="text-slate-900">{row.sellRate.toFixed(4)}</TableCell>
                            <TableCell className="text-slate-900">
                              <Badge variant="outline" className="border-blue-200 text-blue-700 bg-blue-50">
                                {row.stock.toLocaleString()}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-slate-900">{row.avgCost.toFixed(4)}</TableCell>
                            <TableCell>
                              <Badge 
                                variant="outline" 
                                className={`${
                                  row.variance > 0 
                                    ? 'border-green-200 text-green-700 bg-green-50' 
                                    : 'border-red-200 text-red-700 bg-red-50'
                                }`}
                              >
                                {row.variance > 0 ? '+' : ''}{row.variance}%
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-slate-200">
                <Button 
                  variant="default" 
                  onClick={handleSave}
                  className="bg-sky-500 hover:bg-sky-600"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleCancel}
                  className="border-slate-300 hover:bg-slate-50"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleClose}
                  className="border-slate-300 hover:bg-slate-50"
                >
                  Close (ESC)
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
