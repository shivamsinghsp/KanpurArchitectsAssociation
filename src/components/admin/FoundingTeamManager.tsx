"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { Edit, UserPlus, Trash2, X, Loader2, Save } from "lucide-react";
import ImageCropper from "@/components/admin/ImageCropper";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  clearFoundingTeamSlot,
  getFoundingTeamSlots,
  saveFoundingTeamSlot,
  type FoundingTeamSlotView,
} from "@/app/actions/founderActions";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

type Props = {
  initialSlots: FoundingTeamSlotView[];
};

export function FoundingTeamManager({ initialSlots }: Props) {
  const [slots, setSlots] = useState(initialSlots);
  const [editingSlot, setEditingSlot] = useState<1 | 2 | 3 | null>(null);
  const [clearSlot, setClearSlot] = useState<1 | 2 | 3 | null>(null);
  const [formError, setFormError] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isClearing, setIsClearing] = useState(false);

  const active = editingSlot ? slots.find((s) => s.slot === editingSlot) : null;
  const isConfigure = Boolean(editingSlot && !active?.member);

  const reloadSlots = async () => {
    const next = await getFoundingTeamSlots();
    setSlots(next);
  };

  const handleSave = (formData: FormData) => {
    setFormError("");
    startTransition(async () => {
      const result = await saveFoundingTeamSlot(formData);
      if (!result.success) {
        setFormError(result.error || "Failed to save.");
        return;
      }
      setEditingSlot(null);
      await reloadSlots();
    });
  };

  const handleClear = async () => {
    if (!clearSlot) return;
    setIsClearing(true);
    try {
      const result = await clearFoundingTeamSlot(clearSlot);
      if (!result.success) {
        setFormError(result.error || "Failed to clear slot.");
        return;
      }
      setClearSlot(null);
      await reloadSlots();
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">
          Founding Team Management
        </h1>
        <p className="text-[#867C7D] text-sm mt-1">
          Manage the three founding team profiles displayed on the website.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {slots.map(({ slot, member }) => (
          <div
            key={slot}
            className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm overflow-hidden flex flex-col"
          >
            <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[#867C7D]/10">
              <span className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
                Position {slot}
              </span>
              {member && (
                <button
                  type="button"
                  onClick={() => setClearSlot(slot)}
                  className="p-2 text-red-500 hover:bg-red-50 border border-red-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
                  aria-label={`Clear position ${slot}`}
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>

            {member ? (
              <>
                <div className="relative aspect-[4/5] bg-[#F5F0EB]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-xl text-charcoal uppercase tracking-wide">
                    {member.name}
                  </h3>
                  <p className="text-[12px] font-bold tracking-[1.5px] text-[#B78B5A] uppercase mt-1">
                    {member.designation}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormError("");
                      setEditingSlot(slot);
                    }}
                    className="mt-5 w-full bg-charcoal text-white px-4 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#B78B5A] transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit size={14} /> Edit
                  </button>
                </div>
              </>
            ) : (
              <div className="p-8 flex flex-col items-center justify-center text-center flex-1 min-h-[320px]">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] border border-[#867C7D]/15 flex items-center justify-center mb-4">
                  <UserPlus size={22} className="text-[#867C7D]" />
                </div>
                <p className="text-sm font-medium text-charcoal mb-1">Empty</p>
                <p className="text-xs text-[#867C7D] mb-6 max-w-[200px]">
                  No team member configured for this position.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormError("");
                    setEditingSlot(slot);
                  }}
                  className="bg-white border border-[#867C7D]/20 text-charcoal px-5 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#F5F0EB] transition-colors"
                >
                  Configure
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {editingSlot && (
        <SlotFormModal
          slot={editingSlot}
          member={active?.member ?? null}
          isConfigure={isConfigure}
          isPending={isPending}
          formError={formError}
          onClose={() => {
            if (!isPending) setEditingSlot(null);
          }}
          onSubmit={handleSave}
        />
      )}

      <ConfirmDialog
        open={clearSlot !== null}
        title="Clear Position"
        message="Remove this founding team member from the website? The position will remain available to configure later."
        confirmLabel="Clear"
        variant="danger"
        isLoading={isClearing}
        onConfirm={handleClear}
        onCancel={() => setClearSlot(null)}
      />
    </div>
  );
}

function SlotFormModal({
  slot,
  member,
  isConfigure,
  isPending,
  formError,
  onClose,
  onSubmit,
}: {
  slot: 1 | 2 | 3;
  member: FoundingTeamSlotView["member"];
  isConfigure: boolean;
  isPending: boolean;
  formError: string;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
}) {
  const dialogRef = useFocusTrap(true, onClose);
  const [selectedSlot, setSelectedSlot] = useState<1 | 2 | 3>(slot);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="slot-form-title"
        className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-charcoal/5 overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#867C7D]/10">
          <div>
            <h3 id="slot-form-title" className="font-display text-xl text-charcoal uppercase tracking-wide">
              {isConfigure ? "Configure" : "Edit"} Position {slot}
            </h3>
            <p className="text-xs text-[#867C7D] mt-0.5">Founding team member</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="p-2 text-[#867C7D] hover:text-charcoal rounded-lg transition-colors disabled:opacity-50"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form action={onSubmit} className="overflow-y-auto p-6 space-y-5">
          <input type="hidden" name="memberId" value={member?.id || ""} />
          <input type="hidden" name="slot" value={selectedSlot} />

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
              Profile Image {isConfigure ? "*" : ""}
            </label>
            <ImageCropper aspectRatio={4 / 5} existingImage={member?.image} />
            <p className="text-[10px] text-[#867C7D]">
              Supported: JPG, PNG, WebP. Image is cropped to a consistent portrait ratio.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="ft-name" className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
              Name *
            </label>
            <input
              id="ft-name"
              name="name"
              required
              defaultValue={member?.name || ""}
              placeholder="e.g. Shivam Singh"
              className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="ft-designation" className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
              Designation *
            </label>
            <input
              id="ft-designation"
              name="designation"
              required
              defaultValue={member?.designation || ""}
              placeholder="e.g. Founder, Co-Founder, Treasurer"
              className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
            />
          </div>

          {member && (
            <div className="space-y-2">
              <label htmlFor="ft-move" className="text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
                Move to
              </label>
              <select
                id="ft-move"
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(Number(e.target.value) as 1 | 2 | 3)}
                className="w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all"
              >
                <option value={1}>Position 1</option>
                <option value={2}>Position 2</option>
                <option value={3}>Position 3</option>
              </select>
              <p className="text-[10px] text-[#867C7D]">
                Moving to an occupied position swaps the two members.
              </p>
            </div>
          )}

          {formError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
              {formError}
            </div>
          )}

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="px-5 py-2.5 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-charcoal bg-white border border-[#867C7D]/20 hover:bg-[#F5F0EB] transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-white bg-charcoal hover:bg-[#B78B5A] transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save size={14} /> Save
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
