import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Shield, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Lock, 
  FileText,
  Save,
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { Separator } from './ui/separator';
import roleService from '@/services/roleServices';
import permissionService from '@/services/permissionService';
import { useFetch } from '@/hooks/useFetch';

// Interfaces
interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  userGroup: string;
  location: string;
  isActive: boolean;
  lastLogin?: string;
  createdBy: string;
  createdDate: string;
}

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
}

interface Role {
  id: number;
  name: string;
  description: string;
  users_count: number;
  active: boolean;
  permissions: number[];
}

interface Permission {
  id: number;
  name: string;
}

interface PermissionAction {
  id: number;
  action: string;
}
type PermissionList = Record<string, PermissionAction[]>;


interface RoleFormInterface {
  name: string;
  description: string;
  active: boolean;
  permissions: number[];
}

// Mock Data
const userGroups = ['Administrator', 'Manager', 'Operator', 'Viewer'];
const locations = ['L001 - Main Office', 'L002 - Branch A', 'L003 - Branch B'];

const defaultModules = [
  { name: 'Dashboard', hasDelete: false },
  { name: 'Remittance', hasDelete: true },
  { name: 'Buy/Sell Currency', hasDelete: true },
  { name: 'Customer List', hasDelete: true },
  { name: 'Transaction Reports', hasDelete: false },
  { name: 'Currency Master', hasDelete: true },
  { name: 'Daily Currency Rate', hasDelete: true },
  { name: 'Agent Management', hasDelete: true },
  { name: 'Company Master', hasDelete: false },
  { name: 'Country Master', hasDelete: true },
  { name: 'Bank Master', hasDelete: true },
  { name: 'Commission Master', hasDelete: true },
  { name: 'Compliance Reports', hasDelete: false },
  { name: 'Profit Reports', hasDelete: false },
  { name: 'User Management', hasDelete: true },
];

const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    fullName: 'John Doe',
    email: 'john.doe@haratan.com.sg',
    phone: '+65 9123 4567',
    userGroup: 'Administrator',
    location: 'L001 - Main Office',
    isActive: true,
    lastLogin: '2024-11-14 10:30',
    createdBy: 'System',
    createdDate: '2024-01-15',
  },
  {
    id: 2,
    username: 'sarah.lee',
    fullName: 'Sarah Lee',
    email: 'sarah.lee@haratan.com.sg',
    phone: '+65 9234 5678',
    userGroup: 'Manager',
    location: 'L001 - Main Office',
    isActive: true,
    lastLogin: '2024-11-15 09:15',
    createdBy: 'Admin',
    createdDate: '2024-02-10',
  },
  {
    id: 3,
    username: 'michael.tan',
    fullName: 'Michael Tan',
    email: 'michael.tan@haratan.com.sg',
    phone: '+65 9345 6789',
    userGroup: 'Operator',
    location: 'L002 - Branch A',
    isActive: true,
    lastLogin: '2024-11-15 08:45',
    createdBy: 'Admin',
    createdDate: '2024-03-05',
  },
  {
    id: 4,
    username: 'emily.wong',
    fullName: 'Emily Wong',
    email: 'emily.wong@haratan.com.sg',
    phone: '+65 9456 7890',
    userGroup: 'Viewer',
    location: 'L001 - Main Office',
    isActive: true,
    lastLogin: '2024-11-14 16:20',
    createdBy: 'Admin',
    createdDate: '2024-04-20',
  },
  {
    id: 5,
    username: 'david.chen',
    fullName: 'David Chen',
    email: 'david.chen@haratan.com.sg',
    phone: '+65 9567 8901',
    userGroup: 'Operator',
    location: 'L003 - Branch B',
    isActive: false,
    lastLogin: '2024-11-10 14:30',
    createdBy: 'Admin',
    createdDate: '2024-05-12',
  },
];


