// Fetches content from the admin-editable backend API.
// If VITE_API_URL isn't set, or the request fails for any reason, every
// function falls back to the hardcoded arrays in content.ts — so the site
// never breaks just because the backend isn't deployed yet.

const API_URL = (import.meta as any).env?.VITE_API_URL || "";

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  try {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

import {
  STATS as STATIC_STATS,
  DIVISIONS as STATIC_DIVISIONS,
  COMPANIES as STATIC_COMPANIES,
  SOLUTION_SECTORS as STATIC_SOLUTION_SECTORS,
  PRODUCT_CATEGORIES as STATIC_PRODUCT_CATEGORIES,
  TEAM as STATIC_TEAM,
  NEWS as STATIC_NEWS,
  JOBS as STATIC_JOBS,
  PARTNERS as STATIC_PARTNERS,
  TIMELINE as STATIC_TIMELINE,
} from "@/lib/content";

export const getStats = () => safeFetch("/api/stats", STATIC_STATS);
export const getDivisions = () => safeFetch("/api/divisions", STATIC_DIVISIONS as any);
export const getCompanies = () => safeFetch("/api/companies", STATIC_COMPANIES as any);
export const getCompany = (slug: string) =>
  safeFetch(
    `/api/companies/${slug}`,
    (STATIC_COMPANIES as any).find((c: any) => c.slug === slug),
  );
export const getSolutionSectors = () => safeFetch("/api/solution-sectors", STATIC_SOLUTION_SECTORS);
export const getProductCategories = () =>
  safeFetch("/api/product-categories", STATIC_PRODUCT_CATEGORIES);
export const getTeam = () => safeFetch("/api/team", STATIC_TEAM as any);
export const getNews = () => safeFetch("/api/news", STATIC_NEWS as any);
export const getNewsBySlug = (slug: string) =>
  safeFetch(
    `/api/news/${slug}`,
    (STATIC_NEWS as any).find((n: any) => n.slug === slug),
  );
export const getJobs = () => safeFetch("/api/jobs", STATIC_JOBS as any);
export const getJobBySlug = (slug: string) =>
  safeFetch(
    `/api/jobs/${slug}`,
    (STATIC_JOBS as any).find((j: any) => j.slug === slug),
  );
export const getPartners = () => safeFetch("/api/partners", STATIC_PARTNERS);
export const getTimeline = () => safeFetch("/api/timeline", STATIC_TIMELINE);

export async function submitContact(data: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  enquiryType?: string;
  message: string;
  website?: string;
  turnstileToken?: string;
}) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok)
    throw new Error((await res.json().catch(() => ({}))).error || "Failed to send message");
  return res.json();
}

export async function submitJobApplication(slug: string, formData: FormData) {
  const res = await fetch(`${API_URL}/api/careers/${slug}/apply`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok)
    throw new Error((await res.json().catch(() => ({}))).error || "Failed to submit application");
  return res.json();
}
