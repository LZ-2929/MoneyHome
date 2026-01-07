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
import userService from '@/services/userServices';
import locationService from '@/services/locationService';
import { useFetch } from '@/hooks/useFetch';
import { useDebounce } from '@/hooks/useDebounce';

// Interfaces
interface User {
  id?: number;
  username: string;
  name: string;
  email: string;
  phone_no: string;
  roles: string[];
  location_id: string;
  active: boolean;
  last_login_at?: string;
  password?: string;
  // createdBy: string;
  // createdDate: string;
}

interface Permission {
  module: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete?: boolean;
}


interface Role {
  id: number;
  name: string;
  description: string;
  users_count: number;
  active: boolean;
  permissions: number[];
}

interface RoleOption {
  id: number;
  name: string;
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

interface LocationOption {
  id: string;
  name: string;
}

export function UserRolesManagement() {
  const [activeTab, setActiveTab] = useState('users');
  
  // Users state
  const [users, setUsers] = useState<User[]>();
  const [userSearch, setUserSearch] = useState('');
  const [filterGroup, setFilterGroup] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [showUserDrawer, setShowUserDrawer] = useState(false);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showDeleteUserDialog, setShowDeleteUserDialog] = useState(false);
  const [showResetPasswordDialog, setShowResetPasswordDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [roleList, setRoleList] = useState<Role[] | []>([]);
  const [permissionList, setPermissionList] = useState<Permission[] | []>([]);
  const [groupPermission, setGroupPermission] = useState<PermissionList | []>([]);
  const [roleOption, setRoleOption] = useState<RoleOption[] | []>([]);
  const [locationOption, setLocationOption] = useState<LocationOption[] | []>([]);

  const { loading: roleLoading, execute: executeRole, error: errRole } = useFetch(roleService.getAllRoles);
  const { loading: userLoading, execute: executeUser, error: errUser } = useFetch(userService.getAll);

  // User form state
  const [userForm, setUserForm] = useState({
    username: '',
    name: '',
    email: '',
    phone_no: '',
    role: '',
    location_id: '',
    password: '',
    confirmPassword: '',
    active: true,
  });

  // User Groups state
  const [groupSearch, setGroupSearch] = useState('');
  const [showGroupDialog, setShowGroupDialog] = useState(false);
  const [showDeleteGroupDialog, setShowDeleteGroupDialog] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Role | null>(null);
  const [deletingGroup, setDeletingGroup] = useState<Role | null>(null);


  const debouncedUserSearch = useDebounce(userSearch, 500);
  const debouncedGroupSearch = useDebounce(groupSearch, 500);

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

  const handleAddUser = async () => {
    setEditingUser(null);
    setUserForm({
      username: '',
      name: '',
      email: '',
      phone_no: '',
      role: '',
      location_id: '',
      password: '',
      confirmPassword: '',
      active: true,
    });
    setShowUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({
      username: user.username,
      name: user.name,
      email: user.email,
      phone_no: user.phone_no,
      role: user.roles[0],
      location_id: user.location_id,
      password: '',
      confirmPassword: '',
      active: user.active,
    });
    setShowUserDialog(true);
    setShowUserDrawer(false);
  };

  const handleDeleteUser = (user: User) => {
    setDeletingUser(user);
    setShowDeleteUserDialog(true);
    setShowUserDrawer(false);
  };

  const confirmDeleteUser = async () => {
    if (deletingUser) {
      
      try {
            const deleted = await userService.delete(deletingUser.id);
            toast.success(`User "${deletingUser.name}" deleted successfully`);
            setShowDeleteUserDialog(false);
            setDeletingUser(null);

        } catch (e) {
            const message = e?.response?.data?.message || e?.message || 'Failed to delete user';
            toast.error(message);
        } finally {
          const users = await executeUser();
          setUsers(users.data ?? []);
        }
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

  const handleSaveUser = async() => {

    if (!userForm.username || !userForm.name || !userForm.email || !userForm.role || !userForm.location_id) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!editingUser && (!userForm.password || userForm.password !== userForm.confirmPassword)) {
      toast.error('Passwords do not match');
      return;
    }

    if (editingUser) {
      try {
            const updated = await userService.update(editingUser.id, {
              name: userForm.name,
              email: userForm.email,
              phone_no: userForm.phone_no,
              roles: [userForm.role],
              location_id: userForm.location_id,
              active: userForm.active,
            });
            const user = updated || {};
            const userId = user.id || (user.data && user.data.id);
            if (userForm.role && userId) {
                try {
                    await roleService.assignRoleToUser(userId, roleOption.filter(x => x.name == userForm.role)[0].id);
                } catch (e) {
                    console.warn('Failed to assign role to user', e);
                }
            }
            toast.success('User updated successfully');

        } catch (e) {
            const message = e?.response?.data?.message || e?.message || 'Failed to update user';
            toast.error(message);
        } finally {
          const users = await executeUser();
          setUsers(users.data ?? []);
        }
    } else {
      const newUser: User = {
        username: userForm.username,
        name: userForm.name,
        email: userForm.email,
        phone_no: userForm.phone_no,
        roles: [userForm.role],
        location_id: userForm.location_id,
        active: userForm.active,
        password: userForm.password
      };
      try {
            const created = await userService.create(newUser);
            const user = created || {};
            const userId = user.id || (user.data && user.data.id);
            if (userForm.role && userId) {
                try {
                    await roleService.assignRoleToUser(userId, roleOption.filter(x => x.name == userForm.role)[0].id);
                } catch (e) {
                    console.warn('Failed to assign role to user', e);
                }
            }
            toast.success('User created successfully');

        } catch (e) {
            const message = e?.response?.data?.message || e?.message || 'Failed to create user';
            toast.error(message);
        } finally {
          const users = await executeUser();
          setUsers(users.data ?? []);
        }
    }
    setShowUserDialog(false);
  };

  // Toggle user active/inactive status
  const toggleUserStatus = async (user: User) => {
    try {
    setLoading(true);

    const updatedUser = {
      ...user,
      active: !user.active,
    };

    await userService.updateAccountStatus(updatedUser);

    // Update users list
    setUsers((prev) =>
      (prev ?? []).map((u) =>
        u.id === user.id ? updatedUser : u
      )
    );

    // Update selected user
    if (selectedUser?.id === user.id) {
      setSelectedUser(updatedUser);
    }

    toast.success(
      `User ${updatedUser.active ? "activated" : "deactivated"} successfully`
    );
    } catch (error: any) {
    toast.error(
      error?.response?.data?.message || "Failed to update account status"
      );
    } finally {
    setLoading(false);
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
        } catch (e) {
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
        } catch (e) {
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
        } catch (e) {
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

  useEffect(() =>{
    if(activeTab == 'groups') {
      (async() => {
        const roles = await executeRole(debouncedGroupSearch == '' ? null : { name: debouncedGroupSearch});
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

    if(activeTab == 'users') {
      (async() => {
        let params = { query: debouncedUserSearch, role: filterGroup, ...(filterStatus !== 'all' && { active: filterStatus == 'active' ? true : false }) };
        const users = await executeUser(params);
        setUsers(users.data ?? []);

        if(roleOption.length == 0){ 
          const roles = await roleService.getRoleOptions();
          setRoleOption(roles.data.data ?? []);
        }

        if(locationOption.length == 0) {
          const locations = await locationService.getLocationOptions();
          setLocationOption(locations.data.data ?? []);
        }
      })();
    }
  },[activeTab, debouncedGroupSearch, debouncedUserSearch, filterGroup, filterStatus]);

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
                      autoComplete="search-query"
                    />
                  </div>
                  <Select value={filterGroup} onValueChange={setFilterGroup}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All Groups" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Groups</SelectItem>
                      {(roleOption ?? []).map(group => (
                        <SelectItem key={group.id} value={group.name}>{group.name}</SelectItem>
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
                    {(users ?? []).map((user) => (
                      <tr 
                        key={user.id} 
                        className="hover:bg-muted/30 cursor-pointer"
                        onClick={() => handleViewUser(user)}
                      >
                        <td className="px-4 py-3 text-sm">{user.name}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{user.username}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{user.email}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline" className="gap-1">
                            <Shield className="w-3 h-3" />
                            {user.roles[0]}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {user.active ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Inactive</Badge>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {user.last_login_at || 'Never'}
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
                Showing {(users??[]).length} of {(users??[]).length} users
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
                        <p className="text-sm">{selectedUser.name}</p>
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
                        <p className="text-sm">{selectedUser.phone_no}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Shield className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Role / Group</p>
                        <Badge variant="outline" className="mt-1">{selectedUser.roles}</Badge>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Location</p>
                        <p className="text-sm">{locationOption.filter(x => x.id == selectedUser.location_id)[0]?.name ?? '-'}</p>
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
                        {selectedUser.active ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                        <span className="text-sm">Account Status</span>
                      </div>
                      <Switch
                        checked={selectedUser.active}
                        
                        onCheckedChange={() => toggleUserStatus(selectedUser)}
                      />
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">Last Login</p>
                        <p className="text-sm">{selectedUser.last_login_at || 'Never'}</p>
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
                    value={userForm.name}
                    onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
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
                    value={userForm.phone_no}
                    onChange={(e) => setUserForm({ ...userForm, phone_no: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="userGroup">
                    User Group <span className="text-red-500">*</span>
                  </Label>
                  <Select value={userForm.role} onValueChange={(value:any) => setUserForm({ ...userForm, role: value })}>
                    <SelectTrigger id="userGroup">
                      <SelectValue placeholder="Select user group" />
                    </SelectTrigger>
                    <SelectContent>
                      {(roleOption ?? []).map(group => (
                        <SelectItem key={group.id} value={group.name}>{group.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">
                    Location <span className="text-red-500">*</span>
                  </Label>
                  <Select value={userForm.location_id} onValueChange={(value:any) => setUserForm({ ...userForm, location_id: value })}>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locationOption.map(loc => (
                        <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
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
                      autoComplete="new-password"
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
                      autoComplete="confirm-password"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Switch
                  id="isActive"
                  checked={userForm.active}
                  onCheckedChange={(checked: boolean) => setUserForm({ ...userForm, active: checked })}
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
                Are you sure you want to delete user "{deletingUser?.name}"? This action cannot be undone.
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
