"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import type { ArchiveImageView } from "@/app/actions/archiveActions";

type Props = {
  images: ArchiveImageView[];
  initialIndex: number;
  open: boolean;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function ArchiveLightbox({
  images,
  initialIndex,
  open,
  onClose,
  onIndexChange,
}: Props) {
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useFocusTrap(open, onClose);
  const index = initialIndex;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const goPrev = useCallback(() => {
    if (images.length === 0) return;
    onIndexChange(index <= 0 ? images.length - 1 : index - 1);
  }, [images.length, index, onIndexChange]);

  const goNext = useCallback(() => {
    if (images.length === 0) return;
    onIndexChange(index >= images.length - 1 ? 0 : index + 1);
  }, [images.length, index, onIndexChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, goPrev, goNext]);

  if (!open || images.length === 0) return null;

  const current = images[index];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-charcoal/90 p-3 sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Archive photo ${index + 1} of ${images.length}`}
        className="relative w-full max-w-6xl h-[min(88vh,900px)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current == null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) < 50) return;
          if (delta > 0) goPrev();
          else goNext();
        }}
      >
        <div className="flex items-center justify-between mb-3 text-white/90 shrink-0">
          <span className="text-[12px] md:text-[13px] font-medium tracking-wide tabular-nums">
            {index + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="min-w-11 min-h-11 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex-1 min-h-0 flex items-center justify-center">
          {images.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-0 z-10 min-w-11 min-h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          <div className="relative w-full h-full mx-10 sm:mx-14">
            <Image
              src={current.imageUrl}
              alt={`Archive photo ${index + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-0 z-10 min-w-11 min-h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

type GalleryProps = {
  images: ArchiveImageView[];
};

export function ArchivesGallery({ images }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(24);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 md:py-32 px-6 text-center border border-[#867C7D]/10 bg-white rounded-[24px] shadow-sm">
        <div className="w-16 h-16 rounded-full bg-[#F5F0EB] border border-[#B78B5A]/20 flex items-center justify-center mb-6 shadow-inner">
          <ZoomIn size={24} className="text-[#B78B5A]" aria-hidden="true" />
        </div>
        <h3 className="text-charcoal font-display text-[20px] md:text-[24px] uppercase tracking-wide mb-3">
          Archives
        </h3>
        <p className="text-[#867C7D] text-[13px] md:text-[14px] font-light max-w-md leading-[1.6]">
          No photos have been added yet.
        </p>
      </div>
    );
  }

  const displayed = images.slice(0, visibleCount);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-charcoal font-display text-2xl md:text-3xl uppercase tracking-wide">
          Archives
        </h2>
        <p className="body-muted-accessible mt-2">
          A visual record of moments from our community gatherings.
        </p>
      </div>

      <div
        className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-5 [column-fill:_balance]"
        role="list"
        aria-label="Photo archives"
      >
        {displayed.map((image, i) => (
          <button
            key={image.id}
            type="button"
            role="listitem"
            onClick={() => {
              const fullIndex = images.findIndex((img) => img.id === image.id);
              setLightboxIndex(fullIndex >= 0 ? fullIndex : i);
              setLightboxOpen(true);
            }}
            className="group relative mb-4 md:mb-5 w-full break-inside-avoid overflow-hidden rounded-[16px] bg-[#F5F0EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            aria-label={`View archive photo ${i + 1}`}
          >
            <div className="relative w-full overflow-hidden">
              {failedIds[image.id] ? (
                <div className="aspect-[4/3] flex items-center justify-center text-[#867C7D] text-[12px] px-4 text-center">
                  Photo unavailable
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- natural height for masonry without fixed aspect
                <img
                  src={image.imageUrl}
                  alt={`Archive photo ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [image.id]: true }))
                  }
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn
                  size={22}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      {images.length > visibleCount && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 24)}
            className="px-8 py-3 min-h-11 bg-white border border-bronze-accessible text-bronze-accessible text-[12px] font-bold tracking-[2px] uppercase rounded-[8px] hover:bg-bronze-accessible hover:text-white transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
          >
            Load More Photos
          </button>
        </div>
      )}

      <ArchiveLightbox
        images={images}
        initialIndex={lightboxIndex}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
