import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  Send, 
  ArrowLeftRight, 
  LogOut,
  ChevronDown,
  ChevronRight,
  FileText,
  Shield,
  Settings,
  UserCheck,
  TrendingUp,
} from 'lucide-react';
import { Link, } from '@inertiajs/react';
import { useGlobal } from '@/hooks/useGlobal';

interface SidebarProps {
  activeSection: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon?: any;
  children?: MenuItem[];
  permission?: string;
  permissions?: string[]
}

const navigationItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, permission: 'dashboard.view'},
  { id: 'remit', label: 'Remit', icon: Send, permission: 'remit.view' },
  { 
    id: 'kyc', 
    label: 'KYC', 
    icon: UserCheck,
    permissions: ['customer.view','customer_transaction_limit.view','high_risk_customer.view','rebate.view','customer_balance.view'],
    children: [
      { id: 'customerlist', label: 'Customer List', permission: 'customer.view' },
      { id: 'setcustomertransactionlimit', label: 'Set Customer Transaction Limit', permission: 'customer_transaction_limit.view' },
      { id: 'highriskcustomer', label: 'High Risk Customer', permission: 'high_risk_customer.view' },
      { id: 'rebatereport', label: 'Rebate', permission: 'rebate.view' },
      { id: 'customerbalancereport', label: 'Customer Balance', permission: 'customer_balance.view' },
    ]
  },
  { 
    id: 'buysell', 
    label: 'Finance ', 
    icon: ArrowLeftRight,
    permissions: ['buy_sell_transaction.view','daily_currency_rate.view', 'location_currency_stock.view', 'currency_stock_update.view', 'agent_daily_rate.view'],
    children: [
      { id: 'buyselltransactionreport', label: 'Buy/Sell Transaction', permission: 'buy_sell_transaction.view' },
      { id: 'dailycurrencyrate', label: 'Daily Currency Rate', permission: 'daily_currency_rate.view'},
      { id: 'locationcurrencystock', label: 'Location Currency Stock', permission: 'location_currency_stock.view' },
      { id: 'currencystock', label: 'Currency Stock', permission: 'currency_stock.view' },
      { id: 'agentdailyrates', label: 'Agent Daily Rate', permission: 'agent_daily_rate.view' },
    ]
  },
  { 
    id: 'compliance', 
    label: 'Compliance', 
    icon: Shield,
    permissions: ['str.view','screening_management.view','mas.view','alert_list.view'],
    children: [
      { id: 'suspicioustransactionreport', label: 'Suspicious Transaction Report (STR)', permission: 'str.view' },
      { id: 'screeningpage', label: 'Screening', permission: 'screening_management.view' },
      { id: 'maspage', label: 'MAS', permission: 'mas.view' },
      { id: 'alertlist', label: 'Alert List', permission: 'alert_list.view' },
    ]
  },
  { 
    id: 'ttreport', 
    label: 'TT Report', 
    icon: FileText,
    permissions: ['audit_history_log.view','agent_processing_report.view','daily_operation_report.view'],
    children: [
      { id: 'ttauditreport', label: 'TT Audit & History Log', permission: 'audit_history_log.view' },
      { id: 'ttagentprocessing', label: 'TT Agent Processing', permission: 'agent_processing_report.view' },
      { id: 'ttdailysummaryreport', label: 'TT Daily Operation', permission: 'daily_operation_report.view' },
    ]
  },
  { 
    id: 'profit', 
    label: 'Profit', 
    icon: TrendingUp,
    permissions: ['transaction_profit_report.view','bi_report.view','gain_lost_profit.view'],
    children: [
      { id: 'transactionprofitreport', label: 'Transaction Profit Report', permission: 'transaction_profit_report.view' },
      { id: 'remitbireport', label: 'Remit BI Report', permission: 'bi_report.view' },
      { id: 'gainlossprofitreport', label: 'Gain / Loss Profit', permission: 'gain_lost_profit.view' },
    ]
  },
  { 
    id: 'settings', 
    label: 'Settings', 
    icon: Settings,
    permissions: ['company_setting.view','service_charge.view', 'user_roles_management.view','system_master_data.view'],
    children: [
      { id: 'companymaster', label: 'Company Settings', permission: 'company_setting.view' },
      { id: 'servicecharge', label: 'Service Charges', permission: 'service_charge.view' },
      { id: 'commissionmaster', label: 'Commission Settings', permission: 'commission_master.view' },
      { id: 'userrolesmanagement', label: 'User & Roles Management', permission: 'user_roles_management.view' },
      { id: 'systemmasterdata', label: 'System Master Data', permission: 'system_master_data.view' },
    ]
  },
];

