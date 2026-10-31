/** Element-level reconciliation for the shared live whiteboard (same rule as Excalidraw collaboration). */
export interface VersionedElement {
  id: string;
  version: number;
  versionNonce: number;
  [k: string]: unknown;
}

/** Keeps, per element id, the copy with the higher version (ties broken by the lower versionNonce). */
export function mergeElements(
  stored: VersionedElement[],
  incoming: VersionedElement[],
): VersionedElement[] {
  const map = new Map(stored.map((e) => [e.id, e]));
  for (const e of incoming) {
    const cur = map.get(e.id);
    if (
      !cur ||
      e.version > cur.version ||
      (e.version === cur.version && e.versionNonce < cur.versionNonce)
    )
      map.set(e.id, e);
  }
  return [...map.values()];
}

/** True when `incoming` would change anything in `stored`. */
export function hasChanges(stored: VersionedElement[], incoming: VersionedElement[]): boolean {
  const map = new Map(stored.map((e) => [e.id, e]));
  return incoming.some((e) => {
    const cur = map.get(e.id);
    return (
      !cur ||
      e.version > cur.version ||
      (e.version === cur.version && e.versionNonce < cur.versionNonce)
    );
  });
}
