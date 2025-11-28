import { Remit } from '@/components/Remit';
import { Dashboard  as DashboardComponent} from '@/components/Dashboard';
import { Sidebar } from '@/components/Sidebar';
import { TopNavBar } from '@/components/TopNavBar';
import { Toaster } from '@/components/ui/sonner';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { Remittance } from '@/components/Remittance';
import { BuySell } from '@/components/BuySell';
import { CashCustomer } from '@/components/CashCustomer';
import { CorporateCustomer } from '@/components/CorporateCustomer';
import Currency from '@/components/master/Currency';
import { CurrencyMaster } from '@/components/master/CurrencyMaster';
import { LocationCurrencyStock } from '@/components/master/LocationCurrencyStock';
import { DailyCurrencyRate } from '@/components/master/DailyCurrencyRate';
import { CompanyMaster } from '@/components/master/CompanyMaster';
import { ScreeningMaster } from '@/components/master/ScreeningMaster';
import AgentDailyRates from '@/components/master/AgentDailyRates';
import SuspiciousTransactionReport from '@/components/compliance/SuspiciousTransactionReport';
import HighRiskCustomer from '@/components/compliance/HighRiskCustomer';
import SetCustomerTransactionLimit from '@/components/compliance/SetCustomerTransactionLimit';
import TransactionScreeningReport from '@/components/compliance/TransactionScreeningReport';
import { TransactionListing } from '@/components/TransactionListing';
import { TTAgentReportExportSummary } from '@/components/reports/TTAgentReportExportSummary';
import { CustomerListCash } from '@/components/reports/CustomerListCash';
import { CustomerListCorporate } from '@/components/reports/CustomerListCorporate';
import { CustomerBalanceReport } from '@/components/reports/CustomerBalanceReport';
import { ProfitSummaryReport } from '@/components/reports/ProfitSummaryReport';
import { ProfitTransactionDetails } from '@/components/reports/ProfitTransactionDetails';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getBreadcrumbs } from '@/utils/breadcrumbs';



interface RemitProps {
  initialView?: 'scan' | 'upload' | null;
}
export default function RemitPage({ initialView = null }: RemitProps) {
    const [activeSection, setActiveSection] = useState('remit');
    const [navigationFilter, setNavigationFilter] = useState<any>(null);

    console.log(activeSection)
    const handleDashboardNavigate = (page: string, filter?: any) => {
    // Convert dashboard page names to activeSection names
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

        const mappedPage = pageMapping[page] || page;
        setActiveSection(mappedPage);
        setNavigationFilter(filter);
    };
    
    return (
        <div className="flex flex-col h-screen bg-background">
            <TopNavBar onNavigate={setActiveSection} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
                <main className="flex-1 overflow-auto">
                    <Breadcrumb items={getBreadcrumbs(activeSection)} onNavigate={setActiveSection} />
                    <Remit initialView={initialView}/>
                </main>
            </div>
            <Toaster />
        </div>
    );
}
