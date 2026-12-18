import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function AboutPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale].pages.about;
  const profile = siteContent[locale].profile;
  const isFr = locale === "fr";
  const infoLinks = [
    { href: "/skills", label: isFr ? "Compétences" : "Skills" },
    { href: "/experience", label: isFr ? "Expériences" : "Experience" },
    { href: "/education", label: isFr ? "Formation" : "Education" },
    { href: "/cv", label: "CV" }
  ];

  return (
    <PageShell eyebrow={content.eyebrow} title={isFr ? "Quelques repères sur moi." : "A few things about me."} description={profile.baseline}>
      <div className="info-intro">
        <p className="info-statement">{content.sectionOneText.replace("{name}", profile.name)}</p>
        <aside className="info-aside">
          <p>{profile.role}<br />{profile.location}</p>
          <a href={`mailto:${profile.email}`}><Mail size={14} />{profile.email}</a>
          <div className="mt-4 flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <article className="info-section">
          <div><p className="editorial-index">01 / {isFr ? "OBJECTIFS" : "GOALS"}</p><h2>{content.sectionTwoTitle}</h2></div>
          <p>{content.sectionTwoText}</p>
        </article>
        <article className="info-section">
          <div><p className="editorial-index">02 / {isFr ? "PARCOURS" : "BACKGROUND"}</p><h2>{content.sectionThreeTitle}</h2></div>
          <p>{content.sectionThreeText}</p>
        </article>
      </section>

      <nav className="info-links" aria-label={isFr ? "En savoir plus" : "Learn more"}>
        {infoLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}<ArrowUpRight size={14} /></Link>)}
      </nav>
    </PageShell>
  );
}
