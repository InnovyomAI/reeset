"use client";

import Image from "next/image";
import { useEffect } from "react";

type LightboxProps = {
  src: string;
  type?: "image" | "video";
  onClose: () => void;
};

export default function Lightbox({ src, type = "image", onClose }: LightboxProps) {
  // Escape key closes the lightbox
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-6 top-6 text-white text-3xl font-bold z-50 hover:text-red transition"
        aria-label="Close"
      >
        ×
      </button>

      {/* Content container */}
      <div
        className="relative max-w-5xl w-[90%] md:w-[80%] rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {type === "video" ? (
          <video
            src={src}
            autoPlay
            loop
            playsInline
            muted
            controls
            className="w-full h-auto rounded-lg"
          />
        ) : (
          <Image
            src={src}
            alt="Expanded gallery image"
            width={1200}
            height={800}
            className="w-full h-auto rounded-lg object-contain"
            priority
          />
        )}
      </div>
    </div>
  );
}
