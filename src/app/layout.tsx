import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "../styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mashariki Life — New Life From The East",
  description:
    "Mashariki Life, formed by Thinda and Thinko: one-stop for green energy and better home in Rwanda, with solar, energy storage, lighting, building materials and home products.",
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: SITE_NAME,
    description: "Green energy, smart lighting, and better living — from the East.",
    type: "website",
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/brand-logo.png", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: "/brand-logo.png",
  },
};

export const viewport: Viewport = { themeColor: "#0b1512" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme class is changed in the browser from the visitor's saved choice.
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&display=swap"
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-emerald/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
