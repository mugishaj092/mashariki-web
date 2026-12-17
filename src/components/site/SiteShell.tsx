"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { CookieConsent } from "@/components/site/CookieConsent";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageTransition } from "@/components/site/Motion";
import { PageLoadingBar } from "@/components/site/PageLoadingBar";
import { Providers } from "@/components/site/Providers";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { SiteEntryLoader } from "@/components/site/SiteEntryLoader";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { track } from "@/lib/analytics";
import { I18nProvider } from "@/lib/i18n/i18n";
import { useOverHero } from "@/lib/ui-state";

/** Everything around a public page: navigation, footer and site-wide widgets. */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const overHero = useOverHero();

  useEffect(() => {
    track("page_view");
  }, [pathname]);

  return (
    <Providers>
      <MotionConfig reducedMotion="user">
        <I18nProvider>
          <SiteEntryLoader />
          <PageLoadingBar pathname={pathname} />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          {!overHero && <ScrollProgress />}
          <main id="main-content" className="min-h-screen pt-16" tabIndex={-1}>
            <PageTransition key={pathname}>{children}</PageTransition>
          </main>
          <Footer overlapVideo={pathname === "/"} />
          {/* The home hero and the contact page have their own WhatsApp buttons. */}
          {!overHero && pathname !== "/contact" && <WhatsAppButton />}
          <CookieConsent />
        </I18nProvider>
      </MotionConfig>
    </Providers>
  );
}
