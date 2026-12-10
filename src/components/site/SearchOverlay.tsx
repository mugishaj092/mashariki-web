import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import {
  DIVISIONS,
  SOLUTION_SECTORS,
  PRODUCT_CATEGORIES,
  NEWS,
  JOBS,
  COMPANIES,
  PARTNERS,
} from "@/lib/content";
import { GALLERY } from "@/lib/images";
import {
  getDivisions,
  getSolutionSectors,
  getProductCategories,
  getNews,
  getJobs,
  getCompanies,
  getPartners,
} from "@/lib/api";
import type { ProductItem } from "@/lib/products-data";
import { useI18n } from "@/lib/i18n/i18n";

type Hit = {
  label: string;
  sub?: string;
  to: string;
  group: string;
  search?: { q: string };
  params?: { productId: string };
};

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language, t } = useI18n();
  const isZh = language === "zh";
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const [divisions, setDivisions] = useState(DIVISIONS);
  const [sectors, setSectors] = useState(SOLUTION_SECTORS);
  const [products, setProducts] = useState(PRODUCT_CATEGORIES);
  const [news, setNews] = useState(NEWS);
  const [jobs, setJobs] = useState(JOBS);
  const [companies, setCompanies] = useState<any[]>([...COMPANIES]);
  const [partners, setPartners] = useState(PARTNERS);
  // The catalogue is large, so it is only downloaded when the search is first opened.
  const [catalogue, setCatalogue] = useState<ProductItem[]>([]);

  useEffect(() => {
    if (!open) return;
    import("@/lib/products-data").then((module) => setCatalogue(module.PRODUCTS));
    getDivisions().then(setDivisions);
    getSolutionSectors().then(setSectors);
    getProductCategories().then(setProducts);
    getNews().then(setNews);
    getJobs().then(setJobs);
    getCompanies().then(setCompanies);
    getPartners().then(setPartners);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo<Hit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: Hit[] = [];
    const words = q.split(/\s+/).filter(Boolean);

    // Products first: every word typed must appear in the product's name, category or description.
    let productHits = 0;
    for (const product of catalogue) {
      if (productHits >= 12) break;
      const hay = [
        product.name,
        product.nameZh,
        product.category,
        product.categoryZh,
        product.tagline,
        product.taglineZh,
        product.description,
        product.id,
      ]
        .join(" ")
        .toLowerCase();
      if (!words.every((word) => hay.includes(word))) continue;
      productHits++;
      hits.push({
        label: isZh ? product.nameZh : product.name,
        sub: isZh ? product.categoryZh : product.category,
        to: "/products/$productId",
        params: { productId: product.id },
        group: isZh ? "产品" : "Products",
      });
    }

    GALLERY.forEach((g) => {
      const zhCaption = t(`gallery.items.${g.key}`);
      const zhCategory = t(
        `gallery.categories.${g.category.replaceAll(" ", "").replace("&", "And").toLowerCase()}`,
      );
      const hay = [
        g.caption,
        g.alt,
        g.category,
        g.description ?? "",
        ...(g.tags ?? []),
        zhCaption,
        zhCategory,
      ]
        .join(" ")
        .toLowerCase();
      if (hay.includes(q)) {
        const caption = isZh ? zhCaption : g.caption;
        hits.push({
          label: caption,
          sub: isZh ? zhCategory : g.category,
          to: "/projects",
          search: { q: caption },
          group: isZh ? "项目与图片" : "Projects & Photos",
        });
      }
    });

    (divisions as any[]).forEach((d) => {
      if (d.name?.toLowerCase().includes(q) || d.desc?.toLowerCase().includes(q)) {
        hits.push({ label: d.name, sub: d.desc, to: "/solutions", group: isZh ? "业务板块" : "Divisions" });
      }
    });
    (sectors as any[]).forEach((s) => {
      if (s.name?.toLowerCase().includes(q) || s.desc?.toLowerCase().includes(q)) {
        hits.push({ label: s.name, sub: s.desc, to: "/solutions", group: isZh ? "解决方案" : "Solutions" });
      }
    });
    (products as string[]).forEach((p) => {
      if (p.toLowerCase().includes(q)) {
        hits.push({ label: p, sub: isZh ? "产品类别" : "Product category", to: "/products", group: isZh ? "产品" : "Products" });
      }
    });
    (news as any[]).forEach((n) => {
      if (
        n.title?.toLowerCase().includes(q) ||
        n.excerpt?.toLowerCase().includes(q) ||
        n.category?.toLowerCase().includes(q)
      ) {
        hits.push({ label: n.title, sub: n.category, to: "/news", group: isZh ? "新闻" : "News" });
      }
    });
    (jobs as any[]).forEach((j) => {
      if (
        j.title?.toLowerCase().includes(q) ||
        j.location?.toLowerCase().includes(q) ||
        j.team?.toLowerCase().includes(q)
      ) {
        hits.push({
          label: j.title,
          sub: `${j.location} · ${j.type}`,
          to: "/careers",
          group: isZh ? "招聘" : "Careers",
        });
      }
    });
    (companies as any[]).forEach((c) => {
      if (
        c.name?.toLowerCase().includes(q) ||
        c.tagline?.toLowerCase().includes(q) ||
        c.tag?.toLowerCase().includes(q)
      ) {
        hits.push({ label: c.name, sub: c.tag, to: "/companies", group: isZh ? "公司" : "Companies" });
      }
    });
    (partners as string[]).forEach((p) => {
      if (p.toLowerCase().includes(q)) {
        hits.push({ label: p, sub: isZh ? "合作品牌" : "Partner brand", to: "/partners", group: isZh ? "合作伙伴" : "Partners" });
      }
    });

    return hits.slice(0, 30);
  }, [query, catalogue, divisions, sectors, products, news, jobs, companies, partners, isZh, t]);

  const grouped = useMemo(() => {
    const map = new Map<string, Hit[]>();
    for (const h of results) {
      if (!map.has(h.group)) map.set(h.group, []);
      map.get(h.group)!.push(h);
    }
    return Array.from(map.entries());
  }, [results]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-background/80 backdrop-blur-sm px-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-border/60 bg-card shadow-elegant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border/60 px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                onClose();
                navigate({ to: "/products", search: { q: query.trim() } });
              }
            }}
            placeholder={isZh ? "搜索产品，例如：吊灯、太阳能板、浴室柜..." : "Search products, e.g. pendant lamp, solar panel, vanity..."}
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            aria-label={isZh ? "关闭搜索" : "Close search"}
            onClick={onClose}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() === "" && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
               {isZh ? "输入关键词搜索网站内容。" : "Start typing to search the site."}
            </p>
          )}
          {query.trim() !== "" && results.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
               {isZh ? `没有找到“${query}”的相关结果。` : `No results for "${query}".`}
            </p>
          )}
          {query.trim() !== "" && (
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate({ to: "/products", search: { q: query.trim() } });
              }}
              className="mt-2 block w-full rounded-xl bg-secondary/60 px-3 py-2 text-left text-sm font-medium hover:bg-secondary"
            >
               {isZh ? `在全部产品中搜索“${query.trim()}”` : `Search all products for "${query.trim()}"`}
            </button>
          )}
          {grouped.map(([group, hits]) => (
            <div key={group} className="mb-1">
              <p className="px-3 pb-1 pt-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {group}
              </p>
              {hits.map((h, i) => (
                <Link
                  key={`${group}-${i}`}
                  to={h.to}
                  search={h.search as never}
                  params={h.params as never}
                  onClick={onClose}
                  className="block rounded-xl px-3 py-2 text-sm hover:bg-secondary/60"
                >
                  <span className="font-medium text-foreground">{h.label}</span>
                  {h.sub && <span className="ml-2 text-muted-foreground">— {h.sub}</span>}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
