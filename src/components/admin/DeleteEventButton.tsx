"use client";

import { Trash2 } from "lucide-react";
import { useTransition } from "react";
import { deleteEvent } from "@/app/actions/eventActions";

export function DeleteEventButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Are you sure you want to permanently delete this event?")) {
      startTransition(() => {
        deleteEvent(id);
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-[#867C7D] hover:text-red-600 bg-white border border-[#867C7D]/10 rounded-lg shadow-sm disabled:opacity-50"
      title="Delete Event"
    >
      <Trash2 size={14} />
    </button>
  );
}
