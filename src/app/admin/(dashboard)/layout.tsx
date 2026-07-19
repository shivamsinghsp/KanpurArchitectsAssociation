import React from "react";
import { AdminDashboardShell } from "@/components/admin/AdminDashboardShell";
import { getUnreadInquiriesCount } from "@/app/actions/inquiryActions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const unreadCount = await getUnreadInquiriesCount();

  return <AdminDashboardShell unreadCount={unreadCount}>{children}</AdminDashboardShell>;
}
