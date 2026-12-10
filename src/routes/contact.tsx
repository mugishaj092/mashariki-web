import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { CtaButton } from "@/components/site/Button";
import { useI18n } from "@/lib/i18n/i18n";
import { submitContact } from "@/lib/api";
import { track } from "@/lib/analytics";
import { Turnstile } from "@/components/site/Turnstile";
import { MapPin, ExternalLink, Navigation, Phone, Mail } from "lucide-react";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact Mashariki Life — Showroom at KN 89 St, Kigali, Rwanda",
      description:
        "Visit the Mashariki Life showroom at KN 89 St, No. 19, Muhima, Kigali, or call +250 795 844 021 for solar, lighting and home products.",
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const { t, language } = useI18n();
  const isZh = language === "zh";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before any await — React may clear e.currentTarget afterwards
    setStatus("sending");
    setError("");
    const data = new FormData(form);
    try {
      await submitContact({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        company: String(data.get("company") || ""),
        phone: String(data.get("phone") || ""),
        enquiryType: String(data.get("enquiryType") || ""),
        message: String(data.get("message") || ""),
        website: String(data.get("website") || ""),
        turnstileToken: String(data.get("cf-turnstile-response") || ""),
      });
      track("form_submit", "contact");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        isZh
          ? "抱歉，留言未能发送。请发送邮件至 thindacoltd@gmail.com 或致电 +250 795 844 021。"
          : "Sorry, your message could not be sent. Please email thindacoltd@gmail.com or call +250 795 844 021.",
      );
    }
  }

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        image={IMG.hqBuilding}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-border/60 bg-card p-8"
          >
            <SectionHeader eyebrow={t("contact.sendMessage")} title={t("contact.getInTouch")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("contact.fullName")} name="name" required />
              <Field label={t("contact.email")} name="email" type="email" required />
              <Field label={t("contact.company")} name="company" />
              <Field label={t("contact.phone")} name="phone" />
            </div>
            <label className="block">
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {t("contact.enquiryType")}
              </span>
              <select
                name="enquiryType"
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald"
              >
                <option>{t("contact.general")}</option>
                <option>{t("contact.solutions")}</option>
                <option>{t("contact.products")}</option>
                <option>{t("contact.partnerships")}</option>
                <option>{t("contact.press")}</option>
                <option>{t("contact.careers")}</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {t("contact.message")}
              </span>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-emerald"
              />
            </label>
            {/* Spam trap: hidden from people, filled in by bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <Turnstile />
            {status === "error" && <p className="text-sm text-red-400">{error}</p>}
            <CtaButton type="submit" disabled={status === "sending"}>
              {status === "sent"
                ? t("contact.messageSent")
                : status === "sending"
                  ? isZh ? "正在发送..." : "Sending..."
                  : t("contact.sendMessageBtn")}
            </CtaButton>
          </form>

          <div className="space-y-6">
            <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-sm">
              <h3 className="font-display text-lg font-semibold">{t("contact.headquarters")}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t("contact.kigali")}</p>

              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href="mailto:thindacoltd@gmail.com"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition"
                >
                  <Mail className="h-4 w-4 text-emerald shrink-0" />
                  <span>thindacoltd@gmail.com</span>
                </a>
                <a
                  href="tel:+250795844021"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition"
                >
                  <Phone className="h-4 w-4 text-emerald shrink-0" />
                  <span>+250 795 844 021</span>
                </a>
                <a
                  href="tel:+250788988634"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition"
                >
                  <Phone className="h-4 w-4 text-emerald shrink-0" />
                  <span>+250 788 988 634</span>
                </a>
              </div>

              <div className="mt-5 pt-4 border-t border-border/60">
                <a
                  href="https://maps.app.goo.gl/ui2Ue5inixXUDiXMA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald/40 bg-emerald/10 px-3.5 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald hover:text-black transition-all shadow-sm"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {isZh ? "在 Google 地图查看总部位置" : "View Headquarters on Google Maps"}
                  </span>
                  <ExternalLink className="h-3 w-3 opacity-75" />
                </a>
              </div>
            </div>

            {/* Interactive Map Card with Google Maps Navigation Button */}
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
              <div className="border-b border-border/60 bg-background/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-emerald shrink-0" />
                  <span className="font-medium text-foreground">{t("contact.kgStreet")}</span>
                </div>
                <a
                  href="https://maps.app.goo.gl/ui2Ue5inixXUDiXMA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald/50 bg-emerald/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald hover:text-black transition-all shadow-sm"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{isZh ? "打开 Google 地图" : "Open Google Maps"}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative">
                <iframe
                  title="Kigali map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.03%2C-1.99%2C30.13%2C-1.92&layer=mapnik"
                  className="h-72 w-full filter contrast-[1.05]"
                  loading="lazy"
                />
              </div>

              {/* Dedicated High-Visibility Reach Us Banner */}
              <div className="bg-secondary/40 border-t border-border/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-foreground flex items-center gap-1.5">
                    <Navigation className="h-4 w-4 text-emerald" />
                    <span>{isZh ? "前往我们的总部" : "Get directions"}</span>
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    KN 89 St, No. 19, Kabasengerezi, Muhima, Nyarugenge, Kigali
                  </p>
                </div>
                <a
                  href="https://maps.app.goo.gl/ui2Ue5inixXUDiXMA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm hover:brightness-110 active:scale-95 transition"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{isZh ? "Google 地图一键导航前往" : "Open in Google Maps"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-border/60 bg-card p-8">
              <h3 className="font-display text-lg font-semibold">{t("contact.divisions")}</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>{t("contact.thinda")}</li>
                <li>{t("contact.thinko")}</li>
                <li>{t("contact.groove")}</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-emerald"
      />
    </label>
  );
}
