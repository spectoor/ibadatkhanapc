import { MetadataRoute } from 'next'
import { getEvents } from '@/lib/events'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://ibadatkhanapc.fr'

  const events = await getEvents()

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/madressah`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/evenements`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    ...events.map(({ slug }) => ({
      url: `${baseUrl}/evenements/${slug}`,
      priority: 0.4,
    })),
  ]
}
