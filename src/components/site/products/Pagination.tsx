"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { pageItems } from "@/lib/products-browse";
import { GRADIENT, useText } from "./text";

/** Floating pagination bar with a sliding active page, plus the meta row (desktop) or chip (phone). */
export function Pagination({
  page,
  pageCount,
  total,
  from,
  to,
  hrefFor,
  onPage,
}: {
  page: number;
  pageCount: number;
  total: number;
  from: number;
  to: number;
  hrefFor: (page: number) => string;
  onPage: (page: number) => void;
}) {
  const { L } = useText();
  const [jump, setJump] = useState("");
  const items = pageItems(page, pageCount);
  const activeIndex = items.indexOf(page);
  const first = page <= 1;
  const last = page >= pageCount;

  const go = (target: number) => (event: MouseEvent) => {
    event.preventDefault();
    if (target >= 1 && target <= pageCount && target !== page) onPage(target);
  };
  const submitJump = () => {
    const n = Math.min(Math.max(Number.parseInt(jump, 10) || 1, 1), pageCount);
    setJump("");
    onPage(n);
  };

  const prevProps = (cls: string) => ({
    href: hrefFor(page - 1),
    "aria-disabled": first,
    tabIndex: first ? -1 : 0,
    onClick: first ? (e: MouseEvent) => e.preventDefault() : go(page - 1),
    className: `${cls} ${first ? "pointer-events-none opacity-[.45]" : ""}`,
  });
  const nextProps = (cls: string) => ({
    href: hrefFor(page + 1),
    "aria-disabled": last,
    tabIndex: last ? -1 : 0,
    onClick: last ? (e: MouseEvent) => e.preventDefault() : go(page + 1),
    className: `${cls} ${last ? "pointer-events-none opacity-[.45]" : ""}`,
  });
  const progress = `${(page / pageCount) * 100}%`;

  return (
    <nav aria-label={L("Pagination", "分页")}>
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="flex h-[72px] items-center justify-between rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] p-2.5 shadow-[0_1px_2px_rgba(0,0,0,.05),0_18px_40px_-16px_rgba(0,0,0,.08)]">
          <a
            {...prevProps(
              "flex h-[52px] items-center gap-2 rounded-full bg-[var(--c-surface-2)] px-6 text-[15px] font-medium text-[var(--c-muted)]",
            )}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            {L("Previous", "上一页")}
          </a>
          <ol className="relative flex gap-1.5">
            {activeIndex >= 0 && (
              <li
                aria-hidden="true"
                className={`p-page-indicator absolute left-0 top-0 h-[52px] w-[52px] rounded-full shadow-[0_10px_22px_-8px_rgba(0,58,25,.3)] ${GRADIENT}`}
                style={{ transform: `translateX(${activeIndex * 58}px)` }}
              />
            )}
            {items.map((item, i) =>
              item === "gap" ? (
                <li
                  key={`gap-${i}`}
                  aria-hidden="true"
                  className="grid h-[52px] w-[52px] place-items-center text-[var(--c-subtle)]"
                >
                  …
                </li>
              ) : (
                <li key={item}>
                  <a
                    href={hrefFor(item)}
                    onClick={go(item)}
                    aria-current={item === page ? "page" : undefined}
                    aria-label={L(`Page ${item}`, `第 ${item} 页`)}
                    className={`relative z-10 grid h-[52px] w-[52px] place-items-center rounded-full ${
                      item === page
                        ? "font-hero text-base font-bold text-white"
                        : "text-[15px] font-medium text-[var(--c-muted)] hover:text-[var(--c-text)]"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ),
            )}
          </ol>
          <a
            {...nextProps(
              "flex h-[52px] items-center gap-2 rounded-full bg-[var(--c-text)] px-6 text-[15px] font-semibold text-[var(--c-surface)]",
            )}
          >
            {L("Next page", "下一页")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 px-3 text-[13px] text-[var(--c-muted)]">
          <p>
            {L("Showing", "显示")}{" "}
            <strong className="font-semibold text-[var(--c-text)]">
              {from}–{to}
            </strong>{" "}
            {L(`of ${total} products`, `/ 共 ${total} 款产品`)}
          </p>
          <div
            aria-hidden="true"
            className="h-1 w-[280px] overflow-hidden rounded-full bg-[var(--c-border)]"
          >
            <div
              className={`p-progress h-full rounded-full ${GRADIENT}`}
              style={{ width: progress }}
            />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitJump();
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="go-to-page">{L("Go to page", "跳转到")}</label>
            <input
              id="go-to-page"
              inputMode="numeric"
              value={jump}
              onChange={(e) => setJump(e.target.value.replace(/\D/g, ""))}
              placeholder={String(page)}
              className="h-8 w-12 rounded-lg border border-[var(--c-border-strong)] bg-[var(--c-surface)] text-center text-[13px] text-[var(--c-text)]"
            />
            <button
              type="submit"
              className="h-8 rounded-lg bg-[var(--c-surface-2)] px-3 text-[13px] font-semibold text-[var(--c-accent)]"
            >
              {L("Go", "确定")}
            </button>
          </form>
        </div>
      </div>

      {/* Phone */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] p-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,.08)]">
          <a
            {...prevProps(
              "grid h-12 w-12 place-items-center rounded-full bg-[var(--c-surface-2)] text-[var(--c-muted)]",
            )}
            aria-label={L("Previous page", "上一页")}
          >
            <ArrowLeft aria-hidden="true" className="h-[18px] w-[18px]" />
          </a>
          <div className="flex flex-col items-center gap-1.5 text-sm text-[var(--c-muted)]">
            <p>
              {L("Page", "第")}{" "}
              <strong className="font-hero font-bold text-[var(--c-text)]">{page}</strong>{" "}
              {L(`of ${pageCount}`, `/ ${pageCount} 页`)}
            </p>
            <div
              aria-hidden="true"
              className="h-1 w-[120px] overflow-hidden rounded-full bg-[var(--c-border)]"
            >
              <div
                className={`p-progress h-full rounded-full ${GRADIENT}`}
                style={{ width: progress }}
              />
            </div>
          </div>
          <a
            {...nextProps(
              "flex h-12 items-center gap-2 rounded-full bg-[var(--c-text)] px-5 text-sm font-semibold text-[var(--c-surface)]",
            )}
          >
            {L("Next", "下一页")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-[var(--c-subtle)]">
          {L(
            `Showing ${from}–${to} of ${total} products`,
            `显示 ${from}–${to} / 共 ${total} 款产品`,
          )}
        </p>
      </div>
    </nav>
  );
}
