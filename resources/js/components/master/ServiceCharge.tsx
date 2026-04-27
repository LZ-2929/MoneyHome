import React, { useState, useEffect  } from 'react';

import { toast } from 'sonner';
import { apiService } from '@/services/api';
import serviceChargesService  from '@/services/serviceChargesService';
import { formatNumber, formatMoney, stripMoneyFormat } from '../../utils/numberUtils';

import { useGlobal } from '@/hooks/useGlobal';
import { getPermissionByModule } from '@/lib/utils'
import { PermissionView } from '@/components/PermissionView'

import { Button } from '../ui/button';
import { Edit, Save } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

interface DataItem {
  currency_id: number;
  code: string;
  name: string;
  normal : number | null;
  express: number | null;
  wallet: number | null;
  username?: string | null;
  updated_at: string | Date | null; // Assuming the updated_at is a string in ISO format (e.g., "2026-01-17T04:09:29.000000Z")
}

export function ServiceCharge() {
    
  const { state } = useGlobal();
  const userPermissions = getPermissionByModule(state?.user?.permissions, 'service_charge');

  const [serviceChargeData, setServiceChargeData] = useState<DataItem[]>([]);
  const [showCurrencyDialog, setShowCurrencyDialog] = useState(false);

  const [currencyFormData, setCurrencyFormData] = useState({
    currency_id: 0,
    code : '',    
    name: '',
    normal: 0,
    express: 0,
    wallet: 0,
  });


  const fetcServiceChargeData = async () => {
    try{
      const response = await apiService.get(`/service-charges/`);
      // const data = response.data?.category?.data || [];
      // setServiceChargeData(data);
      setServiceChargeData(response.data || []);

      }catch (error){
      console.error('Error fetching category data', error);
    }
  };

  //LOAD Service charges
  useEffect(() => { 
   fetcServiceChargeData();
  }, []); // Refetch when have changes

  //EDITING ROW
  const handleEditCurrency = (currency: any) => {
    
    setCurrencyFormData({
      currency_id : currency.currency_id ?? 0,
      code: currency.code ?? '',
      name : currency.name ?? '',
      normal : currency.normal ?? 0,
      express : currency.express ?? 0,
      wallet : currency.wallet ?? 0,
    });

    setShowCurrencyDialog(true);
    // setBranchFormData({
    //   location_code: branch.location_code ?? '',
    //   name: branch.name ?? '',
    //   address: branch.address ?? '',
    //   postal_code: branch.postal_code ?? '',
    //   phone: branch.phone ?? '',
    //   fax: branch.fax ?? '',
    //   active: !!branch.active,
    // });

    // setEditingBranchId(branch.id);
    // setBranchDialogMode('edit');
    // setShowBranchDialog(true);

  };

  const handleCurrencyInputChange = (field: string, value: any) => {
    setCurrencyFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveCurrency = async () => {

    try {

      const payload = {
        currency_id: currencyFormData.currency_id,
        normal: currencyFormData.normal,
        express: currencyFormData.express,
        wallet: currencyFormData.wallet,
      };

      const res = await serviceChargesService.update(currencyFormData.currency_id, payload);
      
      toast.success("Service charge updated");

      setShowCurrencyDialog(false);
      fetcServiceChargeData(); // refresh table

    } catch (error : any){
      console.log("Error in saving Service Charge");
    }

  };


  return (

    <div className="min-h-screen bg-background p-8">

      <div className="max-w-[1800px] mx-auto">

        {/* Header Section */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-1">Service Charge Setting</h1>
            <p className="text-muted-foreground">
              Manage Service Fee, if not set, will follow GLOBAL value in Company Settings
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

        <div className="overflow-x-auto">
          <table className="w-[600px] table-auto">
            <thead className="sticky top-0 bg-gradient-to-r from-[#0077B6] to-[#1E88E5] text-white z-10">

              <tr>
                <th className="px-4 py-3 text-left text-sm">Code</th>
                <th className="px-4 py-3 text-left text-sm">Currency</th>
                <th className="px-4 py-3 text-left text-sm">Normal</th>
                <th className="px-4 py-3 text-left text-sm">Express</th>
                <th className="px-4 py-3 text-left text-sm">Wallet</th>
                <th></th>
              </tr>

            </thead>

            <tbody>
              {serviceChargeData.map((row) => (
                <tr key={row.currency_id} className="border-b">

                  <td className="px-4 py-3 text-sm">{row.code}</td>
                  <td className="px-4 py-3 text-sm uppercase">{row.name}</td>
                  <td className="px-4 py-3 text-sm text-right">{row.normal ?? 0}</td>
                  <td className="px-4 py-3 text-sm text-right">{row.express ?? 0}</td>
                  <td className="px-4 py-3 text-sm text-right">{row.wallet ?? 0}</td>
                  <td>

                          <PermissionView permission="edit" permissions={userPermissions}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[#1E88E5] hover:text-[#1976D2] hover:bg-blue-50"
                            onClick={() => handleEditCurrency(row)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          </PermissionView>

                  </td>
                </tr>
              ))}              
            </tbody>
          </table>
        </div>

      </div>

      {/* EDit Confirmation Dialog */}
      <Dialog open={showCurrencyDialog} onOpenChange={setShowCurrencyDialog}>
        <DialogContent className="w-[400px]">
          <DialogHeader>
            <DialogTitle>
              Edit Service Charge
            </DialogTitle>
            <DialogDescription>              
            </DialogDescription>
          </DialogHeader>   

          <div className="space-y-4">

            <div className="space-y-2">
              <Label htmlFor="currencyCode">Currency Code</Label>
              <Input
                id="currencyCode"
                value={currencyFormData.code}
                onChange={(e) => handleCurrencyInputChange('code', e.target.value.toUpperCase())}
                className="h-11 uppercase text-right" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currencyName">Currency Name</Label>
              <Input
                id="currencyName"
                value={currencyFormData.name}
                onChange={(e) => handleCurrencyInputChange('name', e.target.value.toUpperCase())}
                className="h-11 uppercase text-right" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="normal">Normal</Label>
              <Input
                id="normal"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={formatMoney(currencyFormData.normal)}
                onChange={(e) => handleCurrencyInputChange('normal', stripMoneyFormat(e.target.value))}
                className="h-11 text-right" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="express">Express</Label>
              <Input
                id="express"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={formatMoney(currencyFormData.express)}
                onChange={(e) => handleCurrencyInputChange('express', stripMoneyFormat(e.target.value))}
                className="h-11 text-right" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet</Label>
              <Input
                id="wallet"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={formatMoney(currencyFormData.wallet)}
                onChange={(e) => handleCurrencyInputChange('wallet', stripMoneyFormat(e.target.value))}
                className="h-11 text-right" 
              />
            </div>

          </div>                 
          
          <DialogFooter>

            <Button
              variant="outline"
              onClick={() => setShowCurrencyDialog(false)}
            >
              Cancel
            </Button>
              
            <PermissionView permission="edit" permissions={userPermissions}>
            <Button
              className="bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={handleSaveCurrency}
            >
              Save
            </Button>
            </PermissionView>

          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}