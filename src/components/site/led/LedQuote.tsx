"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  LoaderCircle,
  MapPin,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { Turnstile } from "@/components/site/Turnstile";
import { useText } from "@/components/site/products/text";
import { DIRECTIONS_URL, PHONES, WHATSAPP } from "@/components/site/contact/links";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
import { track } from "@/lib/analytics";
import {
  BUY_TYPES,
  productName,
  RENT_TYPES,
  todayISO,
  typeLabel,
  waLink,
  type LedMode,
  type LedPrefill,
} from "@/lib/led";
import { LedDatePicker, LedSelect } from "./fields";
import { BTN, Eyebrow, GRADIENT, WA_TINT, WhatsAppGlyph } from "./shared";

const CONTROL =
  "h-12 w-full rounded-xl border border-[var(--c-border-strong)] bg-[var(--c-surface-2)] px-4 text-[15px] text-[var(--c-text)] !outline-none transition placeholder:text-[var(--c-subtle)] focus:border-[var(--c-accent)] focus:ring-[3px] focus:ring-[var(--c-accent)]/15 aria-[invalid=true]:border-[#D62828]";

type Values = {
  type: string;
  date: string;
  venue: string;
  location: string;
  size: string;
  audience: string;
  name: string;
  phone: string;
  details: string;
};
const EMPTY: Values = {
  type: "",
  date: "",
  venue: "",
  location: "",
  size: "",
  audience: "",
  name: "",
  phone: "",
  details: "",
};

