import { Gamepad2, ScreenShare } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ImageGallery } from "@/components/image-gallery";
import { EvaluationGridDock } from "@/components/evaluation-grid-dock";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function ExperiencePage() {
  const locale = await getServerLocale();
  const content = siteContent[locale];
  const page = content.pages.experience;
  const isFr = locale === "fr";
  const mapScreenshots = [
    { src: "/assets/projects/carte/figma.png", alt: isFr ? "Maquette de la carte interactive" : "Interactive map mockup" },
    { src: "/assets/projects/carte/carte_phone.png", alt: isFr ? "Carte interactive sur mobile" : "Interactive map on mobile" },
    { src: "/assets/projects/carte/hud.png", alt: isFr ? "Interface et filtres de la carte" : "Map interface and filters" }
  ];
  const unityScreenshots = [{ src: "/assets/projects/unity/screenshot.png", alt: isFr ? "Capture du jeu Unity" : "Unity game screenshot" }];
  const evaluationDocuments = [
    { title: isFr ? "Comprendre" : "Understand", src: "/assets/evaluation/comprendre.png" },
    { title: isFr ? "Concevoir" : "Design", src: "/assets/evaluation/concevoir.png" },
    { title: isFr ? "Développer" : "Develop", src: "/assets/evaluation/developper.png" },
    { title: isFr ? "Exprimer" : "Express", src: "/assets/evaluation/exprimer.png" },
    { title: isFr ? "Entreprendre" : "Undertake", src: "/assets/evaluation/entreprendre.png" }
  ];

  return (
    <PageShell eyebrow={page.eyebrow} title={page.heading} description={page.description}>
      <div className="timeline-list">
        {content.timeline.map((item) => (
          <article className="timeline-item" key={`${item.date}-${item.title}`}>
            <div><span className="timeline-date">{item.date}</span><span className="timeline-type">{item.type}</span></div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <section className="detail-section">
        <p className="editorial-index">01 / {page.internshipEyebrow}</p>
        <div className="detail-columns">
          <div>
            <h2>{page.internshipHeading}</h2>
            <p>{isFr ? "Stage réalisé pendant ma deuxième année de BUT MMI à la Viti de Beaune. Le travail portait sur une carte interactive destinée à accompagner différents usages de l’établissement, notamment les journées portes ouvertes." : page.internshipDescription}</p>
            <div className="mt-7 flex items-center gap-2 text-xs text-muted"><ScreenShare size={15} />{isFr ? "Développement web · Cartographie" : "Web development · Mapping"}</div>
          </div>
          <div>
            <h3 className="text-base font-normal">{page.internshipHighlightsTitle}</h3>
            <ul className="plain-list">{(page.internshipHighlights ?? []).map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <div className="mt-9"><ImageGallery title={isFr ? "Galerie de la carte" : "Map gallery"} images={mapScreenshots} locale={locale} /></div>
      </section>

      <section className="detail-section">
        <p className="editorial-index">02 / {isFr ? "PROJET PÉDAGOGIQUE" : "COURSE PROJECT"}</p>
        <div className="detail-columns">
          <div><div className="flex items-center gap-2 text-muted"><Gamepad2 size={16} /><span className="text-xs">Unity · C#</span></div><h2>{isFr ? "Jeu vidéo Unity" : "Unity game"}</h2><p>{isFr ? "Projet de cours de type SAE réunissant conception de jeu, modélisation, intégration et promotion d’un prototype." : "A course project combining game design, modeling, implementation and promotion of a playable prototype."}</p></div>
          <div><h3 className="text-base font-normal">{isFr ? "Objectifs" : "Goals"}</h3><ul className="plain-list"><li>{isFr ? "Concevoir un prototype jouable" : "Design a playable prototype"}</li><li>{isFr ? "Allier création visuelle et intégration" : "Combine visual creation and implementation"}</li><li>{isFr ? "Présenter clairement le résultat" : "Present the result clearly"}</li></ul></div>
        </div>
        <div className="mt-9"><ImageGallery title={isFr ? "Aperçu du jeu" : "Game preview"} images={unityScreenshots} locale={locale} /></div>
      </section>

      <EvaluationGridDock title={isFr ? "Grille d’évaluation" : "Evaluation grid"} subtitle={isFr ? "Présentation des expériences" : "Experience presentation"} triggerLabel={isFr ? "Ouvrir les documents" : "Open documents"} emptyState={isFr ? "Aucun document disponible." : "No documents available."} mediaItems={evaluationDocuments.map((item) => ({ title: item.title, src: item.src, type: "image" }))} />
    </PageShell>
  );
}
