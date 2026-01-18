'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, BookOpen, ClipboardList, Library, BarChart3, LogOut, Lightbulb, Sparkles, ChevronRight } from 'lucide-react';
import { useSidebar } from '@/app/context/SidebarContext';

const navItems = [
  { name: 'Daily Spark', href: '/dashboard/daily', icon: Zap },
  { name: 'Weekly Spark', href: '/dashboard/weekly', icon: BookOpen },
  { name: 'Assessments', href: '/dashboard/assessments', icon: ClipboardList },
  { name: 'My Library', href: '/dashboard/library', icon: Library },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
];

const externalLinks = [
  { name: 'Smart Teach', href: 'https://login.app.teachingstrategies.com/authn/authentication/userpass-auth', icon: LogOut },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <aside className={`bg-gradient-to-b from-purple-300 via-pink-300 to-rose-300 text-gray-900 flex flex-col h-screen fixed left-0 top-0 shadow-2xl transition-all duration-300 ease-in-out z-50 ${
      isOpen ? 'w-64' : 'w-20'
    }`}>
      {/* Logo */}
      <div className="p-4 border-b-2 border-white border-opacity-30 flex items-center gap-2 justify-between flex-shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="relative flex-shrink-0">
            <Lightbulb className="w-7 h-7 text-yellow-300 drop-shadow-lg" />
            <Sparkles className="w-4 h-4 text-yellow-200 absolute top-0 right-0 animate-pulse" />
          </div>
          {isOpen && (
            <h1 className="text-lg font-black bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent drop-shadow-sm whitespace-nowrap truncate">
              Spark Learning
            </h1>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-white hover:bg-opacity-30 rounded-lg transition-all flex-shrink-0"
          title={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <ChevronRight className={`w-5 h-5 text-gray-900 transition-transform duration-300 ${!isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm uppercase tracking-wide ${
                isActive
                  ? 'bg-white bg-opacity-90 text-purple-700 shadow-lg scale-105'
                  : 'text-gray-800 hover:bg-white hover:bg-opacity-50 hover:scale-102'
              } ${isOpen ? '' : 'justify-center'}`}
              title={!isOpen ? item.name : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* External Links and Settings */}
      <div className="p-4 border-t-2 border-white border-opacity-30 space-y-2">
        {externalLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-gray-800 hover:bg-white hover:bg-opacity-50 transition-all font-bold text-sm uppercase tracking-wide ${
                isOpen ? '' : 'justify-center'
              }`}
              title={!isOpen ? item.name : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span>{item.name}</span>}
            </a>
          );
        })}
      </div>
    </aside>
  );
}
