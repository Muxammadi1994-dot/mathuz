/** Excalidraw loads its hand-drawn fonts from here (self-hosted, see scripts/copy-assets.mjs) instead of a CDN. */
if (typeof window !== 'undefined')
  (window as unknown as { EXCALIDRAW_ASSET_PATH: string }).EXCALIDRAW_ASSET_PATH =
    '/excalidraw-assets/';
export {};
