"use client";

import { useI18n } from "@/lib/i18n/i18n";
import { track } from "@/lib/analytics";

export function WhatsAppButton() {
  const { language } = useI18n();
  const isZh = language === "zh";
  const phone = "250799900990";
  const message = encodeURIComponent(
    isZh
      ? "您好 Mashariki Life，我对贵公司的产品和服务感兴趣。"
      : "Hi Mashariki Life, I'm interested in your products and services.",
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", "floating button")}
      aria-label={isZh ? "通过 WhatsApp 联系我们" : "Chat with us on WhatsApp"}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-background animate-whatsapp-pulse whatsapp-glow"
    >
      <span className="whatsapp-ring" aria-hidden="true" />
      <span className="whatsapp-ring whatsapp-ring-delay" aria-hidden="true" />

      <WhatsAppIcon size={28} className="relative z-10" />
    </a>
  );
}

export function WhatsAppIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M27.3 4.7C24.3 1.7 20.3 0 16 0 7.2 0 0 7.2 0 16c0 2.8.7 5.5 2.1 7.9L0 32l8.3-2.1C10.5 31.1 13.2 32 16 32c8.8 0 16-7.2 16-16 0-4.3-1.7-8.3-4.7-11.3zM16 29.3c-2.5 0-4.9-.7-7-1.9l-.5-.3-5.1 1.3 1.4-5-.3-.5C2.9 20.4 2.2 18.2 2.2 16c0-7.6 6.2-13.8 13.8-13.8S29.8 8.4 29.8 16c0 7.6-6.2 13.8-13.8 13.8zm7.6-10.4c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.5-.3.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.3.6-.5.2-.2.3-.3.4-.5.1-.2.1-.4 0-.5-.1-.2-.9-2.1-1.2-2.9-.3-.7-.6-.6-.9-.6-.2 0-.5 0-.8 0-.3 0-.7.1-1.1.5-.4.4-1.5 1.5-1.5 3.6 0 2.2 1.6 4.3 1.8 4.6.2.3 3.1 4.8 7.6 6.7 1.1.5 1.9.7 2.5.9 1 .3 2 .3 2.8.2.9-.1 2.4-1 2.8-2 .3-1 .3-1.9.2-2.1-.1-.2-.4-.3-.8-.5z" />
    </svg>
  );
}
