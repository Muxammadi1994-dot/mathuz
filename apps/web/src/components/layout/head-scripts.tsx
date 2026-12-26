'use client';

import { clientErrorScript } from '@/lib/client-errors';
import { themeInitScript } from './theme-toggle';

/**
 * The inline scripts of <head>. A component of their own (not <script> elements in the server layout): there the
 * theme script is a reference to a client module, <head> itself waited for that module, and React 19.1 then lost
 * its place in the server HTML (hydration error #418).
 */
export function HeadScripts({ nonce }: { nonce?: string }) {
  return (
    <>
      {/* first, so it also sees errors of the scripts after it (→ /admin/errors) */}
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: clientErrorScript }} />
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      {/* Excalidraw reads its font location when its module loads: self-hosted fonts, never the esm.sh CDN */}
      <script
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: "window.EXCALIDRAW_ASSET_PATH=location.origin+'/excalidraw-assets/';",
        }}
      />
    </>
  );
}
