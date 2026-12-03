"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";

interface ProductImageGalleryProps {
  images: string[];
  title: string;
  youtubeUrl?: string;
  pdfUrl?: string;
}

function getYouTubeId(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) return v;
      const parts = parsed.pathname.split("/").filter(Boolean);
      const idx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "v");
      if (idx !== -1 && parts[idx + 1]) {
        return parts[idx + 1];
      }
    }
  } catch {
    // Fallback regex below
  }
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function ProductImageGallery({
  images,
  title,
  youtubeUrl,
  pdfUrl,
}: ProductImageGalleryProps) {
  const [activeMode, setActiveMode] = useState<"image" | "video">("image");
  const [activeImage, setActiveImage] = useState(images[0]);

  if (!images || images.length === 0) return null;

  const youtubeId = getYouTubeId(youtubeUrl);
  const showThumbnails = images.length > 1 || Boolean(youtubeUrl) || Boolean(pdfUrl);

  return (
    <div>
      {/* Main Media Placeholder (Image or Embedded YouTube Video) */}
      <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-center min-h-[400px] relative">
        {activeMode === "video" && youtubeUrl ? (
          youtubeId ? (
            <div className="w-full h-[400px] sm:h-[440px] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={`${title} Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="w-full h-[400px] flex flex-col items-center justify-center bg-gray-900 text-white p-6 text-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FF0000] flex items-center justify-center shadow-lg">
                <Play className="w-7 h-7 fill-white text-white ml-0.5" />
              </div>
              <div>
                <p className="font-bold text-base">Product Demo Video</p>
                <p className="text-xs text-gray-300 mt-1">This video link cannot be embedded directly.</p>
              </div>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF0000] hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors"
              >
                Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )
        ) : (
          <Image
            src={activeImage}
            alt={title}
            width={1200}
            height={900}
            quality={100}
            className="w-full max-h-[600px] object-contain transition-opacity duration-300"
          />
        )}
      </div>

      {/* Thumbnail Strip: Product Images + Video + PDF */}
      {showThumbnails && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
          {images.map((imgSrc, idx) => {
            const isSelected = activeMode === "image" && activeImage === imgSrc;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveImage(imgSrc);
                  setActiveMode("image");
                }}
                className={`w-20 h-20 shrink-0 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 cursor-pointer overflow-hidden transition-all duration-200 ${
                  isSelected
                    ? "border-[#f36a1b] shadow-md ring-2 ring-[#f36a1b]/20 scale-105"
                    : "border-gray-200 hover:border-gray-300 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}

          {/* Video Thumbnail — Plays in main placeholder when clicked */}
          {youtubeUrl && (
            <button
              type="button"
              onClick={() => setActiveMode("video")}
              title="Play product video"
              className={`relative w-20 h-20 shrink-0 rounded-lg border-2 cursor-pointer overflow-hidden transition-all duration-200 bg-gray-900 flex flex-col items-center justify-center group ${
                activeMode === "video"
                  ? "border-[#f36a1b] shadow-md ring-2 ring-[#f36a1b]/20 scale-105"
                  : "border-gray-200 hover:border-red-400 opacity-90 hover:opacity-100"
              }`}
            >
              {youtubeId && (
                <img
                  src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                  alt="Video thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-80 transition-opacity"
                />
              )}
              <div className="relative z-10 w-8 h-8 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
              <span className="relative z-10 mt-1 text-[9px] font-bold uppercase tracking-wider text-white bg-black/60 px-1.5 py-0.5 rounded">
                Video
              </span>
            </button>
          )}

          {/* PDF Thumbnail — Opens file in a new window/tab when clicked */}
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open PDF in new tab"
              className="w-20 h-20 shrink-0 rounded-lg border-2 border-gray-200 hover:border-[#E5252A] bg-white cursor-pointer overflow-hidden transition-all duration-200 flex items-center justify-center p-1.5 group shadow-2xs hover:shadow-md"
            >
              <img
                src="/icons/pdf-icon.png"
                alt="Open PDF brochure"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
              />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
