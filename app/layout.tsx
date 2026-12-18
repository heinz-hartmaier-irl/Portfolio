import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { AnimatedBackground } from "@/components/animated-background";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AudioDock } from "@/components/audio-dock";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";
import { SITE_URL } from "@/lib/site-url";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const home = siteContent[locale].pages.home;
  const name = siteContent[locale].profile.name;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: home.title, template: `%s | ${name}` },
    description: home.description,
    keywords: ["portfolio", "développement web", "création numérique", "design", "audiovisuel", "interactive design"],
    openGraph: { title: home.title, description: home.description, type: "website", locale: locale === "fr" ? "fr_FR" : "en_US", siteName: name },
    twitter: { card: "summary_large_image", title: home.title, description: home.description },
    robots: { index: true, follow: true }
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getServerLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try { document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark"); } catch (_) {}`}
        </Script>
        <AnimatedBackground />
        <SiteHeader />
        {children}
        <SiteFooter locale={locale} />
        <AudioDock />
      </body>
    </html>
  );
}
