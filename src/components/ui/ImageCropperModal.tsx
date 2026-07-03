"use client";

import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { X, ZoomIn, ZoomOut, Check } from "lucide-react";
import getCroppedImg from "@/lib/utils/cropImage";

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
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom: number) => {
    setZoom(zoom);
  };

  const onCropCompleteCallback = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    if (!croppedAreaPixels) return;
    
    try {
      setIsProcessing(true);
      const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels, 0);
      
      if (croppedFile) {
        const croppedImageUrl = URL.createObjectURL(croppedFile);
        onCropComplete(croppedFile, croppedImageUrl);
      }
    } catch (e) {
      console.error(e);
      alert("Something went wrong while cropping the image.");
    } finally {
      setIsProcessing(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-[#867C7D]/10">
          <h3 className="font-display text-lg text-charcoal">Crop Profile Picture</h3>
          <button onClick={onClose} className="p-2 text-[#867C7D] hover:text-charcoal transition-colors rounded-full hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>
        
        <div className="relative w-full h-[300px] sm:h-[400px] bg-gray-50">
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
          <div className="flex items-center gap-4 mb-6">
            <ZoomOut size={20} className="text-[#867C7D]" />
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-labelledby="Zoom"
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-charcoal"
            />
            <ZoomIn size={20} className="text-[#867C7D]" />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-charcoal bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isProcessing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase text-white bg-charcoal hover:bg-charcoal/90 transition-colors disabled:opacity-50"
            >
              {isProcessing ? "Processing..." : (
                <>
                  <Check size={16} /> Save Image
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
