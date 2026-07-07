/**
 * Diagonal-stripe image placeholder matching the mockup. Used wherever a
 * product image URL is empty until real photos are uploaded to R2.
 */
export function StripedPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-[2px] ${className}`}
      style={{
        background:
          "repeating-linear-gradient(45deg,#F1EFEA,#F1EFEA 10px,#E9E6E0 10px,#E9E6E0 20px)",
      }}
    />
  );
}
