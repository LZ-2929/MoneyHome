import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  Wallet,
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  AlertTriangle,
  BarChart3,
  RefreshCw,
  Send,
  FileWarning,
  Activity,
  UserX,
  Target,
  MessageSquare,
  Bell,
  ArrowRight,
  Banknote,
  CircleDollarSign,
  Award
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart
} from 'recharts';
import { router } from '@inertiajs/react';

interface DashboardProps {
  onNavigate?: (page: string, filter?: any) => void;
  userRole?: 'management' | 'staff';
}

export function Dashboard({ onNavigate, userRole = 'staff' }: DashboardProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  // Mock data for transaction summary
  const transactionStats = {
    successful: 154,
    pending: 21,
    failed: 5,
    total: 180
  };

  // Mock data for profit
  const profitData = {
    current: 25000,
    change: 4.2,
    currency: 'SGD'
  };

  // Mock data for wallet overview
  const walletData = [
    { currency: 'SGD', balance: 128450.50, todayDeals: 42, color: 'bg-blue-500', change: 2.3 },
    { currency: 'MYR', balance: 245800.75, todayDeals: 28, color: 'bg-teal-500', change: -1.2 },
    { currency: 'USD', balance: 95200.00, todayDeals: 15, color: 'bg-green-500', change: 5.1 }
  ];

  // Mock data for agent performance
  const agentPerformanceData = [
    { name: 'Agent A', volume: 45000, successRate: 98, transactions: 42 },
    { name: 'Agent B', volume: 38500, successRate: 95, transactions: 35 },
    { name: 'Agent C', volume: 32000, successRate: 97, transactions: 28 },
    { name: 'Agent D', volume: 28000, successRate: 92, transactions: 24 },
    { name: 'Agent E', volume: 22500, successRate: 96, transactions: 19 }
  ];

  // Mock data for profit trends (monthly)
  const profitTrendData = [
    { month: 'May', profit: 18500, volume: 125000 },
    { month: 'Jun', profit: 21200, volume: 145000 },
    { month: 'Jul', profit: 19800, volume: 135000 },
    { month: 'Aug', profit: 23400, volume: 165000 },
    { month: 'Sep', profit: 22100, volume: 155000 },
    { month: 'Oct', profit: 25000, volume: 178000 }
  ];

  // Mock data for recent activities
  const recentActivities = [
    { 
      type: 'transaction', 
      message: 'Transaction submitted by Agent A', 
      time: '5 min ago',
      link: 'transaction-listing',
      icon: Send,
      color: 'text-blue-600'
    },
    { 
      type: 'rate', 
      message: 'Rate updated by admin', 
      time: '12 min ago',
      link: 'daily-currency-rate',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    { 
      type: 'str', 
      message: 'New STR report filed', 
      time: '1 hour ago',
      link: 'suspicious-transaction-report',
      icon: FileWarning,
      color: 'text-orange-600'
    },
    { 
      type: 'customer', 
      message: 'High-risk customer flagged', 
      time: '2 hours ago',
      link: 'high-risk-customer',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    { 
      type: 'telegram', 
      message: 'Rates updated via Telegram Bot', 
      time: '3 hours ago',
      link: 'agent-daily-rates',
      icon: MessageSquare,
      color: 'text-purple-600'
    }
  ];

  // Mock data for customer status
  const customerStatus = {
    highRisk: 8,
    inactive: 23,
    newThisWeek: 12,
    requiresReview: 5
  };

  // Mock data for KPIs (Management view)
  const kpiData = {
    totalVolume: 1245000,
    conversionMargin: 3.2,
    customersOnboarded: 145,
    avgTransactionSize: 6916
  };

  // Mock data for compliance alerts
  const complianceAlerts = [
    { type: 'High Value Transaction', count: 12, severity: 'medium' },
    { type: 'Suspicious Pattern', count: 3, severity: 'high' },
    { type: 'Limit Exceeded', count: 7, severity: 'medium' },
    { type: 'Pending Screening', count: 5, severity: 'low' }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const handleCardClick = (destination: string, filter?: any) => {
    // if (onNavigate) {
    //   onNavigate(destination, filter);
    // }

    const pageMapping: { [key: string]: string } = {
        'transaction-listing': 'transactionlisting',
        'profit-analysis': 'dashboard', // Placeholder - can be updated when profit page is created
        'agent-vs-currency': 'dashboard', // Placeholder
        'high-risk-customer': 'highriskcustomer',
        'suspicious-transaction-report': 'suspicioustransactionreport',
        'transaction-screening-report': 'transactionscreeningreport',
        'daily-currency-rate': 'dailycurrencyrate',
        'agent-daily-rates': 'agentdailyrates',
        'cash-customer': 'cashcustomer',
        'corporate-customer': 'corporatecustomer',
        'remit': 'remit',
        'compliance-center': 'suspicioustransactionreport',
        'agent-profile': 'agentdailyrates',
        'reports': 'dashboard' // Placeholder
        };

        console.log(destination);
        const mappedPage = pageMapping[destination] || destination;
        router.visit(mappedPage);
  };

  const handleTelegramBotOpen = () => {
    // Open Telegram bot in new window
    window.open('https://t.me/your_bot_name', '_blank');
  };

  return (
    <div className="p-6 space-y-6 bg-slate-50">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-slate-900">Dashboard</h1>
          <p className="text-slate-600">
            {userRole === 'management' ? 'Management Overview' : 'Operations Dashboard'} - Haratan Servicing Pte Ltd
          </p>
        </div>
        <div className="flex gap-3 items-center">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Role-based tabs */}
      <Tabs defaultValue={userRole} className="w-full">
        <TabsList>
          <TabsTrigger value="staff">Staff View</TabsTrigger>
          <TabsTrigger value="management">Management View</TabsTrigger>
        </TabsList>

        {/* Staff View */}
        <TabsContent value="staff" className="space-y-6">
          {/* Transaction Summary Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  Transaction Summary
                </span>
                <Badge variant="outline">{selectedPeriod}</Badge>
              </CardTitle>
              <CardDescription>Click on any status to view filtered transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div 
                  className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('transaction-listing', { status: 'all' })}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-slate-600">Total</p>
                    <BarChart3 className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-slate-900">{transactionStats.total}</p>
                  <p className="text-xs text-slate-500 mt-1">All transactions</p>
                </div>

                <div 
                  className="bg-green-50 rounded-lg p-4 hover:bg-green-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('transaction-listing', { status: 'successful' })}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-green-700">Successful</p>
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </div>
                  <p className="text-green-900">{transactionStats.successful}</p>
                  <p className="text-xs text-green-600 mt-1">
                    {((transactionStats.successful / transactionStats.total) * 100).toFixed(1)}% success rate
                  </p>
                </div>

                <div 
                  className="bg-orange-50 rounded-lg p-4 hover:bg-orange-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('transaction-listing', { status: 'pending' })}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-orange-700">Pending</p>
                    <Clock className="w-4 h-4 text-orange-500" />
                  </div>
                  <p className="text-orange-900">{transactionStats.pending}</p>
                  <p className="text-xs text-orange-600 mt-1">Awaiting approval</p>
                </div>

                <div 
                  className="bg-red-50 rounded-lg p-4 hover:bg-red-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('transaction-listing', { status: 'failed' })}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-red-700">Failed</p>
                    <XCircle className="w-4 h-4 text-red-500" />
                  </div>
                  <p className="text-red-900">{transactionStats.failed}</p>
                  <p className="text-xs text-red-600 mt-1">Requires attention</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profit Overview & Wallet Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profit Overview Card */}
            <Card 
              className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
              onClick={() => handleCardClick('profitsummaryreport')}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CircleDollarSign className="w-5 h-5 text-green-600" />
                  Total Profit
                </CardTitle>
                <CardDescription>Click to view detailed profit analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-900">{profitData.currency} {profitData.current.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {profitData.change}% since last month
                      </Badge>
                    </div>
                  </div>
                  <div className="pt-4">
                    <ResponsiveContainer width="100%" height={150}>
                      <AreaChart data={profitTrendData}>
                        <defs>
                          <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                        />
                        <Area type="monotone" dataKey="profit" stroke="#10b981" fill="url(#profitGradient)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Wallet Overview */}
            <Card className="border-slate-200">
              <CardHeader 
                className="cursor-pointer hover:bg-slate-50 transition-colors rounded-t-lg"
                onClick={() => handleCardClick('locationcurrencystock')}
              >
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-blue-600" />
                  Wallet Overview
                  <ArrowRight className="w-4 h-4 ml-auto text-slate-400" />
                </CardTitle>
                <CardDescription>Click header for location stock or currency for agent details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {walletData.map((wallet) => (
                  <div
                    key={wallet.currency}
                    className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors cursor-pointer"
                    onClick={() => handleCardClick('agent-vs-currency', { currency: wallet.currency })}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${wallet.color} flex items-center justify-center`}>
                          <Banknote className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-slate-900">{wallet.currency}</p>
                          <p className="text-xs text-slate-500">{wallet.todayDeals} deals today</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900">
                          {wallet.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </p>
                        <div className={`text-xs flex items-center justify-end gap-1 ${wallet.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {wallet.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {Math.abs(wallet.change)}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-2">
                  <Bell className="w-4 h-4 mr-2" />
                  Set Low Balance Alert
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions for Staff */}
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2"
                  onClick={() => handleCardClick('remit')}
                >
                  <Send className="w-6 h-6 text-blue-600" />
                  <span>Create Transaction</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2"
                  onClick={() => handleCardClick('agent-daily-rates')}
                >
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <span>Submit Rate</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2"
                  onClick={() => handleCardClick('cash-customer')}
                >
                  <Users className="w-6 h-6 text-purple-600" />
                  <span>Update Customer</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2"
                  onClick={() => handleCardClick('transaction-listing')}
                >
                  <BarChart3 className="w-6 h-6 text-teal-600" />
                  <span>View Transactions</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Customer Status & Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customer Status */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Customer Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div 
                  className="flex items-center justify-between p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('high-risk-customer')}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <span className="text-slate-900">High Risk</span>
                  </div>
                  <Badge variant="destructive">{customerStatus.highRisk}</Badge>
                </div>
                <div 
                  className="flex items-center justify-between p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('cash-customer', { filter: 'inactive' })}
                >
                  <div className="flex items-center gap-3">
                    <UserX className="w-5 h-5 text-orange-600" />
                    <span className="text-slate-900">Inactive</span>
                  </div>
                  <Badge variant="secondary" className="bg-orange-200 text-orange-800">
                    {customerStatus.inactive}
                  </Badge>
                </div>
                <div 
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('cash-customer', { filter: 'new' })}
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-green-600" />
                    <span className="text-slate-900">New This Week</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-200 text-green-800">
                    {customerStatus.newThisWeek}
                  </Badge>
                </div>
                <div 
                  className="flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
                  onClick={() => handleCardClick('transaction-screening-report')}
                >
                  <div className="flex items-center gap-3">
                    <FileWarning className="w-5 h-5 text-blue-600" />
                    <span className="text-slate-900">Requires Review</span>
                  </div>
                  <Badge variant="secondary" className="bg-blue-200 text-blue-800">
                    {customerStatus.requiresReview}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card className="border-slate-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  Recent Activity
                </CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleCardClick('activity-log')}
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivities.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => handleCardClick(activity.link)}
                    >
                      <div className={`mt-0.5 ${activity.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-slate-900">{activity.message}</p>
                        <p className="text-xs text-slate-500">{activity.time}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Telegram Bot Integration */}
          <Card className="border-slate-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-600" />
                Telegram Bot Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-slate-900">
                    Stay updated with real-time notifications
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Rates Updated
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      New Submissions
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      Alerts
                    </Badge>
                  </div>
                </div>
                <Button onClick={handleTelegramBotOpen}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Open Telegram Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Management View */}
        <TabsContent value="management" className="space-y-6">
          {/* KPIs Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card 
              className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
              onClick={() => handleCardClick('reports', { metric: 'volume' })}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-600">Total Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-900">SGD {kpiData.totalVolume.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-green-600 mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>12.5% vs last month</span>
                </div>
              </CardContent>
            </Card>

            <Card 
              className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
              onClick={() => handleCardClick('reports', { metric: 'margin' })}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-600">Conversion Margin</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-900">{kpiData.conversionMargin}%</p>
                <div className="flex items-center gap-1 text-xs text-green-600 mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>0.3% improvement</span>
                </div>
              </CardContent>
            </Card>

            <Card 
              className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
              onClick={() => handleCardClick('cash-customer')}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-600">Customers Onboarded</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-900">{kpiData.customersOnboarded}</p>
                <div className="flex items-center gap-1 text-xs text-blue-600 mt-2">
                  <Target className="w-3 h-3" />
                  <span>85% of monthly target</span>
                </div>
              </CardContent>
            </Card>

            <Card 
              className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
              onClick={() => handleCardClick('reports', { metric: 'avg-transaction' })}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-600">Avg Transaction Size</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-900">SGD {kpiData.avgTransactionSize.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-green-600 mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>8.2% increase</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profit Trend Graph & Top Performing Agents */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profit Trend */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Monthly Profit Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={profitTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="profit" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Profit (SGD)"
                      dot={{ fill: '#10b981', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Performing Agents */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Top Performing Agents
                </CardTitle>
                <CardDescription>Click on agent to view detailed profile</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {agentPerformanceData.slice(0, 5).map((agent, index) => (
                    <div
                      key={agent.name}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      onClick={() => handleCardClick('agent-profile', { agent: agent.name })}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-yellow-100 text-yellow-700' :
                          index === 1 ? 'bg-slate-200 text-slate-700' :
                          index === 2 ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-slate-900">{agent.name}</p>
                          <p className="text-xs text-slate-500">{agent.transactions} transactions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900">SGD {agent.volume.toLocaleString()}</p>
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle2 className="w-3 h-3" />
                          {agent.successRate}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Agent Performance Chart */}
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Agent Performance Comparison
              </CardTitle>
              <CardDescription>Transaction volume and success rate by agent</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={agentPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="volume" fill="#3b82f6" name="Volume (SGD)" radius={[8, 8, 0, 0]} />
                  <Bar yAxisId="right" dataKey="successRate" fill="#10b981" name="Success Rate (%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* High Risk Alerts Summary & Transaction Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compliance Alerts */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Compliance Alerts Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {complianceAlerts.map((alert, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => handleCardClick('compliance-center')}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        alert.severity === 'high' ? 'bg-red-500' :
                        alert.severity === 'medium' ? 'bg-orange-500' :
                        'bg-yellow-500'
                      }`} />
                      <span className="text-sm text-slate-900">{alert.type}</span>
                    </div>
                    <Badge 
                      variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
                      className={
                        alert.severity === 'medium' ? 'bg-orange-100 text-orange-800' :
                        alert.severity === 'low' ? 'bg-yellow-100 text-yellow-800' : ''
                      }
                    >
                      {alert.count}
                    </Badge>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => handleCardClick('compliance-center')}
                >
                  View All Compliance Reports
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Transaction Summary (Management view) */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-teal-600" />
                  Transaction Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div 
                    className="text-center p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                    onClick={() => handleCardClick('transaction-listing', { status: 'successful' })}
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-green-900">{transactionStats.successful}</p>
                    <p className="text-xs text-green-600">Successful</p>
                  </div>
                  <div 
                    className="text-center p-4 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors"
                    onClick={() => handleCardClick('transaction-listing', { status: 'pending' })}
                  >
                    <Clock className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <p className="text-orange-900">{transactionStats.pending}</p>
                    <p className="text-xs text-orange-600">Pending</p>
                  </div>
                  <div 
                    className="text-center p-4 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100 transition-colors"
                    onClick={() => handleCardClick('transaction-listing', { status: 'failed' })}
                  >
                    <XCircle className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <p className="text-red-900">{transactionStats.failed}</p>
                    <p className="text-xs text-red-600">Failed</p>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Success Rate</span>
                    <span className="text-sm text-slate-900">
                      {((transactionStats.successful / transactionStats.total) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${(transactionStats.successful / transactionStats.total) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Wallet Overview (Management) */}
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-blue-600" />
                Multi-Currency Wallet Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {walletData.map((wallet) => (
                  <div
                    key={wallet.currency}
                    className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors cursor-pointer"
                    onClick={() => handleCardClick('agent-vs-currency', { currency: wallet.currency })}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-12 h-12 rounded-lg ${wallet.color} flex items-center justify-center`}>
                        <Banknote className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="outline">{wallet.todayDeals} deals</Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{wallet.currency}</p>
                    <p className="text-slate-900 mb-2">
                      {wallet.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <div className={`text-xs flex items-center gap-1 ${wallet.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {wallet.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {Math.abs(wallet.change)}% from yesterday
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
