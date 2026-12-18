"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/lib/use-locale";

const links = [
  { href: "/", fr: "Accueil", en: "Home" },
  { href: "/projects", fr: "Projets", en: "Projects" },
  { href: "/creations-graphiques", fr: "Laboratoire", en: "Lab" },
  { href: "/about", fr: "Info", en: "Info" },
  { href: "/contact", fr: "Contact", en: "Contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const isFr = locale === "fr";

  const navigation = links.map((item) => ({
    ...item,
    label: isFr ? item.fr : item.en,
    active: item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`)
  }));

  return (
    <header className="site-header">
      <Link href="/" className="site-brand" aria-label={isFr ? "Retour à l’accueil" : "Back to home"} onClick={() => setOpen(false)}>
        <strong>HEINZ HARTMAIER</strong>
        <small>{isFr ? "Développement web · création numérique" : "Web development · digital creation"}</small>
      </Link>

      <div className="site-header-right">
        <nav className="site-nav" aria-label={isFr ? "Navigation principale" : "Main navigation"}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div className="site-settings" aria-label={isFr ? "Préférences" : "Preferences"}>
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <button type="button" className="site-mobile-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-mobile-menu">
          {open ? (isFr ? "FERMER" : "CLOSE") : (isFr ? "MENU" : "MENU")}
        </button>
      </div>

      {open ? (
        <nav id="site-mobile-menu" className="site-mobile-menu" aria-label={isFr ? "Navigation mobile" : "Mobile navigation"}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
