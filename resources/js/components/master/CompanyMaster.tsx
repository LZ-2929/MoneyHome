import React, { useState, useEffect  } from 'react';
import { usePage } from '@inertiajs/react';
import { apiService } from '@/services/api';

import { Building2, Save, X, Plus, Pencil } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';

import { toast } from 'sonner';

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';


export function CompanyMaster() {

  const [isActive, setIsActive] = useState(true);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showBranchDialog, setShowBranchDialog] = useState(false);
  const [branchDialogMode, setBranchDialogMode] = useState<'add' | 'edit'>('add');
  const [selectedBranchId, setSelectedBranchId] = useState<number | null>(null);

  /* this is for Company Profile */
  const { company, settings } = usePage().props as any;

  const [formData, setFormData] = useState({
    companyCode: '',
    companyName: '',
    companyAddress: '',
    companyAddress2: '',
    postalCode: '',
    country: '',
    email: '',
    url: '',
    businessRegNumber: '',
    uenNo: '',
    licenseNo: '',
    taxPercentage: '',
    massLimit: '',
    maxPasswordAttempt: '',
    passwordValidity: '',
    commissionNormal: '',
    commissionExpress: '',
  });


  useEffect(() => {
    if (!company) return;

    setFormData({
      companyCode: company.company_code ?? '',
      companyName: company.company_name ?? '',
      companyAddress: company.address ?? '',
      companyAddress2: company.address2 ?? '',
      postalCode: company.postal_code ?? '',
      country: company.country ?? '',
      email: company.email ?? '',
      url: company.url ?? '',
      businessRegNumber: company.business_reg_no ?? '',
      uenNo: company.bussiness_reg_no ?? '',
      licenseNo: company.license_no ?? '',

      taxPercentage: settings?.TAX_PERCENT ?? '0',
      massLimit: settings?.MASS_TRANS_LIMIT ?? '0',
      maxPasswordAttempt: settings?.MAX_PASSWORD_ATTEMPT ?? '0',
      passwordValidity: settings?.PASSWORD_VALIDITY ?? '0',
      commissionNormal: settings?.COMMISSION_NORMAL ?? '0',
      commissionExpress: settings?.COMMISSION_EXPRESS ?? '0',
    });
  }, [company, settings]);


  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setShowSaveDialog(true);
  };

  const confirmSave = async () => {
    // Save logic here
    try {
      // Send the data to the backend (PUT request)
      await apiService.post('/saveCompanySetting', formData);

      toast.success('Company Settings updated', {
        description: 'All changes have been saved successfully.',
      });

    } catch (error) {
      console.error('Failed to save changes', error);
      
      toast.error('Failed to save changes', {
        description: error?.response?.data?.message ?? 'Please try again.',
      });
    }

    setShowSaveDialog(false);
  };

<<<<<<< HEAD
=======


  // const [formData, setFormData] = useState({
  //   companyCode: 'HAR',
  //   companyName: 'Haratan Servicing Pte Ltd',
  //   companyAddress: '100 Orchard Rd #01-358',
  //   companyAddress2: 'City Plaza',
  //   postalCode: '123465',
  //   country : 'Singapore',
  //   email: 'info@haratan.com.sg',
  //   url: 'www.haratan.com.sg',
  //   phone: '67480024',
  //   fax: '',
  //   businessRegNumber: '200613187B',
  //   uenNo: '200613187B',
  //   licenseNo: 'PS20201001A',
  //   taxPercentage: '0.00',
  //   massLimit: '6000.00',
  //   massPasswordAttempt: '24',
  //   passwordValidity: '24',
  //   commissionNormal: '0.50',
  //   commissionExpress: '10.00',
  // });


>>>>>>> 6822280df55e35cc96457db22129d094995af416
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
<<<<<<< HEAD
=======

>>>>>>> 6822280df55e35cc96457db22129d094995af416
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
<<<<<<< HEAD

