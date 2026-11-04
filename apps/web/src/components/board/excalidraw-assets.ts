/** Excalidraw loads its hand-drawn fonts from here (self-hosted, see scripts/copy-assets.mjs) instead of a CDN. */
if (typeof window !== 'undefined')
  (window as unknown as { EXCALIDRAW_ASSET_PATH: string }).EXCALIDRAW_ASSET_PATH =
    `${window.location.origin}/excalidraw-assets/`; // absolute: a relative path makes Excalidraw fall back to esm.sh
export {};
