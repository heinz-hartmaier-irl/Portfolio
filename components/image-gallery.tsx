"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useState, useSyncExternalStore } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
};

type ImageGalleryProps = {
  title: string;
  images: GalleryImage[];
  locale?: "fr" | "en";
};

export function ImageGallery({ title, images, locale = "fr" }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  if (!images.length) return null;

  const selectedImage = selectedIndex === null ? null : images[selectedIndex];
  const markFailed = (src: string) => {
    setFailedSources((current) => current.includes(src) ? current : [...current, src]);
  };
  const isFailed = (src: string) => failedSources.includes(src);
  const close = () => setSelectedIndex(null);
  const previous = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };
  const next = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  const fallbackLabel = locale === "fr" ? "Aperçu indisponible" : "Preview unavailable";

  return (
    <>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="focus-ring overflow-hidden border border-line/20 bg-paper/50 text-left transition hover:-translate-y-0.5"
            aria-label={`${locale === "fr" ? "Ouvrir l'image" : "Open image"} ${index + 1}`}
          >
            <div className="relative aspect-[4/3]">
              {isFailed(image.src) ? (
                <div className="image-gallery-fallback">{fallbackLabel}</div>
              ) : (
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 33vw" className="object-cover" onError={() => markFailed(image.src)} />
              )}
            </div>
            <p className="border-t border-line/15 px-3 py-2 text-sm text-muted">{image.alt}</p>
          </button>
        ))}
      </div>

      {mounted && selectedImage ? createPortal(
        <div className="creations-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <section className="creations-modal" role="dialog" aria-modal="true" aria-label={title}>
            <header>
              <div>
                <p className="editorial-index">{title}</p>
                <h3>{selectedImage.alt}</h3>
              </div>
              <button type="button" onClick={close} aria-label={locale === "fr" ? "Fermer" : "Close"}><X size={18} /></button>
            </header>
            <div className="creations-modal-media">
              {isFailed(selectedImage.src) ? (
                <div className="image-gallery-fallback">{fallbackLabel}</div>
              ) : (
                <Image src={selectedImage.src} alt={selectedImage.alt} fill sizes="90vw" className="object-contain" onError={() => markFailed(selectedImage.src)} />
              )}
              <div className="image-gallery-controls">
                <button type="button" onClick={previous} aria-label={locale === "fr" ? "Image précédente" : "Previous image"}><ChevronLeft size={20} /></button>
                <button type="button" onClick={next} aria-label={locale === "fr" ? "Image suivante" : "Next image"}><ChevronRight size={20} /></button>
              </div>
            </div>
          </section>
        </div>,
        document.body
      ) : null}
    </>
  );
}
