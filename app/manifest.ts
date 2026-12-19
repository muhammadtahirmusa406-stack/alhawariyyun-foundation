import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Al-Hawariyyun Dutse Islamic Foundation',
    short_name: 'Al-Hawariyyun',
    description: 'Compassionate community service, orphan welfare, Islamic enlightenment, and rural outreach in Dutse and Jigawa State.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#ffffff',
    theme_color: '#0f6b3e',
    icons: [
      {
        src: '/images/pwa-icon-192.svg',
        sizes: '192x192',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/images/pwa-icon-512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
