"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Calendar, Settings, Home, LayoutDashboard, Megaphone, Mail, Star } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Members", href: "/admin/architects", icon: Users },
  { name: "Events", href: "/admin/events", icon: Calendar },
  { name: "Founders", href: "/admin/founders", icon: Star },
  { name: "Ad Campaigns", href: "/admin/ads", icon: Megaphone },
  { name: "Inquiries", href: "/admin/inquiries", icon: Mail },
  { name: "Applications", href: "/admin/applications", icon: Users },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-charcoal text-white flex flex-col h-full shrink-0 shadow-2xl z-30">
      <div className="p-8 border-b border-white/10 flex items-center justify-between">
        <div>
          <h2 className="font-display tracking-widest uppercase text-xl text-white">
            Kanpur<span className="text-[#A89292]">.</span>
          </h2>
          <p className="text-[10px] text-[#867C7D] font-bold tracking-[2px] uppercase mt-1">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
        {navItems.map((item) => {
          // Exact match for dashboard, prefix match for others to keep active state on sub-pages
          const isActive = item.href === "/admin" 
            ? pathname === "/admin" 
            : pathname.startsWith(item.href);
            
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                isActive 
                  ? "bg-white/15 text-white font-medium shadow-inner shadow-black/20" 
                  : "text-[#867C7D] hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[13px] tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10">
        <Link 
          href="/" 
          target="_blank"
          className="flex items-center justify-center gap-2 w-full py-3.5 bg-white/5 hover:bg-white/15 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-[#A89292] hover:text-white transition-colors"
        >
          <Home size={16} />
          View Live Site
        </Link>
      </div>
    </aside>
  );
}
