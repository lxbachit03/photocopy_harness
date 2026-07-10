"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./lightbox";
import { StripedPlaceholder } from "./striped-placeholder";

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}

/**
 * Thumbnails shown before collapsing the rest into a "+N" cell (mockup `2a`
 * shows 4 thumbs + "+1" for a 5-image product).
 */
const maxThumbs = 4;

function GalleryImageView({
  image,
  className,
}: {
  image: GalleryImage;
  className: string;
}) {
  if (!image.url) {
    return <StripedPlaceholder className={className} label={image.alt} />;
  }
  return (
    <div className={`relative overflow-hidden rounded-[2px] ${className}`}>
      <Image src={image.url} alt={image.alt} fill className="object-cover" />
    </div>
  );
}

function CounterPill({ current, total }: { current: number; total: number }) {
  return (
    <div className="absolute bottom-3 left-3.5 rounded-full bg-ink/70 px-[9px] py-1 text-[11px] text-white md:left-3.5">
      {current} / {total}
    </div>
  );
}

/**
 * Detail-page gallery per mockups `2a` (desktop: main image + 86×64
 * thumbnails with a "+N" overflow cell) and `1b` (mobile: full-bleed
 * swipeable strip with a counter pill). Click/tap opens the lightbox
 * (mockups `3d`/`3e`) at the tapped image — US-008.
 */
export function ProductGallery({
  images,
  name,
}: {
  images: GalleryImage[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [lightboxAt, setLightboxAt] = useState<number | null>(null);

  if (images.length === 0) {
    return <StripedPlaceholder className="h-[300px] w-full md:h-[440px]" />;
  }

  const collapse = images.length > maxThumbs;
  const thumbs = collapse ? images.slice(0, maxThumbs) : images;
  const overflowCount = images.length - thumbs.length;

  return (
    <div>
      {/* Mobile: full-bleed horizontal snap strip */}
      <div className="relative md:hidden">
        <div
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]"
          onScroll={(e) => {
            const el = e.currentTarget;
            setMobileIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              aria-label={image.alt}
              onClick={() => setLightboxAt(index)}
              className="w-full shrink-0 snap-center"
            >
              <GalleryImageView image={image} className="h-[300px] w-full !rounded-none" />
            </button>
          ))}
        </div>
        <CounterPill current={mobileIndex + 1} total={images.length} />
      </div>

      {/* Desktop: main image + thumbnail row */}
      <div className="hidden md:block">
        <div className="relative">
          <button
            type="button"
            aria-label={images[active].alt}
            onClick={() => setLightboxAt(active)}
            className="block w-full cursor-zoom-in"
          >
            <GalleryImageView image={images[active]} className="h-[440px] w-full" />
          </button>
          <CounterPill current={active + 1} total={images.length} />
        </div>
        {images.length > 1 && (
          <div className="flex gap-2.5 pt-2.5">
            {thumbs.map((image, index) => (
              <button
                key={image.id}
                type="button"
                aria-label={image.alt}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={`h-16 w-[86px] overflow-hidden rounded-[2px] ${
                  index === active
                    ? "outline outline-2 -outline-offset-2 outline-navy"
                    : "border border-line"
                }`}
              >
                <GalleryImageView image={image} className="size-full" />
              </button>
            ))}
            {collapse && (
              <button
                type="button"
                aria-label={`+${overflowCount}`}
                onClick={() => setLightboxAt(maxThumbs)}
                className="flex h-16 w-[86px] items-center justify-center rounded-[2px] border border-line bg-[#F1EFEA] text-xs text-muted"
              >
                +{overflowCount}
              </button>
            )}
          </div>
        )}
      </div>

      {lightboxAt !== null && (
        <Lightbox
          images={images}
          name={name}
          initialIndex={lightboxAt}
          onClose={() => setLightboxAt(null)}
        />
      )}
    </div>
  );
}
