"use client";

import { Calendar, ShoppingBag } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Mode } from "@/lib/products-browse";
import { useText } from "./text";

/**
 * All / Buy / Rent as a radio group. The white pill slides under the active segment.
 * `fill` is the phone version: three equal segments across the full width.
 */
export function ModeSwitch({
  value,
  onChange,
  fill = false,
}: {
  value: Mode;
  onChange: (mode: Mode) => void;
  fill?: boolean;
}) {
  const { L } = useText();
  const refs = useRef<Partial<Record<Mode, HTMLButtonElement | null>>>({});
  const [box, setBox] = useState({ x: 0, w: 0 });

  const options: { id: Mode; label: string; icon?: typeof Calendar; width: string }[] = [
    { id: "all", label: L("All", "全部"), width: "w-[76px]" },
    { id: "buy", label: L("Buy", "购买"), icon: ShoppingBag, width: "w-[104px]" },
    {
      id: "rent",
      label: fill ? L("Rent", "租赁") : L("Rent LED screens", "租赁LED大屏"),
      icon: Calendar,
      width: "w-[172px]",
    },
  ];

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setBox({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, fill]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next =
      options[(options.findIndex((o) => o.id === value) + step + options.length) % options.length];
    onChange(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={L("Buy or rent", "购买或租赁")}
      onKeyDown={onKeyDown}
      className={`relative flex shrink-0 rounded-full bg-[var(--c-surface-2)] p-1 ${
        fill ? "h-12 w-full" : "h-11 w-[360px]"
      }`}
    >
      <span
        aria-hidden="true"
        className="p-indicator absolute bottom-1 left-0 top-1 rounded-full bg-[var(--c-surface)] shadow-[0_2px_6px_rgba(0,0,0,.1)]"
        style={{ width: box.w, transform: `translateX(${box.x}px)` }}
      />
      {options.map(({ id, label, icon: Icon, width }) => {
        const active = id === value;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[id] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            className={`relative z-10 flex items-center justify-center gap-2 rounded-full text-sm ${
              fill ? "flex-1" : width
            } ${active ? "font-semibold text-[var(--c-text)]" : "font-medium text-[var(--c-muted)]"}`}
          >
            {Icon && (
              <Icon
                aria-hidden="true"
                className={`h-4 w-4 ${active ? "text-[var(--c-accent)]" : ""}`}
              />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
}
