// Shared detail view  for all System Master Data types
import React, { useState, useEffect } from 'react';

import { 
  ChevronLeft, 
  ChevronRight,
  Pencil,
  Users, 
  Shield, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  FileText,
  Save,
  X,
  Phone,
} from 'lucide-react';

import { formatDateFull } from '../../utils/dateUtils';

import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';


import { toast } from 'sonner';
import { Separator } from './ui/separator';

import { apiService } from '@/services/api';
import type { MasterDataCard } from './masterDataConfig';

import { useGlobal } from '@/hooks/useGlobal';
import { getPermissionByModule } from '@/lib/utils'
import { PermissionView } from '@/components/PermissionView'


interface MasterDataCard  {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  route: string;
}

interface CategoryItem {
  id: number;
  code: string;
  name: string;
  description: string | null; // It can be null or a string
  active: boolean;
  is_true: boolean,
  updated_at: string; // Assuming the updated_at is a string in ISO format (e.g., "2026-01-17T04:09:29.000000Z")
}

type Props = {
  master: MasterDataCard;
  onBack: () => void;
};

export function MasterDataDetail({ master, onBack }: Props) {
  const [categoryData, setCategoryData] = useState<CategoryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>(''); // State for search functionality

  const [currentPage, setCurrentPage] = useState(1); 
  const [itemsPerPage, setItemsPerPage] = useState(50);

  const [totalRecords, setTotalRecords] = useState(0); // Total number of records in the database
  const [totalPages, setTotalPages] = useState(1); // Total number of pages based on records and items per page

  const [dialogStatus, setDialogStatus] = useState(false);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');

  const [categoryCountry, setCategoryCountry] = useState<any[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | number>('');

  const [itemId, setEditingItemId] = useState<number | null>(null);
  const [itemDeleteId, setDeletingItemId] = useState<number | null>(null);

  const [dialogDeleteStatus, setDeleteDialogStatus] = useState(false);

  const { state } = useGlobal();
  const userPermissions = getPermissionByModule(state?.user?.permissions, 'system_master_data');

  const Icon = master.icon;

    // Fetch the data based on category (like COUNTRY, CURRENCY, etc.)
    const fetchCategoryData = async () => {
      setIsLoading(true);
      try {
        // const response = await apiService.get(`/categories/${master.id}`, {
        const response = await apiService.get(`/categories/`, {
          params: {
            category: master.id, // Category filter
            currentPage, // Page number
            itemsPerPage, // Number of items per page
            search: search.trim(),
          },
        });

        const data = response.data?.category?.data || [];
        const totalRecords = response.data?.category?.total || 0;
        const totalPages = response.data?.category?.last_page || 1;

        setCategoryData(data);
        setTotalRecords(totalRecords);
        setTotalPages(totalPages);

      } catch (error) {
        console.error('Error fetching category data', error);
      } finally {
        setIsLoading(false);
      }
    };

  useEffect(() => {
   
   fetchCategoryData();

  }, [master, currentPage, itemsPerPage, search]); // Refetch when have changes


  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await apiService.get(`/categories/`, {
          params: {
            category: "COUNTRY", // Category filter
            currentPage : 1, // Page number
            itemsPerPage : 500, // Number of items per page
          },
        });      

        const data = response.data?.category?.data || [];
        setCategoryCountry(data);
        // console.log('Fetched Countries:', data);
      } catch (error) {
        console.error('Error fetching countries', error);
      }
    };

    fetchCountries();
  },  []);


  // Handling the search input changes
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value); // Update the search term
    setCurrentPage(1);
  };


  // Filtering data based on search input
  // const filteredCategoryData = categoryData?.filter((category: CategoryItem) =>
  //   category.code.toLowerCase().includes(search.toLowerCase()) ||
  //   category.name.toLowerCase().includes(search.toLowerCase()) ||
  //   (category.description && category.description.toLowerCase().includes(search.toLowerCase())) || 
  //   (category.description === null || category.description === undefined) // Handle null or undefined description
  // ) || []; // Default to empty array if categoryData is undefined
  const q = search.trim().toLowerCase();

  const filteredCategoryData = q === ''
    ? categoryData
    : categoryData.filter((c: CategoryItem) => {
        const code = (c.code ?? '').toLowerCase();
        const name = (c.name ?? '').toLowerCase();
        const desc = (c.description ?? '').toLowerCase();

        return code.includes(q) || name.includes(q) || desc.includes(q);
      });
      

  // Pagination here guys
  const startIndex = (currentPage - 1) * itemsPerPage;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(event.target.value));
    setCurrentPage(1); // Reset to first page when itemsPerPage changes
  };

  // Get visible pages for pagination controls
  const getVisiblePages = () => {
    const range = 3; // Show up to 3 page numbers before and after the current page
    const start = Math.max(currentPage - range, 1);
    const end = Math.min(currentPage + range, totalPages);
    
    let visiblePages = [];
    for (let i = start; i <= end; i++) {
      visiblePages.push(i);
    }
    
    if (start > 1) {
      visiblePages = [1, '...', ...visiblePages];
    }
    
    if (end < totalPages) {
      visiblePages = [...visiblePages, '...', totalPages];
    }

    return visiblePages;
  };

  const handleAddItem = () => {
    setFormData({
      code: '',
      name: '',
      description: '',
      country_id : '',
      active: false,
      is_true: false,
    });
    setEditingItemId(null);
    setDialogMode('add'); 
    setDialogStatus(true); 
  };

  const handleEditItem = (category : any) => {
    setFormData({
      code: category.code ?? '',
      name: category.name ?? '',
      description: category.description ?? '',
      country_id : category.country_id ?? '',
      active: category.active,
      is_true: category.is_true,
    });

    setEditingItemId(category.id);
    setDialogMode('edit');
    setDialogStatus(true);

  };

  const handleDeleteItem = (category : any) => {

    setDeletingItemId(category);
    setDeleteDialogStatus(true);

  };

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    country_id : '',
    active: false,
    is_true: false,
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };


  const handleCountryChange = (value: string | number) => {
    setSelectedCountry(value); // Set selected country
  };

  const handleSaveItem = async () => {
    try{

      const payload = {
        category: master.id,
        code: formData.code.toUpperCase(),
        name: formData.name,
        description:
          dialogMode === 'add' && master.id === 'CURRENCY'
            ? '0'
            : formData.description,
        country_id: formData.country_id,
        active: formData.active,
        is_true: formData.is_true,
      };

      if (dialogMode === 'add') {
        const res = await apiService.post('/categories', payload);
        toast.success('Item added successfully');
      }else{
        const res = await apiService.put(`/categories/${itemId}`, payload);        
        toast.success('Item updated successfully');
      }

      setDialogStatus(false);
      //reload Table again
      fetchCategoryData();
    } catch (error: any) {
      toast.error(dialogMode === 'add' ? 'Failed to add ' + master.id : 'Failed to update ' + master.id, {
        description: error?.response?.data?.message ?? 'Please try again.',
      });      
    }
  };

  const confirmDeleteItem = async() => {
    if (itemDeleteId){

      try{
        const deleted = await apiService.delete(`/categories/${itemDeleteId.id}`);
        toast.success(`Item "${itemDeleteId.name}" deleted successfully`);
        setDeleteDialogStatus(false);
        setDeletingItemId(null);

        //reload Table again
        fetchCategoryData();        
      }catch(e){
        const message = e?.response?.data?.message || e?.message || 'Failed to delete item';
        toast.error(message);        
      }finally{
        setDeleteDialogStatus(false);
      }
    }
  }

  return (

    <div className="space-y-4">
      {/* Top Bar */}

      <button
        type="button"
        className="h-9 px-3 rounded-md border border-border hover:bg-muted flex items-center gap-2"
        onClick={onBack}
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </button>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">

          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sidebar-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-sidebar-primary" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">{master.title}</h2>
            <p className="text-sm text-muted-foreground">
              {master.description}
            </p>
          </div>
        </div>

        <div className="flex gap-2">

        </div>
      </div>

      {/* Shared UI Area (Form + Table) */}
      <Card className="shadow-sm">

        <div className="p-4 border-b">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by code, name or description..."
                value={search}
                onChange={handleSearchChange}
                className="pl-10"
              />
            </div>
            <PermissionView permission="create" permissions={userPermissions}>
            <Button  className="bg-primary hover:bg-primary-600 gap-2"
              onClick={handleAddItem}>
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
            </PermissionView>
          </div>
        </div>

        {/* Table for Category Data */}
        <div className="overflow-x-auto">

          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto w-full">
                <thead className="sticky top-0 bg-gradient-to-r from-[#0077B6] to-[#1E88E5] text-white z-10">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Code</th>
                    <th className="px-4 py-3 text-left text-sm">{ master.id === "SWIFT" ? "Bank" : "Name"}</th>
                    {(master.id !== "CURRENCY") && (
                    <th className="px-4 py-3 text-left text-sm">{ master.id === "SWIFT" ? "Branch" : "Description"}</th>
                    )}
                    <th className="px-4 py-3 text-left text-sm">Status</th>

                    {(master.id === "SWIFT" || master.id === "PURPOSE") && (
                      <th className="px-4 py-3 text-left text-sm">{ master.id === "SWIFT" ? "is IFSC" : "is Web Allowed"}</th>
                    )}

                    <th className="px-4 py-3 text-left text-sm">Last Update</th>
                    <th className="px-4 py-3 text-left text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredCategoryData.map((categoryItem: CategoryItem) => (
                    <tr key={categoryItem.id}>
                      <td className="px-4 py-2">{categoryItem.code}</td>
                      <td className="px-4 py-2">{categoryItem.name}</td>
                      {(master.id !== "CURRENCY") && (
                      <td className="px-4 py-2">{categoryItem.description}</td>
                      )}
                      <td className="px-4 py-2">
                          {categoryItem.active ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}
                      </td>
                      
                      {(master.id === "SWIFT" || master.id === "PURPOSE") && (
                        <td className="px-4 py-2">
                          {categoryItem.is_true ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}                          
                        </td>
                      )}
                                            
                      <td className="px-4 py-2">{formatDateFull(categoryItem.updated_at)}</td>
                      <td className="px-4 py-2">
                        {/* Actions */}
                            <PermissionView permission="edit" permissions={userPermissions}>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditItem(categoryItem)}
                              className="text-[#1E88E5] hover:text-[#1976D2] hover:bg-blue-50"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            </PermissionView>

                            <PermissionView permission="delete" permissions={userPermissions}>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteItem(categoryItem)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"

                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            </PermissionView>                          
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t text-sm text-muted-foreground flex justify-between">
          {(() => {
            const from = totalRecords === 0 ? 0 : startIndex + 1;
            const to = totalRecords === 0
              ? 0
              : Math.min(startIndex + categoryData.length, totalRecords);

            return (
              <div>
                Showing {from} to {to} of {totalRecords} records
              </div>
            );
          })()}

          <div className="flex justify-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-button"
            >
              <ChevronLeft size={18} />
            </button>

            {getVisiblePages().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && handlePageChange(page)}
                disabled={typeof page === 'string'}
                className={`pagination-button pagination-number ${typeof page === 'number' && currentPage === page ? 'active' : ''}`} // Add px-4 for more padding and active class for current page
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="pagination-button"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          
          {/* Items per page dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="itemsPerPage" className="text-sm text-muted-foreground">Items per page:</label>
            <select
              id="itemsPerPage"
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="p-2 text-sm bg-gray-100"
            >
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
            </select>
          </div>
        </div>


        {/* Add/Edit Dialog */}
        <Dialog open={dialogStatus} onOpenChange={setDialogStatus}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {dialogMode === 'add' ? 'Add New' : 'Edit'} {master.id}
              </DialogTitle> 
            </DialogHeader>

            <div className="space-y-4">

                <div className="space-y-2">
                  <Label htmlFor="itemCode">Code <span className="text-red-500">*</span></Label>
                  <Input
                    id="itemCode"
                    value={formData.code}
                    onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                    className="h-11 uppercase" 
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="itemName">{master.id === "SWIFT" ? "Bank" : "Name"} <span className="text-red-500">*</span></Label>
                  <Input
                    id="itemName"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="h-11" 
                  />
                </div>

                <div className="space-y-2" 
                  style={{ display: master.id !== "CURRENCY" ? "block" : "none" }}>
                  <Label htmlFor="itemDescription">
                    {master.id === "SWIFT" ? "Branch" : "Description"} <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="itemDescription"
                    value={formData.description} 
                    onChange={(e) => handleInputChange('description', e.target.value)} 
                    className="h-24 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>


                <div className="space-y-2"
                  style={{ display: master.id === "SWIFT" ? "block" : "none" }}>
                  <Label htmlFor="itemCountry">Country <span className="text-red-500">*</span></Label> 
                  <Select value={selectedCountry} onValueChange={handleCountryChange}
                    className="h-11 p-2 px-3 rounded-md">
                    <SelectTrigger>
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={null}>- Select Country -</SelectItem>
                      {categoryCountry.map((country) => (
                        <SelectItem key={country.id} value={country.id}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>   
                </div>


                <div className="flex items-center gap-2"
                  style={{ display: master.id === "SWIFT" || master.id === "PURPOSE" ? "flex" : "none" }}> 
                  <Switch
                    id="itemCondition"
                    checked={formData.is_true}
                    onCheckedChange={(checked : boolean) => handleInputChange( 'is_true', checked )}
                  />
                  <Label htmlFor="itemCondition"> { master.id === "SWIFT" ? "is_IFSC:": "isWebAllowed:" } {(formData.is_true ? "Active" : "Inactive")}
                  </Label>
                </div>


                <div className="flex items-center gap-2"> 
                  <Switch
                    id="itemStatus"
                    checked={formData.active}
                    onCheckedChange={(checked : boolean) => handleInputChange( 'active', checked )}
                  />
                  <Label htmlFor="itemStatus"> {(formData.active ? "Status: Active" : "Status: Inactive")}</Label>
                </div>

            </div>
            
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogStatus(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveItem}
                className="bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"> 
                Save            
              </Button>         
            </DialogFooter>

          </DialogContent>
        </Dialog>
        

        {/* Delete Dialog */}
        <AlertDialog open={dialogDeleteStatus} onOpenChange={setDeleteDialogStatus}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Item</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete item "{itemDeleteId?.name}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteItem} className="bg-red-600 hover:bg-red-700">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </Card>
    </div>

  );
}
