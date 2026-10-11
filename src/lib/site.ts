export const siteConfig = {
  name: 'Kanpur Architect Association',
  description:
    "Kanpur's premier platform for discovering exceptional architects, designers, and urban planners.",
  defaultOgImage: '/Logo.png',
} as const;

const PRODUCTION_SITE_URL = 'https://www.kanpurarchitects.in';

export function getSiteUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    PRODUCTION_SITE_URL;

  // Canonical URLs should be origins, never include a trailing slash.
  return new URL(configuredUrl).origin;
}

export function absoluteUrl(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
