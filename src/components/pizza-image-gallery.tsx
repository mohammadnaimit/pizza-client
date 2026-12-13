"use client";

import { Pizza } from "lucide-react";
import { useState } from "react";

export function PizzaImageGallery({
  images,
  name,
  className = "aspect-[4/3] max-h-[42vh]",
}: {
  images: string[];
  name: string;
  className?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] ?? images[0] ?? null;

  return (
    <>
      <div
        className={`relative mt-3 overflow-hidden rounded-[24px] bg-[#f7f1e6] ${className}`}
      >
        {selectedImage ? (
          // biome-ignore lint/performance/noImgElement: menu photos are API data URLs or remote URLs
          <img
            src={selectedImage}
            alt={`${name} ${selectedIndex + 1}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-[#9c948b]">
            <Pizza className="size-14 text-[#e4572e]/60" aria-hidden="true" />
            <p className="text-sm font-semibold">No photo yet</p>
          </div>
        )}
      </div>

      {images.length > 1 ? (
        <fieldset className="mt-3 flex min-w-0 gap-2 overflow-x-auto pb-1">
          <legend className="sr-only">{name} photos</legend>
          {images.map((image, index) => (
            <button
              key={`${index}-${image.slice(0, 32)}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show photo ${index + 1} of ${images.length}`}
              aria-pressed={selectedIndex === index}
              className={`size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                selectedIndex === index
                  ? "border-[#c2431f]"
                  : "border-transparent"
              }`}
            >
              {/* biome-ignore lint/performance/noImgElement: menu photos are API data URLs or remote URLs */}
              <img
                src={image}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </fieldset>
      ) : null}
    </>
  );
}
