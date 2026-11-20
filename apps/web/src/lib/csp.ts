/**
 * Content-Security-Policy with a fresh nonce per request (set by the middleware). Scripts run only if they carry
 * the nonce — Next.js adds it to its own scripts, the layout to its two inline scripts — or if a nonce'd script
 * loaded them ('strict-dynamic': Next.js chunks, Excalidraw, MathLive). An injected <script> or inline handler is
 * blocked even if some HTML escaped sanitising. Styles stay 'unsafe-inline' (KaTeX, Excalidraw, MathLive set
 * style attributes). Media/connect allow https/wss for the voice clips and LiveKit video.
 */
export function buildCsp(nonce: string, dev = false) {
  return [
    "default-src 'self'",
    // 'self' and https: are ignored by browsers that support 'strict-dynamic' and only help very old ones;
    // dev needs eval for React refresh
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    // board fonts are served from /excalidraw-assets (the layout sets EXCALIDRAW_ASSET_PATH); Excalidraw also lists
    // esm.sh as a backup source of each font — allowed so the browser does not log a violation per backup URL
    "font-src 'self' data: https://esm.sh",
    "media-src 'self' data: blob: https:",
    "connect-src 'self' https: wss:",
    "worker-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join('; ');
}

/** 16 random bytes, base64. */
export function newNonce() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return btoa(String.fromCharCode(...b));
}
