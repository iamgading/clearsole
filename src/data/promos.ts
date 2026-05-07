export interface Promo {
  slug: string
  title: string
  subtitle: string
  image: string
  alt: string
  status: 'aktif' | 'segera-berakhir' | 'berakhir'
  period: string
  description: string[]
  benefits: string[]
  terms: string[]
  waMessage: string
}

export const promos: Promo[] = [
  {
    slug: 'members-treat',
    title: "Member's Treat",
    subtitle: 'Benefit khusus member untuk transaksi layanan tertentu.',
    image: '/promo-1.png',
    alt: "Promo Member's Treat Clearsole",
    status: 'aktif',
    period: 'Selama periode promo member aktif',
    description: [
      'Promo khusus pelanggan member untuk mendapatkan benefit tambahan saat booking layanan pilihan.',
    ],
    benefits: [
      'Benefit khusus pelanggan member',
      'Bisa dipadukan dengan transaksi rutin',
      'Cocok untuk kamu yang sering cuci sepatu',
    ],
    terms: [
      'Pastikan status member aktif saat klaim',
      'Klaim dilakukan via admin WhatsApp',
      'Mengikuti kuota dan periode promo berjalan',
    ],
    waMessage: "Halo Clearsole, saya mau klaim promo Member's Treat",
  },
  {
    slug: 'deep-clean-express',
    title: 'Deep Clean Express',
    subtitle: 'Layanan deep clean cepat dengan harga promo terbatas.',
    image: '/promo-2.png',
    alt: 'Promo Deep Clean Express Clearsole',
    status: 'aktif',
    period: 'Sesuai slot express yang tersedia',
    description: [
      'Promo express untuk kamu yang butuh sepatu cepat bersih tanpa menunggu lama.',
    ],
    benefits: [
      'Prioritas pengerjaan lebih cepat',
      'Tetap dapat quality check standar',
      'Cocok untuk kebutuhan mendadak',
    ],
    terms: [
      'Jadwal express mengikuti kapasitas harian',
      'Harga promo berlaku pada layanan tertentu',
      'Konfirmasi slot melalui admin terlebih dulu',
    ],
    waMessage: 'Halo Clearsole, saya mau klaim promo Deep Clean Express',
  },
  {
    slug: 'gratis-antar-jemput',
    title: 'Gratis Biaya Antar Jemput',
    subtitle: 'Free pickup-delivery sesuai syarat item minimal.',
    image: '/promo-3.png',
    alt: 'Promo Gratis Antar Jemput Clearsole',
    status: 'aktif',
    period: 'Selama memenuhi ketentuan item minimal',
    description: [
      'Nikmati gratis biaya antar-jemput untuk jenis layanan dan jumlah item yang memenuhi syarat.',
    ],
    benefits: [
      'Hemat biaya operasional layanan',
      'Praktis tanpa perlu antar langsung',
      'Membantu booking banyak item lebih efisien',
    ],
    terms: [
      'Basic Clean gratis antar-jemput minimal 3 item',
      'Deep Clean gratis antar-jemput minimal 2 item',
      'Deep Clean Express/Fast bisa gratis antar-jemput untuk 1 item',
    ],
    waMessage: 'Halo Clearsole, saya mau klaim promo Gratis Biaya Antar Jemput',
  },
]

export const findPromo = (slug: string) => promos.find((promo) => promo.slug === slug)
