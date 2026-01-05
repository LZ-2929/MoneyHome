import { Remit } from '@/components/Remit';
import { Sidebar } from '@/components/Sidebar';
import { TopNavBar } from '@/components/TopNavBar';
import { Toaster } from '@/components/ui/sonner';
import { useState } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getBreadcrumbs } from '@/utils/breadcrumbs';



interface RemitProps {
  initialView?: 'scan' | 'upload' | null;
}
export default function RemitPage({ initialView = null }: RemitProps) {
    const [activeSection, setActiveSection] = useState('remit');

    return (
        <div className="flex flex-col h-screen bg-background">
            <TopNavBar onNavigate={setActiveSection} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} />
                <main className="flex-1 overflow-auto">
                    <Breadcrumb items={getBreadcrumbs(activeSection)} onNavigate={setActiveSection} />
                    <Remit initialView={initialView}/>
                </main>
            </div>
            <Toaster />
        </div>
    );
}
