'use client';

import { useEffect, useRef, useState } from 'react';
import { GALLERY_IMAGES, type GalleryImage } from '@/lib/constants';

export interface GalleryProps {
  images?: GalleryImage[];
}

export default function Gallery({ images = GALLERY_IMAGES }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedImage(null);
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      lastTriggerRef.current?.focus();
    };
  }, [selectedImage]);

  if (!images.length) {
    return null;
  }

  return (
    <section aria-labelledby="gallery-title" className="bg-slate-50 px-6 py-16" id="gallery">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-foundation-primary">
          Our work in action
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900" id="gallery-title">
          Community Gallery
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <button
              aria-label={`View image: ${image.alt}`}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-md"
              key={image.src}
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setSelectedImage(image);
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={image.alt} className="aspect-[4/3] w-full object-cover" src={image.src} />
            </button>
          ))}
        </div>
      </div>
      {selectedImage && (
        <div
          aria-label={selectedImage.alt}
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6"
          onClick={() => setSelectedImage(null)}
          role="dialog"
        >
          <button
            aria-label="Close image"
            className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 font-semibold text-slate-900"
            onClick={() => setSelectedImage(null)}
            ref={closeButtonRef}
            type="button"
          >
            Close
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={selectedImage.alt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
            src={selectedImage.src}
          />
        </div>
      )}
    </section>
  );
}
