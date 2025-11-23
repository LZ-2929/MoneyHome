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
import { Building2, ChevronDown } from 'lucide-react';
import { NotificationCenter, useNotifications } from './NotificationCenter';
import { WebhookSimulator } from './WebhookSimulator';
import { router } from '@inertiajs/react';

interface TopNavBarProps {
  onNavigate?: (section: string) => void;
}

export function TopNavBar({ onNavigate }: TopNavBarProps = {}) {
  const {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
  } = useNotifications();

  return (
    <div className="border-b bg-white">
      <div className="flex items-center h-14">
        {/* Logo/Brand area - matches sidebar header */}
        <div className="w-64 border-r px-6 h-full flex items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sidebar-foreground font-medium">Haratan</h1>
              <p className="text-xs text-muted-foreground">Servicing Pte Ltd</p>
            </div>
          </div>
        </div>
        
        {/* Navigation Menu - Left Side */}
        <div className="px-6 flex items-center gap-1 flex-1">
          {/* Master Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-10 px-4 py-2 text-sm hover:bg-gray-100 rounded-md transition-colors outline-none">
              Master
              <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {/* System submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>System</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64">
                  <DropdownMenuItem onClick={() => router.visit('companymaster')}>Company Master</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('screeningmaster')}>Screening Master</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Currency submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Currency</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64">
                  <DropdownMenuItem onClick={() => router.visit('currency')}>Currency</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('currencymaster')}>Currency Master</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('locationcurrencystock')}>Location Currency Stock</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('dailycurrencyrate')}>Daily Currency Rate</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Agent submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Agent</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64">
                  <DropdownMenuItem onClick={() => router.visit('agentdailyrates')}>
                    Agent Daily Rates
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Admin submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Admin</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64">
                  <DropdownMenuItem>User Group</DropdownMenuItem>
                  <DropdownMenuItem>User</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Others submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Others</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-64">
                  <DropdownMenuItem>Country Master</DropdownMenuItem>
                  <DropdownMenuItem>Nationality Master</DropdownMenuItem>
                  <DropdownMenuItem>Settlement Mode Master</DropdownMenuItem>
                  <DropdownMenuItem>Source Of Income</DropdownMenuItem>
                  <DropdownMenuItem>Employement Type</DropdownMenuItem>
                  <DropdownMenuItem>Bank Master</DropdownMenuItem>
                  <DropdownMenuItem>Swift Master</DropdownMenuItem>
                  <DropdownMenuItem>Purpose Master</DropdownMenuItem>
                  <DropdownMenuItem>Commission Master</DropdownMenuItem>
                  <DropdownMenuItem>MAS Alert list</DropdownMenuItem>
                  <DropdownMenuItem>Haratan Alert list</DropdownMenuItem>
                  <DropdownMenuItem>Relationship Master</DropdownMenuItem>
                  <DropdownMenuItem>Nature of business Master</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Compliance Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-10 px-4 py-2 text-sm hover:bg-gray-100 rounded-md transition-colors outline-none">
              Compliance
              <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72">
              <DropdownMenuItem onClick={() => router.visit('suspicioustransactionreport')}>
                Suspicious Transaction Report (STR)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.visit('highriskcustomer')}>
                High Risk Customer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.visit('setcustomertransactionlimit')}>
                Set Customer Transaction Limit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.visit('transactionscreeningreport')}>
                Transaction Screening Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Reports Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center h-10 px-4 py-2 text-sm hover:bg-gray-100 rounded-md transition-colors outline-none">
              Reports
              <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {/* Transaction Report submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Transaction Report</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-72">
                  <DropdownMenuItem>Buy Sell Transaction Report</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Customer Reports submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Customer Reports</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-72">
                  <DropdownMenuItem onClick={() => router.visit('customerlistcorporate')}>
                    Customer List (Corporate)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('customerlistcash')}>
                    Customer List (Cash)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('customerbalancereport')}>
                    Customer Balance Report
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* TT Report submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>TT Report</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-72">
                  <DropdownMenuItem>TT MAS Report</DropdownMenuItem>
                  <DropdownMenuItem>TT Transaction Summary</DropdownMenuItem>
                  <DropdownMenuItem>TT Transaction Detail</DropdownMenuItem>
                  <DropdownMenuItem>TT Deleted Report</DropdownMenuItem>
                  <DropdownMenuItem>TT History Report</DropdownMenuItem>
                  <DropdownMenuItem>TT Screening Rejected Report</DropdownMenuItem>
                  <DropdownMenuItem>TT Agent Report</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('ttagentreportexportsummary')}>
                    TT Agent Report Export Summary
                  </DropdownMenuItem>
                  <DropdownMenuItem>TT Daily Summary Report</DropdownMenuItem>
                  <DropdownMenuItem>TT Daily Collection Report</DropdownMenuItem>
                  <DropdownMenuItem>TT Audit Report</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* MAS PSN-04 Reports submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>MAS PSN-04 Reports</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-72">
                  <DropdownMenuItem>Monthly Submission Reports</DropdownMenuItem>
                  <DropdownMenuItem>Half - Yearly Submission Reports</DropdownMenuItem>
                  <DropdownMenuItem>Annual Submission Reports</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Profit Report submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Profit Report</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-72">
                  <DropdownMenuItem onClick={() => router.visit('profitsummaryreport')}>
                    Profit Summary Report
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.visit('profittransactiondetails')}>
                    Profit Transaction Details
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Right side - Webhook Simulator & Notifications */}
        <div className="flex items-center gap-3 px-6">
          <WebhookSimulator onAddNotification={addNotification} />
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={markAsRead}
            onMarkAllAsRead={markAllAsRead}
            onDelete={deleteNotification}
            onClearAll={clearAll}
          />
        </div>
      </div>
    </div>
  );
}
