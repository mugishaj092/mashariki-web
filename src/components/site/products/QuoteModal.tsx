"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { WHATSAPP_NUMBER, type ProductItem } from "@/lib/products-data";
import { Dialog } from "./Dialog";
import type { QuoteMode } from "./ProductCard";
import { GRADIENT, useText } from "./text";

const FIELD =
  "h-11 w-full rounded-xl border border-[var(--c-border-strong)] bg-[var(--c-surface-2)] px-3.5 text-sm text-[var(--c-text)] placeholder:text-[var(--c-subtle)]";

/** The quote form, prefilled with the product and mode. It posts to /api/quote. */
export function QuoteModal({
  product,
  initialMode,
  onClose,
}: {
  product: ProductItem;
  initialMode: QuoteMode;
  onClose: () => void;
}) {
  const { zh, L } = useText();
  const canRent = product.modes.includes("rent");
  const [mode, setMode] = useState<QuoteMode>(canRent ? initialMode : "buy");
  const [quantity, setQuantity] = useState(1);
  const [duration, setDuration] = useState("1 day");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState(L("Kigali, Rwanda", "卢旺达基加利"));
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const rent = canRent && mode === "rent";
  const productName = zh ? product.nameZh : product.name;

  const message = () =>
    [
      `Hello Mashariki Life! I would like to inquire about:`,
      `*${product.name}*`,
      `• Option: *${rent ? "RENTAL / HIRE" : "DIRECT PURCHASE"}*`,
      `• Quantity: *${quantity}*`,
      rent ? `• Duration: *${duration}*` : `• Destination: *${place}*`,
      date && `• Requested date: *${date}*`,
      name && `• Contact name: *${name}*`,
      contact && `• Phone: *${contact}*`,
      `Please provide the official quotation and availability. Thank you!`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = async () => {
    if (sending) return;
    if (!name.trim() || contact.trim().length < 6) {
      setError(
        L(
          "Please enter your name and a phone number or email.",
          "请填写您的姓名和联系电话或邮箱。",
        ),
      );
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, product: product.name, details: message() }),
      });
      if (!res.ok) throw new Error();
      track("form_submit", `quote: ${product.name}`);
      setSent(true);
    } catch {
      setError(
        L(
          "Sorry, your request could not be sent. Please use the WhatsApp button instead.",
          "抱歉，请求未能发送。请使用 WhatsApp 联系我们。",
        ),
      );
    } finally {
      setSending(false);
    }
  };

  const label = "mb-1.5 block text-xs font-medium text-[var(--c-muted)]";

  return (
    <Dialog
      label={rent ? L("Rental request", "租赁申请") : L("Quote request", "报价申请")}
      onClose={onClose}
    >
      <div className="overflow-y-auto p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[.08em] text-[var(--c-accent)]">
          {rent ? L("Rental request", "租赁申请") : L("Quote request", "报价申请")}
        </p>
        <h2 className="mt-2 pr-10 font-hero text-xl font-bold leading-[1.3]">{productName}</h2>

        {canRent && (
          <div
            role="radiogroup"
            className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-[var(--c-surface-2)] p-1"
          >
            {(["buy", "rent"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                onClick={() => setMode(m)}
                className={`h-10 rounded-full text-sm ${
                  mode === m
                    ? "bg-[var(--c-surface)] font-semibold shadow-sm"
                    : "font-medium text-[var(--c-muted)]"
                }`}
              >
                {m === "buy" ? L("Buy", "购买") : L("Rent", "租赁")}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="q-qty">
              {L("Quantity", "数量")}
            </label>
            <input
              id="q-qty"
              type="number"
              min={1}
              max={1000}
              value={quantity}
              className={FIELD}
              onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value, 10) || 1))}
            />
          </div>
          {rent ? (
            <div>
              <label className={label} htmlFor="q-dur">
                {L("Rental duration", "租赁周期")}
              </label>
              <select
                id="q-dur"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={FIELD}
              >
                {["1 day", "Weekend (3 days)", "1 week", "1 month", "Long-term"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className={label} htmlFor="q-place">
                {L("Delivery region", "配送区域")}
              </label>
              <input
                id="q-place"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                className={FIELD}
              />
            </div>
          )}
          {rent && (
            <div className="sm:col-span-2">
              <label className={label} htmlFor="q-date">
                {L("Event date", "活动日期")}
              </label>
              <input
                id="q-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={FIELD}
              />
            </div>
          )}
          <div>
            <label className={label} htmlFor="q-name">
              {L("Your name or company", "姓名或公司")}
            </label>
            <input
              id="q-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={FIELD}
              autoComplete="name"
            />
          </div>
          <div>
            <label className={label} htmlFor="q-contact">
              {L("Phone / WhatsApp / email", "电话 / WhatsApp / 邮箱")}
            </label>
            <input
              id="q-contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+250…"
              className={FIELD}
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-500">
            {error}
          </p>
        )}
        {sent && (
          <p
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--c-surface-2)] p-3 text-sm"
          >
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--c-accent)]" />
            {L(
              "Request received. We will reply within 2 business hours.",
              "已收到您的请求，我们将在2个工作小时内回复。",
            )}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={submit}
            disabled={sending || sent}
            className={`h-12 flex-1 rounded-full text-sm font-semibold disabled:opacity-60 ${GRADIENT}`}
          >
            {sending ? L("Sending…", "发送中…") : L("Send request", "提交申请")}
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message())}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", product.name)}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[rgba(37,211,102,.14)] text-sm font-semibold text-[#1da851]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </Dialog>
  );
}
