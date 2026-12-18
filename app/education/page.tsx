import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function EducationPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale].pages.education;
  const isFr = locale === "fr";

  return (
    <PageShell eyebrow={content.eyebrow} title={content.heading} description={isFr ? "Les étapes qui ont construit mon parcours et mes compétences." : "The milestones that shaped my learning and skills."}>
      <div className="timeline-list">
        <article className="timeline-item"><div><span className="timeline-date">2023 — 2026</span><span className="timeline-type">{isFr ? "Enseignement supérieur" : "Higher education"}</span></div><h2>{content.firstTitle}</h2><p>{content.firstText}</p></article>
        <article className="timeline-item"><div><span className="timeline-date">2022</span><span className="timeline-type">{isFr ? "Secondaire" : "Secondary education"}</span></div><h2>{content.thirdTitle}</h2><p>{content.thirdText}</p></article>
      </div>
      <section className="detail-section">
        <p className="editorial-index">01 / {content.moduleTitle}</p>
        <h2>{content.skillsTitle}</h2>
        <p>{content.secondText}</p>
      </section>
    </PageShell>
  );
}
