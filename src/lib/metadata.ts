import type { Metadata } from 'next';
import { absoluteUrl, siteConfig } from '@/lib/site';

type PageMetadataOptions = {
  title: string;
  description?: string;
  path?: string;
  image?: string | null;
  noIndex?: boolean;
  type?: 'website' | 'article' | 'profile';
};

function resolveImage(image?: string | null) {
  if (!image) return absoluteUrl(siteConfig.defaultOgImage);
  if (image.startsWith('http')) return image;
  return absoluteUrl(image);
}

export function createPageMetadata({
  title,
  description = siteConfig.description,
  path = '',
  image,
  noIndex = false,
  type = 'website',
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = resolveImage(image);

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'en_IN',
      type,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
