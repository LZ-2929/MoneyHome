import React, { useState } from 'react';
import { Building2, Save, X } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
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

export function CompanyMaster() {
  const [isActive, setIsActive] = useState(true);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [formData, setFormData] = useState({
    companyCode: 'HAR',
    companyName: 'Haratan Servicing Pte Ltd',
    companyAddress: '100 Orchard Rd',
    postalCode: '#01-358 City Plaza, Singapore',
    email: 'info@haratan.com.sg',
    url: 'www.haratan.com.sg',
    phone: '67480024',
    fax: '',
    uenNo: '200613187B',
    licenseNo: 'PS20201001A',
    taxPercentage: '0.00',
    massLimit: '6000.00',
    massPasswordAttempt: '24',
    passwordValidity: '24',
    commissionNormal: '0.50',
    commissionExpress: '10.00',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setShowSaveDialog(true);
  };

  const confirmSave = () => {
    // Save logic here
    setShowSaveDialog(false);
    console.log('Company settings saved:', formData);
  };

  /* this is for Locations/Branches */
  const { locations } = usePage().props as any;
  //console.log('locations props:', locations);

  const [locationList, setLocationList] = useState<any[]>([]);
  const [editingBranchId, setEditingBranchId] = useState<number | null>(null);

  //console.log('locations props:', locations);

  useEffect(() => {
      setLocationList(Array.isArray(locations) ? locations : []);
    }, [locations]);

  
  //ADD NEW ROW
  const handleAddBranch = () => {
    setBranchFormData({
      location_code: '',
      name: '',
      address: '',
      postal_code: '',
      phone: '',
      fax: '',
      active: true, 
    });

    setEditingBranchId(null);
    setBranchDialogMode('add'); 
    setShowBranchDialog(true); 
  };

  const [branchFormData, setBranchFormData] = useState({
    location_code: '',
    name: '',
    address: '',
    postal_code: '',
    phone: '',
    fax: '',
    active: true,
  });

  const handleBranchInputChange = (field: string, value: any) => {
    setBranchFormData(prev => ({ ...prev, [field]: value }));
  };


  const handleSaveBranch = async () => {
    try {

      const payload = {
        location_code: branchFormData.location_code.toUpperCase(),
        name: branchFormData.name,
        address: branchFormData.address,
        postal_code: branchFormData.postal_code,
        phone: branchFormData.phone,
        fax: branchFormData.fax,
        active: branchFormData.active,
      };


      if (branchDialogMode === 'add') {
        const res = await apiService.post('/company/branches', payload);
        toast.success('Branch added successfully');

        const newBranch = res.data?.data;
        if (newBranch) {
          // setLocationList((prev) => [...prev, newBranch]); //put on bottom when added
          setLocationList((prev) => [newBranch, ...prev]); //put on top when added
        }

      }else{
        if (!editingBranchId) throw new Error('Missing branch id');

        const res = await apiService.put(`/company/branches/${editingBranchId}`, payload);

        const updatedBranch = res.data?.data;
        if (updatedBranch) {
          setLocationList((prev) =>
          prev.map((b) => (b.id === editingBranchId ? updatedBranch : b)));
        }

        toast.success('Branch updated successfully');
      }


      setShowBranchDialog(false); // Close the dialog after success
      setEditingBranchId(null);

      //reset form
      setBranchFormData({
        location_code: '',
        name: '',
        address: '',
        postal_code: '',
        phone: '',
        fax: '',
        active: true,
      });

      // Reload table or fetch the latest list
      // const list = await reloadBranches();
      // setLocationList(Array.isArray(list) ? list : []);

    } catch (error: any) {
      toast.error(branchDialogMode === 'add' ? 'Failed to add Branch' : 'Fsailed to update Branch', {
        description: error?.response?.data?.message ?? 'Please try again.',
      });
    }    
  };

  const reloadBranches = async () => {
    const res = await apiService.get('/company/branches'); // or whatever your GET endpoint is
    return res.data?.data ?? res.data ?? []; // supports both {data:[]} and []
  };

  
  //EDITING ROW
  const handleEditBranch = (branch: any) => {
    setBranchFormData({
      location_code: branch.location_code ?? '',
      name: branch.name ?? '',
      address: branch.address ?? '',
      postal_code: branch.postal_code ?? '',
      phone: branch.phone ?? '',
      fax: branch.fax ?? '',
      active: !!branch.active,
    });

    setEditingBranchId(branch.id);
    setBranchDialogMode('edit');
    setShowBranchDialog(true);

  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1E88E5] rounded-xl flex items-center justify-center shadow-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="mb-1">Company Master</h1>
              <p className="text-muted-foreground">
                Manage company details and system configuration settings
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => window.location.reload()}
            >
              <X className="w-4 h-4" />
              Cancel
            </Button>
            <Button 
              className="gap-2 bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={handleSave}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Main Card */}
        <Card className="shadow-lg rounded-2xl border-0">
          <div className="p-8">
            {/* Status Toggle */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b">
              <div>
                <h3 className="text-sidebar-foreground mb-1">Company Status</h3>
                <p className="text-sm text-muted-foreground">
                  Enable or disable company operations
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {isActive ? 'Active' : 'Inactive'}
                </span>
                <Switch
                  checked={isActive}
                  onCheckedChange={setIsActive}
                  className="data-[state=checked]:bg-green-500"
                />
              </div>
            </div>

            {/* Two Column Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
              {/* Left Column - General Company Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sidebar-foreground mb-4 pb-2 border-b">
                    General Information
                  </h3>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyCode">Company Code *</Label>
                  <Input
                    id="companyCode"
                    value={formData.companyCode}
                    onChange={(e) => handleInputChange('companyCode', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyAddress">Company Address *</Label>
                  <Input
                    id="companyAddress"
                    value={formData.companyAddress}
                    onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange('postalCode', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url">Website URL</Label>
                  <Input
                    id="url"
                    type="url"
                    value={formData.url}
                    onChange={(e) => handleInputChange('url', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fax">Fax Number</Label>
                  <Input
                    id="fax"
                    value={formData.fax}
                    onChange={(e) => handleInputChange('fax', e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>

              {/* Right Column - System Configuration */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sidebar-foreground mb-4 pb-2 border-b">
                    System Configuration
                  </h3>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="uenNo">UEN No *</Label>
                  <Input
                    id="uenNo"
                    value={formData.uenNo}
                    onChange={(e) => handleInputChange('uenNo', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="licenseNo">License No *</Label>
                  <Input
                    id="licenseNo"
                    value={formData.licenseNo}
                    onChange={(e) => handleInputChange('licenseNo', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxPercentage">Tax Percentage (%) *</Label>
                  <Input
                    id="taxPercentage"
                    type="number"
                    step="0.01"
                    value={formData.taxPercentage}
                    onChange={(e) => handleInputChange('taxPercentage', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="massLimit">Mass Transaction Limit *</Label>
                  <Input
                    id="massLimit"
                    type="number"
                    value={formData.massLimit}
                    onChange={(e) => handleInputChange('massLimit', e.target.value)}
                    className="h-11"
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum number of mass transactions allowed
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="massPasswordAttempt">Mass Password Attempts *</Label>
                  <Input
                    id="massPasswordAttempt"
                    type="number"
                    value={formData.massPasswordAttempt}
                    onChange={(e) => handleInputChange('massPasswordAttempt', e.target.value)}
                    className="h-11"
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum failed login attempts before lockout
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passwordValidity">Password Validity (Days) *</Label>
                  <Input
                    id="passwordValidity"
                    type="number"
                    value={formData.passwordValidity}
                    onChange={(e) => handleInputChange('passwordValidity', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commissionNormal">Commission Normal (%) *</Label>
                  <Input
                    id="commissionNormal"
                    type="number"
                    step="0.01"
                    value={formData.commissionNormal}
                    onChange={(e) => handleInputChange('commissionNormal', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commissionExpress">Commission Express (%) *</Label>
                  <Input
                    id="commissionExpress"
                    type="number"
                    step="0.01"
                    value={formData.commissionExpress}
                    onChange={(e) => handleInputChange('commissionExpress', e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>
            </div>

            {/* Info Footer */}
            <div className="mt-8 pt-6 border-t">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Changes to company settings will affect all system operations. 
                  Please ensure all information is accurate before saving.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Save Confirmation Dialog */}
      <AlertDialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Save Company Settings</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to save these changes? This will update the company configuration 
              and may affect system operations.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmSave}
              className="bg-[#1E88E5] hover:bg-[#1976D2]"
            >
              Confirm & Save
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
