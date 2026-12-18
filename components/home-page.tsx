import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/lib/site-content";
import type { Locale } from "@/lib/locale";

type HomePageProps = { locale: Locale };

export function HomePage({ locale }: HomePageProps) {
  const isFr = locale === "fr";
  const profile = siteContent[locale].profile;

  return (
    <main className="site-frame home-page">
      <p className="home-kicker">{isFr ? "Portfolio personnel / France" : "Personal portfolio / France"}</p>
      <h1 className="home-title">
        {isFr ? <>Création numérique<br /><span>& développement web.</span></> : <>Digital creation<br /><span>& web development.</span></>}
      </h1>
      <p className="home-intro">
        {isFr
          ? "Je conçois et développe des expériences numériques à la rencontre du design, du code et de l’audiovisuel. J’aime explorer les idées, les formes et les interactions qui rendent le web vivant."
          : "I design and build digital experiences where design, code and audiovisual creation meet. I enjoy exploring ideas, forms and interactions that make the web feel alive."}
      </p>
      <div className="home-actions">
        <Link href="/projects" className="text-link">{isFr ? "Découvrir les projets" : "Explore selected work"}<ArrowDownRight size={14} /></Link>
        <Link href="/about" className="text-link">{isFr ? "À propos" : "About me"}<ArrowUpRight size={14} /></Link>
      </div>
      <div className="home-meta">
        <span>{profile.role}</span>
        <span>{isFr ? "Développement" : "Development"}</span>
        <span>{isFr ? "Création visuelle" : "Visual creation"}</span>
        <span>{isFr ? "Expérimentation" : "Experimentation"}</span>
      </div>
      <span className="home-index">01 / 05</span>
    </main>
  );
}
