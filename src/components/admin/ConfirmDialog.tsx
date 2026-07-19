"use client";

import { Loader2 } from "lucide-react";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "default";
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useFocusTrap(open, onCancel);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-charcoal/5 overflow-hidden"
      >
        <div className="p-6">
          <h3 id="confirm-dialog-title" className="font-display text-xl text-charcoal mb-2">
            {title}
          </h3>
          <p id="confirm-dialog-message" className="text-sm text-graphite leading-relaxed">
            {message}
          </p>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 bg-beige/50 border-t border-graphite/10">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-charcoal bg-white border border-graphite/10 hover:bg-beige transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-white transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 ${
              variant === "danger"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-charcoal hover:bg-charcoal/90"
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Processing...
              </>
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
