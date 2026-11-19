import type { MetadataRoute } from 'next';

/** Lets students add OnlineMath to the home screen of a phone and open it like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OnlineMath',
    short_name: 'OnlineMath',
    description: 'Matematika: 1–11-sinf, Milliy sertifikat, DTM, EGE, SAT — AI ustoz bilan',
    start_url: '/uz',
    scope: '/',
    display: 'standalone',
    background_color: '#f7f8fb',
    theme_color: '#3a5bd9',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
