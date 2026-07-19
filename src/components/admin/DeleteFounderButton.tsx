"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteFounder } from "@/app/actions/founderActions";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export function DeleteFounderButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setErrorMsg("");
    setIsDeleting(true);
    try {
      await deleteFounder(id);
      setOpen(false);
    } catch (error) {
      console.error("Failed to delete founder:", error);
      setErrorMsg("Failed to delete founder. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={isDeleting}
        aria-label="Delete founder"
        className="p-2 text-red-500 hover:bg-red-50 border border-red-100 rounded-lg shadow-sm flex items-center justify-center transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
      >
        <Trash2 size={14} />
      </button>

      <ConfirmDialog
        open={open}
        title="Delete Founder"
        message={errorMsg || "Are you sure you want to delete this founder? This action cannot be undone."}
        confirmLabel="Delete"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirm}
        onCancel={() => {
          setOpen(false);
          setErrorMsg("");
        }}
      />
    </>
  );
}
