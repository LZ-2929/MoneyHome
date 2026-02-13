import React, { useState } from 'react';
import { Shield, Save, Search, Filter, Edit, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';

interface ScreeningConfig {
  id: string;
  customerPercentage: number;
  beneficiaryPercentage: number;
  originatorPercentage: number;
  days: number;
  processingType: 'transaction' | 'automatic';
  enabled: boolean;
  createdDate: string;
  updatedDate: string;
}

const mockConfigurations: ScreeningConfig[] = [
  {
    id: 'SC001',
    customerPercentage: 85,
    beneficiaryPercentage: 80,
    originatorPercentage: 75,
    days: 30,
    processingType: 'automatic',
    enabled: true,
    createdDate: '2024-01-15',
    updatedDate: '2025-10-29'
  },
  {
    id: 'SC002',
    customerPercentage: 90,
    beneficiaryPercentage: 85,
    originatorPercentage: 80,
    days: 45,
    processingType: 'transaction',
    enabled: false,
    createdDate: '2024-02-20',
    updatedDate: '2025-10-28'
  }
];

export function ScreeningMaster() {
  const [screeningEnabled, setScreeningEnabled] = useState(true);
  const [processingType, setProcessingType] = useState<'transaction' | 'automatic'>('automatic');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    customerPercentage: '85',
    beneficiaryPercentage: '80',
    originatorPercentage: '75',
    days: '30'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setShowSaveDialog(true);
  };

  const confirmSave = () => {
    setShowSaveDialog(false);
    console.log('Screening configuration saved:', formData);
  };

  const filteredConfigs = mockConfigurations.filter(config =>
    config.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#1E88E5] to-[#1565C0] rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="mb-1">Screening Master</h1>
              <p className="text-muted-foreground">
                Configure system screening thresholds and automation settings
              </p>
            </div>
          </div>
        </div>

        {/* Configuration Card */}
        <Card className="shadow-lg rounded-2xl border-0 mb-8">
          <div className="p-8">
            {/* Enable/Disable Screening */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b">
              <div>
                <h3 className="text-sidebar-foreground mb-1">Screening Status</h3>
                <p className="text-sm text-muted-foreground">
                  Enable or disable automatic screening for all transactions
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {screeningEnabled ? 'Enabled' : 'Disabled'}
                </span>
                <Switch
                  checked={screeningEnabled}
                  onCheckedChange={setScreeningEnabled}
                  className="data-[state=checked]:bg-green-500 transition-all duration-300"
                />
              </div>
            </div>

            {/* Processing Type */}
            <div className="mb-8 pb-6 border-b">
              <h3 className="text-sidebar-foreground mb-4">Processing Type</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setProcessingType('transaction')}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 ${
                    processingType === 'transaction'
                      ? 'border-[#1E88E5] bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      processingType === 'transaction'
                        ? 'border-[#1E88E5]'
                        : 'border-gray-300'
                    }`}>
                      {processingType === 'transaction' && (
                        <div className="w-3 h-3 rounded-full bg-[#1E88E5]" />
                      )}
                    </div>
                    <span className="text-sm">On Transaction</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-left">
                    Screen each transaction individually as it occurs
                  </p>
                </button>

                <button
                  onClick={() => setProcessingType('automatic')}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 ${
                    processingType === 'automatic'
                      ? 'border-[#1E88E5] bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      processingType === 'automatic'
                        ? 'border-[#1E88E5]'
                        : 'border-gray-300'
                    }`}>
                      {processingType === 'automatic' && (
                        <div className="w-3 h-3 rounded-full bg-[#1E88E5]" />
                      )}
                    </div>
                    <span className="text-sm">Automatic</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-left">
                    Automatically screen all transactions in batch mode
                  </p>
                </button>
              </div>
            </div>

            {/* Screening Parameters */}
            <div className="mb-8">
              <h3 className="text-sidebar-foreground mb-6">Screening Parameters</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="customerPercentage" className="flex items-center justify-between">
                    <span>Customer Screening Percentage *</span>
                    <span className="text-[#1E88E5]">{formData.customerPercentage}%</span>
                  </Label>
                  <input
                    type="range"
                    id="customerPercentage"
                    min="0"
                    max="100"
                    value={formData.customerPercentage}
                    onChange={(e) => handleInputChange('customerPercentage', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1E88E5]"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="beneficiaryPercentage" className="flex items-center justify-between">
                    <span>Beneficiary Screening Percentage *</span>
                    <span className="text-[#1E88E5]">{formData.beneficiaryPercentage}%</span>
                  </Label>
                  <input
                    type="range"
                    id="beneficiaryPercentage"
                    min="0"
                    max="100"
                    value={formData.beneficiaryPercentage}
                    onChange={(e) => handleInputChange('beneficiaryPercentage', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1E88E5]"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="originatorPercentage" className="flex items-center justify-between">
                    <span>Originator Screening Percentage *</span>
                    <span className="text-[#1E88E5]">{formData.originatorPercentage}%</span>
                  </Label>
                  <input
                    type="range"
                    id="originatorPercentage"
                    min="0"
                    max="100"
                    value={formData.originatorPercentage}
                    onChange={(e) => handleInputChange('originatorPercentage', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1E88E5]"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="days">Screening Days *</Label>
                  <Input
                    id="days"
                    type="number"
                    value={formData.days}
                    onChange={(e) => handleInputChange('days', e.target.value)}
                    className="h-11"
                  />
                  <p className="text-xs text-muted-foreground">
                    Number of days to retain screening results
                  </p>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-6 border-t">
              <Button 
                className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={handleSave}
              >
                <Save className="w-4 h-4" />
                Save Configuration
              </Button>
            </div>
          </div>
        </Card>

        {/* Saved Configurations Table */}
        <Card className="shadow-lg rounded-2xl border-0">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sidebar-foreground mb-1">Saved Configurations</h3>
                <p className="text-sm text-muted-foreground">
                  View and manage previously saved screening configurations
                </p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search configurations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button variant="outline" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Config ID</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Customer %</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Beneficiary %</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Originator %</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Days</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Processing Type</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Last Updated</th>
                    <th className="px-4 py-3 text-left text-sm text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredConfigs.map((config) => (
                    <tr key={config.id} className="border-t hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-4 py-4 text-sm">{config.id}</td>
                      <td className="px-4 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#1E88E5] h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${config.customerPercentage}%` }}
                            />
                          </div>
                          <span>{config.customerPercentage}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${config.beneficiaryPercentage}%` }}
                            />
                          </div>
                          <span>{config.beneficiaryPercentage}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-purple-500 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${config.originatorPercentage}%` }}
                            />
                          </div>
                          <span>{config.originatorPercentage}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm">{config.days} days</td>
                      <td className="px-4 py-4 text-sm capitalize">
                        <Badge variant="outline" className="capitalize">
                          {config.processingType === 'automatic' ? 'Automatic' : 'On Transaction'}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <Badge className={config.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {config.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted-foreground">{config.updatedDate}</td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="hover:bg-blue-50 hover:text-[#1E88E5] transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="hover:bg-red-50 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

      {/* Save Confirmation Dialog */}
      <AlertDialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Save Screening Configuration</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to save this screening configuration? This will be applied to all 
              future transactions based on the selected processing type.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 bg-white">
              Cancel
              </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmSave}
              className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              Confirm & Save
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      </div>
    </div>
  );
}