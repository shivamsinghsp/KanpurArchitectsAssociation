export const siteConfig = {
  name: 'Kanpur Architect Association',
  description:
    "Kanpur's premier platform for discovering exceptional architects, designers, and urban planners.",
  defaultOgImage: '/Logo.png',
} as const;

export function getSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    'http://localhost:3000';

  return url.replace(/\/$/, '');
}

export function absoluteUrl(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}
