"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Debounced product search. Writes `?q=` (preserving `cat`) so filtered
 * URLs stay shareable per docs/product/catalog.md.
 */
export function SearchInput({ placeholder }: { placeholder: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => clearTimeout(debounce.current ?? undefined), []);

  function onChange(next: string) {
    setValue(next);
    clearTimeout(debounce.current ?? undefined);
    debounce.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (next.trim()) params.set("q", next.trim());
      else params.delete("q");
      router.replace(`${pathname}${params.size ? `?${params}` : ""}`, {
        scroll: false,
      });
    }, 300);
  }

  return (
    <div className="flex h-[46px] w-full items-center gap-2.5 rounded-full border border-line bg-white px-4 md:w-[340px] md:px-[18px]">
      <span aria-hidden className="text-[15px] text-faint">
        ⌕
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-[13.5px] text-ink outline-none placeholder:text-faint"
      />
    </div>
  );
}
