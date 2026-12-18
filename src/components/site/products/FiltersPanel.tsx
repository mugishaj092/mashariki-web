"use client";

import { Calendar, Check, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CATEGORY_CHIPS, type Mode } from "@/lib/products-browse";
import { ModeSwitch } from "./ModeSwitch";
import { GRADIENT, useText } from "./text";

export interface FilterDraft {
  mode: Mode;
  categories: string[];
}

/**
 * Filters: a right-hand drawer on desktop, a bottom sheet on phones.
 * Choices stay in a draft until "Show results", so the grid behind does not reload.
 * ("Where will it be used?" is left out until products carry `applications` tags.)
 */
export function FiltersPanel({
  initial,
  countFor,
  total,
  onApply,
  onClose,
}: {
  initial: FilterDraft;
  /** How many products a draft would show. */
  countFor: (draft: FilterDraft) => number;
  total: number;
  onApply: (draft: FilterDraft) => void;
  onClose: () => void;
}) {
  const { zh, L } = useText();
  const [draft, setDraft] = useState(initial);
  const [drag, setDrag] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const dragStart = useRef<number | null>(null);

  // Lock the page behind, move focus in, and give it back on close.
  useEffect(() => {
    opener.current = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panel.current) return;
    const focusable = [
      ...panel.current.querySelectorAll<HTMLElement>(
        'button, [href], input, [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  // Swipe the sheet's top edge down to close it.
  const down = (e: PointerEvent) => {
    dragStart.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (dragStart.current !== null) setDrag(Math.max(0, e.clientY - dragStart.current));
  };
  const up = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (drag > 100) onClose();
    else setDrag(0);
  };

  const toggleCategory = (slug: string) =>
    setDraft((d) => ({
      ...d,
      categories: d.categories.includes(slug)
        ? d.categories.filter((s) => s !== slug)
        : [...d.categories, slug],
    }));

  const count = countFor(draft);
  const section = "text-[15px] font-semibold";
  const modeCards = [
    {
      id: "buy" as const,
      icon: ShoppingBag,
      tint: "bg-[#5fcb73]/20 text-[#1da851]",
      title: L("Buy", "购买"),
      text: L("Outright with warranty", "正品直购，原厂质保"),
    },
    {
      id: "rent" as const,
      icon: Calendar,
      tint: "bg-[#fbbf24]/25 text-[#b7791f]",
      title: L("Rent", "租赁"),
      text: L("LED screens & stage", "LED大屏与舞台"),
    },
  ];

  return (
    <div className="fixed inset-0 z-[70]" onKeyDown={onKeyDown}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="p-scrim absolute inset-0 bg-[#0b1512]/45 backdrop-blur-[6px]"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="filters-title"
        tabIndex={-1}
        style={drag ? { transform: `translateY(${drag}px)`, transition: "none" } : undefined}
        className="p-sheet absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[28px] bg-[var(--c-surface)] text-[var(--c-text)] shadow-[0_24px_64px_-12px_rgba(0,0,0,.25)] focus:outline-none lg:inset-y-4 lg:left-auto lg:right-4 lg:max-h-none lg:w-[460px] lg:rounded-[28px]"
      >
        <div
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="touch-none lg:hidden"
        >
          <span
            aria-hidden="true"
            className="mx-auto mt-2.5 block h-1 w-10 rounded-full bg-[var(--c-border-strong)]"
          />
        </div>

        <header className="flex items-start justify-between gap-4 border-b-0 px-5 pb-3 pt-4 lg:border-b lg:border-[var(--c-border)] lg:px-7 lg:py-6">
          <div>
            <h2 id="filters-title" className="font-hero text-[22px] font-bold">
              {L("Filters", "筛选")}
            </h2>
            <p className="mt-0.5 hidden text-sm text-[var(--c-muted)] lg:block">
              {L(`Narrow down ${total} products`, `在 ${total} 款产品中筛选`)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={L("Close filters", "关闭筛选")}
            className="grid h-10 w-10 place-items-center rounded-full bg-[var(--c-surface-2)] lg:h-11 lg:w-11"
          >
            <X aria-hidden="true" className="h-[18px] w-[18px]" />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 pb-6 pt-2 lg:px-7 lg:pt-6">
          <section aria-labelledby="f-mode">
            <h3 id="f-mode" className={section}>
              {L("How do you want it?", "您想怎么获得？")}
            </h3>
            <div
              className="mt-3 hidden grid-cols-2 gap-3 lg:grid"
              role="radiogroup"
              aria-labelledby="f-mode"
            >
              {modeCards.map(({ id, icon: Icon, tint, title, text }) => {
                const on = draft.mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setDraft((d) => ({ ...d, mode: on ? "all" : id }))}
                    className={`relative rounded-2xl p-4 text-left ${
                      on
                        ? "border-[1.5px] border-[var(--c-accent)] bg-[var(--c-surface-2)]"
                        : "border border-[var(--c-border)]"
                    }`}
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-[10px] ${tint}`}>
                      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full border ${
                        on ? "border-[var(--c-accent)]" : "border-[var(--c-border-strong)]"
                      }`}
                    >
                      {on && <span className="h-2.5 w-2.5 rounded-full bg-[var(--c-accent)]" />}
                    </span>
                    <span className="mt-3 block text-[15px] font-semibold">{title}</span>
                    <span className="mt-0.5 block text-xs text-[var(--c-muted)]">{text}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 lg:hidden">
              <ModeSwitch
                value={draft.mode}
                onChange={(mode) => setDraft((d) => ({ ...d, mode }))}
                fill
              />
            </div>
          </section>

          <section aria-labelledby="f-cat">
            <div className="flex items-center justify-between">
              <h3 id="f-cat" className={section}>
                {L("Category", "分类")}
              </h3>
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, categories: [] }))}
                className="text-sm font-medium text-[var(--c-accent)]"
              >
                {L("Clear", "清除")}
              </button>
            </div>
            <ul className="mt-3 hidden flex-col gap-1 lg:flex">
              {CATEGORY_CHIPS.map((c) => {
                const on = draft.categories.includes(c.slug);
                return (
                  <li key={c.slug}>
                    <label
                      className={`flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm ${
                        on ? "bg-[var(--c-surface-2)] font-semibold" : "text-[var(--c-muted)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggleCategory(c.slug)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`grid h-5 w-5 place-items-center rounded-md border peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--c-accent)] ${
                          on ? `border-transparent ${GRADIENT}` : "border-[var(--c-border-strong)]"
                        }`}
                      >
                        {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </span>
                      {zh ? c.zh : c.en}
                    </label>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-3 flex flex-wrap gap-2 lg:hidden">
              {CATEGORY_CHIPS.map((c) => {
                const on = draft.categories.includes(c.slug);
                return (
                  <li key={c.slug}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleCategory(c.slug)}
                      className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-sm ${
                        on
                          ? "bg-[var(--c-accent-bg)] font-semibold text-white"
                          : "border border-[var(--c-border-strong)] text-[var(--c-muted)]"
                      }`}
                    >
                      {on && <Check aria-hidden="true" className="h-4 w-4" />}
                      {zh ? c.zh : c.en}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <footer className="flex gap-3 border-t border-[var(--c-border)] px-5 py-4 lg:px-7 lg:py-5">
          <button
            type="button"
            onClick={() => setDraft({ mode: "all", categories: [] })}
            className="h-12 shrink-0 rounded-full border border-[var(--c-border-strong)] px-6 text-sm font-semibold lg:h-[52px]"
          >
            {L("Reset all", "全部重置")}
          </button>
          <button
            type="button"
            onClick={() => onApply(draft)}
            className={`flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full text-sm font-semibold lg:h-[52px] ${GRADIENT}`}
          >
            {L("Show results", "查看结果")}
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs">
              {L(`${count} ${count === 1 ? "product" : "products"}`, `${count} 款`)}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
