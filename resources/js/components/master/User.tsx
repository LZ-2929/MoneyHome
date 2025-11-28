import React, { useState } from 'react';
import { UserCircle, Plus, Edit, Trash2, Save, X, Search, Mail, Phone, Shield, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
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
  modifiedBy?: string;
  modifiedDate?: string;
}

const userGroups = ['Administrator', 'Manager', 'Operator', 'Viewer'];
const locations = ['L001 - Main Office', 'L002 - Branch A', 'L003 - Branch B'];

export function User() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showDialog, setShowDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showResetPasswordDialog, setShowResetPasswordDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [resettingUser, setResettingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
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

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      username: 'admin',
      fullName: 'John Doe',
      email: 'john.doe@haratan.com.sg',
      phone: '+65 9123 4567',
      userGroup: 'Administrator',
      location: 'L001 - Main Office',
      isActive: true,
      lastLogin: '2024-11-07 14:30',
      createdBy: 'System',
      createdDate: '2024-01-15',
    },
    {
      id: 2,
      username: 'manager1',
      fullName: 'Sarah Lee',
      email: 'sarah.lee@haratan.com.sg',
      phone: '+65 9234 5678',
      userGroup: 'Manager',
      location: 'L001 - Main Office',
      isActive: true,
      lastLogin: '2024-11-07 10:15',
      createdBy: 'Admin',
      createdDate: '2024-02-10',
    },
    {
      id: 3,
      username: 'operator1',
      fullName: 'Michael Tan',
      email: 'michael.tan@haratan.com.sg',
      phone: '+65 9345 6789',
      userGroup: 'Operator',
      location: 'L002 - Branch A',
      isActive: true,
      lastLogin: '2024-11-07 09:45',
      createdBy: 'Admin',
      createdDate: '2024-02-15',
    },
    {
      id: 4,
      username: 'viewer1',
      fullName: 'Emily Wong',
      email: 'emily.wong@haratan.com.sg',
      phone: '+65 9456 7890',
      userGroup: 'Viewer',
      location: 'L001 - Main Office',
      isActive: true,
      lastLogin: '2024-11-06 16:20',
      createdBy: 'Admin',
      createdDate: '2024-03-01',
    },
    {
      id: 5,
      username: 'operator2',
      fullName: 'David Chen',
      email: 'david.chen@haratan.com.sg',
      phone: '+65 9567 8901',
      userGroup: 'Operator',
      location: 'L003 - Branch B',
      isActive: false,
      lastLogin: '2024-10-28 11:30',
      createdBy: 'Manager',
      createdDate: '2024-03-15',
      modifiedBy: 'Admin',
      modifiedDate: '2024-10-28',
    },
  ]);

  const handleAddUser = () => {
    setEditingUser(null);
    setFormData({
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
    setShowDialog(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setFormData({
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
    setShowDialog(true);
  };

  const handleDeleteUser = (user: User) => {
    setDeletingUser(user);
    setShowDeleteDialog(true);
  };

  const handleResetPassword = (user: User) => {
    setResettingUser(user);
    setShowResetPasswordDialog(true);
  };

  const confirmDelete = () => {
    if (deletingUser) {
      setUsers(prev => prev.filter(u => u.id !== deletingUser.id));
      toast.success(`User "${deletingUser.username}" deleted successfully`);
      setShowDeleteDialog(false);
      setDeletingUser(null);
    }
  };

  const confirmResetPassword = () => {
    if (resettingUser) {
      toast.success(`Password reset email sent to ${resettingUser.email}`);
      setShowResetPasswordDialog(false);
      setResettingUser(null);
    }
  };

  const handleSaveUser = () => {
    // Validation
    if (!formData.username.trim() || !formData.fullName.trim() || !formData.email.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!editingUser && (!formData.password || !formData.confirmPassword)) {
      toast.error('Please enter password for new user');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!formData.userGroup) {
      toast.error('Please select a user group');
      return;
    }

    if (editingUser) {
      // Update existing user
      setUsers(prev =>
        prev.map(u =>
          u.id === editingUser.id
            ? {
                ...u,
                username: formData.username,
                fullName: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                userGroup: formData.userGroup,
                location: formData.location,
                isActive: formData.isActive,
                modifiedBy: 'Current User',
                modifiedDate: new Date().toISOString().split('T')[0],
              }
            : u
        )
      );
      toast.success(`User "${formData.username}" updated successfully`);
    } else {
      // Add new user
      const newUser: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        username: formData.username,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        userGroup: formData.userGroup,
        location: formData.location,
        isActive: formData.isActive,
        createdBy: 'Current User',
        createdDate: new Date().toISOString().split('T')[0],
      };
      setUsers(prev => [...prev, newUser]);
      toast.success(`User "${formData.username}" created successfully`);
    }

    setShowDialog(false);
    setEditingUser(null);
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGroup = filterGroup === 'all' || user.userGroup === filterGroup;
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'active' && user.isActive) ||
      (filterStatus === 'inactive' && !user.isActive);
    
    return matchesSearch && matchesGroup && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1E88E5] rounded-xl flex items-center justify-center shadow-lg">
              <UserCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="mb-1">User Management</h1>
              <p className="text-muted-foreground">
                Manage system users and their access rights
              </p>
            </div>
          </div>
          <Button
            onClick={handleAddUser}
            className="gap-2 bg-[#1E88E5] hover:bg-[#1976D2] transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add User
          </Button>
        </div>

        {/* Search and Filter */}
        <Card className="shadow-lg rounded-2xl border-0 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search users by username, name, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterGroup} onValueChange={setFilterGroup}>
                <SelectTrigger className="w-[200px]">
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
              <Badge variant="outline" className="h-10 px-4">
                Total Users: {users.length}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="shadow-lg rounded-2xl border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">System Users</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>User Group</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <UserCircle className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{user.username}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.fullName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="w-3.5 h-3.5" />
                            {user.email}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="w-3.5 h-3.5" />
                            {user.phone}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="gap-1">
                            <Shield className="w-3 h-3" />
                            {user.userGroup}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {user.location}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {user.lastLogin || 'Never'}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={user.isActive ? 'default' : 'secondary'}
                            className={user.isActive ? 'bg-green-600' : ''}
                          >
                            {user.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditUser(user)}
                              className="h-8 gap-1"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleResetPassword(user)}
                              className="h-8 gap-1"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Reset
                            </Button>
                            {user.username !== 'admin' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteUser(user)}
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
                      <TableCell colSpan={9} className="text-center h-32 text-muted-foreground">
                        No users found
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
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingUser ? 'Edit User' : 'Add New User'}
              </DialogTitle>
              <DialogDescription>
                {editingUser ? 'Update user information and access rights' : 'Create a new user account with access rights'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {/* Account Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium">Account Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">
                      Username <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="username"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder="Enter username"
                      disabled={!!editingUser}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter full name"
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
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="user@haratan.com.sg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+65 9123 4567"
                    />
                  </div>
                </div>
              </div>

              {/* Access Rights */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="text-sm font-medium">Access Rights</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="userGroup">
                      User Group <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.userGroup} onValueChange={(value) => setFormData({ ...formData, userGroup: value })}>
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
                    <Label htmlFor="location">Location</Label>
                    <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                      <SelectTrigger id="location">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map(location => (
                          <SelectItem key={location} value={location}>{location}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Password */}
              {!editingUser && (
                <div className="space-y-4 pt-4 border-t">
                  <div>
                    <h3 className="text-sm font-medium">Password</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Default password: User's phone number (e.g., 6591234567)
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">
                        Password <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="Enter password"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">
                        Confirm Password <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="Confirm password"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Status */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <Label htmlFor="isActive">Account Status</Label>
                  <p className="text-sm text-muted-foreground">
                    {formData.isActive ? 'User can log in and access the system' : 'User account is disabled'}
                  </p>
                </div>
                <Switch
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDialog(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSaveUser} className="bg-[#1E88E5] hover:bg-[#1976D2]">
                <Save className="w-4 h-4 mr-2" />
                {editingUser ? 'Update User' : 'Create User'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete the user "{deletingUser?.username}"?
                This action cannot be undone and will remove all associated data.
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

        {/* Reset Password Dialog */}
        <AlertDialog open={showResetPasswordDialog} onOpenChange={setShowResetPasswordDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset Password</AlertDialogTitle>
              <AlertDialogDescription>
                Send a password reset email to {resettingUser?.email}?
                The user will receive instructions to create a new password.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmResetPassword}
                className="bg-[#1E88E5] hover:bg-[#1976D2]"
              >
                Send Reset Email
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}