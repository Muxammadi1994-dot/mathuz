/** Up to `max` items taken evenly from the whole list (first and last included), in the same order. */
export function spread<T>(list: T[], max: number): T[] {
  if (list.length <= max) return [...list];
  if (max <= 1) return list.slice(0, max);
  return Array.from(
    { length: max },
    (_, i) => list[Math.round((i * (list.length - 1)) / (max - 1))]!,
  );
}
