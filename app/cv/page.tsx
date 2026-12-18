import { Download } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/lib/site-content";
import { getServerLocale } from "@/lib/server-locale";

export default async function CvPage() {
  const locale = await getServerLocale();
  const content = siteContent[locale].pages.cv;
  const profile = siteContent[locale].profile;
  const isFr = locale === "fr";

  return (
    <PageShell eyebrow={content.eyebrow} title={content.heading} description={content.description}>
      <div className="cv-toolbar">
        <div><p className="text-sm font-medium text-text">{content.titleCard}</p><p className="mt-2">{isFr ? "Version consultable dans le navigateur ou téléchargeable au format PDF." : "View this document in the browser or download it as a PDF."}</p></div>
        <a href="/api/download-cv" className="cv-download"><Download size={14} />{content.download}</a>
      </div>
      <div className="cv-preview"><iframe title={content.preview} src={profile.cvPath} /></div>
    </PageShell>
  );
}
