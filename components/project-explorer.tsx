"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { useState } from "react";
import type { PortfolioProject } from "@/lib/content";

type ProjectExplorerProps = {
  projects: PortfolioProject[];
  locale: "fr" | "en";
};

export function ProjectExplorer({ projects, locale }: ProjectExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewFailed, setPreviewFailed] = useState(false);
  const active = projects[activeIndex];
  const isFr = locale === "fr";

  const categoryLabel = (category: PortfolioProject["category"]) => {
    if (category === "web") return "WEB";
    if (category === "audiovisuel") return isFr ? "AUDIOVISUEL" : "AUDIOVISUAL";
    return isFr ? "GRAPHIQUE" : "GRAPHIC";
  };

  const selectProject = (index: number) => {
    setActiveIndex(index);
    setPreviewFailed(false);
  };

  if (!active) {
    return <p className="text-sm text-muted">{isFr ? "Aucun projet n’est disponible pour le moment." : "No projects are available right now."}</p>;
  }

  return (
    <section>
      <div className="project-count-line">
        <span>{isFr ? "Sélection de réalisations" : "Selected work"}</span>
        <span>{String(projects.length).padStart(2, "0")} {isFr ? "projets" : "projects"}</span>
      </div>

      <div className="project-explorer">
        <div className="project-list" role="list" aria-label={isFr ? "Liste des projets" : "Project list"}>
          {projects.map((project, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                className={`project-row${selected ? " is-active" : ""}`}
                onMouseEnter={() => selectProject(index)}
                onFocus={() => selectProject(index)}
                onClick={() => selectProject(index)}
                aria-pressed={selected}
              >
                <span className="project-row-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-row-title">{project.title}</span>
                <span className="project-row-category">{categoryLabel(project.category)}</span>
              </button>
            );
          })}
        </div>

        <article className="project-preview" aria-live="polite">
          <div className="project-preview-meta">
            <span>{categoryLabel(active.category)}</span>
            <span>{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          </div>
          <Link href={`/projects/${active.slug}`} className="project-preview-image" aria-label={`${isFr ? "Voir" : "View"} ${active.title}`}>
            {active.image && !previewFailed ? (
              <Image
                key={active.image}
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
                priority={activeIndex === 0}
                onError={() => setPreviewFailed(true)}
              />
            ) : (
              <span className="project-preview-fallback">
                <ImageOff size={20} strokeWidth={1.2} />
                <span>{active.title}</span>
                <small>{isFr ? "Aperçu indisponible" : "Preview unavailable"}</small>
              </span>
            )}
          </Link>
          <h2>{active.title}</h2>
          <p>{active.summary}</p>
          <div className="project-preview-tags">
            {active.technologies.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <Link href={`/projects/${active.slug}`} className="project-preview-link">
            {isFr ? "Découvrir le projet" : "Explore project"}<ArrowUpRight size={14} />
          </Link>
        </article>
      </div>
    </section>
  );
}
