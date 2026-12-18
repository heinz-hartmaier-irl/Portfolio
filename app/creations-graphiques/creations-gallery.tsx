"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Film, Image as ImageIcon, Share2, X } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import {
  formatCreationCategory,
  type CreationCategory,
  type CreationItem
} from "@/lib/creations";

type Locale = "fr" | "en";
type FilterValue = "all" | CreationCategory;
type TextField = "title" | "summary" | "description";

const categoryOrder: CreationCategory[] = ["graphique", "audiovisuel", "reseaux"];

function itemText(item: CreationItem, field: TextField, locale: Locale) {
  return locale === "fr" ? item[field] : item.english?.[field] ?? item[field];
}

function MediaFallback({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="creation-media-fallback" aria-label={`${label} — ${detail}`}>
      <span className="creation-media-fallback-mark">{label}</span>
      <span>{detail}</span>
    </div>
  );
}

function SafePreviewImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <MediaFallback label={label} detail={alt} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

function DocumentPreview({ title, locale }: { title: string; locale: Locale }) {
  return (
    <div className="creation-document-preview" aria-label={locale === "fr" ? `Aperçu du document ${title}` : `${title} document preview`}>
      <div className="creation-document-sheet">
        <span className="creation-document-type">PDF / {locale === "fr" ? "DOCUMENT" : "DOCUMENT"}</span>
        <strong>{title}</strong>
        <span className="creation-document-rule" />
        <span className="creation-document-line" />
        <span className="creation-document-line short" />
        <span className="creation-document-line" />
        <span className="creation-document-line medium" />
      </div>
    </div>
  );
}

function CreationPreview({ item, locale }: { item: CreationItem; locale: Locale }) {
  const title = itemText(item, "title", locale);

  if (item.kind === "image") {
    return <SafePreviewImage src={item.source} alt={title} label={locale === "fr" ? "IMAGE" : "IMAGE"} />;
  }

  if (item.kind === "video") {
    if (item.thumbnail) {
      return <SafePreviewImage src={item.thumbnail} alt={title} label={locale === "fr" ? "VIDÉO" : "VIDEO"} />;
    }

    return (
      <div className="creation-motion-preview">
        <Film size={30} strokeWidth={1.2} />
        <span>{locale === "fr" ? "ANIMATION 3D" : "3D ANIMATION"}</span>
      </div>
    );
  }

  if (item.kind === "document") {
    return <DocumentPreview title={title} locale={locale} />;
  }

  if (item.thumbnail) {
    return <SafePreviewImage src={item.thumbnail} alt={title} label="YOUTUBE" />;
  }

  const platform = item.source.includes("tiktok.com") ? "TIKTOK" : "EXTERNAL";
  return <MediaFallback label={platform} detail={title} />;
}

function FeaturedCreation({ item, locale, onOpen }: { item: CreationItem; locale: Locale; onOpen: (item: CreationItem) => void }) {
  return (
    <button type="button" className="creations-featured" onClick={() => onOpen(item)}>
      <div className="creations-featured-image">
        <CreationPreview item={item} locale={locale} />
      </div>
      <span className="creations-featured-copy">
        <span className="editorial-index">{locale === "fr" ? "À LA UNE" : "FEATURED WORK"}</span>
        <strong>{itemText(item, "title", locale)}</strong>
        <span>{itemText(item, "summary", locale)}</span>
        <i>{locale === "fr" ? "Voir le projet" : "View project"}<ArrowUpRight size={14} /></i>
      </span>
    </button>
  );
}

function CreationCard({
  item,
  index,
  locale,
  onOpen
}: {
  item: CreationItem;
  index: number;
  locale: Locale;
  onOpen: (item: CreationItem) => void;
}) {
  const title = itemText(item, "title", locale);
  const summary = itemText(item, "summary", locale);
  const isExternal = item.kind === "external" && item.href;
  const content = (
    <>
      <div className="creations-item-visual">
        <CreationPreview item={item} locale={locale} />
        <span className="creations-item-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="creations-item-open" aria-hidden="true"><ArrowUpRight size={15} /></span>
      </div>
      <div className="creations-item-copy">
        <span>{formatCreationCategory(item.category, locale)}</span>
        <strong>{title}</strong>
        <small>{summary}</small>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a className="creations-editorial-item" href={item.href} target="_blank" rel="noreferrer" aria-label={`${locale === "fr" ? "Ouvrir" : "Open"} ${title}`}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className="creations-editorial-item" onClick={() => onOpen(item)} aria-label={`${locale === "fr" ? "Voir" : "View"} ${title}`}>
      {content}
    </button>
  );
}

