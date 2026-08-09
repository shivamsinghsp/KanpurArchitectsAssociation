"use client";

import React, { useState, useCallback } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import getCroppedImg from '@/lib/utils/cropImage';
import { X, Crop as CropIcon } from 'lucide-react';
import Image from 'next/image';

interface ImageCropperProps {
  onCropComplete?: (base64Image: string) => void;
  aspectRatio?: number;
  existingImage?: string;
}

export default function ImageCropper({ onCropComplete, aspectRatio = 4 / 5, existingImage }: ImageCropperProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [finalPreview, setFinalPreview] = useState<string | null>(existingImage || null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileError, setFileError] = useState("");

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const allowed = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
      if (!allowed.includes(file.type)) {
        setFileError("Please choose a JPG, PNG, or WebP image.");
        e.target.value = "";
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        setFileError("Image must be under 8MB.");
        e.target.value = "";
        return;
      }
      setFileError("");
      const imageDataUrl = await readFile(file);
      setImageSrc(imageDataUrl);
      setIsModalOpen(true);
    }
  };

  const onCropCompleteHandler = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const showCroppedImage = useCallback(async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return;
      const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels, 0);
      if (croppedFile) {
        const croppedImageBase64 = await readFile(croppedFile);
        setFinalPreview(croppedImageBase64);
        if (onCropComplete) {
          onCropComplete(croppedImageBase64);
        }
        setIsModalOpen(false);
        setImageSrc(null); // Clear memory
      }
    } catch (e) {
      console.error(e);
    }
  }, [imageSrc, croppedAreaPixels, onCropComplete]);

  return (
    <div className="w-full">
      {/* Hidden input to hold the cropped base64 string for server actions */}
      <input type="hidden" name="croppedImage" value={finalPreview && finalPreview.startsWith('data:image') ? finalPreview : ""} />

      <div className="border-2 border-dashed border-[#867C7D]/20 rounded-xl p-6 bg-[#F5F0EB]/30 hover:bg-[#F5F0EB]/50 transition-colors relative">
        {!finalPreview ? (
          <div className="flex flex-col items-center justify-center text-center">
            <CropIcon className="w-8 h-8 text-[#B78B5A] mb-3" />
            <p className="text-sm font-medium text-charcoal mb-1">Select an Image to Crop</p>
            <p className="text-xs text-[#867C7D] mb-4">You will be able to adjust and crop the image perfectly.</p>
            <label className="cursor-pointer bg-white border border-[#867C7D]/20 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-charcoal hover:bg-gray-50 transition-colors">
              Browse Files
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} className="hidden" />
            </label>
          </div>
        ) : (
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-40 rounded-lg overflow-hidden border-2 border-charcoal/10 flex-shrink-0">
              <Image src={finalPreview} alt="Preview" fill className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#B78B5A] uppercase tracking-wide mb-2">Image Cropped & Ready</p>
              <label className="cursor-pointer inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal hover:text-[#B78B5A] transition-colors border border-charcoal/10 bg-white px-3 py-1.5 rounded-md">
                Change Image
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} className="hidden" />
              </label>
            </div>
          </div>
        )}
      </div>

      {fileError && (
        <p className="mt-2 text-xs text-red-600 font-medium">{fileError}</p>
      )}

      {/* Cropper Modal */}
      {isModalOpen && imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col h-[80vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-display text-xl uppercase tracking-wide text-charcoal">Adjust Image</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            {/* Cropper Area */}
            <div className="relative flex-grow bg-gray-900">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={aspectRatio}
                onCropChange={setCrop}
                onCropComplete={onCropCompleteHandler}
                onZoomChange={setZoom}
              />
            </div>
            
            {/* Modal Footer / Controls */}
            <div className="p-6 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-full sm:w-1/2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Zoom</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#B78B5A]"
                />
              </div>
              <button
                type="button"
                onClick={showCroppedImage}
                className="w-full sm:w-auto bg-charcoal text-white px-8 py-3 rounded-xl text-xs font-bold tracking-[1.5px] uppercase hover:bg-[#B78B5A] transition-colors"
              >
                Save Crop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function readFile(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result as string), false);
    reader.readAsDataURL(file);
  });
}
