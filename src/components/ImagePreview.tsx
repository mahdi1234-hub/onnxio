"use client";

import { useState } from "react";
import { Download, X, ZoomIn } from "lucide-react";
import type { GeneratedImage } from "@/lib/types";

function imageToSvgDataUrl(
  base64Image: string,
  width: number,
  height: number
): string {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <title>AI Generated Marketing Image</title>
  <image width="${width}" height="${height}" xlink:href="${base64Image}"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgContent)}`;
}

export default function ImagePreview({ image }: { image: GeneratedImage }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDownloadSVG = () => {
    const svgUrl = imageToSvgDataUrl(image.url, image.width, image.height);
    const link = document.createElement("a");
    link.href = svgUrl;
    link.download = `onnxio-${image.id}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="group relative mt-3 rounded-xl overflow-hidden border border-black/5 bg-white/30 backdrop-blur-sm animate-fade-in-up">
        <div
          className="relative cursor-pointer"
          onClick={() => setIsExpanded(true)}
        >
          <img
            src={image.url}
            alt={image.prompt}
            className="w-full max-w-[512px] h-auto rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDownloadSVG();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-[#2C2824] rounded-full text-xs font-medium hover:bg-white transition-colors shadow-lg"
            >
              <Download size={12} />
              SVG
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-[#2C2824] rounded-full text-xs font-medium hover:bg-white transition-colors shadow-lg"
            >
              <ZoomIn size={12} />
              View
            </button>
          </div>
        </div>
        <div className="px-3 py-2 text-xs text-[#2C2824]/50 truncate">
          {image.prompt.slice(0, 80)}...
        </div>
      </div>

      {isExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image.url}
              alt={image.prompt}
              className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl object-contain"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={handleDownloadSVG}
                className="flex items-center gap-1.5 px-4 py-2 bg-white/90 backdrop-blur-sm text-[#2C2824] rounded-full text-sm font-medium hover:bg-white transition-colors shadow-lg"
              >
                <Download size={14} />
                Download SVG
              </button>
              <button
                onClick={() => setIsExpanded(false)}
                className="flex items-center justify-center w-9 h-9 bg-white/90 backdrop-blur-sm text-[#2C2824] rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-4 text-white/70 text-sm text-center max-w-xl mx-auto">
              {image.prompt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
