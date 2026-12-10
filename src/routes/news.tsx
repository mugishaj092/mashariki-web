import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Search, Calendar, User, ArrowRight, Sparkles } from "lucide-react";
import { cmsClient, type NewsItem } from "@/lib/cms-db";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { FadeUp } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n/i18n";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Media — Mashariki Life" },
      {
        name: "description",
        content: "Latest announcements, project updates and press from Mashariki Life.",
      },
      { property: "og:title", content: "News & Media — Mashariki Life" },
      { property: "og:description", content: "Project launches, partnerships and press updates." },
    ],
  }),
  component: News,
});

const COVERS = [
  IMG.cityNightAerial,
  IMG.mashariki,
  IMG.solarHomeDiagram,
  IMG.batteryStorage,
  IMG.stadiumAerial,
  IMG.smartCityDiagram,
];

const CATEGORIES = ["All", "Corporate", "Projects", "Technology", "Events", "Partnerships"];
const CATEGORY_ZH: Record<string, string> = {
  All: "全部",
  Corporate: "企业动态",
  Projects: "项目",
  Technology: "技术",
  Events: "活动",
  Partnerships: "合作伙伴",
};

function News() {
  const { language } = useI18n();
  const isZh = language === "zh";

  const [news, setNews] = useState<NewsItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  useEffect(() => {
    cmsClient.getNews().then(setNews);

    const handleCmsUpdate = () => {
      cmsClient.getNews().then(setNews);
    };
    window.addEventListener("mashariki_cms_change", handleCmsUpdate);
    return () => window.removeEventListener("mashariki_cms_change", handleCmsUpdate);
  }, []);

  // Lock body scroll when reading an article
  useEffect(() => {
    if (!activeArticle) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  const filteredNews = news.filter((n) => {
    if (!n.published) return false;
    const matchesCategory =
      selectedCategory === "All" ||
      n.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        eyebrow={isZh ? "新闻与媒体动态" : "News & Media"}
        title={isZh ? "来自 Mashariki 的最新资讯。" : "The latest from Mashariki."}
        subtitle={
          isZh
            ? "全集团重点工程交付、战略合作与前沿科技发布。"
            : "Announcements, projects and press releases from across the group."
        }
      />

      <Section>
        {/* Category filters & Search Bar */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-emerald text-white shadow-sm"
                    : "border border-border/60 bg-card text-muted-foreground hover:border-emerald hover:text-foreground"
                }`}
              >
                 {isZh ? CATEGORY_ZH[cat] ?? cat : cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? "搜索文章或新闻..." : "Search articles..."}
              className="w-full rounded-full border border-border/60 bg-card pl-10 pr-4 py-2 text-xs text-foreground placeholder-muted-foreground outline-none focus:border-emerald transition"
            />
          </div>
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="py-20 text-center text-sm text-muted-foreground">
            {isZh ? "暂无符合条件的新闻文章。" : "No news articles found matching your criteria."}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredNews.map((n, i) => {
              const coverImg = n.image || COVERS[i % COVERS.length];
              const title = isZh && n.titleZh ? n.titleZh : n.title;
              const excerpt = isZh && n.excerptZh ? n.excerptZh : n.excerpt;
              const category = isZh && n.categoryZh ? n.categoryZh : n.category;

              return (
                <FadeUp key={n.id || n.slug} delay={(i % 3) * 0.05}>
                  <article
                    onClick={() => setActiveArticle(n)}
                    className="group h-full flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-card transition hover:border-emerald hover:shadow-elegant cursor-pointer"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-secondary/30 relative">
                        <img
                          src={coverImg}
                          alt={title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              COVERS[i % COVERS.length];
                          }}
                        />
                        <div className="absolute top-3 left-3">
                          <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 border border-emerald-500/30">
                            {category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                          <time>
                            {new Date(n.date).toLocaleDateString(isZh ? "zh-CN" : "en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </time>
                          <span>{n.author}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-emerald transition-colors">
                          {title}
                        </h3>
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                          {excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald group-hover:underline">
                        <span>{isZh ? "阅读全文" : "Read Full Story"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        )}
      </Section>

      {/* Article Reader Modal */}
      {activeArticle &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
            onClick={() => setActiveArticle(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[21/9] sm:aspect-[16/7] overflow-hidden bg-secondary/40">
                <img
                  src={activeArticle.image || COVERS[0]}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-white backdrop-blur border border-white/20 hover:bg-black transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span className="rounded-full bg-emerald/10 border border-emerald/30 px-2.5 py-0.5 font-semibold text-emerald uppercase tracking-wider text-[10px]">
                    {isZh && activeArticle.categoryZh ? activeArticle.categoryZh : activeArticle.category}
                  </span>
                  <span>•</span>
                  <span>{new Date(activeArticle.date).toLocaleDateString()}</span>
                  <span>•</span>
                   <span>{isZh ? `作者：${activeArticle.author}` : `By ${activeArticle.author}`}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                  {isZh && activeArticle.titleZh ? activeArticle.titleZh : activeArticle.title}
                </h2>

                <div className="mt-4 rounded-2xl border border-emerald/30 bg-emerald/10 p-4 text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                  {isZh && activeArticle.excerptZh ? activeArticle.excerptZh : activeArticle.excerpt}
                </div>

                <div className="mt-6 whitespace-pre-line text-sm sm:text-base leading-relaxed text-muted-foreground space-y-4">
                  {isZh && activeArticle.contentZh
                    ? activeArticle.contentZh
                    : activeArticle.content || activeArticle.excerpt}
                </div>

                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                     {isZh ? "Mashariki Life 集团媒体办公室" : "Mashariki Life Group Media Office"}
                  </span>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="rounded-full border border-border px-5 py-2 text-xs font-semibold hover:bg-secondary transition"
                  >
                    {isZh ? "关闭" : "Close"}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
