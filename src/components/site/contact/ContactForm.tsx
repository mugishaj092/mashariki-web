"use client";

import { useEffect, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Turnstile } from "@/components/site/Turnstile";
import { track } from "@/lib/analytics";
import { submitContact } from "@/lib/api";
import { useI18n } from "@/lib/i18n/i18n";
import en from "@/lib/i18n/translations/en.json";
import { CardLabel } from "./CardLabel";
import { BRAND_GRADIENT, WHATSAPP } from "./links";

// The English names are what gets sent, so the server can route them to an inbox.
const TOPICS = en.contact.topics;
const slug = (topic: string) => topic.toLowerCase().replace(/\s+/g, "-");

type Field = "name" | "email" | "message";
const FIELDS: Field[] = ["name", "email", "message"];
const ERROR_KEYS: Record<Field, string> = {
  name: "contact.errorName",
  email: "contact.errorEmail",
  message: "contact.errorMessage",
};

const isValid = (field: Field, value: string) =>
  field === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) : value.trim() !== "";

const CONTROL =
  "w-full rounded-[12px] border border-[var(--c-border-strong)] bg-[var(--c-surface-2)] px-4 text-[15px] text-[var(--c-text)] !outline-none transition placeholder:text-[var(--c-subtle)] focus:border-[var(--c-accent)] focus:ring-[3px] focus:ring-[var(--c-accent)]/15 aria-[invalid=true]:border-[#d62828]";

