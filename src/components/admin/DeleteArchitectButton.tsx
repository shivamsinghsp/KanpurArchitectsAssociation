"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteArchitect } from "@/app/actions/architectActions";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export function DeleteArchitectButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    setErrorMsg("");
    startTransition(async () => {
      try {
        await deleteArchitect(id);
        setOpen(false);
      } catch (error) {
        console.error(error);
        setErrorMsg("Failed to delete member. Please try again.");
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={isPending}
        aria-label="Delete member"
        className="p-2 text-graphite hover:text-red-600 bg-white border border-graphite/10 rounded-lg shadow-sm disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
      >
        <Trash2 size={14} />
      </button>

      <ConfirmDialog
        open={open}
        title="Delete Member"
        message={errorMsg || "Are you sure you want to permanently delete this member? This action cannot be undone."}
        confirmLabel="Delete"
        variant="danger"
        isLoading={isPending}
        onConfirm={handleConfirm}
        onCancel={() => {
          setOpen(false);
          setErrorMsg("");
        }}
      />
    </>
  );
}
