import Image from "next/image";
import type { Partner } from "../lib/partners/types";

/**
 * Auto-scrolling partner logo carousel (US-004, human-requested addition to
 * the mockup-2d homepage). Pure CSS marquee: the list is rendered twice and
 * translated -50% for a seamless loop, so logos stay in the SSR HTML. Pauses
 * on hover and under prefers-reduced-motion.
 */
export function PartnerCarousel({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  const loop = [partners, partners];
  return (
    <div
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      role="list"
      aria-label="Đối tác"
    >
      <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused] md:gap-16">
        {loop.map((copy, copyIndex) =>
          copy.map((partner) => (
            <div
              key={`${copyIndex}-${partner.id}`}
              role={copyIndex === 0 ? "listitem" : undefined}
              aria-hidden={copyIndex === 1}
              className="flex h-[52px] w-[120px] shrink-0 items-center justify-center opacity-80 grayscale transition-opacity hover:opacity-100"
              title={partner.descriptionVi}
            >
              <Image
                src={partner.logoUrl}
                alt={copyIndex === 0 ? partner.name : ""}
                width={120}
                height={52}
                unoptimized
                className="h-full w-auto max-w-full object-contain"
              />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
