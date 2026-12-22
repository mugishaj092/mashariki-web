"use client";

import { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import * as Select from "@radix-ui/react-select";
import {
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { DayPicker } from "react-day-picker";

/** "dark" sits on the always-dark hero; "themed" follows the site's light/dark mode. */
export type Tone = "dark" | "themed";

const TRIGGER: Record<Tone, string> = {
  dark: "h-11 rounded-xl border border-white/[.14] bg-white/[.06] px-3 text-sm text-white hover:bg-white/10 data-[state=open]:border-[#5FCB73] data-[placeholder]:text-white/55",
  themed:
    "h-12 rounded-xl border border-[var(--c-border-strong)] bg-[var(--c-surface-2)] px-4 text-[15px] text-[var(--c-text)] hover:border-[var(--c-accent)]/50 data-[state=open]:border-[var(--c-accent)] data-[state=open]:ring-[3px] data-[state=open]:ring-[var(--c-accent)]/15 data-[placeholder]:text-[var(--c-subtle)] aria-[invalid=true]:border-[#D62828]",
};

// Popups render in a portal outside .led-ui, so they carry their own colours.
const PANEL: Record<Tone, string> = {
  dark: "border border-white/[.14] bg-[#0f1c18] text-white shadow-[0_24px_48px_-12px_rgba(0,0,0,.6)]",
  themed:
    "border border-white/[.12] bg-[#121e1a] text-white shadow-[0_24px_48px_-12px_rgba(0,0,0,.5)] light:border-[#0b1512]/10 light:bg-white light:text-[#0b1512] light:shadow-[0_24px_48px_-12px_rgba(11,21,18,.18)]",
};

const BASE_TRIGGER =
  "flex w-full items-center justify-between gap-2 text-left !outline-none transition focus-visible:ring-2 focus-visible:ring-[#2E9A3C]";

interface FieldA11y {
  id?: string;
  name?: string;
  invalid?: boolean;
  "aria-describedby"?: string;
}

export function LedSelect({
  value,
  onChange,
  options,
  placeholder,
  tone = "themed",
  icon,
  id,
  name,
  invalid,
  "aria-describedby": describedBy,
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly (readonly [string, string])[];
  placeholder: string;
  tone?: Tone;
  icon?: React.ReactNode;
} & FieldA11y) {
  return (
    <Select.Root value={value} onValueChange={onChange} name={name}>
      <Select.Trigger
        id={id}
        name={name}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${BASE_TRIGGER} ${TRIGGER[tone]}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon}
          <span className="truncate">
            <Select.Value placeholder={placeholder} />
          </span>
        </span>
        <Select.Icon>
          <ChevronDown aria-hidden="true" className="h-4 w-4 opacity-60" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className={`z-[100] max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl p-1.5 ${PANEL[tone]}`}
        >
          <Select.Viewport>
            {options.map(([val, label]) => (
              <Select.Item
                key={val}
                value={val}
                className="relative flex h-10 cursor-pointer select-none items-center rounded-xl pl-3 pr-9 text-sm outline-none data-[highlighted]:bg-[#2E9A3C]/20 data-[state=checked]:font-semibold"
              >
                <Select.ItemText>{label}</Select.ItemText>
                <Select.ItemIndicator className="absolute right-3 text-[#5FCB73] light:text-[#005A2C]">
                  <Check aria-hidden="true" className="h-4 w-4" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

const toDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const toISO = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export function LedDatePicker({
  value,
  onChange,
  min,
  placeholder,
  tone = "themed",
  id,
  name,
  invalid,
  "aria-describedby": describedBy,
}: {
  value: string;
  onChange: (iso: string) => void;
  /** Earliest selectable day, as YYYY-MM-DD. */
  min: string;
  placeholder: string;
  tone?: Tone;
} & FieldA11y) {
  const [open, setOpen] = useState(false);
  const selected = value ? toDate(value) : undefined;
  const minDate = toDate(min);
  const label = selected
    ? selected.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const link = "text-xs font-semibold text-[#2E9A3C] hover:underline light:text-[#005A2C]";

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        id={id}
        name={name}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        data-placeholder={label ? undefined : ""}
        className={`${BASE_TRIGGER} ${TRIGGER[tone]}`}
      >
        <span className="truncate">{label || placeholder}</span>
        <CalendarIcon aria-hidden="true" className="h-4 w-4 shrink-0 opacity-60" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className={`z-[100] rounded-2xl p-3 ${PANEL[tone]}`}
        >
          <DayPicker
            mode="single"
            selected={selected}
            defaultMonth={selected ?? minDate}
            disabled={{ before: minDate }}
            onSelect={(date) => {
              if (!date) return;
              onChange(toISO(date));
              setOpen(false);
            }}
            components={{
              Chevron: ({ orientation }) =>
                orientation === "left" ? (
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                ),
            }}
            classNames={{
              root: "w-[280px]",
              months: "relative",
              month_caption: "flex h-9 items-center justify-center",
              caption_label: "text-sm font-semibold",
              nav: "absolute inset-x-0 top-0 flex items-center justify-between",
              button_previous:
                "grid h-9 w-9 place-items-center rounded-full hover:bg-[#2E9A3C]/20 disabled:opacity-30",
              button_next:
                "grid h-9 w-9 place-items-center rounded-full hover:bg-[#2E9A3C]/20 disabled:opacity-30",
              month_grid: "mt-2 w-full border-collapse",
              weekdays: "flex",
              weekday: "flex-1 py-1.5 text-center text-[11px] font-medium opacity-55",
              week: "mt-1 flex",
              day: "flex-1 p-0 text-center",
              day_button:
                "mx-auto grid h-9 w-9 place-items-center rounded-full text-sm transition hover:bg-[#2E9A3C]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E9A3C]",
              selected:
                "[&>button]:!bg-[linear-gradient(90deg,#005A2C,#003A19)] [&>button]:!text-white [&>button]:font-semibold",
              today: "[&>button]:ring-1 [&>button]:ring-[#5FCB73]/70",
              outside: "opacity-30",
              disabled: "pointer-events-none opacity-25",
            }}
          />
          <div className="mt-2 flex items-center justify-between border-t border-current/10 px-1 pt-2.5">
            <button
              type="button"
              className={link}
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className={link}
              onClick={() => {
                onChange(min);
                setOpen(false);
              }}
            >
              Today
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