export function Sidebar({ activeSection }: SidebarProps) {
  const { state, logout } = useGlobal();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // Get user initials for avatar
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const displayName = state?.user?.username || '';
  const initials = state?.user?.username ? getInitials(state?.user?.username) : '-';
  // const displayRole = currentUser?.userGroup || 'Admin';

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const onLogout = () => {
    logout();
  };

  
  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = activeSection === item.id;
    const Icon = item.icon;
    
    if(!state?.user?.permissions?.includes(item.permission) && !item.permissions?.some(value => state?.user?.permissions.includes(value))) {
      return;
    }
    
    // Parent menu item with children
    if (hasChildren) {
      return (
        <li key={item.id} className="relative">
          <button
            onClick={() => toggleExpanded(item.id)}
            className={`
              w-full flex items-center
              px-4 py-2.5
              rounded-lg
              transition-all duration-200
              group
              ${isExpanded
                ? 'bg-gray-50 text-sidebar-foreground' 
                : 'text-sidebar-foreground hover:bg-gray-50'
              }
            `}
            title={item.label}
          >
            {/* Icon - Fixed width for alignment */}
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              {Icon && <Icon className="w-5 h-5" strokeWidth={1.5} />}
            </div>
            
            {/* Label - Flex-1 for spacing */}
            <span className="
              flex-1 
              ml-3 
              text-left 
              text-sm 
              font-normal
              leading-5
              truncate
            ">
              {item.label}
            </span>
            
            {/* Chevron - Fixed position on right */}
            <div className="w-4 h-4 flex items-center justify-center flex-shrink-0 ml-2">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              )}
            </div>
          </button>
          
          {/* Sub-menu items */}
          {isExpanded && (
            <ul className="mt-1 space-y-0.5">
              {item.children!.map(child => renderMenuItem(child, level + 1))}
            </ul>
          )}
        </li>
      );
    }

    // Child menu item (sub-item)
    if (level > 0) {
      return (
        <li key={item.id}>
          <Link
                key={item.label}
                href={item.id}
                className={`
                  w-full flex items-center
                  pl-12 pr-4 py-2
                  rounded-lg
                  transition-all duration-200
                  group
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-sidebar-foreground hover:bg-gray-100'
                  }
                `}
            >
            {/* Bullet point for sub-items */}
            <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 flex-shrink-0"></div>
            
            {/* Label */}
            <span className="
              flex-1 
              ml-3 
              text-left 
              text-sm 
              font-normal
              leading-5
              truncate
            ">
              {item.label}
            </span>
          </Link>
        </li>
      );
    }

    // Top-level menu item without children
    return (
      <li key={item.id}>
          <Link
                key={item.label}
                href={item.id}
                className={`
                  w-full flex items-center
                  px-4 py-2.5
                  rounded-lg
                  transition-all duration-200
                  group
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-sidebar-foreground hover:bg-gray-100'
                  }
                `}
            >
          {/* Icon - Fixed width for alignment */}
          <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
            {Icon && <Icon className="w-5 h-5" strokeWidth={1.5} />}
          </div>
          
          {/* Label - Flex-1 for spacing */}
          <span className="
            flex-1 
            ml-3 
            text-left 
            text-sm 
            font-normal
            leading-5
            truncate
          ">
            {item.label}
          </span>
        </Link>
      </li>
    );
  };

  // useEffect(() => {
  //   navigationItems.map(menu => {
  //     menu.children?.map(children => {
  //       if(children.id === activeSection) {
  //         toggleExpanded(menu.id);
  //       }
  //     })
  //   });

  // }, []);

  useEffect(() => {
    navigationItems.forEach(menu => {
      if (menu.children?.some(child => child.id === activeSection)) {
        setExpandedItems(prev =>
          prev.includes(menu.id) ? prev : [...prev, menu.id]
        );
      }
    });
  }, [activeSection]);

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navigationItems.map(item => renderMenuItem(item))}
        </ul>
      </nav>

      {/* User Footer */}
      <div className="px-3 py-3 border-t border-sidebar-border flex-shrink-0">
        <div className="flex items-center gap-3 px-1">
          {/* User Avatar */}
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-blue-600">{initials}</span>
          </div>
          
          {/* User Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate leading-5" title={displayName}>
              {displayName}
            </p>
            {/* <p className="text-xs text-muted-foreground leading-4">{displayRole}</p> */}
          </div>
          
          {/* Logout Button */}
          <button
            className="w-8 h-8 flex items-center justify-center hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors flex-shrink-0"
            title="Logout"
            onClick={() => {
              if (onLogout) {
                if (window.confirm('Are you sure you want to logout?')) {
                  onLogout();
                }
              }
            }}
          >
            <LogOut className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}