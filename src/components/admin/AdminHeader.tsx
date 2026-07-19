"use client";

import { LogOut, Bell, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface AdminHeaderProps {
  unreadCount?: number;
  onMenuToggle?: () => void;
}

export function AdminHeader({ unreadCount = 0, onMenuToggle }: AdminHeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <header className="h-20 lg:h-24 bg-white/80 backdrop-blur-md border-b border-graphite/10 flex items-center justify-between px-4 md:px-6 lg:px-8 sticky top-0 z-20 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 text-graphite hover:text-charcoal rounded-lg hover:bg-beige transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
        >
          <Menu size={22} />
        </button>
        <div className="min-w-0">
          <h2 className="text-charcoal font-display text-lg md:text-[22px] uppercase tracking-wide truncate">
            Welcome back
          </h2>
          <p className="text-[12px] text-graphite font-medium tracking-[0.05em] mt-0.5 truncate hidden sm:block">
            Manage your platform content beautifully.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-8 shrink-0">
        <Link
          href="/admin/inquiries"
          aria-label={unreadCount > 0 ? `View inquiries, ${unreadCount} unread` : "View inquiries"}
          className="relative text-graphite hover:text-charcoal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm p-1"
        >
          <Bell size={22} />
          {unreadCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] flex items-center justify-center bg-red-500 text-white text-[9px] font-bold rounded-full border-2 border-white px-1">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        <div className="w-px h-8 bg-graphite/20 hidden sm:block" />

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 text-[12px] font-bold text-rose hover:text-red-600 tracking-[1.5px] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
