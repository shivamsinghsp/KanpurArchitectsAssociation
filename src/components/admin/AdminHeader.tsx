"use client";

import { LogOut, Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function AdminHeader({ unreadCount = 0 }: { unreadCount?: number }) {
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
    <header className="h-24 bg-white/80 backdrop-blur-md border-b border-[#867C7D]/10 flex items-center justify-between px-10 sticky top-0 z-20">
      <div>
        <h2 className="text-charcoal font-display text-[22px] uppercase tracking-wide">
          Welcome back
        </h2>
        <p className="text-[12px] text-[#867C7D] font-medium tracking-[0.05em] mt-0.5">
          Manage your platform content beautifully.
        </p>
      </div>

      <div className="flex items-center gap-8">
        <Link href="/admin/inquiries" className="relative text-[#867C7D] hover:text-charcoal transition-colors">
          <Bell size={22} />
          {unreadCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] flex items-center justify-center bg-red-500 text-white text-[9px] font-bold rounded-full border-2 border-white px-1">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>
        
        <div className="w-[1px] h-8 bg-[#867C7D]/20"></div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-2.5 text-[12px] font-bold text-[#A89292] hover:text-red-600 tracking-[1.5px] uppercase transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}
