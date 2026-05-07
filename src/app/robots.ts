import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/profil/', '/admin/', '/dashboard/'],
      },
    ],
    sitemap: 'https://clearsole.id/sitemap.xml',
  }
}
