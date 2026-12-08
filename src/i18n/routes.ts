export const locales = ['es', 'en', 'de'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export const routeIds = [
  'home',
  'asociacion',
  'actividades',
  'contacto',
  'aviso-legal',
  'privacidad',
  'accesibilidad',
] as const;

export type RouteId = (typeof routeIds)[number];

/** Translated path segments per locale (empty string = locale home). */
export const routes: Record<RouteId, Record<Locale, string>> = {
  home: { es: '', en: '', de: '' },
  asociacion: { es: 'asociacion', en: 'association', de: 'verein' },
  actividades: { es: 'actividades', en: 'activities', de: 'aktivitaeten' },
  contacto: { es: 'contacto', en: 'contact', de: 'kontakt' },
  'aviso-legal': { es: 'aviso-legal', en: 'legal-notice', de: 'impressum' },
  privacidad: { es: 'privacidad', en: 'privacy', de: 'datenschutz' },
  accesibilidad: {
    es: 'accesibilidad',
    en: 'accessibility',
    de: 'barrierefreiheit',
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Build a localized path, e.g. `/es/actividades` or `/en/`. */
export function pathFor(locale: Locale, routeId: RouteId): string {
  const slug = routes[routeId][locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}