export function ContactForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Other pages can link straight to a chip: /contact?topic=led-screen-rental
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    const match = TOPICS.find((item) => slug(item) === wanted);
    if (match) setTopic(match);
  }, []);

  const check = (field: Field, value: string) =>
    setErrors((current) => ({ ...current, [field]: !isValid(field, value) }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before any await
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || "");
    const invalid = FIELDS.filter((field) => !isValid(field, value(field)));

    setSubmitted(true);
    setErrors(Object.fromEntries(invalid.map((field) => [field, true])));
    if (invalid.length) {
      form.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await submitContact({
        name: value("name"),
        email: value("email"),
        company: value("company"),
        phone: value("phone"),
        enquiryType: topic,
        message: value("message"),
        website: value("website"),
        turnstileToken: value("cf-turnstile-response"),
      });
      track("form_submit", "contact");
      setStatus("sent");
    } catch {
      setStatus("error");
      setAttempt((n) => n + 1); // a Turnstile token only works once
    }
  }

  const reset = () => {
    setStatus("idle");
    setErrors({});
    setSubmitted(false);
  };

  const fieldProps = (field: Field) => ({
    name: field,
    required: true,
    "aria-required": true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onBlur: (e: { target: { value: string } }) => {
      if (submitted) check(field, e.target.value);
    },
    onChange: (e: { target: { value: string } }) => {
      if (errors[field]) check(field, e.target.value);
    },
  });

  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-1.5 text-xs text-[#d62828]">
        {t(ERROR_KEYS[field])}
      </p>
    );

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="rounded-[20px] border border-[var(--c-border)] bg-[var(--c-surface)] p-[22px] lg:rounded-3xl lg:p-12"
    >
      <CardLabel n="01" text={t("contact.sendMessage")} />
      <h2
        id="contact-form-title"
        className="mt-[18px] font-hero text-[26px] font-bold leading-[1.15] tracking-[-0.52px] lg:mt-3 lg:text-4xl lg:tracking-[-0.72px]"
      >
        {t("contact.formTitle")}
      </h2>

      {status === "sent" ? (
        <div role="status" className="flex flex-col items-center py-20 text-center">
          <span className={`grid h-14 w-14 place-items-center rounded-full ${BRAND_GRADIENT}`}>
            <Check aria-hidden="true" className="h-6 w-6" />
          </span>
          <p className="mt-5 font-hero text-2xl font-bold">{t("contact.successTitle")}</p>
          <p className="mt-2 text-[15px] text-[var(--c-muted)]">{t("contact.successText")}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 text-sm font-semibold text-[var(--c-accent)] hover:underline"
          >
            {t("contact.sendAnother")}
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit}>
          <p className="mt-[18px] text-sm leading-[1.6] text-[var(--c-muted)] lg:mt-3 lg:text-[15px]">
            <span className="lg:hidden">{t("contact.formIntroShort")}</span>
            <span className="hidden lg:inline">{t("contact.formIntro")}</span>
          </p>

          <fieldset role="radiogroup" className="mt-[18px] lg:mt-7">
            <legend className="text-[13px] font-medium">{t("contact.topicLabel")}</legend>
            <div className="mt-[18px] flex flex-wrap gap-2 lg:mt-3">
              {TOPICS.map((item, i) => (
                <label key={item} className="cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={item}
                    checked={topic === item}
                    onChange={() => setTopic(item)}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-[34px] items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--c-accent)] lg:h-[38px] lg:px-4 lg:text-sm ${
                      topic === item
                        ? `border-transparent font-semibold ${BRAND_GRADIENT}`
                        : "border-[var(--c-border-strong)] font-medium text-[var(--c-muted)] hover:text-[var(--c-text)]"
                    }`}
                  >
                    {topic === item && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
                    {t(`contact.topics.${i}`)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-[18px] grid gap-[18px] md:grid-cols-2 md:gap-x-4 md:gap-y-5 lg:mt-7">
            <Input
              {...fieldProps("name")}
              label={t("contact.fullName")}
              autoComplete="name"
              placeholder={t("contact.namePlaceholder")}
            >
              {error("name")}
            </Input>
            <Input
              {...fieldProps("email")}
              label={t("contact.email")}
              type="email"
              autoComplete="email"
              placeholder={t("contact.emailPlaceholder")}
            >
              {error("email")}
            </Input>
            {/* On phones the design asks for Phone before Company. */}
            <Input
              name="company"
              label={t("contact.company")}
              autoComplete="organization"
              placeholder={t("contact.optional")}
              wrapperClassName="max-md:order-1"
            />
            <Input
              name="phone"
              label={t("contact.phone")}
              type="tel"
              autoComplete="tel"
              placeholder="+250 …"
            />
            <div className="max-md:order-2 md:col-span-2">
              <Label htmlFor="contact-message" text={t("contact.message")} required />
              <textarea
                id="contact-message"
                {...fieldProps("message")}
                placeholder={t("contact.messagePlaceholder")}
                className={`${CONTROL} mt-2 block h-[150px] resize-y py-3.5 leading-[1.5] lg:h-[170px]`}
              />
              {error("message")}
            </div>
          </div>

          {/* Spam trap: hidden from people, filled in by bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="mt-4 empty:hidden">
            <Turnstile key={attempt} />
          </div>

          {status === "error" && (
            <p
              role="alert"
              className="mt-5 rounded-[12px] border border-[#d62828]/40 bg-[#d62828]/10 px-4 py-3 text-sm"
            >
              {t("contact.failure")}
            </p>
          )}

          <div className="mt-[18px] flex flex-col items-center gap-[18px] lg:mt-8 lg:flex-row lg:flex-wrap lg:justify-between">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full pl-7 pr-6 text-[15px] font-semibold transition hover:brightness-110 active:scale-[.98] disabled:opacity-70 lg:h-[50px] lg:w-auto ${BRAND_GRADIENT}`}
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                  {t("contact.sending")}
                </>
              ) : (
                <>
                  {t("contact.submit")}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </>
              )}
            </button>
            <p className="flex gap-1.5 text-[13px] lg:text-sm">
              <span className="text-[var(--c-subtle)]">{t("contact.preferChat")}</span>
              <a
                href={WHATSAPP.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", "contact form")}
                className="font-semibold text-[var(--c-accent)] hover:underline"
              >
                <span className="lg:hidden">{t("contact.whatsappUs")}</span>
                <span className="hidden lg:inline">{t("contact.chatLink")}</span> →
              </a>
            </p>
          </div>
          <p className="mt-[18px] text-center text-xs leading-[1.5] text-[var(--c-subtle)] lg:mt-7 lg:text-left">
            {t("contact.privacy")}
          </p>
        </form>
      )}
    </section>
  );
}

function Label({ htmlFor, text, required }: { htmlFor: string; text: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="flex gap-1 text-[13px] font-medium">
      {text}
      {required && (
        <span aria-hidden="true" className="text-[var(--c-accent)]">
          *
        </span>
      )}
    </label>
  );
}

function Input({
  label,
  wrapperClassName,
  children,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  wrapperClassName?: string;
}) {
  const id = `contact-${props.name}`;
  return (
    <div className={wrapperClassName}>
      <Label htmlFor={id} text={label} required={props.required} />
      <input id={id} {...props} className={`${CONTROL} mt-2 h-[52px]`} />
      {children}
    </div>
  );
}
