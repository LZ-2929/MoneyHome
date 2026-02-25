import React, { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from './ui/dropdown-menu';
import { Building2, ChevronDown, Search, Bell, ScanLine, Upload, Plus } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { NotificationCenter, useNotifications } from './NotificationCenter';
import { WebhookSimulator } from './WebhookSimulator';
import { router } from '@inertiajs/react';

interface TopNavBarProps {
  onNavigate?: (section: string, params?: any) => void;
}

export function TopNavBar({ onNavigate }: TopNavBarProps = {}) {
  const [searchQuery, setSearchQuery] = useState('');
  const {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
  } = useNotifications();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search functionality
    console.log('Searching for:', searchQuery);
  };


  const onClickNav = (route: string, params?: Record<string, any>) => {
    router.get(route, params || {}, { preserveState: false });
  }

  return (
    <div className="border-b bg-white">
      <div className="flex items-center h-14">
        {/* Logo/Brand area - matches sidebar header */}
        <div className="w-64 lg:w-64 md:w-48 sm:w-40 border-r px-6 md:px-4 sm:px-3 h-full flex items-center flex-shrink-0">
          <div className="flex items-center gap-3 md:gap-2">
            <img 
              src={'/logo.png'} 
              alt="Haratan Servicing Logo" 
              className="h-10 w-auto md:h-9 object-contain"
            />
            <div className="hidden lg:block">
              <h1 className="text-sidebar-foreground font-medium">Haratan</h1>
              <p className="text-xs text-muted-foreground">Servicing Pte Ltd</p>
            </div>
          </div>
        </div>
        
        {/* Center - Search, Notifications, Quick Actions */}
        <div className="flex-1 flex items-center justify-center gap-6 lg:gap-6 md:gap-4 sm:gap-3 px-8 md:px-4 sm:px-2">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative hidden lg:block">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search transactions, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 w-[400px] xl:w-[400px] lg:w-[300px] h-9 bg-gray-50 border-gray-200 focus:bg-white"
            />
          </form>

          {/* Mobile Search Icon */}
          <Button variant="ghost" size="sm" className="lg:hidden h-9 w-9 p-0">
            <Search className="w-4 h-4" />
          </Button>

          {/* Notifications */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onDelete={deleteNotification}
                onClearAll={clearAll}
              />
            </div>
          </div>

          {/* Quick Actions */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="default" size="sm" className="bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-200">
                <Plus className="w-4 h-4" />
                <span className="hidden md:inline">Quick Actions</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem className="gap-2" onClick={() => onClickNav('remit', {view: 'scan'})}>
                <ScanLine className="w-4 h-4" />
                <span>Scan Document</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2" onClick={() => onClickNav('remit', {view: 'upload'})}>
                <Upload className="w-4 h-4" />
                <span>Upload File</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2" onClick={() => onClickNav('remit')} >
                <Plus className="w-4 h-4" />
                <span>Create Transaction</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Right side - Webhook Simulator (Dev Tool) - Hidden on small screens */}
        <div className="hidden xl:flex items-center gap-3 px-6">
          <WebhookSimulator onAddNotification={addNotification} />
        </div>
      </div>
    </div>
  );
}