import type { MetadataRoute } from 'next'

const BASE_URL = 'https://clearsole.id'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/layanan',
    '/layanan/deep-clean',
    '/layanan/deep-clean-express-24-jam',
    '/layanan/deep-clean-fast-3-jam',
    '/layanan/basic-clean',
    '/layanan/repaint',
    '/layanan/whitening-canvas',
    '/layanan/cuci-item-lainnya',
    '/promo',
    '/promo/members-treat',
    '/promo/deep-clean-express',
    '/promo/gratis-antar-jemput',
    '/reward',
    '/reward/mekanisme',
    '/reward/tukar-poin',
    '/blog',
    '/blog/5-fakta-unik-sepatu',
    '/blog/kenapa-sepatu-menguning',
    '/blog/non-detergent-cuci-sepatu',
    '/tentang',
    '/login',
    '/register',
  ]

  return staticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.includes('/layanan') ? 0.8 : 0.6,
  }))
}
