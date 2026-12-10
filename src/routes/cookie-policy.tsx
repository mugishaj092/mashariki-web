import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n/i18n";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({ meta: [{ title: "Cookie Policy — Mashariki Life" }, { name: "description", content: "How Mashariki Life uses and manages website cookies." }, { property: "og:title", content: "Cookie Policy — Mashariki Life" }, { property: "og:description", content: "How Mashariki Life uses and manages website cookies." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: CookiePolicy,
});

function CookiePolicy() {
  const { language } = useI18n();
  const isZh = language === "zh";
  return (
    <article className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald">{isZh ? "法律信息" : "Legal"}</p>
      <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{isZh ? "Cookie 政策" : "Cookie policy"}</h1>
      <p className="mt-5 text-sm text-muted-foreground">{isZh ? "最后更新：2026年9月14日" : "Last updated: September 14, 2026"}</p>
      <div className="mt-12 space-y-10 text-base leading-8 text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">{isZh ? "什么是 Cookie" : "What cookies are"}</h2>
          <p className="mt-3">
            {isZh ? "Cookie 是网站存储在您设备上的小型文本文件，用于记住设置、了解使用情况并提供一致的浏览体验。" : "Cookies are small text files stored on your device by a website. They help websites remember settings, understand usage, and provide a consistent experience."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">{isZh ? "我们如何使用 Cookie" : "How we use them"}</h2>
          <p className="mt-3">
            {isZh ? "Mashariki Life 可能使用必要的 Cookie 来支持网站导航、安全、语言选择和基本功能。我们也可能使用有限的分析 Cookie 来了解网站流量并改善页面。" : "Mashariki Life may use essential cookies to support navigation, security, language, and basic site functionality. We may also use limited analytics cookies to understand website traffic and improve our pages."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">{isZh ? "管理 Cookie" : "Managing cookies"}</h2>
          <p className="mt-3">
            {isZh ? "您可以通过浏览器设置阻止或删除 Cookie。禁用必要的 Cookie 可能会影响部分网站功能。请参阅浏览器帮助文档了解管理方法。" : "You can block or delete cookies through your browser settings. Disabling essential cookies may affect some website features. Your browser's help documentation explains how to manage these settings."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isZh ? "政策变更" : "Changes to this policy"}
          </h2>
          <p className="mt-3">
            {isZh ? "当网站或法律义务发生变化时，我们可能更新本政策。上方日期为本页面最近一次修订日期。" : "We may update this policy when our website or legal obligations change. The date above shows when this page was last revised."}
          </p>
        </section>
      </div>
    </article>
  );
}
