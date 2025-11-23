import React from 'react';
import { 
  LayoutDashboard, 
  Send, 
  ArrowLeftRight, 
  Users, 
  Building2,
  Globe,
  LogOut
} from 'lucide-react';
import { Link } from '@inertiajs/react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'remit', label: 'Remit', icon: Send },
  { id: 'remittance', label: 'Remittance', icon: Globe },
  { id: 'buysell', label: 'Buy/Sell', icon: ArrowLeftRight },
  { id: 'cashcustomer', label: 'Cash Customer', icon: Users },
  { id: 'corporatecustomer', label: 'Corporate Customer', icon: Building2 },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header - removed as it's now in TopNavBar */}
      <div className="h-0"></div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <Link
                    key={item.label}
                    href={item.id}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                  }`}
                >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <span className="text-sm">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-sidebar-foreground truncate">John Doe</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <button
            className="p-2 hover:bg-sidebar-accent rounded-lg transition-colors"
            title="Logout"
            onClick={() => {
              // Handle logout logic here
              console.log('Logout clicked');
            }}
          >
            <LogOut className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}