export function LedQuote({ prefill }: { prefill: LedPrefill }) {
  const { L } = useText();
  const [mode, setMode] = useState<LedMode>("rent");
  const [v, setV] = useState<Values>(EMPTY);
  const [product, setProduct] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [attempt, setAttempt] = useState(0);
  const [more, setMore] = useState(false);

  const rent = mode === "rent";
  const types = rent ? RENT_TYPES : BUY_TYPES;

  // Apply a prefill from the URL, the hero quick quote or a card click.
  useEffect(() => {
    if (!prefill.nonce) return;
    setMode(prefill.mode);
    setProduct(prefill.product);
    setV((cur) => {
      const list = prefill.mode === "rent" ? RENT_TYPES : BUY_TYPES;
      const type = list.some(([s]) => s === prefill.type) ? prefill.type : "";
      return {
        ...cur,
        type: type || (list.some(([s]) => s === cur.type) ? cur.type : ""),
        date: prefill.date || cur.date,
        venue: prefill.venue || cur.venue,
      };
    });
  }, [prefill]);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((cur) => ({ ...cur, [k]: e.target.value }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const setVal = (k: keyof Values) => (value: string) => {
    setV((cur) => ({ ...cur, [k]: value }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const chooseMode = (m: LedMode) => {
    setMode(m);
    const list = m === "rent" ? RENT_TYPES : BUY_TYPES;
    setV((cur) => (list.some(([s]) => s === cur.type) ? cur : { ...cur, type: "" }));
  };

  function validate(): Partial<Record<keyof Values, string>> {
    const e: Partial<Record<keyof Values, string>> = {};
    if (!v.type) e.type = L("Please choose one.", "请选择。");
    if (rent) {
      if (!v.date) e.date = L("Please pick a date.", "请选择日期。");
      else if (v.date < todayISO())
        e.date = L("Date must be today or later.", "日期不能早于今天。");
    }
    if (!v.venue) e.venue = L("Please choose indoor or outdoor.", "请选择室内或室外。");
    if (!v.name.trim()) e.name = L("Please enter your name.", "请输入姓名。");
    if (v.phone.replace(/\D/g, "").length < 9)
      e.phone = L("Enter at least 9 digits.", "请至少输入 9 位数字。");
    return e;
  }

  const summary = () => {
    const lines = [
      rent ? "Hi, I'd like to rent an LED screen." : "Hi, I'd like to buy an LED screen.",
      v.type && `${rent ? "Event" : "Use"}: ${typeLabel(mode, v.type)}`,
      rent && v.date && `Date: ${v.date}`,
      v.venue && `Venue: ${v.venue}`,
      product && `Screen: ${productName(product)}`,
      v.location && `Location: ${v.location}`,
      v.size && `Screen size: ${v.size}`,
      rent && v.audience && `Audience: ${v.audience}`,
      v.details && `Notes: ${v.details}`,
      v.name && `Name: ${v.name}`,
      v.phone && `Phone: ${v.phone}`,
    ];
    return lines.filter(Boolean).join("\n");
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate();
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const data = new FormData(form);
      const res = await fetch(`${API_URL}/api/led-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          ...v,
          type: typeLabel(mode, v.type),
          product: product ? productName(product) : "",
          website: String(data.get("website") || ""),
          turnstileToken: String(data.get("cf-turnstile-response") || ""),
        }),
      });
      if (!res.ok) throw new Error();
      track("led_quote_submit", `${mode}|${v.type}|${v.venue}`);
      setStatus("sent");
    } catch {
      setStatus("error");
      setAttempt((n) => n + 1);
    }
  }

  const reset = () => {
    setStatus("idle");
    setV(EMPTY);
    setErrors({});
    setProduct("");
  };

  const err = (k: keyof Values) =>
    errors[k] && (
      <p id={`led-${k}-err`} className="mt-1.5 text-xs text-[#D62828]">
        {errors[k]}
      </p>
    );
  const a11y = (k: keyof Values) => ({
    name: k,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `led-${k}-err` : undefined,
  });
  const label = "mb-1.5 block text-[13px] font-medium";

  const contacts = [
    {
      icon: WhatsAppGlyph,
      tile: "bg-[#25D366] text-[#0b1512]",
      label: "WhatsApp",
      value: WHATSAPP.label,
      href: WHATSAPP.href,
      onClick: () => track("led_whatsapp_click", "quote contact"),
    },
    {
      icon: Phone,
      tile: "bg-[var(--c-surface-2)]",
      label: L("Call", "致电"),
      value: PHONES[0].label,
      href: PHONES[0].href,
    },
    {
      icon: MapPin,
      tile: "bg-[var(--c-surface-2)]",
      label: L("Showroom", "展厅"),
      value: "KN 89 St, No. 19, Muhima",
      href: DIRECTIONS_URL,
    },
  ];

  return (
    <section
      id="quote"
      aria-labelledby="quote-title"
      className="mx-auto w-[min(1200px,100%-40px)] scroll-mt-20 lg:w-[min(1200px,100%-48px)]"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-14">
        <div className="flex flex-col gap-5 lg:w-[420px] lg:shrink-0">
          <Eyebrow>{L("Get a quote", "获取报价")}</Eyebrow>
          <h2
            id="quote-title"
            className="font-hero text-[28px] font-bold leading-[1.15] tracking-[-.03em] lg:text-[44px] lg:leading-[1.1]"
          >
            {L("Tell us about your screen.", "告诉我们您需要的大屏。")}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[var(--c-muted)] lg:text-base">
            {L(
              "Share a few details and our LED team will get back to you with the right screen and a quote. Prefer to talk? Reach us directly.",
              "提供一些信息，我们的 LED 团队会回复合适的大屏和报价。更想直接沟通？请直接联系我们。",
            )}
          </p>
          <ul className="flex flex-col gap-3">
            {contacts.map(({ icon: Icon, tile, label: l, value, href, onClick }) => (
              <li key={l}>
                <a
                  href={href}
                  onClick={onClick}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-3.5 rounded-[18px] border border-[var(--c-border)] bg-[var(--c-surface)] p-4 transition hover:border-[var(--c-accent)]/40"
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tile}`}>
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-[var(--c-subtle)]">{l}</span>
                    <span className="block truncate font-hero text-base font-bold">{value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 opacity-50 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 flex-1 rounded-[28px] border border-[var(--c-border)] bg-[var(--c-surface)] p-5 shadow-[0_30px_60px_-24px_rgba(0,0,0,.08)] lg:rounded-[32px] lg:p-9">
          {status === "sent" ? (
            <div role="status" className="flex flex-col items-center py-16 text-center">
              <span className={`grid h-14 w-14 place-items-center rounded-full ${GRADIENT}`}>
                <Check aria-hidden="true" className="h-6 w-6" />
              </span>
              <p className="mt-5 max-w-[360px] font-hero text-xl font-bold">
                {L(
                  "Request sent — our LED team will contact you soon.",
                  "请求已发送——我们的 LED 团队会尽快联系您。",
                )}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 text-sm font-semibold text-[var(--c-accent)] hover:underline"
              >
                {L("Send another", "再发一个")}
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="flex flex-col gap-5">
              <fieldset>
                <legend className="mb-2 text-[13px] font-medium">{L("I want to…", "我想…")}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      [
                        "rent",
                        Calendar,
                        L("Rent a screen", "租用大屏"),
                        L("For an event", "用于活动"),
                        "text-[#D97706] bg-[#F59E0B]/[.14]",
                      ],
                      [
                        "buy",
                        ShoppingBag,
                        L("Buy a screen", "购买大屏"),
                        L("Permanent installation", "固定安装"),
                        "text-[#2E9A3C] bg-[#2E9A3C]/[.14]",
                      ],
                    ] as const
                  ).map(([m, Icon, title, sub, tone]) => (
                    <label key={m} className="cursor-pointer">
                      <input
                        type="radio"
                        name="mode"
                        value={m}
                        checked={mode === m}
                        onChange={() => chooseMode(m)}
                        className="peer sr-only"
                      />
                      <span className="flex items-center gap-3 rounded-2xl border border-[var(--c-border)] p-3.5 transition peer-checked:border-[1.5px] peer-checked:border-[var(--c-accent)] peer-checked:bg-[var(--c-surface-2)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--c-accent)] [&_.dot]:peer-checked:border-[6px] [&_.dot]:peer-checked:border-[#005A2C]">
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}
                        >
                          <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">{title}</span>
                          <span className="block text-xs text-[var(--c-subtle)]">{sub}</span>
                        </span>
                        <span className="dot h-5 w-5 shrink-0 rounded-full border border-[var(--c-border-strong)] bg-white" />
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="led-type" className={label}>
                    {rent ? L("Event type", "活动类型") : L("Use", "用途")} *
                  </label>
                  <LedSelect
                    id="led-type"
                    {...a11y("type")}
                    invalid={Boolean(errors.type)}
                    value={v.type}
                    onChange={setVal("type")}
                    options={types}
                    placeholder={L("Choose…", "请选择…")}
                  />
                  {err("type")}
                </div>
                {rent && (
                  <div>
                    <label htmlFor="led-date" className={label}>
                      {L("Event date", "活动日期")} *
                    </label>
                    <LedDatePicker
                      id="led-date"
                      {...a11y("date")}
                      invalid={Boolean(errors.date)}
                      value={v.date}
                      onChange={setVal("date")}
                      min={todayISO()}
                      placeholder={L("Select date", "选择日期")}
                    />
                    {err("date")}
                  </div>
                )}
                <div>
                  <label htmlFor="led-venue" className={label}>
                    {L("Venue", "场地")} *
                  </label>
                  <LedSelect
                    id="led-venue"
                    {...a11y("venue")}
                    invalid={Boolean(errors.venue)}
                    value={v.venue}
                    onChange={setVal("venue")}
                    options={
                      [
                        ["indoor", L("Indoor", "室内")],
                        ["outdoor", L("Outdoor", "室外")],
                      ] as const
                    }
                    placeholder={L("Indoor or outdoor", "室内或室外")}
                  />
                  {err("venue")}
                </div>
                <div>
                  <label htmlFor="led-name" className={label}>
                    {L("Full name", "姓名")} *
                  </label>
                  <input
                    id="led-name"
                    autoComplete="name"
                    {...a11y("name")}
                    value={v.name}
                    onChange={set("name")}
                    placeholder={L("Your name", "您的姓名")}
                    className={CONTROL}
                  />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="led-phone" className={label}>
                    {L("Phone / WhatsApp", "电话 / WhatsApp")} *
                  </label>
                  <input
                    id="led-phone"
                    type="tel"
                    autoComplete="tel"
                    {...a11y("phone")}
                    value={v.phone}
                    onChange={set("phone")}
                    placeholder="+250 …"
                    className={CONTROL}
                  />
                  {err("phone")}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={more}
                  aria-controls="led-more"
                  onClick={() => setMore((o) => !o)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--c-accent)] hover:underline"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform ${more ? "rotate-180" : ""}`}
                  />
                  {more
                    ? L("Hide extra details", "收起更多信息")
                    : L("Add more details (optional)", "添加更多信息（可选）")}
                </button>
                {more && (
                  <div id="led-more" className="mt-4 flex flex-col gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="led-location" className={label}>
                          {L("Location", "地点")}
                        </label>
                        <input
                          id="led-location"
                          name="location"
                          value={v.location}
                          onChange={set("location")}
                          placeholder="e.g. Kigali Arena"
                          className={CONTROL}
                        />
                      </div>
                      <div>
                        <label htmlFor="led-size" className={label}>
                          {L("Screen size (approx.)", "大屏尺寸（约）")}
                        </label>
                        <input
                          id="led-size"
                          name="size"
                          value={v.size}
                          onChange={set("size")}
                          placeholder="e.g. 4 × 3 m"
                          className={CONTROL}
                        />
                      </div>
                      {rent && (
                        <div>
                          <label htmlFor="led-audience" className={label}>
                            {L("Audience size", "观众规模")}
                          </label>
                          <input
                            id="led-audience"
                            name="audience"
                            value={v.audience}
                            onChange={set("audience")}
                            placeholder="e.g. 500 people"
                            className={CONTROL}
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      <label htmlFor="led-details" className={label}>
                        {L("Anything else?", "还有其他需求？")}
                      </label>
                      <textarea
                        id="led-details"
                        name="details"
                        value={v.details}
                        onChange={set("details")}
                        placeholder="Content you'll show, timings, power on site…"
                        className={`${CONTROL} h-24 resize-y py-3`}
                      />
                    </div>
                  </div>
                )}
              </div>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <Turnstile key={attempt} />

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#D62828]/30 bg-[#D62828]/10 p-3 text-sm text-[#D62828]"
                >
                  {L("We couldn't send your request.", "我们无法发送您的请求。")}{" "}
                  <a
                    href={waLink(summary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    {L("Send it on WhatsApp instead.", "改用 WhatsApp 发送。")}
                  </a>
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${BTN} h-[54px] rounded-full px-7 hover:brightness-110 disabled:opacity-70 ${GRADIENT}`}
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                      {L("Sending…", "发送中…")}
                    </>
                  ) : (
                    <>
                      {L("Send my request", "提交我的请求")}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </>
                  )}
                </button>
                <a
                  href={waLink(summary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  onClick={() => track("led_whatsapp_click", `form ${mode}`)}
                  className={`${BTN} h-[54px] rounded-full px-6 hover:brightness-95 ${WA_TINT}`}
                >
                  <WhatsAppGlyph className="h-[18px] w-[18px]" />
                  {L("Send on WhatsApp", "通过 WhatsApp 发送")}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
