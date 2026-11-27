import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://thepassportsexperts.com';
  const currentDate = new Date();

  // All public indexable routes configured in the app
  const routes = [
    {
      path: '',
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      path: '/passport-agent-delhi',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      path: '/passport-agent-sonipat',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      path: '/passport-agent-mumbai',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/passport-agent-bangalore',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/passport-agent-hyderabad',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/passport-agent-pune',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/passport-agent-chennai',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      path: '/passport-agent-kolkata',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: currentDate,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
