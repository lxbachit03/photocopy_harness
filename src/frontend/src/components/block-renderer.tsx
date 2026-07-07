import Image from "next/image";
import type { Block } from "../lib/catalog/types";
import { StripedPlaceholder } from "./striped-placeholder";

/**
 * Server-side renderer for page-builder content (docs/product/page-builder.md).
 * The 6 block types have locked styling from mockup `2a`; unknown types are
 * skipped with a warning rather than crashing the page. Render-only subset —
 * the admin editor itself is E04.
 */

function BlockImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  if (!src) {
    return <StripedPlaceholder className={className} label={alt} />;
  }
  return (
    <div className={`relative overflow-hidden rounded-[2px] ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mb-2 mt-6 font-serif text-[19px] font-semibold text-ink first:mt-0 md:mb-2.5 md:text-2xl">
          {block.text}
        </h2>
      );
    case "paragraph":
      return (
        <p className="mb-4 text-[13.5px] leading-[1.75] text-body md:mb-[22px] md:text-[15px] md:leading-[1.8]">
          {block.text}
        </p>
      );
    case "image":
      return (
        <BlockImage
          src={block.src}
          alt={block.alt}
          className="mb-4 h-[220px] w-full md:mb-[22px] md:h-[300px]"
        />
      );
    case "imageText":
      return (
        <div className="mb-4 grid grid-cols-2 items-center gap-3.5 md:mb-[22px] md:gap-6">
          <BlockImage
            src={block.src}
            alt={block.alt}
            className={`h-[110px] md:h-[190px] ${block.imageSide === "right" ? "order-last" : ""}`}
          />
          <p className="text-[12.5px] leading-[1.65] text-body md:text-[13.5px] md:leading-[1.75]">
            {block.text}
          </p>
        </div>
      );
    case "quote":
      return (
        <div className="px-2 pb-4 pt-1.5 text-center md:px-10 md:pb-[26px] md:pt-2">
          <p className="font-serif text-[17px] italic leading-[1.55] text-ink md:text-xl md:leading-[1.6]">
            “{block.text}”
          </p>
          {block.source && (
            <p className="mt-2 text-[11px] uppercase tracking-[0.1em] text-faint md:mt-2.5">
              — {block.source}
            </p>
          )}
        </div>
      );
    case "compare":
      return (
        <div className="mb-4 grid gap-3.5 md:mb-[22px] md:grid-cols-2 md:gap-6">
          {[
            { title: block.leftTitle, text: block.leftText },
            { title: block.rightTitle, text: block.rightText },
          ].map((side) => (
            <div
              key={side.title}
              className="rounded-xl border border-line bg-white p-4 md:p-5"
            >
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                {side.title}
              </p>
              <p className="text-[13px] leading-[1.7] text-body md:text-sm">
                {side.text}
              </p>
            </div>
          ))}
        </div>
      );
    default:
      console.warn(
        `BlockRenderer: skipping unknown block type "${(block as { type: string }).type}"`,
      );
      return null;
  }
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </>
  );
}