=======
  // const [branches, setBranches] = useState([
  //   {
  //     id: 1,
  //     code: 'SG-MAIN',
  //     name: 'Paya Lebar',
  //     address: '100 Orchard Road',
  //     address2: 'City Plaza',
  //     postalCode: '238840',
  //     phoneNumber: '+65 6748 0024',
  //     faxNumber: '',
  //   },
  // ]);

  // const [branchFormData, setBranchFormData] = useState({
  //   code: '',
  //   name: '',
  //   address: '',
  //   postalCode: '',
  //   phoneNumber: '',
  //   faxNumber: '',
  // });



  // const handleBranchInputChange = (field: string, value: string) => {
  //   setBranchFormData(prev => ({ ...prev, [field]: value }));
  // };




  // const handleAddBranch = () => {
  //   setBranchDialogMode('add');
  //   setBranchFormData({
  //     code: '',
  //     name: '',
  //     address: '',
  //     postalCode: '',
  //     phoneNumber: '',
  //     faxNumber: '',
  //   });
  //   setShowBranchDialog(true);
  // };

  // const handleEditBranch = (branchId: number) => {
  //   const branch = branches.find(b => b.id === branchId);
  //   if (branch) {
  //     setBranchDialogMode('edit');
  //     setSelectedBranchId(branchId);
  //     setBranchFormData({
  //       code: branch.code,
  //       name: branch.name,
  //       address: branch.address,
  //       postalCode: branch.postalCode,
  //       phoneNumber: branch.phoneNumber,
  //       faxNumber: branch.faxNumber,
  //     });
  //     setShowBranchDialog(true);
  //   }
  // };

  // const handleSaveBranch = () => {
  //   if (branchDialogMode === 'add') {
  //     const newBranch = {
  //       id: branches.length + 1,
  //       ...branchFormData,
  //     };
  //     setBranches([...branches, newBranch]);
  //   } else if (branchDialogMode === 'edit' && selectedBranchId) {
  //     setBranches(branches.map(branch =>
  //       branch.id === selectedBranchId
  //         ? { ...branch, ...branchFormData }
  //         : branch
  //     ));
  //   }
  //   setShowBranchDialog(false);
  //   setSelectedBranchId(null);
  // };
  
