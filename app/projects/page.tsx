import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProjectExplorer } from "@/components/project-explorer";
import { classifyStarredRepo, fetchStarredRepositories, GITHUB_USERNAME } from "@/lib/github-stars";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export const metadata = {
  title: "Projets",
  description: "Sélection de projets web, applicatifs et numériques."
};

export default async function ProjectsPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale];
  const isFr = locale === "fr";
  let inspirations: Awaited<ReturnType<typeof fetchStarredRepositories>> = [];
  try {
    const starred = await fetchStarredRepositories();
    inspirations = starred.filter((repo) => repo.owner.login.toLowerCase() !== GITHUB_USERNAME && classifyStarredRepo(repo)).slice(0, 6);
  } catch {
    inspirations = [];
  }

  return (
    <PageShell eyebrow={content.pages.projects.eyebrow} title={content.pages.projects.heading} description={isFr ? "Une sélection de projets web, d’applications et d’expérimentations. Survole ou sélectionne une réalisation pour en voir un aperçu." : "A selection of web projects, applications and experiments. Hover or select a project to see a preview."}>
      <ProjectExplorer projects={content.projects} locale={locale} />

      <section className="mt-24 border-t border-line/20 pt-7">
        <div className="flex items-end justify-between gap-5">
          <div><p className="editorial-index">02 / {isFr ? "RÉFÉRENCES" : "REFERENCES"}</p><h2 className="mt-3 text-2xl font-normal tracking-tight">{content.pages.projects.inspirationTitle}</h2><p className="mt-2 max-w-xl text-xs leading-6 text-muted">{content.pages.projects.inspirationBody}</p></div>
          <span className="mono-label">{String(inspirations.length).padStart(2, "0")}</span>
        </div>
        {inspirations.length ? (
          <div className="mt-7 border-t border-line/15">
            {inspirations.map((repo, index) => (
              <a key={repo.full_name} href={repo.html_url} target="_blank" rel="noreferrer" className="flex items-center gap-4 border-b border-line/15 py-4 text-xs text-muted transition hover:text-text">
                <span className="w-6 font-mono text-[9px]">{String(index + 1).padStart(2, "0")}</span>
                <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full"><Image src={repo.owner.avatar_url} alt="" fill sizes="32px" /></span>
                <span className="min-w-0 flex-1"><strong className="block truncate font-medium text-text">{repo.name}</strong><small className="block truncate">{repo.full_name}</small></span>
                <span className="hidden sm:block">{repo.language || (isFr ? "Dépôt public" : "Public repository")}</span>
                <Star size={13} /><ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : <p className="mt-6 text-xs text-muted">{isFr ? "Aucune référence GitHub disponible pour le moment." : "No GitHub references are available right now."}</p>}

        <div className="mt-14 flex flex-wrap items-end justify-between gap-5 border-t border-line/15 pt-7">
          <div><p className="editorial-index">03 / {isFr ? "AUTRES EXPLORATIONS" : "OTHER EXPLORATIONS"}</p><h2 className="mt-3 text-2xl font-normal tracking-tight">{isFr ? "Le laboratoire visuel." : "The visual lab."}</h2></div>
          <a href="/creations-graphiques" className="inline-flex items-center gap-2 border-b border-line/40 pb-2 text-[9px] font-mono uppercase tracking-wider">{isFr ? "Voir les créations" : "View visual work"}<ArrowUpRight size={14} /></a>
        </div>
      </section>
    </PageShell>
  );
}
