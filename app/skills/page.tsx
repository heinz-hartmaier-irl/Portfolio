import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function SkillsPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale];
  const isFr = locale === "fr";

  return (
    <PageShell eyebrow={content.pages.skills.eyebrow} title={content.pages.skills.heading} description={content.pages.skills.description}>
      <div className="skill-groups">
        {content.skillGroups.map((group, index) => (
          <section className="skill-group" key={group.title}>
            <div><p className="editorial-index">{String(index + 1).padStart(2, "0")}</p><h2 className="mt-2">{group.title}</h2></div>
            <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </section>
        ))}
      </div>
      <section className="mt-16 border-t border-line/15 pt-7">
        <p className="editorial-index">{isFr ? "EN PRATIQUE" : "IN PRACTICE"}</p>
        <h2 className="mt-3 text-2xl font-normal tracking-tight">{content.pages.skills.projectsTitle}</h2>
        <div className="mt-6 border-t border-line/15">
          {content.projects.map((project, index) => (
            <Link href={`/projects/${project.slug}`} key={project.slug} className="flex items-center justify-between gap-5 border-b border-line/15 py-4 text-sm transition hover:text-muted">
              <span><span className="mr-4 font-mono text-[9px] text-muted">{String(index + 1).padStart(2, "0")}</span>{project.title}</span><ArrowUpRight size={15} />
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
