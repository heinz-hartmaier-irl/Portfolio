"use client";

import { localeCookieName, oppositeLocale, type Locale } from "@/lib/locale";
import { useLocale } from "@/lib/use-locale";

export function LanguageToggle() {
  const locale = useLocale();
  const nextLocale: Locale = oppositeLocale(locale);

  const toggle = () => {
    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  };

  return <button type="button" className="site-setting" onClick={toggle} aria-label={locale === "fr" ? "Switch to English" : "Passer en français"}>{nextLocale.toUpperCase()}</button>;
}