export function UserRolesManagement() {
  const [activeTab, setActiveTab] = useState('users');
  
  // Users state
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [userSearch, setUserSearch] = useState('');
  const [filterGroup, setFilterGroup] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDrawer, setShowUserDrawer] = useState(false);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showDeleteUserDialog, setShowDeleteUserDialog] = useState(false);
  const [showResetPasswordDialog, setShowResetPasswordDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [roleList, setRoleList] = useState<Role[] | []>([]);
  const [permissionList, setPermissionList] = useState<Permission[] | []>([]);
  const [groupPermission, setGroupPermission] = useState<PermissionList | []>([]);

  const { data: roles, meta, loading, execute: executeRole, error } = useFetch(roleService.getAllRoles);

  // User form state
  const [userForm, setUserForm] = useState({
    username: '',
    fullName: '',
    email: '',
    phone: '',
    userGroup: '',
    location: '',
    password: '',
    confirmPassword: '',
    isActive: true,
  });

  // User Groups state
  const [groups, setGroups] = useState<UserGroup[]>([]);
  const [groupSearch, setGroupSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<UserGroup | null>(null);
  const [showGroupDialog, setShowGroupDialog] = useState(false);
  const [showDeleteGroupDialog, setShowDeleteGroupDialog] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Role | null>(null);
  const [deletingGroup, setDeletingGroup] = useState<Role | null>(null);

  // Group form state
  const [groupForm, setGroupForm] = useState({
    groupName: '',
    description: '',
    permissions: defaultModules.map(module => ({
      module: module.name,
      view: false,
      create: false,
      edit: false,
      delete: module.hasDelete ? false : undefined,
    })),
    isActive: true,
  });


  // Group form state
  const [roleForm, setRoleForm] = useState<RoleFormInterface>({
    name: '',
    description: '',
    active: true,
    permissions: []
  });

  // User handlers
  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowUserDrawer(true);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      username: '',
      fullName: '',
      email: '',
      phone: '',
      userGroup: '',
      location: '',
      password: '',
      confirmPassword: '',
      isActive: true,
    });
    setShowUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({
      username: user.username,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      userGroup: user.userGroup,
      location: user.location,
      password: '',
      confirmPassword: '',
      isActive: user.isActive,
    });
    setShowUserDialog(true);
    setShowUserDrawer(false);
  };

  const handleDeleteUser = (user: User) => {
    setDeletingUser(user);
    setShowDeleteUserDialog(true);
    setShowUserDrawer(false);
  };

  const confirmDeleteUser = () => {
    if (deletingUser) {
      setUsers(users.filter(u => u.id !== deletingUser.id));
      toast.success(`User "${deletingUser.fullName}" deleted successfully`);
      setShowDeleteUserDialog(false);
      setDeletingUser(null);
    }
  };

  const handleResetPassword = (user: User) => {
    setDeletingUser(user);
    setShowResetPasswordDialog(true);
    setShowUserDrawer(false);
  };

  const confirmResetPassword = () => {
    if (deletingUser) {
      toast.success(`Password reset link sent to ${deletingUser.email}`);
      setShowResetPasswordDialog(false);
      setDeletingUser(null);
    }
  };

  const handleSaveUser = () => {
    if (!userForm.username || !userForm.fullName || !userForm.email || !userForm.userGroup || !userForm.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!editingUser && (!userForm.password || userForm.password !== userForm.confirmPassword)) {
      toast.error('Passwords do not match');
      return;
    }

    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? {
        ...u,
        username: userForm.username,
        fullName: userForm.fullName,
        email: userForm.email,
        phone: userForm.phone,
        userGroup: userForm.userGroup,
        location: userForm.location,
        isActive: userForm.isActive,
      } : u));
      toast.success('User updated successfully');
    } else {
      const newUser: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        username: userForm.username,
        fullName: userForm.fullName,
        email: userForm.email,
        phone: userForm.phone,
        userGroup: userForm.userGroup,
        location: userForm.location,
        isActive: userForm.isActive,
        createdBy: 'Admin',
        createdDate: new Date().toISOString().split('T')[0],
      };
      setUsers([...users, newUser]);
      toast.success('User created successfully');
    }
    setShowUserDialog(false);
  };

  const toggleUserStatus = (user: User) => {
    setUsers(users.map(u => u.id === user.id ? { ...u, isActive: !u.isActive } : u));
    toast.success(`User ${!user.isActive ? 'activated' : 'deactivated'} successfully`);
    if (selectedUser?.id === user.id) {
      setSelectedUser({ ...user, isActive: !user.isActive });
    }
  };

  // Group handlers
  const handleAddGroup = async () => {
    setEditingGroup(null);
    setShowGroupDialog(true);
    setRoleForm({
      name: '',
      description: '',
      active: true,
      permissions: []
    });
  };

  const handleEditGroup = (role: Role) => {
    setEditingGroup(role);
    setRoleForm({
      name: role.name,
      description: role.description,
      active: role.active,
      permissions: role.permissions
    });

    setShowGroupDialog(true);
  };

  const handleDeleteGroup = (role: Role) => {
    if (role.users_count > 0) {
      toast.error(`Cannot delete group with ${role.users_count} assigned users`);
      return;
    }
    setDeletingGroup(role);
    setShowDeleteGroupDialog(true);
  };

  const confirmDeleteGroup = async () => {
    if (deletingGroup) {
      try {
            await roleService.deleteRole(deletingGroup.id);
        } catch (e: any) {
            const message = e?.response?.data?.message || e?.message || 'Failed to update role';
            toast.error(message);
        } finally {
            const roles = await executeRole();
            setRoleList(roles.data ?? []);
        }
      toast.success(`Group "${deletingGroup.name}" deleted successfully`);
      setShowDeleteGroupDialog(false);
      setDeletingGroup(null);
    }
  };

  const handleSaveGroup = async() => {
    if (!roleForm.name || !roleForm.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingGroup) {
      try {
            const updated = await roleService.updateRole(editingGroup.id, {name: roleForm.name, description: roleForm.description, active: roleForm.active});
            await roleService.assignPermissionsToRole(editingGroup.id, roleForm.permissions || []);
        } catch (e: any) {
            const message = e?.response?.data?.message || e?.message || 'Failed to update role';
            toast.error(message);
        } finally {
            const roles = await executeRole();
            setRoleList(roles.data ?? []);
        }
      toast.success('User group updated successfully');
    } else {
      try {
            const created = await roleService.createRole({name: roleForm.name, description: roleForm.description, active: roleForm.active});
            const data = created?.data ?? created ?? {};
            const roleObj = data?.data ?? data;
            const roleId = roleObj?.id;
            if (roleId) {
                await roleService.assignPermissionsToRole(roleId, roleForm.permissions);
                toast.success('User group created successfully');
            }
        } catch (e: any) {
            const message = e?.response?.data?.message || e?.message || 'Failed to create role';
            toast.error(message);
        } finally {
          const roles = await executeRole();
          setRoleList(roles.data ?? []);
        }
    }
    setShowGroupDialog(false);
  };

  const updatePermission = (moduleIndex: number, value: boolean) => {
     setRoleForm((prev) => {
      const permissions = value
        ? [...prev.permissions, moduleIndex] // add
        : prev.permissions.filter((id) => id !== moduleIndex); // remove

      return { ...prev, permissions };
    });
  };

  const selectAllViewPermissions = () => {
    const viewIds = permissionList.filter(p => p.name.endsWith('.view')).map(p => p.id);
    setRoleForm({ ...roleForm, permissions: viewIds });
  };

  const deselectAllPermissions = () => {
    setRoleForm({ ...roleForm, permissions: [] });
  };

  // Filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.username.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesGroup = filterGroup === 'all' || user.userGroup === filterGroup;
    const matchesStatus = filterStatus === 'all' ||
      (filterStatus === 'active' && user.isActive) ||
      (filterStatus === 'inactive' && !user.isActive);
    return matchesSearch && matchesGroup && matchesStatus;
  });

  
  useEffect(() =>{
    if(activeTab == 'groups') {
      (async() => {
        const roles = await executeRole(groupSearch == '' ? null : { name: groupSearch});
        setRoleList(roles.data ?? []);

        const ACTION_ORDER = ['view', 'create', 'edit', 'delete'];
        const permissions = await permissionService.getAllPermissions();
        setPermissionList(permissions.data ?? []);

        const grouped = (permissions.data ?? []).reduce((acc: any, item: any) => {
            const [module, action] = item.name.split('.');
            const key = module.charAt(0).toUpperCase() + module.slice(1);

            if (!acc[key]) {
              acc[key] = [];
            }

            acc[key].push({
              id: item.id,
              action,
            });

            return acc;
          }, {});

        Object.keys(grouped).forEach(key => {
          grouped[key].sort(
            (a: any, b: any) =>
              ACTION_ORDER.indexOf(a.action) - ACTION_ORDER.indexOf(b.action)
          );
        });

        setGroupPermission(grouped ?? []);
      })();
    }
  },[activeTab, groupSearch]);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">User & Roles Management</h1>
          <p className="text-muted-foreground">
            Manage system users, roles, and access permissions
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-[400px] grid-cols-2 mb-6">
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="groups" className="gap-2">
              <Shield className="h-4 w-4" />
              User Groups / Roles
            </TabsTrigger>
          </TabsList>

          {/* USERS TAB */}
          <TabsContent value="users" className="space-y-4">
            <Card className="shadow-sm">
              {/* Filters */}
              <div className="p-4 border-b">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users by name, username, or email..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterGroup} onValueChange={setFilterGroup}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All Groups" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Groups</SelectItem>
                      {userGroups.map(group => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={handleAddUser} className="bg-cyan-500 hover:bg-cyan-600 gap-2">
                    <Plus className="h-4 w-4" />
                    Add User
                  </Button>
                </div>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Name</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Username</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Email</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Role / Group</th>
                      <th className="px-4 py-3 text-center text-sm text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Last Login</th>
                      <th className="px-4 py-3 text-center text-sm text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredUsers.map((user) => (
                      <tr 
                        key={user.id} 
                        className="hover:bg-muted/30 cursor-pointer"
                        onClick={() => handleViewUser(user)}
                      >
                        <td className="px-4 py-3 text-sm">{user.fullName}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{user.username}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{user.email}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline" className="gap-1">
                            <Shield className="w-3 h-3" />
                            {user.userGroup}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {user.isActive ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {user.lastLogin || 'Never'}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditUser(user)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleResetPassword(user)}
                              className="h-8 w-8 p-0"
                            >
                              <Lock className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteUser(user)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="p-4 border-t text-sm text-muted-foreground">
                Showing {filteredUsers.length} of {users.length} users
              </div>
            </Card>
          </TabsContent>

          {/* USER GROUPS TAB */}
          <TabsContent value="groups" className="space-y-4">
            <Card className="shadow-sm">
              {/* Filters */}
              <div className="p-4 border-b">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search groups by name or description..."
                      value={groupSearch}
                      onChange={(e) => setGroupSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button onClick={handleAddGroup} className="bg-cyan-500 hover:bg-cyan-600 gap-2">
                    <Plus className="h-4 w-4" />
                    Add Role
                  </Button>
                </div>
              </div>

              {/* Groups Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Role Name</th>
                      <th className="px-4 py-3 text-left text-sm text-muted-foreground">Description</th>
                      <th className="px-4 py-3 text-center text-sm text-muted-foreground">No. of Users</th>
                      <th className="px-4 py-3 text-center text-sm text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-center text-sm text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {(roleList ?? []).map((role) => (
                      <tr key={role.id} className="hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-cyan-600" />
                            {role.name}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{role.description ?? '-'}</td>
                        <td className="px-4 py-3 text-center">
                          <Badge variant="outline">{role.users_count}</Badge>
                        </td>
                         <td className="px-4 py-3 text-center">
                          {role.active ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditGroup(role)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteGroup(role)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                              disabled={role.users_count > 0}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="p-4 border-t text-sm text-muted-foreground">
                Showing {roleList.length} of {roleList.length} roles
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* User Details Drawer */}
        <Sheet open={showUserDrawer} onOpenChange={setShowUserDrawer}>
          <SheetContent className="w-[500px] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>User Details</SheetTitle>
              <SheetDescription>View and manage user information</SheetDescription>
            </SheetHeader>

            {selectedUser && (
              <div className="mt-6 space-y-6">
                {/* Profile Section */}
                <div>
                  <h3 className="text-sm mb-3">Profile Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Full Name</p>
                        <p className="text-sm">{selectedUser.fullName}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="text-sm">{selectedUser.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <p className="text-sm">{selectedUser.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Shield className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Role / Group</p>
                        <Badge variant="outline" className="mt-1">{selectedUser.userGroup}</Badge>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="text-sm">{selectedUser.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Status Section */}
                <div>
                  <h3 className="text-sm mb-3">Status & Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        {selectedUser.isActive ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                        <span className="text-sm">Account Status</span>
                      </div>
                      <Switch
                        checked={selectedUser.isActive}
                        onCheckedChange={() => toggleUserStatus(selectedUser)}
                      />
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Last Login</p>
                        <p className="text-sm">{selectedUser.lastLogin || 'Never'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Actions */}
                <div className="space-y-2">
                  <Button
                    onClick={() => handleEditUser(selectedUser)}
                    className="w-full gap-2"
                    variant="outline"
                  >
                    <Edit className="h-4 w-4" />
                    Edit User
                  </Button>
                  <Button
                    onClick={() => handleResetPassword(selectedUser)}
                    className="w-full gap-2"
                    variant="outline"
                  >
                    <Lock className="h-4 w-4" />
                    Reset Password
                  </Button>
                  <Button
                    onClick={() => handleDeleteUser(selectedUser)}
                    className="w-full gap-2 bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete User
                  </Button>
                </div>
              </div>
            )}
          </SheetContent>
        </Sheet>

        {/* Add/Edit User Dialog */}
        <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
              <DialogDescription>
                {editingUser ? 'Update user information' : 'Create a new user account'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">
                    Username <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="username"
                    value={userForm.username}
                    onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                    disabled={!!editingUser}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    value={userForm.fullName}
                    onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={userForm.phone}
                    onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="userGroup">
                    User Group <span className="text-red-500">*</span>
                  </Label>
                  <Select value={userForm.userGroup} onValueChange={(value: string) => setUserForm({ ...userForm, userGroup: value })}>
                    
                    <SelectTrigger id="userGroup">
                      <SelectValue placeholder="Select user group" />
                    </SelectTrigger>
                    <SelectContent>
                      {userGroups.map(group => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">
                    Location <span className="text-red-500">*</span>
                  </Label>
                  <Select value={userForm.location} onValueChange={(value: string) => setUserForm({ ...userForm, location: value })}>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(loc => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {!editingUser && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">
                      Password <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={userForm.password}
                      onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">
                      Confirm Password <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={userForm.confirmPassword}
                      onChange={(e) => setUserForm({ ...userForm, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Switch
                  id="isActive"
                  checked={userForm.isActive}
                  onCheckedChange={(checked: boolean) => setUserForm({ ...userForm, isActive: checked })}
                />
                <Label htmlFor="isActive">Active User</Label>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowUserDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveUser} className="bg-cyan-500 hover:bg-cyan-600">
                {editingUser ? 'Update User' : 'Create User'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Add/Edit Group Dialog */}
        <Dialog open={showGroupDialog} onOpenChange={setShowGroupDialog}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingGroup ? 'Edit User Group' : 'Add New User Group'}</DialogTitle>
              <DialogDescription>
                {editingGroup ? 'Update group details and permissions' : 'Create a new user group with permissions'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Group Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="groupName">
                    Group Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="groupName"
                    value={roleForm.name}
                    onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
                    placeholder="e.g., Administrator, Manager"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="description"
                    value={roleForm.description}
                    onChange={(e) => setRoleForm({ ...roleForm, description: e.target.value })}
                    placeholder="Brief description of the role"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="groupActive"
                    checked={roleForm.active}
                    onCheckedChange={(checked : boolean) => setRoleForm({ ...roleForm, active: checked })}
                  />
                  <Label htmlFor="groupActive">Active Group</Label>
                </div>
              </div>

              <Separator />

              {/* Permissions Matrix */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm">Module Permissions</h3>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => selectAllViewPermissions()}
                    >
                      Select All View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deselectAllPermissions()}
                    >
                      Clear All
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-4 py-3 text-left text-muted-foreground w-[300px]">Module</th>
                        <th className="px-4 py-3 text-center text-muted-foreground w-[100px]">View</th>
                        <th className="px-4 py-3 text-center text-muted-foreground w-[100px]">Create</th>
                        <th className="px-4 py-3 text-center text-muted-foreground w-[100px]">Edit</th>
                        <th className="px-4 py-3 text-center text-muted-foreground w-[100px]">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {Object.keys(groupPermission).map((perm) => {
                        let actions = groupPermission[perm as keyof typeof groupPermission] as PermissionAction[];
                        return (
                        <tr key={perm} className="hover:bg-muted/30">
                          <td className="px-4 py-3">{perm}</td>
                          <td className="px-4 py-3 text-center">
                            {actions[0] && (
                              <Checkbox
                                checked={roleForm.permissions.includes(actions[0].id)}
                                onCheckedChange={(checked) => updatePermission(actions[0].id, checked as boolean)}
                              />
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {actions[1] && (
                              <Checkbox
                                checked={roleForm.permissions.includes(actions[1].id)}
                                onCheckedChange={(checked) => updatePermission(actions[1].id, checked as boolean)}
                              />
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {actions[2] && (
                              <Checkbox
                                checked={roleForm.permissions.includes(actions[2].id)}
                                onCheckedChange={(checked) => updatePermission(actions[2].id, checked as boolean)}
                              />
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {actions[3] && (
                              <Checkbox
                                checked={roleForm.permissions.includes(actions[3].id)}
                                onCheckedChange={(checked) => updatePermission(actions[3].id, checked as boolean)}
                              />
                            )}
                          </td>
                        </tr>
                      )})}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowGroupDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveGroup} className="bg-cyan-500 hover:bg-cyan-600">
                {editingGroup ? 'Update Group' : 'Create Group'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete User Dialog */}
        <AlertDialog open={showDeleteUserDialog} onOpenChange={setShowDeleteUserDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete user "{deletingUser?.fullName}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteUser} className="bg-red-600 hover:bg-red-700">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Reset Password Dialog */}
        <AlertDialog open={showResetPasswordDialog} onOpenChange={setShowResetPasswordDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset Password</AlertDialogTitle>
              <AlertDialogDescription>
                A password reset link will be sent to {deletingUser?.email}. The user will be able to set a new password using this link.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmResetPassword}>
                Send Reset Link
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Delete Group Dialog */}
        <AlertDialog open={showDeleteGroupDialog} onOpenChange={setShowDeleteGroupDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User Group</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete group "{deletingGroup?.name}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteGroup} className="bg-red-600 hover:bg-red-700">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
