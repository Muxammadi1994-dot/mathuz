import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Locale = 'uz' | 'ru' | 'en';
export type LocalizedText = Partial<Record<Locale, string>>;

/** Picks the text for a locale from a {uz,ru,en} JSON value with sensible fallbacks. */
export function loc(value: unknown, locale: string): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  const v = value as LocalizedText;
  return v[locale as Locale] ?? v.uz ?? v.en ?? v.ru ?? '';
}

export function locList(value: unknown, locale: string): string[] {
  if (!value || typeof value !== 'object') return [];
  const v = value as Partial<Record<Locale, string[]>>;
  return v[locale as Locale] ?? v.uz ?? v.en ?? [];
}

/** Programme assumed until the student or teacher chooses one. */
export const DEFAULT_TRACK = 'milliy-sertifikat';

export function todayUtc(d = new Date()): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

/** Official exam task number for display: paired open tasks "36a" → "36 a)", others unchanged. */
export function taskLabel(no: string): string {
  return no.replace(/^(\d+)([a-z])$/, '$1 $2)');
}
