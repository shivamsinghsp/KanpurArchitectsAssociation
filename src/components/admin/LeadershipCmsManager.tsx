"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Edit, ExternalLink, Loader2, Save, X } from "lucide-react";
import ImageCropper from "@/components/admin/ImageCropper";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import {
  getLeadershipProfiles,
  updateLeadershipProfile,
  type LeadershipProfileView,
} from "@/app/actions/leadershipActions";

type Props = {
  initialProfiles: LeadershipProfileView[];
};

const fieldClass =
  "w-full bg-[#F5F0EB]/50 border border-[#867C7D]/10 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-[#B78B5A]/50 transition-all";
const labelClass = "text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase mb-1.5 block";

export function LeadershipCmsManager({ initialProfiles }: Props) {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [editing, setEditing] = useState<LeadershipProfileView | null>(null);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const openEdit = (profile: LeadershipProfileView) => {
    setEditing(profile);
    setError("");
  };

  const closeEdit = () => {
    if (isPending) return;
    setEditing(null);
    setError("");
  };

  const handleSave = (formData: FormData) => {
    if (!editing) return;
    setError("");
    formData.set("roleKey", editing.roleKey);

    startTransition(async () => {
      const result = await updateLeadershipProfile(formData);
      if (!result.success) {
        setError(result.error || "Failed to save.");
        return;
      }
      const next = await getLeadershipProfiles();
      setProfiles(next);
      setEditing(null);
    });
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#B78B5A] mb-2">
            Content Management
          </p>
          <h1 className="font-display text-3xl text-charcoal uppercase tracking-wide">
            Leadership CMS
          </h1>
          <p className="text-[#867C7D] text-sm mt-1 max-w-xl">
            Manage President and General Secretary profiles for the homepage Visionaries section and their public pages.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/#leadership"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-charcoal bg-white border border-[#867C7D]/20 hover:bg-[#F5F0EB] transition-colors"
          >
            <ExternalLink size={14} /> Homepage
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {profiles.map((profile) => (
          <article
            key={profile.roleKey}
            className="bg-white rounded-[24px] border border-[#867C7D]/10 shadow-sm overflow-hidden flex flex-col md:flex-row"
          >
            <div className="relative md:w-[42%] aspect-[4/5] md:aspect-auto md:min-h-[320px] bg-[#F5F0EB] shrink-0">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent md:hidden" />
              <span className="absolute top-4 left-4 inline-flex px-3 py-1.5 rounded-full bg-white/95 text-[#B78B5A] text-[9px] font-bold tracking-[0.2em] uppercase border border-[#B78B5A]/20 shadow-sm">
                {profile.designation}
              </span>
            </div>

            <div className="flex flex-col flex-1 p-6 md:p-7">
              <div className="mb-4">
                <h3 className="font-display text-[22px] md:text-[24px] text-charcoal uppercase tracking-wide leading-tight">
                  {profile.name}
                </h3>
                <p className="hidden md:block text-[11px] font-bold tracking-[0.2em] uppercase text-[#B78B5A] mt-2">
                  {profile.designation}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F0EB]/70 border border-[#867C7D]/10 p-4 mb-5 flex-1">
                <p className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#867C7D] mb-2">
                  Homepage Preview
                </p>
                <p className="text-sm text-charcoal/80 leading-relaxed line-clamp-4 italic">
                  &ldquo;{profile.shortQuote}...&rdquo;
                </p>
              </div>

              <div className="space-y-2 text-[12px] text-[#867C7D] mb-5">
                <div className="flex justify-between gap-3 border-b border-[#867C7D]/10 pb-2">
                  <span>Full message</span>
                  <span className="font-medium text-charcoal">{profile.bodyParagraphs.length} paragraphs</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#867C7D]/10 pb-2">
                  <span>Signature</span>
                  <span className="font-medium text-charcoal truncate max-w-[60%] text-right">
                    {profile.signatureTitle || "—"}
                  </span>
                </div>
              </div>

              <div className="mt-auto flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(profile)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-charcoal text-white px-4 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-[#B78B5A] transition-colors"
                >
                  <Edit size={14} /> Edit Profile
                </button>
                <Link
                  href={profile.href}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase text-charcoal bg-white border border-[#867C7D]/20 hover:bg-[#F5F0EB] transition-colors"
                >
                  <ExternalLink size={14} /> View Page
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {editing && (
        <LeadershipEditModal
          profile={editing}
          isPending={isPending}
          error={error}
          onClose={closeEdit}
          onSubmit={handleSave}
        />
      )}
    </div>
  );
}

function LeadershipEditModal({
  profile,
  isPending,
  error,
  onClose,
  onSubmit,
}: {
  profile: LeadershipProfileView;
  isPending: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
}) {
  const dialogRef = useFocusTrap(true, onClose);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="leadership-edit-title"
        className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl border border-charcoal/5 overflow-hidden max-h-[92vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#867C7D]/10 shrink-0">
          <div>
            <h3 id="leadership-edit-title" className="font-display text-xl text-charcoal uppercase tracking-wide">
              Edit {profile.designation}
            </h3>
            <p className="text-xs text-[#867C7D] mt-0.5">
              Updates apply to homepage Visionaries and {profile.href}
            </p>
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

        <form action={onSubmit} className="overflow-y-auto p-6 space-y-6">
          <input type="hidden" name="roleKey" value={profile.roleKey} />

          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#F5F0EB] text-[#B78B5A] text-[11px] font-bold flex items-center justify-center">
                1
              </span>
              <h4 className="text-[12px] font-bold tracking-[1.5px] uppercase text-charcoal">Portrait Photo</h4>
            </div>
            <ImageCropper aspectRatio={4 / 5} existingImage={profile.image} />
            <p className="text-[10px] text-[#867C7D]">
              Use a clear portrait. Crop keeps a consistent look on homepage and detail pages.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#F5F0EB] text-[#B78B5A] text-[11px] font-bold flex items-center justify-center">
                2
              </span>
              <h4 className="text-[12px] font-bold tracking-[1.5px] uppercase text-charcoal">Basic Details</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-name" className={labelClass}>Name *</label>
                <input id="lead-name" name="name" required defaultValue={profile.name} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="lead-designation" className={labelClass}>Designation *</label>
                <input
                  id="lead-designation"
                  name="designation"
                  required
                  defaultValue={profile.designation}
                  className={fieldClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="lead-quote" className={labelClass}>Homepage Short Quote *</label>
              <textarea
                id="lead-quote"
                name="shortQuote"
                required
                rows={3}
                defaultValue={profile.shortQuote}
                className={`${fieldClass} resize-y`}
              />
              <p className="text-[10px] text-[#867C7D] mt-1.5">
                Shown on the homepage Visionaries cards before “See more”.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#F5F0EB] text-[#B78B5A] text-[11px] font-bold flex items-center justify-center">
                3
              </span>
              <h4 className="text-[12px] font-bold tracking-[1.5px] uppercase text-charcoal">Full Message</h4>
            </div>
            <textarea
              name="body"
              required
              rows={10}
              defaultValue={profile.bodyParagraphs.join("\n\n")}
              className={`${fieldClass} resize-y leading-relaxed`}
            />
            <p className="text-[10px] text-[#867C7D]">
              Separate paragraphs with a blank line. This is the full page content.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#F5F0EB] text-[#B78B5A] text-[11px] font-bold flex items-center justify-center">
                4
              </span>
              <h4 className="text-[12px] font-bold tracking-[1.5px] uppercase text-charcoal">Signature Block</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-sign-name" className={labelClass}>Signature Name</label>
                <input
                  id="lead-sign-name"
                  name="signatureName"
                  defaultValue={profile.signatureName}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="lead-sign-title" className={labelClass}>Signature Title</label>
                <input
                  id="lead-sign-title"
                  name="signatureTitle"
                  defaultValue={profile.signatureTitle}
                  placeholder="President, KAA"
                  className={fieldClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="lead-sign-lines" className={labelClass}>
                Credential Lines <span className="normal-case tracking-normal font-medium">(one per line)</span>
              </label>
              <textarea
                id="lead-sign-lines"
                name="signatureLines"
                rows={3}
                defaultValue={profile.signatureLines.join("\n")}
                className={`${fieldClass} resize-y`}
              />
            </div>
          </section>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">{error}</div>
          )}

          <div className="pt-1 flex justify-end gap-3 sticky bottom-0 bg-white pb-1">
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
                  <Save size={14} /> Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
