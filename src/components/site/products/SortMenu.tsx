"use client";

import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Sort } from "@/lib/products-browse";
import { useText } from "./text";

/** "Sort: Featured ⌄". There is no price sort, because prices are not public. */
export function SortMenu({
  value,
  onChange,
  compact = false,
}: {
  value: Sort;
  onChange: (sort: Sort) => void;
  /** The phone version shows an icon instead of the "Sort:" word. */
  compact?: boolean;
}) {
  const { L } = useText();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const options: { id: Sort; label: string }[] = [
    { id: "featured", label: L("Featured", "精选") },
    { id: "newest", label: L("Newest", "最新") },
    { id: "name", label: L("Name A–Z", "名称 A–Z") },
    { id: "rent-first", label: L("Available to rent first", "可租赁优先") },
  ];
  const current = options.find((o) => o.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-2 rounded-full border border-[var(--c-border-strong)] text-sm hover:bg-[var(--c-surface-2)] ${
          compact ? "h-10 px-3.5" : "h-11 px-4"
        }`}
      >
        {compact ? (
          <ArrowUpDown aria-hidden="true" className="h-4 w-4 text-[var(--c-muted)]" />
        ) : (
          <span className="text-[var(--c-muted)]">{L("Sort:", "排序：")}</span>
        )}
        <span className="font-semibold">{current.label}</span>
        <ChevronDown aria-hidden="true" className="h-4 w-4 text-[var(--c-muted)]" />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={L("Sort products", "产品排序")}
          className="absolute right-0 top-full z-40 mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-1.5 shadow-[0_24px_48px_-12px_rgba(0,0,0,.25)]"
        >
          {options.map((o) => (
            <li key={o.id} role="option" aria-selected={o.id === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o.id);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[var(--c-surface-2)]"
              >
                <span className={o.id === value ? "font-semibold" : "text-[var(--c-muted)]"}>
                  {o.label}
                </span>
                {o.id === value && (
                  <Check aria-hidden="true" className="h-4 w-4 text-[var(--c-accent)]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
