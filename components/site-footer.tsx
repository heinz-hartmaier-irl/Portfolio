import Link from "next/link";
import type { Locale } from "@/lib/locale";

export function SiteFooter({ locale }: { locale: Locale }) {
  const isFr = locale === "fr";
  return (
    <footer className="site-footer">
      <span>© HEINZ HARTMAIER</span>
      <span>{isFr ? "Portfolio personnel" : "Personal portfolio"}</span>
      <Link href="/contact">{isFr ? "Prendre contact ↗" : "Get in touch ↗"}</Link>
    </footer>
  );
}
