import Image from "next/image";
import type { Partner } from "../lib/partners/types";

/**
 * Auto-scrolling partner logo carousel (US-004, decision 0011). Pure CSS
 * marquee: the list renders twice and the track translates -50% for a
 * seamless loop, so logos stay in the SSR HTML. Each copy carries its own
 * gaps plus a trailing padding equal to the gap, so one copy's width is
 * exactly half the track and the loop point has no visible jump.
 *
 * Pauses on hover; under prefers-reduced-motion the animation is disabled
 * (globals.css) and the first copy wraps into a static grid showing every
 * logo while the duplicate copy is hidden.
 */
export function PartnerCarousel({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  const loop = [partners, partners];
  return (
    <div
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]"
      role="list"
      aria-label="Đối tác"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full">
        {loop.map((copy, copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className={`flex items-center gap-12 pr-12 md:gap-16 md:pr-16 ${
              copyIndex === 1
                ? "motion-reduce:hidden"
                : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
            }`}
          >
            {copy.map((partner) => (
              <div
                key={`${copyIndex}-${partner.id}`}
                role={copyIndex === 0 ? "listitem" : undefined}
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
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