>>>>>>> 6822280df55e35cc96457db22129d094995af416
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
              <h1 className="mb-1">Company Settings</h1>
              <p className="text-muted-foreground">
                Manage company details and system configuration settings
              </p>
            </div>
          </div>
          <Button 
            className="gap-2 bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
            onClick={handleSave}
          >
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>

        {/* Main Card */}
        <Card className="shadow-lg rounded-2xl border-0">
          <div className="p-8">
            {/* Company Profile and System Configuration Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              {/* Company Profile Section */}
              <div>
                <h3 className="text-lg font-semibold text-sidebar-foreground mb-6">
                  Company Profile
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="companyAddress">Company Address</Label>
                    <Input
                      id="companyAddress"
                      value={formData.companyAddress}
                      onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="companyAddress2">Company Address 2</Label>
                    <Input
                      id="companyAddres2"
                      value={formData.companyAddress2}
                      onChange={(e) => handleInputChange('companyAddress2', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      value={formData.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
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
                    <Label htmlFor="businessRegNumber">Business Register Number/ UEN No.</Label>
                    <Input
                      id="businessRegNumber"
                      value={formData.businessRegNumber}
                      onChange={(e) => handleInputChange('businessRegNumber', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseNo">License No.</Label>
                    <Input
                      id="licenseNo"
                      value={formData.licenseNo}
                      onChange={(e) => handleInputChange('licenseNo', e.target.value)}
                      className="h-11"
                    />
                  </div>

                </div>
              </div>

              {/* System Configuration Section */}
              <div>
                <h3 className="text-lg font-semibold text-sidebar-foreground mb-6">
                  System Configuration
                </h3>
                <div className="space-y-4">

                  <div className="space-y-2">
                    <Label htmlFor="taxPercentage">Tax Percentage</Label>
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
                    <Label htmlFor="massLimit">Mass Transaction Limit</Label>
                    <Input
                      id="massLimit"
                      type="number"
                      value={formData.massLimit}
                      onChange={(e) => handleInputChange('massLimit', e.target.value)}
                      className="h-11"
                    />
                  </div>


                  <div className="space-y-2">
                    <Label htmlFor="maxPasswordAttempt">Max Password Attempt</Label>
                    <Input
                      id="maxPasswordAttempt"
                      type="number"
                      value={formData.maxPasswordAttempt}
                      onChange={(e) => handleInputChange('maxPasswordAttempt', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passwordValidity">Password Validity</Label>
                    <Input
                      id="passwordValidity"
                      type="number"
                      value={formData.passwordValidity}
                      onChange={(e) => handleInputChange('passwordValidity', e.target.value)}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="commissionNormal">Commision Normal</Label>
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
                    <Label htmlFor="commissionExpress">Commision Express</Label>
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
            </div>

            {/* Branches Section */}
            <div className="border-t pt-8 mt-4 p-4" >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-sidebar-foreground">
                  Branches
                </h3>
                <Button
                  size="sm"
                  onClick={handleAddBranch}
                  className="gap-2 bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>

              {/* Branches Table */}
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Code
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Name
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Address
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Postal Code
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Phone Number
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Fax Number
                      </th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-sidebar-foreground">
                        Status
                      </th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {locationList.length === 0 ? (

                      <tr>
                        <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                          No branches found!
                        </td>
                      </tr>
                      ) : (
                    
                      locationList.map((branch) => (
                      <tr key={branch.id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <span className="text-sm text-sidebar-foreground">{branch.location_code}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-sidebar-foreground">{branch.name}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-muted-foreground">{branch.address || '-'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-muted-foreground">{branch.postal_code || '-'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-muted-foreground">{branch.phoneNumber || '-'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-muted-foreground">{branch.faxNumber || '-'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={branch.active ? 'default' : 'secondary'}
                            className={branch.active ? 'bg-green-600' : ''}
                          >
                            {branch.active ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>

                        <td className="px-4 py-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[#1E88E5] hover:text-[#1976D2] hover:bg-blue-50"
                            onClick={() => handleEditBranch(branch)}
                          >
                            <Pencil className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                        </td>
                      </tr>
                      )
                    ))}
                  </tbody>
                </table>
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

      {/* Branch Dialog */}
      <Dialog open={showBranchDialog} onOpenChange={setShowBranchDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {branchDialogMode === 'add' ? 'Add Branch' : 'Edit Branch'}
            </DialogTitle>
            <DialogDescription>
              {branchDialogMode === 'add' ? 'Add a new branch' : 'Edit the selected branch'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="branchCode">Branch Code</Label>
              <Input
                id="branchCode"
                value={branchFormData.location_code}
                onChange={(e) => handleBranchInputChange('location_code', e.target.value.toUpperCase())}
                className="h-11 uppercase" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchName">Branch Name</Label>
              <Input
                id="branchName"
                value={branchFormData.name}
                onChange={(e) => handleBranchInputChange('name', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchAddress">Branch Address</Label>
              <Input
                id="branchAddress"
                value={branchFormData.address}
                onChange={(e) => handleBranchInputChange('address', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchPostalCode">Postal Code</Label>
              <Input
                id="branchPostalCode"
                value={branchFormData.postal_code}
                onChange={(e) => handleBranchInputChange('postal_code', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchPhoneNumber">Phone Number</Label>
              <Input
                id="branchPhoneNumber"
                value={branchFormData.phone}
                onChange={(e) => handleBranchInputChange('phone', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchFaxNumber">Fax Number</Label>
              <Input
                id="branchFaxNumber"
                value={branchFormData.fax}
                onChange={(e) => handleBranchInputChange('fax', e.target.value)}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchStatus">Status</Label>
              <select
                id="branchStatus"
                value={branchFormData.active ? '1' : '0'}
                onChange={(e) => handleBranchInputChange('active', e.target.value === "1")}
                className="flex h-10 w-full rounded-md border border-input bg-input-background bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-1"
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>

          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowBranchDialog(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={handleSaveBranch}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
