import React, { useState } from 'react';
import { Shield, Plus, Edit, Trash2, Save, X, Search, Users } from 'lucide-react';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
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
import { toast } from 'sonner';

interface Permission {
  module: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete?: boolean;
}

interface UserGroup {
  id: number;
  groupName: string;
  description: string;
  permissions: Permission[];
  userCount: number;
  isActive: boolean;
  createdBy: string;
  createdDate: string;
  modifiedBy?: string;
  modifiedDate?: string;
}

const defaultModules = [
  { name: 'Dashboard', hasDelete: false },
  { name: 'Remittance', hasDelete: true },
  { name: 'Buy/Sell', hasDelete: true },
  { name: 'Customer List', hasDelete: true },
  { name: 'Transaction Listing', hasDelete: false },
  { name: 'Currency Master', hasDelete: true },
  { name: 'Daily Currency Rate', hasDelete: true },
  { name: 'Agent Daily Rates', hasDelete: true },
  { name: 'Company Master', hasDelete: false },
  { name: 'Country Master', hasDelete: true },
  { name: 'Bank Master', hasDelete: true },
  { name: 'Commission Master', hasDelete: true },
  { name: 'Compliance Reports', hasDelete: false },
  { name: 'Profit Reports', hasDelete: false },
  { name: 'User Management', hasDelete: true },
  { name: 'Document Upload', hasDelete: true },
];

