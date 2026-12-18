import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ImageGallery } from "@/components/image-gallery";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export function generateStaticParams() {
  return siteContent.fr.projects.map((project) => ({ slug: project.slug }));
}

type ProjectPageProps = { params: Promise<{ slug: string }> };

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const content = siteContent[locale];
  const isFr = locale === "fr";
  const project = content.projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const supportingDocuments = project.supportingDocuments ?? project.evaluationGrid ?? [];
  const hasGithub = Boolean(project.github && /^https?:\/\//i.test(project.github));
  const hasDemo = Boolean(project.demo && project.demo !== "#");

  return (
    <PageShell eyebrow={`${isFr ? "Projet" : "Project"} / ${content.pages.projects.categories[project.category]}`} title={project.title} description={project.description}>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="relative aspect-[1.45] overflow-hidden bg-line/5">
            <Image src={project.image} alt={project.title} fill priority sizes="(max-width: 900px) 100vw, 65vw" className="object-cover" />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            {hasGithub ? <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-line/35 pb-2 text-[9px] font-mono uppercase tracking-wider"><Github size={14} /> GitHub</a> : null}
            {hasDemo ? (project.demo.startsWith("/") ? <Link href={project.demo} className="inline-flex items-center gap-2 border-b border-line/35 pb-2 text-[9px] font-mono uppercase tracking-wider">{isFr ? "Démonstration" : "Demo"}<ArrowUpRight size={14} /></Link> : <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-line/35 pb-2 text-[9px] font-mono uppercase tracking-wider">{isFr ? "Démonstration" : "Demo"}<ArrowUpRight size={14} /></a>) : null}
          </div>
        </div>
        <aside>
          <p className="editorial-index">{isFr ? "APERÇU DU PROJET" : "PROJECT OVERVIEW"}</p>
          <p className="mt-4 text-sm leading-7 text-muted">{project.summary}</p>
          <h2 className="mt-10 text-lg font-normal">{isFr ? "Technologies" : "Technologies"}</h2>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          <section className="mt-10 border-t border-line/15 pt-6"><h2 className="text-lg font-normal">{isFr ? "Difficultés rencontrées" : "Challenges"}</h2><ul className="plain-list">{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="mt-8 border-t border-line/15 pt-6"><h2 className="text-lg font-normal">{isFr ? "Résultats" : "Outcomes"}</h2><ul className="plain-list">{project.results.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </aside>
      </div>

      {project.gallery?.length ? <section className="detail-section"><p className="editorial-index">02 / {isFr ? "GALERIE" : "GALLERY"}</p><h2>{isFr ? "Images du projet" : "Project imagery"}</h2><ImageGallery title={isFr ? "Captures du projet" : "Project screenshots"} images={project.gallery} locale={locale} /></section> : null}
      {supportingDocuments.length ? <section className="detail-section"><p className="editorial-index">03 / {isFr ? "DOCUMENTATION" : "DOCUMENTATION"}</p><h2>{isFr ? "Documents complémentaires" : "Supporting documents"}</h2><ImageGallery title={isFr ? "Documents" : "Documents"} images={supportingDocuments.map((item) => ({ src: item.src, alt: item.title }))} locale={locale} /></section> : null}
      <Link href="/projects" className="page-bottom-link"><ArrowLeft size={14} />{isFr ? "Retour aux projets" : "Back to projects"}</Link>
    </PageShell>
  );
}
