'use client';

import { useEffect, useState } from 'react';
import { GALLERY_IMAGES, type GalleryImage } from '@/lib/constants';

export interface GalleryProps {
  images?: GalleryImage[];
}

export default function Gallery({ images = GALLERY_IMAGES }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedImage(null);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedImage]);

  return (
    <section aria-labelledby="gallery-title" className="bg-slate-50 px-6 py-16" id="gallery">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold text-slate-900" id="gallery-title">Community Gallery</h2>
        {images.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <button
                aria-label={`View image: ${image.alt}`}
                className="overflow-hidden rounded-xl"
                key={image.src}
                onClick={() => setSelectedImage(image)}
                type="button"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={image.alt} className="aspect-[4/3] w-full object-cover" src={image.src} />
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-slate-600">Outreach photos will appear here. Add images under public/images/gallery/.</p>
        )}
      </div>
      {selectedImage && (
        <div
          aria-label={selectedImage.alt}
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setSelectedImage(null);
          }}
          role="dialog"
          tabIndex={-1}
        >
          <button
            aria-label="Close image"
            className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 font-semibold text-slate-900"
            onClick={() => setSelectedImage(null)}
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
