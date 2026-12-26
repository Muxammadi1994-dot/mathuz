/**
 * Runs before React (an inline script in the layout), so errors of the very first render are caught too. At most
 * five different errors per page are sent; /api/errors filters and stores them.
 */
export const clientErrorScript = `(function(){var n=0,s={};function send(e){try{var m=String(e&&e.message||e||'');if(!m||n>=5||s[m])return;s[m]=1;n++;navigator.sendBeacon('/api/errors',JSON.stringify({message:m.slice(0,500),stack:String(e&&e.stack||'').slice(0,3000),path:location.pathname}))}catch(_){}}window.__reportError=send;addEventListener('error',function(e){if(e.error||e.message)send(e.error||{message:e.message,stack:(e.filename||'')+':'+e.lineno})});addEventListener('unhandledrejection',function(e){send(e.reason)})})();`;

/** For error boundaries: React keeps the errors they catch away from window's "error" event. */
export function reportClientError(e: Error & { digest?: string }) {
  // with a digest the error happened on the server and is stored there
  if (!e.digest) (window as unknown as { __reportError?: (e: unknown) => void }).__reportError?.(e);
}
