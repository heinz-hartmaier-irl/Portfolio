import { CreationsGallery } from "./creations-gallery";
import { creationItems } from "@/lib/creations";
import { getServerLocale } from "@/lib/server-locale";

export const metadata = {
  title: "Créations",
  description: "Galerie de créations graphiques, audiovisuelles et de contenus publiés."
};

export default async function CreationsPage() {
  const locale = await getServerLocale();
  // Keep the featured artwork stable instead of changing randomly at every render.
  const featuredCreations = creationItems.slice(0, 1);

  return <CreationsGallery locale={locale} creations={creationItems} featuredCreations={featuredCreations} />;
}
