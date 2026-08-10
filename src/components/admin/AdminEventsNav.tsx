"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { name: "Events", href: "/admin/events" },
  { name: "Archives", href: "/admin/events/archives" },
] as const;

export function AdminEventsNav() {
  const pathname = usePathname();

  return (
    <div
      className="flex gap-6 mb-8 border-b border-[#867C7D]/10 pb-3 overflow-x-auto"
      role="tablist"
      aria-label="Events admin sections"
    >
      {items.map((item) => {
        const isActive =
          item.href === "/admin/events"
            ? pathname === "/admin/events" ||
              (pathname.startsWith("/admin/events/") &&
                !pathname.startsWith("/admin/events/archives"))
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            role="tab"
            aria-selected={isActive}
            className={`text-[11px] md:text-[12px] font-bold uppercase tracking-[1.5px] pb-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-sm ${
              isActive
                ? "text-charcoal border-b-[3px] border-bronze-accessible"
                : "text-[#867C7D] hover:text-charcoal"
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
