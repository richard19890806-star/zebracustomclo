"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface ProductImage {
  src: string;
  type: "product" | "model" | "detail";
  alt?: string;
}

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeType, setActiveType] = useState<"all" | "product" | "model" | "detail">("all");
  const [isZoomed, setIsZoomed] = useState(false);

  const filteredImages = activeType === "all" 
    ? images 
    : images.filter(img => img.type === activeType);

  const activeImage = filteredImages[activeIndex];

  const groupedImages = {
    product: images.filter(img => img.type === "product"),
    model: images.filter(img => img.type === "model"),
    detail: images.filter(img => img.type === "detail"),
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
  };

  const getDisplayImages = () => {
    if (activeType !== "all") return filteredImages;
    return images;
  };

  return (
    <div className="space-y-4">
      {/* Image Type Tabs */}
      <div className="flex gap-2 border-b border-zebra-gray-100 pb-3">
        <button
          onClick={() => { setActiveType("all"); setActiveIndex(0); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeType === "all" 
              ? "bg-zebra-yellow text-zebra-black" 
              : "bg-zebra-gray-50 text-zebra-gray-600 hover:bg-zebra-gray-100"
          }`}
        >
          全部 ({images.length})
        </button>
        <button
          onClick={() => { setActiveType("product"); setActiveIndex(0); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeType === "product" 
              ? "bg-zebra-yellow text-zebra-black" 
              : "bg-zebra-gray-50 text-zebra-gray-600 hover:bg-zebra-gray-100"
          }`}
        >
          白底图 ({groupedImages.product.length})
        </button>
        <button
          onClick={() => { setActiveType("model"); setActiveIndex(0); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeType === "model" 
              ? "bg-zebra-yellow text-zebra-black" 
              : "bg-zebra-gray-50 text-zebra-gray-600 hover:bg-zebra-gray-100"
          }`}
        >
          模特图 ({groupedImages.model.length})
        </button>
        <button
          onClick={() => { setActiveType("detail"); setActiveIndex(0); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeType === "detail" 
              ? "bg-zebra-yellow text-zebra-black" 
              : "bg-zebra-gray-50 text-zebra-gray-600 hover:bg-zebra-gray-100"
          }`}
        >
          细节图 ({groupedImages.detail.length})
        </button>
      </div>

      {/* Main Image */}
      <div className="relative">
        <div 
          className={`relative aspect-[3/4] bg-zebra-gray-50 rounded-3xl overflow-hidden border border-zebra-gray-100 cursor-zoom-in ${
            isZoomed ? "fixed inset-4 z-50 bg-black/90 flex items-center justify-center" : ""
          }`}
          onClick={() => !isZoomed && setIsZoomed(true)}
        >
          {activeImage && (
            <Image
              src={activeImage.src}
              alt={activeImage.alt || `${productName} - Image ${activeIndex + 1}`}
              fill
              className={`object-contain ${isZoomed ? "max-w-full max-h-full" : ""}`}
              priority
              sizes={isZoomed ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
            />
          )}
          
          {/* Navigation Arrows */}
          {filteredImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Zoom indicator */}
          {!isZoomed && (
            <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-colors">
              <ZoomIn className="w-5 h-5 text-zebra-gray-600" />
            </div>
          )}

          {/* Close zoom button */}
          {isZoomed && (
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-colors text-zebra-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Image counter */}
        {filteredImages.length > 1 && (
          <div className="absolute bottom-4 left-4 bg-zebra-black/60 text-white text-sm px-3 py-1 rounded-full">
            {activeIndex + 1} / {filteredImages.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {filteredImages.length > 1 && (
        <div className="grid grid-cols-6 gap-2">
          {filteredImages.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              onClick={() => handleThumbnailClick(idx)}
              className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                idx === activeIndex
                  ? "border-zebra-yellow ring-2 ring-zebra-yellow ring-offset-2"
                  : "border-zebra-gray-100 hover:border-zebra-gray-300"
              }`}
            >
              <Image
                src={img.src}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="100px"
              />
              {/* Type badge */}
              <span className="absolute bottom-1 left-1 bg-zebra-black/60 text-white text-[8px] px-1 rounded">
                {img.type === "product" ? "白底" : img.type === "model" ? "模特" : "细节"}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}