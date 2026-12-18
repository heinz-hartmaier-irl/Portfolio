import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function ContactPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale].pages.contact;
  const profile = siteContent[locale].profile;
  const isFr = locale === "fr";

  return (
    <PageShell eyebrow={content.eyebrow} title={isFr ? "Parlons de ce que tu as en tête." : "Let's talk about what you have in mind."} description={isFr ? "Une question, une idée ou une proposition ? Tu peux me contacter directement ou préparer un email ici." : "A question, an idea or an opportunity? Reach me directly or prepare an email here."}>
      <div className="contact-layout">
        <section>
          <p className="editorial-index">01 / {content.linksTitle}</p>
          <div className="contact-direct mt-5">
            <a href={`mailto:${profile.email}`}><span className="inline-flex items-center gap-3"><Mail size={15} />{profile.email}</span><ArrowUpRight size={14} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><span className="inline-flex items-center gap-3"><Github size={15} />GitHub</span><ArrowUpRight size={14} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="inline-flex items-center gap-3"><Linkedin size={15} />LinkedIn</span><ArrowUpRight size={14} /></a>
          </div>
        </section>
        <section>
          <p className="editorial-index">02 / {isFr ? "ÉCRIRE UN MESSAGE" : "WRITE A MESSAGE"}</p>
          <div className="mt-5"><ContactForm recipient={profile.email} locale={locale} labels={content.form} /></div>
        </section>
      </div>
    </PageShell>
  );
}