function CreationModal({ item, locale, onClose }: { item: CreationItem | null; locale: Locale; onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const title = itemText(item, "title", locale);
  const description = itemText(item, "description", locale);
  const gallery = item.gallery?.length ? item.gallery : [{ src: item.source, alt: title }];
  const activeMedia = gallery[activeIndex] ?? gallery[0];

  return (
    <div className="creations-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="creations-modal" role="dialog" aria-modal="true" aria-label={title}>
        <header>
          <div>
            <span className="editorial-index">{formatCreationCategory(item.category, locale)}</span>
            <h2>{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label={locale === "fr" ? "Fermer" : "Close"}><X size={20} /></button>
        </header>
        <p>{description}</p>

        {item.gallery?.length ? (
          <div className="creations-modal-gallery">
            {gallery.map((media, index) => (
              <button key={media.src} type="button" onClick={() => setActiveIndex(index)} aria-pressed={index === activeIndex}>
                <Image src={media.src} alt={locale === "fr" ? media.alt : media.altEn ?? media.alt} width={480} height={300} className="object-cover" />
              </button>
            ))}
          </div>
        ) : null}

        <div className="creations-modal-media">
          {item.kind === "image" ? (
            <Image src={activeMedia.src} alt={locale === "fr" ? activeMedia.alt : activeMedia.altEn ?? activeMedia.alt} width={1400} height={1000} className="max-h-[65vh] w-full object-contain" />
          ) : item.kind === "video" ? (
            <video src={item.source} poster={item.thumbnail} controls playsInline preload="metadata" />
          ) : item.kind === "document" ? (
            <iframe title={title} src={`${item.source}#page=1&toolbar=0&navpanes=0`} />
          ) : (
            <a href={item.href ?? item.source} target="_blank" rel="noreferrer" className="creation-modal-external">
              <Share2 size={22} />
              {locale === "fr" ? "Ouvrir la publication" : "Open publication"}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        {item.kind === "external" ? null : (
          <p className="creations-modal-note">{locale === "fr" ? "Aperçu du fichier original." : "Preview of the original file."}</p>
        )}
      </section>
    </div>
  );
}

export function CreationsGallery({
  locale,
  creations,
  featuredCreations
}: {
  locale: Locale;
  creations: CreationItem[];
  featuredCreations: CreationItem[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedCreation, setSelectedCreation] = useState<CreationItem | null>(null);

  const featuredSlug = featuredCreations[0]?.slug;
  const remainingCreations = creations.filter((item) => item.slug !== featuredSlug);
  const counts = categoryOrder.reduce((acc, category) => {
    acc[category] = remainingCreations.filter((item) => item.category === category).length;
    return acc;
  }, {} as Record<CreationCategory, number>);

  const visibleCategories = activeFilter === "all" ? categoryOrder : [activeFilter];

  return (
    <PageShell
      eyebrow={locale === "fr" ? "Laboratoire visuel" : "Visual playground"}
      title={locale === "fr" ? "Créations" : "Creative work"}
      description={locale === "fr"
        ? "Un espace pour les images, les vidéos et les expérimentations qui ne rentrent pas dans les projets classiques."
        : "A space for images, videos and experiments that sit outside the usual project format."}
    >
      <div className="creations-editorial">
        {featuredCreations[0] ? (
          <FeaturedCreation item={featuredCreations[0]} locale={locale} onOpen={setSelectedCreation} />
        ) : null}

        <div className="creations-filter-header">
          <div>
            <span className="editorial-index">{locale === "fr" ? "EXPLORER" : "EXPLORE"}</span>
            <h2>{locale === "fr" ? "Le laboratoire" : "The lab"}</h2>
          </div>
          <span>{String(creations.length).padStart(2, "0")} {locale === "fr" ? "CRÉATIONS" : "PIECES"}</span>
        </div>

        <div className="creations-filters" aria-label={locale === "fr" ? "Filtrer les créations" : "Filter creations"}>
          <button type="button" className={`creations-filter${activeFilter === "all" ? " is-active" : ""}`} onClick={() => setActiveFilter("all")} aria-pressed={activeFilter === "all"}>
            {locale === "fr" ? "Tout" : "All"}<span>{String(creations.length).padStart(2, "0")}</span>
          </button>
          {categoryOrder.map((category) => (
            <button key={category} type="button" className={`creations-filter${activeFilter === category ? " is-active" : ""}`} onClick={() => setActiveFilter(category)} aria-pressed={activeFilter === category}>
              {formatCreationCategory(category, locale)}<span>{String(counts[category]).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        {visibleCategories.map((category) => {
          const items = remainingCreations.filter((item) => item.category === category);
          if (!items.length) return null;
          return (
            <section key={category} className="creations-category-section">
              <div className="creations-category-heading">
                <h2>{formatCreationCategory(category, locale)}</h2>
                <span>{String(items.length).padStart(2, "0")}</span>
              </div>
              <div className="creations-editorial-grid">
                {items.map((item, index) => (
                  <CreationCard key={item.slug} item={item} index={index} locale={locale} onOpen={setSelectedCreation} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <CreationModal key={selectedCreation?.slug ?? "closed"} item={selectedCreation} locale={locale} onClose={() => setSelectedCreation(null)} />
    </PageShell>
  );
}
