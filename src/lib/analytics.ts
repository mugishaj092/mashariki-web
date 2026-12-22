import { getSupabase } from "./supabase";

export type SiteEvent = 
  | "page_view"
  | "product_view"
  | "whatsapp_click"
  | "form_submit"
  | "led_quote_submit"
  | "led_whatsapp_click";

const CONSENT_KEY = "mashariki_cookie_consent";
const SESSION_KEY = "ml_visit";

// A random per-tab visit id lets us count visitors. It is only created for people
// who accepted cookies; everyone else is counted as anonymous page views only.
function sessionId(): string | null {
  try {
    const consent = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    if (consent?.status !== "accepted") return null;
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

/** Records an anonymous usage event. Never throws and never blocks the page. */
export function track(event: SiteEvent, label?: string): void {
  if (typeof window === "undefined") return;
  const supabase = getSupabase();
  if (!supabase) return;
  const referrer = document.referrer && !document.referrer.includes(location.host) ? document.referrer : null;
  void supabase
    .from("site_events")
    .insert({
      event,
      path: location.pathname.slice(0, 300),
      label: label?.slice(0, 200) ?? null,
      session_id: sessionId(),
      referrer: referrer?.slice(0, 300) ?? null,
      lang: document.documentElement.lang || null,
    })
    .then(() => undefined, () => undefined);
}