export function UserGroup() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingGroup, setEditingGroup] = useState<UserGroup | null>(null);
  const [deletingGroup, setDeletingGroup] = useState<UserGroup | null>(null);
  const [formData, setFormData] = useState({
    groupName: '',
    description: '',
    permissions: defaultModules.map(module => ({
      module: module.name,
      view: false,
      create: false,
      edit: false,
      delete: module.hasDelete ? false : undefined,
    })),
  });

  const [userGroups, setUserGroups] = useState<UserGroup[]>([
    {
      id: 1,
      groupName: 'Administrator',
      description: 'Full system access with all permissions',
      permissions: defaultModules.map(module => ({
        module: module.name,
        view: true,
        create: true,
        edit: true,
        delete: module.hasDelete ? true : undefined,
      })),
      userCount: 3,
      isActive: true,
      createdBy: 'System',
      createdDate: '2024-01-15',
    },
    {
      id: 2,
      groupName: 'Manager',
      description: 'Management level access with limited administrative rights',
      permissions: defaultModules.map(module => ({
        module: module.name,
        view: true,
        create: module.name !== 'User Management',
        edit: module.name !== 'User Management',
        delete: module.hasDelete && module.name !== 'User Management' ? true : undefined,
      })),
      userCount: 8,
      isActive: true,
      createdBy: 'Admin',
      createdDate: '2024-02-10',
    },
    {
      id: 3,
      groupName: 'Operator',
      description: 'Standard operational access for daily transactions',
      permissions: defaultModules.map(module => ({
        module: module.name,
        view: !module.name.includes('Master') && !module.name.includes('User Management'),
        create: module.name === 'Remittance' || module.name === 'Buy/Sell',
        edit: module.name === 'Remittance' || module.name === 'Buy/Sell',
        delete: false,
      })),
      userCount: 15,
      isActive: true,
      createdBy: 'Admin',
      createdDate: '2024-02-15',
    },
    {
      id: 4,
      groupName: 'Viewer',
      description: 'Read-only access to reports and data',
      permissions: defaultModules.map(module => ({
        module: module.name,
        view: !module.name.includes('User Management'),
        create: false,
        edit: false,
        delete: false,
      })),
      userCount: 5,
      isActive: true,
      createdBy: 'Admin',
      createdDate: '2024-03-01',
    },
  ]);

  const handleAddGroup = () => {
    setEditingGroup(null);
    setFormData({
      groupName: '',
      description: '',
      permissions: defaultModules.map(module => ({
        module: module.name,
        view: false,
        create: false,
        edit: false,
        delete: module.hasDelete ? false : undefined,
      })),
    });
    setShowDialog(true);
  };

  const handleEditGroup = (group: UserGroup) => {
    setEditingGroup(group);
    setFormData({
      groupName: group.groupName,
      description: group.description,
      permissions: group.permissions,
    });
    setShowDialog(true);
  };

  const handleDeleteGroup = (group: UserGroup) => {
    setDeletingGroup(group);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (deletingGroup) {
      setUserGroups(prev => prev.filter(g => g.id !== deletingGroup.id));
      toast.success(`User group "${deletingGroup.groupName}" deleted successfully`);
      setShowDeleteDialog(false);
      setDeletingGroup(null);
    }
  };

  const handleSaveGroup = () => {
    if (!formData.groupName.trim()) {
      toast.error('Please enter a group name');
      return;
    }

    if (editingGroup) {
      // Update existing group
      setUserGroups(prev =>
        prev.map(g =>
          g.id === editingGroup.id
            ? {
                ...g,
                groupName: formData.groupName,
                description: formData.description,
                permissions: formData.permissions,
                modifiedBy: 'Current User',
                modifiedDate: new Date().toISOString().split('T')[0],
              }
            : g
        )
      );
      toast.success(`User group "${formData.groupName}" updated successfully`);
    } else {
      // Add new group
      const newGroup: UserGroup = {
        id: Math.max(...userGroups.map(g => g.id)) + 1,
        groupName: formData.groupName,
        description: formData.description,
        permissions: formData.permissions,
        userCount: 0,
        isActive: true,
        createdBy: 'Current User',
        createdDate: new Date().toISOString().split('T')[0],
      };
      setUserGroups(prev => [...prev, newGroup]);
      toast.success(`User group "${formData.groupName}" created successfully`);
    }

    setShowDialog(false);
    setEditingGroup(null);
  };

  const handlePermissionChange = (moduleIndex: number, permissionType: 'view' | 'create' | 'edit' | 'delete', value: boolean) => {
    setFormData(prev => {
      const newPermissions = [...prev.permissions];
      newPermissions[moduleIndex] = {
        ...newPermissions[moduleIndex],
        [permissionType]: value,
      };

      // Auto-enable view if create or edit is enabled
      if ((permissionType === 'create' || permissionType === 'edit') && value) {
        newPermissions[moduleIndex].view = true;
      }

      // Auto-disable create, edit, delete if view is disabled
      if (permissionType === 'view' && !value) {
        newPermissions[moduleIndex].create = false;
        newPermissions[moduleIndex].edit = false;
        if (newPermissions[moduleIndex].delete !== undefined) {
          newPermissions[moduleIndex].delete = false;
        }
      }

      return { ...prev, permissions: newPermissions };
    });
  };

  const selectAllPermissions = (permissionType: 'view' | 'create' | 'edit' | 'delete') => {
    setFormData(prev => {
      const newPermissions = prev.permissions.map(p => {
        if (permissionType === 'delete' && p.delete === undefined) {
          return p;
        }
        return { ...p, [permissionType]: true, view: true };
      });
      return { ...prev, permissions: newPermissions };
    });
  };

  const deselectAllPermissions = (permissionType: 'view' | 'create' | 'edit' | 'delete') => {
    setFormData(prev => {
      const newPermissions = prev.permissions.map(p => {
        if (permissionType === 'view') {
          return { 
            ...p, 
            view: false, 
            create: false, 
            edit: false, 
            delete: p.delete !== undefined ? false : undefined 
          };
        }
        if (permissionType === 'delete' && p.delete === undefined) {
          return p;
        }
        return { ...p, [permissionType]: false };
      });
      return { ...prev, permissions: newPermissions };
    });
  };

  const filteredGroups = userGroups.filter(group =>
    group.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPermissionSummary = (permissions: Permission[]) => {
    const viewCount = permissions.filter(p => p.view).length;
    const createCount = permissions.filter(p => p.create).length;
    const editCount = permissions.filter(p => p.edit).length;
    return `${viewCount}V / ${createCount}C / ${editCount}E`;
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1E88E5] rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="mb-1">User Group Management</h1>
              <p className="text-muted-foreground">
                Manage user groups and role-based access permissions
              </p>
            </div>
          </div>
          <Button
            onClick={handleAddGroup}
            className="gap-2 bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add User Group
          </Button>
        </div>

        {/* Search and Filter */}
        <Card className="shadow-lg rounded-2xl border-0 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search user groups..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Badge variant="outline" className="h-10 px-4">
                Total Groups: {userGroups.length}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* User Groups Table */}
        <Card className="shadow-lg rounded-2xl border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">User Groups</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Group Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Users</TableHead>
                    <TableHead>Created By</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredGroups.length > 0 ? (
                    filteredGroups.map((group) => (
                      <TableRow key={group.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{group.groupName}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <span className="text-sm text-muted-foreground">
                            {group.description}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono text-xs">
                            {getPermissionSummary(group.permissions)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            <span>{group.userCount}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {group.createdBy}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {group.createdDate}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={group.isActive ? 'default' : 'secondary'}
                            className={group.isActive ? 'bg-green-600' : ''}
                          >
                            {group.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditGroup(group)}
                              className="h-8 gap-1"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </Button>
                            {group.groupName !== 'Administrator' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteGroup(group)}
                                className="h-8 gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center h-32 text-muted-foreground">
                        No user groups found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingGroup ? 'Edit User Group' : 'Add New User Group'}
              </DialogTitle>
              <DialogDescription>
                Define group details and assign module permissions
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="groupName">
                    Group Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="groupName"
                    value={formData.groupName}
                    onChange={(e) => setFormData({ ...formData, groupName: e.target.value })}
                    placeholder="e.g., Manager, Operator"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of the group"
                  />
                </div>
              </div>

              {/* Permissions Table */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label>Module Permissions</Label>
                  <div className="text-xs text-muted-foreground">
                    V = View, C = Create, E = Edit, D = Delete
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-[40%]">Module</TableHead>
                        <TableHead className="text-center w-[15%]">
                          <div className="flex flex-col items-center gap-1">
                            <span>View</span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => selectAllPermissions('view')}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                All
                              </button>
                              <span className="text-xs text-muted-foreground">|</span>
                              <button
                                type="button"
                                onClick={() => deselectAllPermissions('view')}
                                className="text-xs text-red-600 hover:underline"
                              >
                                None
                              </button>
                            </div>
                          </div>
                        </TableHead>
                        <TableHead className="text-center w-[15%]">
                          <div className="flex flex-col items-center gap-1">
                            <span>Create</span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => selectAllPermissions('create')}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                All
                              </button>
                              <span className="text-xs text-muted-foreground">|</span>
                              <button
                                type="button"
                                onClick={() => deselectAllPermissions('create')}
                                className="text-xs text-red-600 hover:underline"
                              >
                                None
                              </button>
                            </div>
                          </div>
                        </TableHead>
                        <TableHead className="text-center w-[15%]">
                          <div className="flex flex-col items-center gap-1">
                            <span>Edit</span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => selectAllPermissions('edit')}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                All
                              </button>
                              <span className="text-xs text-muted-foreground">|</span>
                              <button
                                type="button"
                                onClick={() => deselectAllPermissions('edit')}
                                className="text-xs text-red-600 hover:underline"
                              >
                                None
                              </button>
                            </div>
                          </div>
                        </TableHead>
                        <TableHead className="text-center w-[15%]">
                          <div className="flex flex-col items-center gap-1">
                            <span>Delete</span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => selectAllPermissions('delete')}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                All
                              </button>
                              <span className="text-xs text-muted-foreground">|</span>
                              <button
                                type="button"
                                onClick={() => deselectAllPermissions('delete')}
                                className="text-xs text-red-600 hover:underline"
                              >
                                None
                              </button>
                            </div>
                          </div>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {formData.permissions.map((permission, index) => (
                        <TableRow key={permission.module}>
                          <TableCell className="font-medium">
                            {permission.module}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex justify-center">
                              <Checkbox
                                checked={permission.view}
                                onCheckedChange={(checked) =>
                                  handlePermissionChange(index, 'view', checked as boolean)
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex justify-center">
                              <Checkbox
                                checked={permission.create}
                                onCheckedChange={(checked) =>
                                  handlePermissionChange(index, 'create', checked as boolean)
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex justify-center">
                              <Checkbox
                                checked={permission.edit}
                                onCheckedChange={(checked) =>
                                  handlePermissionChange(index, 'edit', checked as boolean)
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex justify-center">
                              {permission.delete !== undefined ? (
                                <Checkbox
                                  checked={permission.delete}
                                  onCheckedChange={(checked) =>
                                    handlePermissionChange(index, 'delete', checked as boolean)
                                  }
                                />
                              ) : (
                                <span className="text-xs text-muted-foreground">N/A</span>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDialog(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSaveGroup} className="bg-[#1E88E5] hover:bg-[#1976D2]">
                <Save className="w-4 h-4 mr-2" />
                {editingGroup ? 'Update Group' : 'Create Group'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User Group</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete the user group "{deletingGroup?.groupName}"?
                This action cannot be undone. {deletingGroup?.userCount && deletingGroup.userCount > 0 && (
                  <span className="block mt-2 text-red-600 font-medium">
                    Warning: This group has {deletingGroup.userCount} user(s) assigned.
                  </span>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}