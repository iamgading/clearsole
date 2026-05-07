import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Tentang Kami — Clearsole',
  description: 'Clearsole adalah layanan cuci & perawatan sepatu profesional di Palangka Raya. Tanpa detergent, antar-jemput praktis, garansi hasil.',
}

export default function TentangPage() {
  notFound()
}
