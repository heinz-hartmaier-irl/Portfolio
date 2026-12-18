import type { BentoAccent } from "@/lib/content";
import { creationAssetUrl } from "@/lib/creation-assets";

export type CreationCategory = "graphique" | "audiovisuel" | "reseaux";
export type CreationKind = "image" | "video" | "document" | "external";
export type CreationSize = "sm" | "md" | "wide" | "lg";
export type CreationIconKey = "palette" | "sparkles" | "image" | "playSquare" | "film" | "clapperboard" | "share2";

export type CreationItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  english?: {
    title: string;
    summary: string;
    description: string;
  };
  category: CreationCategory;
  kind: CreationKind;
  source: string;
  /** Optional real thumbnail. Videos/documents without one get a designed fallback. */
  thumbnail?: string;
  size: CreationSize;
  accent: BentoAccent;
  iconKey: CreationIconKey;
  href?: string;
  gallery?: {
    src: string;
    alt: string;
    altEn?: string;
  }[];
};

export const creationItems: CreationItem[] = [
  {
    slug: "spiderverse-illustration",
    title: "Illustration Spider-Verse",
    summary: "Une illustration inspirée de l'univers Spider-Verse.",
    description: "Cette illustration explore les couleurs, les contrastes et l'énergie visuelle de cet univers.",
    english: {
      title: "Spider-Verse illustration",
      summary: "An illustration inspired by the Spider-Verse universe.",
      description: "This illustration explores the colours, contrasts and visual energy of that universe."
    },
    category: "graphique",
    kind: "image",
    source: creationAssetUrl("graphic/illustration_spiderverse.png"),
    size: "lg",
    accent: "gold",
    iconKey: "image"
  },
  {
    slug: "coffee-shop",
    title: "Concept visuel — Coffee Shop",
    summary: "Une proposition graphique autour de l'univers d'un coffee shop.",
    description: "Un exercice de direction visuelle autour de l'ambiance, des couleurs et de la mise en page.",
    english: {
      title: "Coffee shop visual concept",
      summary: "A visual concept built around a coffee shop identity.",
      description: "A visual direction exercise exploring atmosphere, colour and layout."
    },
    category: "graphique",
    kind: "image",
    source: creationAssetUrl("graphic/coffe_shop.png"),
    size: "md",
    accent: "rose",
    iconKey: "palette"
  },
  {
    slug: "vergil-brutalism",
    title: "Étude graphique — Vergil",
    summary: "Une composition graphique inspirée par l'univers de Vergil.",
    description: "Un travail plus contrasté, construit autour des formes et de la typographie.",
    english: {
      title: "Vergil graphic study",
      summary: "A graphic composition inspired by Vergil.",
      description: "A more contrasted piece built around shapes and typography."
    },
    category: "graphique",
    kind: "image",
    source: creationAssetUrl("graphic/Vergil brutalism.jpg"),
    size: "wide",
    accent: "orange",
    iconKey: "sparkles"
  },
  {
    slug: "publicite-alone",
    title: "Publicité — Alone",
    summary: "Une création publicitaire conçue pour le projet Alone.",
    description: "Le document présente la mise en page et le traitement visuel de cette proposition.",
    english: {
      title: "Alone — advertising concept",
      summary: "An advertising piece created for the Alone project.",
      description: "The document shows the layout and visual treatment developed for this concept."
    },
    category: "graphique",
    kind: "document",
    source: creationAssetUrl("graphic/Publicité Alone.pdf"),
    size: "md",
    accent: "gold",
    iconKey: "playSquare"
  },
  {
    slug: "publicite-discovery",
    title: "Publicité — Discovery",
    summary: "Une proposition publicitaire autour du thème Discovery.",
    description: "Un support de communication présenté sous forme de document PDF.",
    english: {
      title: "Discovery — advertising concept",
      summary: "An advertising concept built around the Discovery theme.",
      description: "A communication piece presented as a PDF document."
    },
    category: "graphique",
    kind: "document",
    source: creationAssetUrl("graphic/Publicité Discovery.pdf"),
    size: "md",
    accent: "rose",
    iconKey: "playSquare"
  },
  {
    slug: "publicite-lost",
    title: "Publicité — Lost",
    summary: "Une création publicitaire pour le projet Lost.",
    description: "Une autre proposition de la série, avec son propre univers visuel.",
    english: {
      title: "Lost — advertising concept",
      summary: "An advertising piece created for the Lost project.",
      description: "Another concept from the series, with its own visual direction."
    },
    category: "graphique",
    kind: "document",
    source: creationAssetUrl("graphic/Publicité Lost.pdf"),
    size: "wide",
    accent: "orange",
    iconKey: "playSquare"
  },
  {
    slug: "publicite-up",
    title: "Publicité — Up",
    summary: "Une création publicitaire pour le projet Up.",
    description: "Cette déclinaison complète la série de propositions publicitaires.",
    english: {
      title: "Up — advertising concept",
      summary: "An advertising piece created for the Up project.",
      description: "This variation completes the series of advertising concepts."
    },
    category: "graphique",
    kind: "document",
    source: creationAssetUrl("graphic/Publicité Up.pdf"),
    size: "sm",
    accent: "gold",
    iconKey: "playSquare"
  },
  {
    slug: "rig",
    title: "Composition graphique — Rig",
    summary: "Une étude visuelle autour de la composition.",
    description: "Une maquette de travail pour explorer les formes et leur organisation.",
    english: {
      title: "Rig — graphic composition",
      summary: "A visual study focused on composition.",
      description: "A working mock-up used to explore shapes and their arrangement."
    },
    category: "graphique",
    kind: "image",
    source: creationAssetUrl("graphic/Rig.png"),
    size: "sm",
    accent: "orange",
    iconKey: "image"
  },
  {
    slug: "modelisation-flamme",
    title: "Modélisation et animation d'une flamme",
    summary: "Une expérimentation 3D autour d'une flamme.",
    description: "La vidéo présente le résultat de la modélisation et de l'animation.",
    english: {
      title: "Flame modelling and animation",
      summary: "A 3D experiment centred on a flame.",
      description: "The video shows the result of the modelling and animation work."
    },
    category: "audiovisuel",
    kind: "video",
    source: creationAssetUrl("audiovisuel/modelisation_flamme.mp4"),
    thumbnail: "/assets/creations/modelisation-flamme-poster.svg",
    size: "lg",
    accent: "gold",
    iconKey: "film"
  },
  {
    slug: "clip-musical-montage",
    title: "Montage d'un clip musical",
    summary: "Quelques images du montage du clip musical.",
    description: "Ces captures donnent un aperçu du travail de montage et de l'ambiance visuelle du clip.",
    english: {
      title: "Music video editing",
      summary: "A few stills from the music video editing process.",
      description: "These images give a glimpse of the edit and the visual atmosphere of the clip."
    },
    category: "audiovisuel",
    kind: "image",
    source: creationAssetUrl("audiovisuel/Montage clip video.png"),
    size: "lg",
    accent: "gold",
    iconKey: "film",
    gallery: [
      {
        src: creationAssetUrl("audiovisuel/Montage clip video.png"),
        alt: "Une image du montage du clip musical.",
        altEn: "A still from the music video edit."
      },
      {
        src: creationAssetUrl("audiovisuel/Montage clip video 2.png"),
        alt: "Une autre étape du montage.",
        altEn: "Another stage of the editing process."
      },
      {
        src: creationAssetUrl("audiovisuel/Montage clip video 3.png"),
        alt: "Un aperçu supplémentaire du montage.",
        altEn: "Another glimpse of the edit."
      }
    ]
  },
  {
    slug: "youtube-mn1u0vu42f4",
    title: "Publication YouTube 01",
    summary: "Une vidéo publiée sur YouTube.",
    description: "Retrouver la publication originale sur YouTube.",
    english: {
      title: "YouTube publication 01",
      summary: "A video published on YouTube.",
      description: "Open the original publication on YouTube."
    },
    category: "reseaux",
    kind: "external",
    source: "https://youtu.be/Mn1u0Vu42F4?si=ehNHpZkvZ_0KSex0",
    thumbnail: "https://i.ytimg.com/vi/Mn1u0Vu42F4/hqdefault.jpg",
    href: "https://youtu.be/Mn1u0Vu42F4?si=ehNHpZkvZ_0KSex0",
    size: "md",
    accent: "gold",
    iconKey: "share2"
  },
  {
    slug: "youtube-ho01sauatk",
    title: "Publication YouTube 02",
    summary: "Une deuxième vidéo publiée sur YouTube.",
    description: "Retrouver cette publication directement sur YouTube.",
    english: {
      title: "YouTube publication 02",
      summary: "A second video published on YouTube.",
      description: "Open this publication directly on YouTube."
    },
    category: "reseaux",
    kind: "external",
    source: "https://youtu.be/hO01SauATKk?si=3-ZHKL9XUUmRjHNH",
    thumbnail: "https://i.ytimg.com/vi/hO01SauATKk/hqdefault.jpg",
    href: "https://youtu.be/hO01SauATKk?si=3-ZHKL9XUUmRjHNH",
    size: "md",
    accent: "orange",
    iconKey: "share2"
  },
  {
    slug: "tiktok-7307012401470131457",
    title: "Publication TikTok 01",
    summary: "Une vidéo publiée sur TikTok.",
    description: "Retrouver la publication originale sur TikTok.",
    english: {
      title: "TikTok publication 01",
      summary: "A video published on TikTok.",
      description: "Open the original publication on TikTok."
    },
    category: "reseaux",
    kind: "external",
    source: "https://www.tiktok.com/@esnc_official/video/7307012401470131457?is_from_webapp=1&sender_device=pc",
    href: "https://www.tiktok.com/@esnc_official/video/7307012401470131457?is_from_webapp=1&sender_device=pc",
    size: "sm",
    accent: "rose",
    iconKey: "share2"
  },
  {
    slug: "tiktok-7308509891302264066",
    title: "Publication TikTok 02",
    summary: "Une autre vidéo publiée sur TikTok.",
    description: "Retrouver cette publication directement sur TikTok.",
    english: {
      title: "TikTok publication 02",
      summary: "Another video published on TikTok.",
      description: "Open this publication directly on TikTok."
    },
    category: "reseaux",
    kind: "external",
    source: "https://www.tiktok.com/@esnc_official/video/7308509891302264066?is_from_webapp=1&sender_device=pc",
    href: "https://www.tiktok.com/@esnc_official/video/7308509891302264066?is_from_webapp=1&sender_device=pc",
    size: "sm",
    accent: "gold",
    iconKey: "share2"
  },
  {
    slug: "tiktok-7307384268307680513",
    title: "Publication TikTok 03",
    summary: "Une troisième vidéo publiée sur TikTok.",
    description: "Retrouver cette publication directement sur TikTok.",
    english: {
      title: "TikTok publication 03",
      summary: "A third video published on TikTok.",
      description: "Open this publication directly on TikTok."
    },
    category: "reseaux",
    kind: "external",
    source: "https://www.tiktok.com/@esnc_official/video/7307384268307680513?is_from_webapp=1&sender_device=pc",
    href: "https://www.tiktok.com/@esnc_official/video/7307384268307680513?is_from_webapp=1&sender_device=pc",
    size: "md",
    accent: "orange",
    iconKey: "share2"
  }
];

export function shuffleCreations(creations: CreationItem[]) {
  return [...creations].sort(() => Math.random() - 0.5);
}

export function pickCreations(creations: CreationItem[], count: number) {
  return shuffleCreations(creations).slice(0, Math.min(count, creations.length));
}

export function formatCreationCategory(category: CreationCategory, locale: "fr" | "en") {
  const labels = {
    fr: { graphique: "Graphisme", audiovisuel: "Audiovisuel", reseaux: "Réseaux" },
    en: { graphique: "Graphic design", audiovisuel: "Audiovisual", reseaux: "Social media" }
  };

  return labels[locale][category];
}
