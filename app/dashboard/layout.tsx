'use client';

import Sidebar from '@/app/components/Sidebar';
import { ThemeProvider } from '@/app/context/ThemeContext';
import { SidebarProvider, useSidebar } from '@/app/context/SidebarContext';
import { ReactNode } from 'react';

function DashboardContent({ children }: { children: ReactNode }) {
  const { isOpen } = useSidebar();

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      
      {/* Main Content - responsive to sidebar state */}
      <main className={`flex-1 p-8 transition-all duration-300 ease-in-out ${isOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <DashboardContent>{children}</DashboardContent>
      </SidebarProvider>
    </ThemeProvider>
  );
}
