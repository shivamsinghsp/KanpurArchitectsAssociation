import type { MetadataRoute } from 'next';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import Event from '@/models/Event';
import { absoluteUrl } from '@/lib/site';

const staticPaths = [
  '',
  '/our-executives',
  '/members',
  '/membership',
  '/membership/register',
  '/events',
  '/contact',
  '/architects',
  '/president',
  '/general-secretary',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  try {
    await connectToDatabase();

    const [architects, events] = await Promise.all([
      Architect.find({}).select('slug updatedAt').lean(),
      Event.find({}).select('_id updatedAt').lean(),
    ]);

    // /architects/[slug] is the canonical profile URL. /members/[id]
    // remains available for existing links, but is not duplicated in the sitemap.
    const architectEntries: MetadataRoute.Sitemap = architects
      .filter((architect) => architect.slug)
      .map((architect) => ({
        url: absoluteUrl(`/architects/${architect.slug}`),
        ...(architect.updatedAt ? { lastModified: new Date(architect.updatedAt) } : {}),
        changeFrequency: 'monthly',
        priority: 0.6,
      }));

    const eventEntries: MetadataRoute.Sitemap = events.map((event) => ({
      url: absoluteUrl(`/events/${event._id.toString()}`),
      ...(event.updatedAt ? { lastModified: new Date(event.updatedAt) } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    return [...staticEntries, ...architectEntries, ...eventEntries];
  } catch (error) {
    console.error('Sitemap generation failed, using static routes only:', error);
    return staticEntries;
  }
}
