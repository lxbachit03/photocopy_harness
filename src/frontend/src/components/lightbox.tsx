"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  clampIndex,
  nextIndex,
  prevIndex,
  swipeAction,
  toggleZoom,
  zoomLabel,
  type ZoomLevel,
} from "../lib/lightbox";
import type { GalleryImage } from "./product-gallery";

/** Dark variant of the striped placeholder for the lightbox background. */
const darkStripes =
  "repeating-linear-gradient(45deg,#2A2826,#2A2826 12px,#232120 12px,#232120 24px)";
const darkStripesThumb =
  "repeating-linear-gradient(45deg,#2A2826,#2A2826 8px,#232120 8px,#232120 16px)";

function RoundControl({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-white/12 text-white ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * Full-screen image lightbox per mockups 3d (mobile) and 3e (desktop).
 * Mobile: swipe to navigate, double-tap toggles 2×, swipe down closes.
 * Desktop: 48px arrows, "Zoom" control, ←/→/Esc keys. No entrance
 * animation, so reduced-motion users get the same static open/close.
 */
export function Lightbox({
  images,
  name,
  initialIndex,
  onClose,
}: {
  images: GalleryImage[];
  name: string;
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(() =>
    clampIndex(initialIndex, images.length),
  );
  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = (next: number) => {
    setIndex(next);
    setZoom(1);
  };

  // Scroll lock + sticky-CTA hide (see globals.css) while open, and focus
  // the close button so Esc/arrows work immediately.
  useEffect(() => {
    document.body.dataset.lightboxOpen = "true";
    closeRef.current?.focus();
    return () => {
      delete document.body.dataset.lightboxOpen;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(nextIndex(index, images.length));
      if (event.key === "ArrowLeft") goTo(prevIndex(index, images.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, images.length, onClose]);

  const image = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="fixed inset-0 z-50 flex flex-col bg-[#131211]"
      onTouchStart={(e) => {
        const touch = e.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(e) => {
        if (!touchStart.current) return;
        const touch = e.changedTouches[0];
        const action = swipeAction(
          touch.clientX - touchStart.current.x,
          touch.clientY - touchStart.current.y,
          zoom,
        );
        touchStart.current = null;
        if (action === "close") onClose();
        if (action === "next") goTo(nextIndex(index, images.length));
        if (action === "prev") goTo(prevIndex(index, images.length));
      }}
    >
      {/* Header: name + counter, zoom control (desktop), close */}
      <div className="flex items-center justify-between px-4 py-3.5 md:px-5 md:py-4">
        <span className="text-[12.5px] font-semibold text-[#FBFAF7] md:text-[13px]">
          {name}{" "}
          <span className="font-normal text-[#8A857C]">
            · {index + 1} / {images.length}
          </span>
        </span>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setZoom(toggleZoom(zoom))}
            className="hidden h-11 items-center gap-2 rounded-full bg-white/12 px-4 text-[12.5px] font-semibold text-[#FBFAF7] md:flex"
          >
            ⤢ {zoomLabel(zoom)} ▾
          </button>
          <button
            ref={closeRef}
            type="button"
            aria-label="Đóng"
            onClick={onClose}
            className="flex size-11 items-center justify-center rounded-full bg-white/12 text-base text-[#FBFAF7]"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Image row: desktop arrows + centered image */}
      <div className="flex flex-1 items-center justify-center gap-[18px] overflow-hidden px-3 md:px-5">
        <RoundControl
          label="Ảnh trước"
          onClick={() => goTo(prevIndex(index, images.length))}
          className="hidden !size-12 text-[17px] md:flex"
        >
          ←
        </RoundControl>
        <div
          className="relative h-[340px] w-full overflow-hidden rounded-[2px] md:h-[400px] md:flex-1"
          onDoubleClick={() => setZoom(toggleZoom(zoom))}
        >
          {image.url ? (
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-contain motion-safe:transition-transform"
              style={{ transform: `scale(${zoom})` }}
            />
          ) : (
            <div
              role="img"
              aria-label={image.alt}
              className="size-full motion-safe:transition-transform"
              style={{ background: darkStripes, transform: `scale(${zoom})` }}
            />
          )}
        </div>
        <RoundControl
          label="Ảnh sau"
          onClick={() => goTo(nextIndex(index, images.length))}
          className="hidden !size-12 text-[17px] md:flex"
        >
          →
        </RoundControl>
      </div>

      {/* Thumbnail strip: active gets a white outline, the rest dim to 50% */}
      <div className="flex justify-center gap-2 px-4 pb-[18px] pt-3.5 md:pb-5 md:pt-4">
        {images.map((thumb, thumbIndex) => (
          <button
            key={thumb.id}
            type="button"
            aria-label={thumb.alt}
            aria-current={thumbIndex === index}
            onClick={() => goTo(thumbIndex)}
            className={`h-10 w-[52px] overflow-hidden rounded-[4px] md:h-12 md:w-16 ${
              thumbIndex === index
                ? "outline outline-2 -outline-offset-2 outline-[#FBFAF7]"
                : "opacity-50"
            }`}
          >
            {thumb.url ? (
              <div className="relative size-full">
                <Image src={thumb.url} alt="" fill className="object-cover" />
              </div>
            ) : (
              <div
                className="size-full"
                style={{ background: darkStripesThumb }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
