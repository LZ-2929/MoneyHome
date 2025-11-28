import { Sidebar } from '@/components/Sidebar';
import { TopNavBar } from '@/components/TopNavBar';
import { Toaster } from '@/components/ui/sonner';
import { useState } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getBreadcrumbs } from '@/utils/breadcrumbs';
import { CompanyMaster } from '@/components/master/CompanyMaster';
import { UserRolesManagement } from '@/components/UserRolesManagement';



export default function UserRoleManagementPage() {
    const [activeSection, setActiveSection] = useState('userrolesmanagement');

    return (
        <div className="flex flex-col h-screen bg-background">
            <TopNavBar onNavigate={setActiveSection} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
                <main className="flex-1 overflow-auto">
                    <Breadcrumb items={getBreadcrumbs(activeSection)} onNavigate={setActiveSection} />
                    <UserRolesManagement />
                </main>
            </div>
            <Toaster />
        </div>
    );
}
