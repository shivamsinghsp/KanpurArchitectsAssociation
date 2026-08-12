"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Calendar, Settings, Home, LayoutDashboard, Megaphone, Mail, Star, X, FileText } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Members", href: "/admin/architects", icon: Users },
  { name: "Events", href: "/admin/events", icon: Calendar },
  { name: "Founders", href: "/admin/founders", icon: Star },
  { name: "Leadership CMS", href: "/admin/cms", icon: FileText },
  { name: "Ad Campaigns", href: "/admin/ads", icon: Megaphone },
  { name: "Inquiries", href: "/admin/inquiries", icon: Mail },
  { name: "Applications", href: "/admin/applications", icon: Users },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

interface AdminSidebarProps {
  open?: boolean;
  onNavigate?: () => void;
}

export function AdminSidebar({ open = false, onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-charcoal text-white flex flex-col h-full shrink-0 shadow-2xl transform transition-transform duration-200 ease-out ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div className="p-6 lg:p-8 border-b border-white/10 flex items-center justify-between">
        <div>
          <h2 className="font-display tracking-widest uppercase text-xl text-white">
            Kanpur<span className="text-rose">.</span>
          </h2>
          <p className="text-[10px] text-graphite font-bold tracking-[2px] uppercase mt-1">Admin Panel</p>
        </div>
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close menu"
          className="lg:hidden p-2 text-graphite hover:text-white rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 p-4 lg:p-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 ${
                isActive
                  ? "bg-white/15 text-white font-medium shadow-inner shadow-black/20"
                  : "text-graphite hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[13px] tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 lg:p-6 border-t border-white/10">
        <Link
          href="/"
          target="_blank"
          onClick={onNavigate}
          className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/15 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-rose hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
        >
          <Home size={16} />
          View Live Site
        </Link>
      </div>
    </aside>
  );
}
