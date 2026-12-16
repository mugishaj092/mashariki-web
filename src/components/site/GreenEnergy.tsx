"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Headset, PencilRuler, Wrench } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";

// Routes, photos and sizes; the words live in the translation files under home.greenEnergy.
// `sizes` is the width the cropped photo is drawn at, which is wider than the card itself.
const CARDS = [
  { id: "home", image: "home", href: "/solutions#solutions", sizes: "960px" },
  { id: "storage", image: "storage", href: "/products", sizes: "600px", position: "50% 35%" },
  { id: "ci", image: "commercial", href: "/solutions#solutions", sizes: "470px" },
  { id: "ev", image: "ev", href: "/solutions#solutions", sizes: "470px" },
] as const;

// One per entry in home.greenEnergy.includes, in the same order.
const INCLUDE_ICONS = [PencilRuler, Wrench, Headset];

const ALL_HREF = "/solutions";
const CONTACT_HREF = "/contact";

const SIZES = {
  home: {
    inset: "inset-x-6 min-[900px]:inset-x-9",
    top: "top-6 min-[900px]:top-9",
    bottom: "bottom-6 min-[900px]:bottom-9",
    column: "gap-3",
    title: "text-[26px] min-[900px]:text-[30px] min-[1200px]:text-[36px]",
    text: "text-base",
    button: "h-11 w-11 min-[900px]:h-[52px] min-[900px]:w-[52px]",
    icon: 20,
  },
  storage: {
    inset: "inset-x-[22px] min-[900px]:inset-x-7",
    top: "top-[22px] min-[900px]:top-7",
    bottom: "bottom-[22px] min-[900px]:bottom-7",
    column: "gap-2",
    title: "text-xl min-[900px]:text-2xl",
    text: "text-sm",
    button: "h-10 w-10 min-[900px]:h-11 min-[900px]:w-11",
    icon: 18,
  },
  // Between 900 and 1199px these two are too narrow for the text and the arrow side by side.
  small: {
    inset: "inset-x-[22px] min-[900px]:inset-x-5 min-[1200px]:inset-x-6",
    top: "top-[22px] min-[900px]:top-5 min-[1200px]:top-6",
    bottom: "bottom-[22px] min-[900px]:bottom-5 min-[1200px]:bottom-6",
    column: "gap-2",
    title: "text-xl",
    text: "text-sm",
    button: "h-10 w-10 min-[900px]:max-[1199px]:hidden",
    icon: 18,
  },
};

function PhotoCard({ index }: { index: number }) {
  const { t } = useI18n();
  const card = CARDS[index];
  const featured = card.id === "home";
  const size = SIZES[card.id === "home" || card.id === "storage" ? card.id : "small"];
  const text = (field: string) => t(`home.greenEnergy.cards.${index}.${field}`);
  const src = `/images/green-energy/${card.image}`;

  return (
    <Link
      href={card.href}
      className={`ge-card ge-card--${card.id} group relative isolate block overflow-hidden bg-[#0b1512] text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--built-accent)] ${featured ? "rounded-[20px] min-[900px]:rounded-[24px]" : "rounded-[20px]"}`}
    >
      <img
        src={`${src}-1536.webp`}
        srcSet={`${src}-800.webp 800w, ${src}-1536.webp 1536w`}
        sizes={card.sizes}
        alt={text("imageAlt")}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: "position" in card ? card.position : undefined }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
      />
      <span aria-hidden="true" className="ge-scrim absolute inset-0" />

      <span
        className={`absolute flex items-center justify-between gap-2 ${size.inset} ${size.top}`}
      >
        <span aria-hidden="true" className="font-hero text-[13px] font-bold text-white/90">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="rounded-full border border-white/25 bg-[rgb(11_21_18/0.35)] px-3 py-1.5 text-xs font-medium leading-[14px] backdrop-blur-[16px]">
          {text("tag")}
        </span>
      </span>

      <div className={`absolute flex items-end justify-between gap-6 ${size.inset} ${size.bottom}`}>
        <div className={`flex min-w-0 flex-col ${size.column}`}>
          <h3 className={`font-hero font-bold leading-[1.12] tracking-[-0.02em] ${size.title}`}>
            {text("title")}
          </h3>
          <p className={`leading-[1.55] text-white/[0.78] ${size.text}`}>{text("text")}</p>
          {featured && (
            <ul className="hidden flex-wrap items-center gap-y-1 pt-3 text-[13px] font-medium text-white/85 min-[640px]:flex min-[900px]:max-[1199px]:gap-x-4">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-center">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-5 h-3.5 w-px bg-white/30 min-[900px]:max-[1199px]:hidden"
                    />
                  )}
                  {text(`includes.${i}`)}
                </li>
              ))}
            </ul>
          )}
        </div>
        <span
          aria-hidden="true"
          className={`grid shrink-0 place-items-center rounded-full bg-white text-[#0b1512] transition-colors duration-200 group-hover:bg-[#005a2c] group-hover:text-white group-focus-visible:bg-[#005a2c] group-focus-visible:text-white ${size.button}`}
        >
          <ArrowUpRight size={size.icon} strokeWidth={1.8} absoluteStrokeWidth />
        </span>
      </div>
    </Link>
  );
}

