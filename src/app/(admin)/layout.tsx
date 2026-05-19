import React from 'react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-charcoal dark:text-ivory">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 dark:bg-graphite dark:border-white/10 hidden md:block">
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-white/10">
            <h1 className="text-xl font-bold tracking-tight">Kanpur<span className="text-lime">.</span>Admin</h1>
          </div>
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              <li>
                <Link href="/admin" className="flex items-center px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin/architects" className="flex items-center px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  Architects
                </Link>
              </li>
              <li>
                <Link href="/admin/events" className="flex items-center px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/admin/cms" className="flex items-center px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  CMS
                </Link>
              </li>
              <li>
                <Link href="/admin/ads" className="flex items-center px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  Advertisements
                </Link>
              </li>
            </ul>
          </nav>
          <div className="p-4 border-t border-gray-200 dark:border-white/10">
            <button className="w-full px-4 py-2 text-sm text-center bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 dark:bg-white/10 dark:text-ivory dark:hover:bg-white/20 transition-colors">
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 dark:bg-graphite dark:border-white/10 flex items-center px-6 justify-between flex-shrink-0">
          <div className="flex items-center md:hidden">
            <h1 className="text-xl font-bold tracking-tight">Kanpur<span className="text-lime">.</span>Admin</h1>
          </div>
          <div className="hidden md:flex flex-1">
            {/* Breadcrumbs could go here */}
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm">Admin User</div>
            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-white/20 flex items-center justify-center">A</div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
