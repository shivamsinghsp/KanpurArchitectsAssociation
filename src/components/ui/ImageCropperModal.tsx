"use client";

import React, { useState, useCallback, useEffect } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { X, ZoomIn, ZoomOut, Check } from "lucide-react";
import getCroppedImg from "@/lib/utils/cropImage";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";

interface ImageCropperModalProps {
  imageSrc: string;
  onClose: () => void;
  onCropComplete: (croppedFile: File, croppedImageUrl: string) => void;
  aspect?: number;
}

export default function ImageCropperModal({
  imageSrc,
  onClose,
  onCropComplete,
  aspect = 1,
}: ImageCropperModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const dialogRef = useFocusTrap(true, onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const onCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom: number) => {
    setZoom(zoom);
  };

  const onCropCompleteCallback = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    if (!croppedAreaPixels) return;

    setErrorMsg("");

    try {
      setIsProcessing(true);
      const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels, 0);

      if (croppedFile) {
        const croppedImageUrl = URL.createObjectURL(croppedFile);
        onCropComplete(croppedFile, croppedImageUrl);
        onClose();
      } else {
        setErrorMsg("Could not process the image. Please try a different file.");
      }
    } catch (e) {
      console.error(e);
      setErrorMsg("Something went wrong while cropping the image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="crop-dialog-title"
        className="bg-white rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between p-4 border-b border-graphite/10">
          <h3 id="crop-dialog-title" className="font-display text-lg text-charcoal">
            Crop Profile Picture
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cropper"
            className="p-2 text-graphite hover:text-charcoal transition-colors rounded-full hover:bg-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative w-full h-[300px] sm:h-[400px] bg-beige/50">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            cropShape={aspect === 1 ? "round" : "rect"}
            showGrid={false}
            onCropChange={onCropChange}
            onCropComplete={onCropCompleteCallback}
            onZoomChange={onZoomChange}
          />
        </div>

        <div className="p-6 bg-white">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            <ZoomOut size={20} className="text-graphite shrink-0" aria-hidden="true" />
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-label="Zoom"
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-charcoal"
            />
            <ZoomIn size={20} className="text-graphite shrink-0" aria-hidden="true" />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isProcessing}
              className="px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-charcoal bg-beige hover:bg-beige/80 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isProcessing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-white bg-charcoal hover:bg-charcoal/90 transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
            >
              {isProcessing ? "Processing..." : (
                <>
                  <Check size={16} aria-hidden="true" /> Save Image
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
