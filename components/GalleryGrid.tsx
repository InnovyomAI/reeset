"use client";

import { useState } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/Effects";
import Lightbox from "@/components/Lightbox";

type MediaItem = {
  src: string;
  type: "image" | "video";
};

const mediaItems: MediaItem[] = [
  { src: "/gallery/engine-repair-station.jpg", type: "image" },
  { src: "/gallery/fleet-parked-trucks.jpg", type: "image" },
  { src: "/gallery/garage-interior-1.jpg", type: "image" },
  { src: "/gallery/garage-interior-2.jpg", type: "image" },
  { src: "/gallery/garage-interior-3.jpg", type: "image" },
  { src: "/gallery/reeset-front-entrance.jpg", type: "image" },
  { src: "/gallery/reeset-yard-overview.jpg", type: "image" },
  { src: "/gallery/truck-parts-inventory.jpg", type: "image" },
  { src: "/gallery/truck-repair-workshop.jpg", type: "image" },
  { src: "/gallery/truck-tire-repair.jpg", type: "image" },
  { src: "/videos/garage-interior-tour.mp4", type: "video" },
  { src: "/videos/truck-repair-inshop.mp4", type: "video" },
  { src: "/videos/engine-cleaning-process.mp4", type: "video" },
  { src: "/videos/engine-repair-procedure.mp4", type: "video" },
  { src: "/videos/truck-diagnostics-process.mp4", type: "video" },
];

export default function GalleryGrid() {
  const [selected, setSelected] = useState<MediaItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaItems.map((item, i) => (
          <FadeIn key={i}>
            <div
              className="cursor-pointer overflow-hidden rounded shadow-md hover:scale-[1.02] transition-transform"
              onClick={() => setSelected(item)}
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt="Reeset gallery image"
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover"
                />
              ) : (
                <video src={item.src} className="h-64 w-full object-cover" muted playsInline />
              )}
            </div>
          </FadeIn>
        ))}
      </div>
      {selected && (
        <Lightbox src={selected.src} type={selected.type} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
