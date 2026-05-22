"use client";

import { Trash2 } from "lucide-react";
import { useTransition } from "react";
import { deleteArchitect } from "@/app/actions/architectActions";

export function DeleteArchitectButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Are you sure you want to permanently delete this member?")) {
      startTransition(() => {
        deleteArchitect(id);
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-[#867C7D] hover:text-red-600 bg-white border border-[#867C7D]/10 rounded-lg shadow-sm disabled:opacity-50"
      title="Delete Member"
    >
      <Trash2 size={14} />
    </button>
  );
}
