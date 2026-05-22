import React from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { getUnreadInquiriesCount } from "@/app/actions/inquiryActions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const unreadCount = await getUnreadInquiriesCount();
  
  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F0EB]">
      {/* Sidebar - fixed width */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <AdminHeader unreadCount={unreadCount} />
        
        <main className="flex-1 overflow-y-auto p-10">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
