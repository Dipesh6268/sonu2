import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://photoholicstudio.com'
  const lastModified = new Date()
  const routes = ['', '/films', '/cinematography', '/videography', '/photography', '/portfolio', '/about', '/contact']
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: r === '' ? 1 : 0.8,
  }))
}
