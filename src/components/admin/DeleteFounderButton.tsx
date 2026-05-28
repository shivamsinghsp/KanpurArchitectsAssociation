"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteFounder } from "@/app/actions/founderActions";

export function DeleteFounderButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this founder?")) {
      setIsDeleting(true);
      try {
        await deleteFounder(id);
      } catch (error) {
        console.error("Failed to delete founder:", error);
        alert("Failed to delete founder.");
        setIsDeleting(false);
      }
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 text-red-500 hover:bg-red-50 border border-red-100 rounded-lg shadow-sm flex items-center justify-center transition-colors disabled:opacity-50"
      title="Delete Founder"
    >
      <Trash2 size={14} />
    </button>
  );
}
