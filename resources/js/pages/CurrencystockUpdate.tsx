import { Sidebar } from '@/components/Sidebar';
import { TopNavBar } from '@/components/TopNavBar';
import { Toaster } from '@/components/ui/sonner';
import { useState } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getBreadcrumbs } from '@/utils/breadcrumbs';
import {CurrencyStockUpdate } from '@/components/master/CurrencyStockUpdate';



export default function CurrencyStockUpdatePage() {
    const [activeSection, setActiveSection] = useState('currencystockupdate');

    return (
        <div className="flex flex-col h-screen bg-background">
            <TopNavBar onNavigate={setActiveSection} />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeSection={activeSection} />
                <main className="flex-1 overflow-auto">
                    <Breadcrumb items={getBreadcrumbs(activeSection)} onNavigate={setActiveSection} />
                    <CurrencyStockUpdate />
                </main>
            </div>
            <Toaster />
        </div>
    );
}