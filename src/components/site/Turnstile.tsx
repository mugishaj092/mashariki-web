"use client";

import { useEffect, useRef } from "react";

const SITE_KEY: string = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/**
 * Cloudflare Turnstile "are you human" check. Renders nothing until
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. Place inside a <form>: the widget adds a hidden
 * `cf-turnstile-response` field, and `onToken` reports the same value.
 */
export function Turnstile({ onToken }: { onToken?: (token: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!SITE_KEY || !ref.current) return;
    const el = ref.current;
    let widgetId: string | undefined;
    let cancelled = false;

    const render = () => {
      const turnstile = (window as any).turnstile;
      if (cancelled || !turnstile || widgetId) return;
      widgetId = turnstile.render(el, {
        sitekey: SITE_KEY,
        callback: (token: string) => onTokenRef.current?.(token),
        "expired-callback": () => onTokenRef.current?.(""),
      });
    };

    if ((window as any).turnstile) {
      render();
    } else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }

    return () => {
      cancelled = true;
      if (widgetId) (window as any).turnstile?.remove(widgetId);
    };
  }, []);

  if (!SITE_KEY) return null;
  return <div ref={ref} />;
}
