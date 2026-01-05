import { Dashboard  as DashboardComponent} from '@/components/Dashboard';
import { Sidebar } from '@/components/Sidebar';
import { TopNavBar } from '@/components/TopNavBar';
import { Toaster } from '@/components/ui/sonner';
import { getBreadcrumbs } from '@/utils/breadcrumbs';
import { useState } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';



export default function DashboardPage() {
    const [activeSection, setActiveSection] = useState('dashboard');

    return (
        <div className="flex flex-col h-screen bg-background">
            <TopNavBar onNavigate={setActiveSection} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} />
                <main className="flex-1 overflow-auto">
                <Breadcrumb items={getBreadcrumbs(activeSection)} onNavigate={setActiveSection} />
                <DashboardComponent />
                </main>
            </div>
            <Toaster />
        </div>
    );
}
