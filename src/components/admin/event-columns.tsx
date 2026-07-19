"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { format } from "date-fns";

export type EventColumnData = {
  id: string;
  title: string;
  startDate: Date;
  status: "draft" | "published" | "cancelled";
  category: string;
};

export const eventColumns: ColumnDef<EventColumnData>[] = [
  {
    accessorKey: "title",
    header: "Event Title",
    cell: ({ row }) => <div className="font-medium">{row.getValue("title")}</div>,
  },
  {
    accessorKey: "startDate",
    header: "Date",
    cell: ({ row }) => {
      const date = row.getValue("startDate") as Date;
      return <div>{format(new Date(date), "MMM d, yyyy")}</div>;
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <div className="capitalize">{row.getValue("category")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge 
          variant={status === "published" ? "default" : status === "draft" ? "secondary" : "destructive"}
          className={status === "published" ? "bg-bronze text-white hover:bg-bronze/80" : ""}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return (
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      );
    },
  },
];
