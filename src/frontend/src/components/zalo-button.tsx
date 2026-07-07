import { zaloHref } from "../lib/site";

const sizes = {
  sm: { height: "h-11", pad: "px-[18px]", text: "text-[13px]", icon: "size-5 text-[11px]" },
  md: { height: "h-[46px]", pad: "px-5", text: "text-[13.5px]", icon: "size-5 text-[11px]" },
  lg: { height: "h-[54px]", pad: "px-6", text: "text-[15px]", icon: "size-6 text-[12.5px]" },
} as const;

/**
 * Primary Zalo CTA pill per the design system. At most one prominent
 * (lg / shadowed) instance per screen.
 */
export function ZaloButton({
  label,
  size = "md",
  prominent = false,
  fullWidth = false,
}: {
  label: string;
  size?: keyof typeof sizes;
  prominent?: boolean;
  fullWidth?: boolean;
}) {
  const s = sizes[size];
  return (
    <a
      href={zaloHref()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-zalo font-bold text-white ${s.height} ${s.pad} ${s.text} ${fullWidth ? "w-full" : ""} ${prominent ? "shadow-[0_8px_20px_rgba(0,104,255,.22)]" : ""}`}
    >
      <span
        className={`flex items-center justify-center rounded-full bg-white font-bold text-zalo ${s.icon}`}
      >
        Z
      </span>
      {label}
    </a>
  );
}
