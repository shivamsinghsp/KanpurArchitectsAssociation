"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  GripVertical,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  deleteArchiveImage,
  deleteArchiveImages,
  getArchiveImages,
  reorderArchiveImages,
  uploadArchiveImage,
  type ArchiveImageView,
} from "@/app/actions/archiveActions";
import {
  ARCHIVE_MAX_FILE_SIZE_BYTES,
  validateArchiveImageFile,
} from "@/lib/archiveImageValidation";

type UploadItemStatus = "waiting" | "uploading" | "uploaded" | "error";

type UploadItem = {
  localId: string;
  file: File;
  previewUrl: string;
  status: UploadItemStatus;
  error?: string;
};

type Props = {
  initialImages: ArchiveImageView[];
};

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ArchiveManager({ initialImages }: Props) {
  const [images, setImages] = useState(initialImages);
  const [queue, setQueue] = useState<UploadItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const [isReordering, setIsReordering] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef(images);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  const selectedIds = Object.keys(selected).filter((id) => selected[id]);

  const addFiles = useCallback((fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    const errors: string[] = [];
    const accepted: File[] = [];

    for (const file of files) {
      const validation = validateArchiveImageFile({
        type: file.type,
        size: file.size,
        name: file.name,
      });
      if (!validation.ok) {
        errors.push(`${file.name}: ${validation.error}`);
        continue;
      }
      accepted.push(file);
    }

    if (errors.length > 0) {
      setActionError(errors.slice(0, 3).join(" "));
    } else if (accepted.length > 0) {
      setActionError("");
    }

    if (accepted.length === 0) return;

    setQueue((currentQueue) => {
      const working = [...currentQueue];
      for (const file of accepted) {
        const isDuplicate = working.some(
          (q) =>
            q.file.name === file.name &&
            q.file.size === file.size &&
            q.file.lastModified === file.lastModified
        );
        if (isDuplicate) continue;

        working.push({
          localId: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          previewUrl: URL.createObjectURL(file),
          status: "waiting",
        });
      }
      return working;
    });
  }, []);

  const removeQueued = (localId: string) => {
    setQueue((prev) => {
      const item = prev.find((q) => q.localId === localId);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((q) => q.localId !== localId);
    });
  };

  const clearFinishedQueue = () => {
    setQueue((prev) => {
      prev.forEach((item) => {
        if (item.status === "uploaded") URL.revokeObjectURL(item.previewUrl);
      });
      return prev.filter((item) => item.status !== "uploaded");
    });
  };

  const startUpload = async () => {
    if (isUploading) return;
    const pending = queue.filter((q) => q.status === "waiting" || q.status === "error");
    if (pending.length === 0) return;

    setIsUploading(true);
    setActionError("");

    for (const item of pending) {
      setQueue((prev) =>
        prev.map((q) =>
          q.localId === item.localId
            ? { ...q, status: "uploading", error: undefined }
            : q
        )
      );

      try {
        const formData = new FormData();
        formData.append("image", item.file);
        const result = await uploadArchiveImage(formData);

        if (!result.success || !result.image) {
          setQueue((prev) =>
            prev.map((q) =>
              q.localId === item.localId
                ? {
                    ...q,
                    status: "error",
                    error: result.error || "Upload failed. Please try again.",
                  }
                : q
            )
          );
          continue;
        }

        setImages((prev) => {
          if (prev.some((img) => img.id === result.image!.id)) return prev;
          return [...prev, result.image!];
        });

        setQueue((prev) =>
          prev.map((q) =>
            q.localId === item.localId ? { ...q, status: "uploaded" } : q
          )
        );
      } catch {
        setQueue((prev) =>
          prev.map((q) =>
            q.localId === item.localId
              ? { ...q, status: "error", error: "Upload failed. Please try again." }
              : q
          )
        );
      }
    }

    setIsUploading(false);
  };

  const confirmDeleteOne = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setActionError("");
    try {
      const result = await deleteArchiveImage(deleteTarget);
      if (!result.success) {
        setActionError(result.error || "Delete failed. Please try again.");
        return;
      }
      setImages((prev) => prev.filter((img) => img.id !== deleteTarget));
      setSelected((prev) => {
        const next = { ...prev };
        delete next[deleteTarget];
        return next;
      });
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    setIsDeleting(true);
    setActionError("");
    try {
      const result = await deleteArchiveImages(selectedIds);
      if (!result.success) {
        setActionError(result.error || "Delete failed. Please try again.");
        return;
      }
      setImages((prev) => prev.filter((img) => !selectedIds.includes(img.id)));
      setSelected({});
      setBulkDeleteOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const persistOrder = async (nextImages: ArchiveImageView[]) => {
    setIsReordering(true);
    setActionError("");
    setImages(nextImages);
    try {
      const result = await reorderArchiveImages(nextImages.map((img) => img.id));
      if (!result.success) {
        const fresh = await getArchiveImages();
        setImages(fresh);
        setActionError(result.error || "Reorder failed. Please try again.");
      }
    } catch {
      try {
        const fresh = await getArchiveImages();
        setImages(fresh);
      } catch {
        /* keep local order */
      }
      setActionError("Reorder failed. Please try again.");
    } finally {
      setIsReordering(false);
    }
  };

  const onDragStart = (id: string) => {
    setDragId(id);
  };

  const onDragOverItem = (e: React.DragEvent, overId: string) => {
    e.preventDefault();
    if (!dragId || dragId === overId) return;
    setImages((prev) => {
      const from = prev.findIndex((img) => img.id === dragId);
      const to = prev.findIndex((img) => img.id === overId);
      if (from < 0 || to < 0) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const onDragEnd = async () => {
    if (!dragId) return;
    setDragId(null);
    await persistOrder(imagesRef.current);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === images.length) {
      setSelected({});
      return;
    }
    const next: Record<string, boolean> = {};
    images.forEach((img) => {
      next[img.id] = true;
    });
    setSelected(next);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-charcoal uppercase tracking-wide">
            Archives
          </h1>
          <p className="text-graphite text-sm mt-1">
            Upload and arrange photos for the public Archives gallery.
          </p>
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="bg-charcoal text-white px-6 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-graphite transition-colors flex items-center justify-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
        >
          <ImagePlus size={16} aria-hidden="true" /> Upload Photos
        </button>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {actionError}
        </div>
      )}

      {/* Upload zone */}
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          if (e.currentTarget.contains(e.relatedTarget as Node)) return;
          setDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
        }}
        className={`mb-8 rounded-[20px] border-2 border-dashed bg-white px-6 py-12 text-center transition-colors ${
          dragOver
            ? "border-bronze-accessible bg-[#F5F0EB]/60"
            : "border-[#867C7D]/25"
        }`}
      >
        <Upload
          size={28}
          className="mx-auto mb-4 text-[#B78B5A]"
          aria-hidden="true"
        />
        <p className="text-charcoal font-display text-lg uppercase tracking-wide mb-2">
          Drag &amp; Drop Photos Here
        </p>
        <p className="text-[#867C7D] text-sm mb-5">or Browse Files</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center min-h-11 px-6 rounded-xl border border-[#867C7D]/20 bg-[#F5F0EB] text-charcoal text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
        >
          Browse Files
        </button>
        <p className="mt-4 text-[11px] text-[#867C7D] tracking-wide uppercase">
          JPG / PNG / WEBP / JPEG · Max {formatBytes(ARCHIVE_MAX_FILE_SIZE_BYTES)}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* Upload queue */}
      {queue.length > 0 && (
        <div className="mb-8 card-surface p-4 md:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h2 className="text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
              Upload Queue ({queue.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={clearFinishedQueue}
                disabled={isUploading || !queue.some((q) => q.status === "uploaded")}
                className="px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-[#867C7D]/15 text-[#867C7D] hover:bg-[#F5F0EB] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
              >
                Clear Finished
              </button>
              <button
                type="button"
                onClick={startUpload}
                disabled={isUploading || !queue.some((q) => q.status === "waiting" || q.status === "error")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase bg-charcoal text-white hover:bg-graphite disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
              >
                {isUploading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Start Upload"
                )}
              </button>
            </div>
          </div>

          <ul className="space-y-3">
            {queue.map((item) => (
              <li
                key={item.localId}
                className="flex items-center gap-3 rounded-xl border border-[#867C7D]/10 bg-[#F5F0EB]/40 p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.previewUrl}
                  alt=""
                  className="w-14 h-14 rounded-lg object-cover border border-[#867C7D]/10 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-charcoal font-medium truncate">
                    {item.file.name}
                  </p>
                  <p className="text-[11px] text-[#867C7D] mt-0.5">
                    {formatBytes(item.file.size)}
                    {item.error ? ` · ${item.error}` : null}
                  </p>
                </div>
                <div className="shrink-0 text-[11px] font-bold uppercase tracking-wide">
                  {item.status === "waiting" && (
                    <span className="text-[#867C7D]">Waiting</span>
                  )}
                  {item.status === "uploading" && (
                    <span className="inline-flex items-center gap-1.5 text-[#B78B5A]">
                      <Loader2 size={12} className="animate-spin" />
                      Uploading...
                    </span>
                  )}
                  {item.status === "uploaded" && (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <Check size={14} /> Uploaded
                    </span>
                  )}
                  {item.status === "error" && (
                    <span className="inline-flex items-center gap-1 text-red-600">
                      <X size={14} /> Failed
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeQueued(item.localId)}
                  disabled={item.status === "uploading"}
                  aria-label={`Remove ${item.file.name}`}
                  className="p-2 text-[#867C7D] hover:text-red-600 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 rounded-lg"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Gallery toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="text-[11px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">
          Published Photos ({images.length})
          {isReordering ? " · Saving order..." : ""}
        </h2>
        {images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={toggleSelectAll}
              className="px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-[#867C7D]/15 text-[#867C7D] hover:bg-[#F5F0EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              {selectedIds.length === images.length ? "Deselect All" : "Select All"}
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => setBulkDeleteOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase bg-red-600 text-white hover:bg-red-700 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              <Trash2 size={12} /> Delete Selected
            </button>
          </div>
        )}
      </div>

      {images.length === 0 ? (
        <div className="card-surface p-12 text-center text-[#867C7D]">
          No photos in the Archives yet. Upload photos to get started.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              draggable
              onDragStart={() => onDragStart(image.id)}
              onDragOver={(e) => onDragOverItem(e, image.id)}
              onDragEnd={onDragEnd}
              className={`group relative aspect-square rounded-[16px] overflow-hidden border bg-white transition-shadow ${
                dragId === image.id
                  ? "border-bronze-accessible shadow-lg opacity-90"
                  : "border-[#867C7D]/10"
              }`}
            >
              <Image
                src={image.imageUrl}
                alt={`Archive photo ${index + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity" />

              <button
                type="button"
                onClick={() => toggleSelect(image.id)}
                aria-label={selected[image.id] ? "Deselect photo" : "Select photo"}
                className={`absolute top-2 left-2 w-7 h-7 rounded-md border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 ${
                  selected[image.id]
                    ? "bg-charcoal border-charcoal text-white"
                    : "bg-white/90 border-white text-transparent group-hover:text-[#867C7D]"
                }`}
              >
                <Check size={14} />
              </button>

              <span
                className="absolute top-2 right-2 p-1.5 rounded-md bg-white/90 text-[#867C7D] cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
                title="Drag to reorder"
              >
                <GripVertical size={14} />
              </span>

              <button
                type="button"
                onClick={() => setDeleteTarget(image.id)}
                aria-label={`Delete archive photo ${index + 1}`}
                className="absolute bottom-2 right-2 p-2 rounded-lg bg-white text-red-600 opacity-0 group-hover:opacity-100 transition-opacity focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this photo?"
        message="This photo will be permanently removed from the Archives."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={confirmDeleteOne}
        onCancel={() => setDeleteTarget(null)}
      />

      <ConfirmDialog
        open={bulkDeleteOpen}
        title="Delete selected photos?"
        message={`${selectedIds.length} photo${selectedIds.length === 1 ? "" : "s"} will be permanently removed from the Archives.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={confirmBulkDelete}
        onCancel={() => setBulkDeleteOpen(false)}
      />
    </div>
  );
}
