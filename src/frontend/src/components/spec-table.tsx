import type { SpecRow } from "../lib/catalog/specs";

/**
 * Spec grid per mockups `2a`/`1b`: 2 columns of white cells on a 1px `line`
 * grid, radius 12px; the trailing odd row spans both columns (the mockup's
 * "minimum order" row). Rows come from the type's spec_schema via specRows.
 */
export function SpecTable({ rows }: { rows: SpecRow[] }) {
  if (rows.length === 0) return null;
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
      {rows.map((row, index) => (
        <div
          key={row.key}
          className={`bg-white px-3.5 py-3 md:px-4 md:py-[13px] ${
            index === rows.length - 1 && rows.length % 2 === 1 ? "col-span-2" : ""
          }`}
        >
          <p className="mb-[3px] text-[9.5px] font-semibold uppercase tracking-[0.1em] text-faint">
            {row.label}
          </p>
          <p className="text-sm font-semibold text-ink md:text-[14.5px]">{row.value}</p>
        </div>
      ))}
    </div>
  );
}
