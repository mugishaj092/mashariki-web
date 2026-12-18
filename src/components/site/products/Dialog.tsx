"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useText } from "./text";

/** A centred modal: Esc or the scrim closes it, focus stays inside and goes back on close. */
export function Dialog({
  label,
  onClose,
  children,
  wide = false,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const { L } = useText();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab" || !box.current) return;
    const items = [
      ...box.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea"),
    ].filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div className="products-ui contents">
      <div
        className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
        onKeyDown={onKeyDown}
      >
        <div
          aria-hidden="true"
          onClick={onClose}
          className="p-scrim absolute inset-0 bg-[#0b1512]/55 backdrop-blur-[6px]"
        />
        <div
          ref={box}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          className={`p-enter relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[28px] bg-[var(--c-surface)] text-[var(--c-text)] shadow-[0_24px_64px_-12px_rgba(0,0,0,.35)] focus:outline-none sm:rounded-[28px] ${
            wide ? "sm:max-w-[1040px]" : "sm:max-w-[560px]"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={L("Close", "关闭")}
            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[var(--c-surface-2)] backdrop-blur"
          >
            <X aria-hidden="true" className="h-[18px] w-[18px]" />
          </button>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