function AllLink({ className }: { className: string }) {
  const { t } = useI18n();

  return (
    <Link
      href={ALL_HREF}
      className={`items-center gap-2.5 self-start text-sm font-semibold text-[var(--built-accent)] hover:underline ${className}`}
    >
      {t("home.greenEnergy.allLink")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
    </Link>
  );
}

export function GreenEnergy() {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="ge-title"
      className="built-ui bg-[var(--built-bg)] px-5 py-10 text-[var(--built-text)] min-[900px]:px-10 min-[900px]:py-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center gap-3.5 text-xs min-[900px]:text-[13px]">
          <p className="font-medium text-[var(--built-muted)]">{t("home.greenEnergy.label")}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--built-border)]" />
        </div>

        <div className="mt-7 flex flex-col gap-4 min-[900px]:mt-12 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-12">
          <h2
            id="ge-title"
            className="max-w-[700px] font-hero text-[32px] font-bold leading-[1.12] tracking-[-0.02em] min-[900px]:text-[42px] min-[900px]:leading-[1.08] min-[900px]:tracking-[-0.025em] min-[1200px]:text-[52px]"
          >
            {t("home.greenEnergy.title")}
          </h2>
          <div className="flex max-w-[380px] flex-col gap-5">
            <p className="text-[15px] leading-[1.65] text-[var(--built-muted)] min-[900px]:text-base">
              {t("home.greenEnergy.intro")}
            </p>
            <AllLink className="hidden min-[900px]:inline-flex" />
          </div>
        </div>

        <div className="ge-grid mt-9 min-[900px]:mt-16">
          {CARDS.map((card, i) => (
            <PhotoCard key={card.id} index={i} />
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-3.5 rounded-[20px] border border-[var(--built-border)] bg-[var(--built-surface)] p-[22px] min-[900px]:mt-4 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-4 min-[900px]:py-4 min-[900px]:pl-8 min-[900px]:pr-4">
          <div className="flex flex-col gap-3.5 text-sm leading-[17px] min-[900px]:flex-row min-[900px]:flex-wrap min-[900px]:items-center min-[900px]:gap-x-7 min-[900px]:gap-y-2">
            <p className="font-medium text-[var(--built-subtle)]">
              {t("home.greenEnergy.includesLabel")}
            </p>
            <ul className="contents">
              {INCLUDE_ICONS.map((Icon, i) => (
                <li key={i} className="flex items-center gap-2 font-semibold">
                  <span
                    aria-hidden="true"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#005a2c] text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {t(`home.greenEnergy.includes.${i}`)}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={CONTACT_HREF}
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#005a2c,#003a19)] p-3.5 text-sm font-semibold text-white transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--built-accent)] min-[900px]:py-[13px] min-[900px]:pl-[22px] min-[900px]:pr-[18px]"
          >
            {t("home.greenEnergy.cta")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <AllLink className="mt-7 inline-flex min-[900px]:hidden" />
      </div>
    </section>
  );
}
