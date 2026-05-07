export interface RewardTier {
  name: string
  range: string
  perks: string[]
  accent: string
}

export interface RewardWay {
  title: string
  description: string
  points: string
}

export interface RewardRule {
  title: string
  detail: string
}

export interface RewardRedeemItem {
  reward: string
  points: string
  note: string
}

export interface RewardSection {
  slug: 'mekanisme' | 'tukar-poin'
  title: string
  subtitle: string
  summary: string
  ctaLabel: string
  ctaMessage: string
}

export const rewardSections: RewardSection[] = [
  {
    slug: 'mekanisme',
    title: 'Mekanisme Program',
    subtitle: 'Cara kerja My Reward dari transaksi sampai pencatatan poin.',
    summary:
      'Ikuti alur sederhana: transaksi layanan, poin dicatat, lalu kumpulkan untuk ditukar saat sudah memenuhi nominal.',
    ctaLabel: 'Tanya Mekanisme via WhatsApp',
    ctaMessage: 'Halo Clearsole, saya mau tanya mekanisme program My Reward',
  },
  {
    slug: 'tukar-poin',
    title: 'Tukar Poin & Ketentuan',
    subtitle: 'Katalog reward poin dan aturan penukaran member.',
    summary:
      'Lihat katalog penukaran poin sesuai ketentuan aktif. Bagian ini juga memuat syarat & ketentuan program My Reward.',
    ctaLabel: 'Ajukan Tukar Poin',
    ctaMessage: 'Halo Clearsole, saya mau tukar poin My Reward',
  },
]

export const findRewardSection = (slug: string) =>
  rewardSections.find((section) => section.slug === slug)

export const tiers: RewardTier[] = [
  {
    name: 'Silver',
    range: '0 — 499 poin',
    accent: 'from-slate-300 to-slate-500',
    perks: [
      'Akses promo member',
      'Notifikasi promo lebih awal',
      'Birthday voucher tahunan',
    ],
  },
  {
    name: 'Gold',
    range: '500 — 1.499 poin',
    accent: 'from-amber-300 to-yellow-500',
    perks: [
      'Semua benefit Silver',
      'Diskon 10% layanan reguler',
      'Free deodorizer setiap booking',
      'Antrian prioritas (queue jump)',
    ],
  },
  {
    name: 'Platinum',
    range: '≥ 1.500 poin',
    accent: 'from-primary to-blue-700',
    perks: [
      'Semua benefit Gold',
      'Diskon 15% semua layanan',
      'Free pickup & delivery',
      'Konsultasi 1-on-1 dengan teknisi',
    ],
  },
]

export const waysToEarn: RewardWay[] = [
  {
    title: 'Lakukan pencucian sepatu di Clearsole',
    description: 'Setiap transaksi layanan akan masuk ke riwayat member.',
    points: 'Langkah 1',
  },
  {
    title: 'Poin dihitung sesuai ketentuan transaksi',
    description: 'Nominal poin menyesuaikan jenis layanan/periode program.',
    points: 'Langkah 2',
  },
  {
    title: 'Poin dicatat di kartu member & sistem',
    description: 'Setiap poin tercatat di kartu member dan sistem internal Clearsole.',
    points: 'Langkah 3',
  },
  {
    title: 'Kumpulkan lalu tukarkan poin',
    description: 'Poin bisa ditukar hadiah/layanan sesuai daftar penukaran yang aktif.',
    points: 'Langkah 4',
  },
]

export const waysToRedeem: RewardRedeemItem[] = [
  {
    reward: 'Diskon Rp5.000',
    points: '41 poin',
    note: 'Potongan langsung saat transaksi',
  },
  {
    reward: 'Diskon Rp10.000',
    points: '57 poin',
    note: 'Potongan langsung saat transaksi',
  },
  {
    reward: 'Free Upgrade ke Deep Clean',
    points: '68 poin',
    note: 'Upgrade layanan sesuai item yang diproses',
  },
  {
    reward: 'Diskon 15% untuk 1x layanan',
    points: '83 poin',
    note: 'Min. transaksi Rp150.000',
  },
  {
    reward: 'Gratis 1x Basic Clean',
    points: '96 poin',
    note: 'Berlaku untuk 1 item sepatu',
  },
  {
    reward: 'Voucher Rp20.000',
    points: '102 poin',
    note: 'Potongan nominal langsung',
  },
  {
    reward: 'Gratis 1x Deep Clean',
    points: '111 poin',
    note: 'Berlaku untuk 1 item sepatu',
  },
  {
    reward: 'Voucher Rp30.000',
    points: '120 poin',
    note: 'Potongan nominal langsung',
  },
]

export const rewardRules: RewardRule[] = [
  {
    title: 'Masa Berlaku Poin',
    detail: 'Poin berlaku selama 12 bulan sejak transaksi terakhir dan akan hangus otomatis jika tidak ditukarkan.',
  },
  {
    title: 'Penukaran Poin',
    detail: 'Poin hanya dapat ditukar dengan hadiah atau layanan yang tersedia dan tidak bisa diuangkan.',
  },
  {
    title: 'Ketersediaan Hadiah',
    detail: 'Penukaran hadiah mengikuti jumlah poin yang ditentukan serta ketersediaan hadiah pada periode tertentu.',
  },
  {
    title: 'Pencatatan Sistem',
    detail: 'Setiap poin dicatat pada kartu member dan juga tercatat dalam sistem Clearsole.',
  },
  {
    title: 'Tidak Dapat Digabung',
    detail: 'Poin tidak dapat digabungkan/digunakan, dialihkan, atau digunakan bersama akun/member lain/Promo lain.',
  },
  {
    title: 'Perubahan Kebijakan',
    detail: 'Clearsole berhak mengubah syarat, ketentuan, maupun daftar hadiah sewaktu-waktu sesuai kebijakan layanan.',
  },
]

export const rewardFAQ = [
  {
    q: 'Bagaimana cara gabung My Reward?',
    a: 'Hubungi admin Clearsole via WhatsApp, bayar Rp10.000 (berlaku 1 tahun), lalu kamu akan terima kartu membership digital.',
  },
  {
    q: 'Di mana saya cek poin aktif?',
    a: 'Bisa cek lewat kartu member atau tanya langsung ke admin Clearsole via WhatsApp.',
  },
  {
    q: 'Apakah poin bisa diuangkan?',
    a: 'Tidak. Poin hanya bisa ditukar dengan hadiah/layanan yang tersedia pada periode berjalan.',
  },
  {
    q: 'Apakah ada tier membership?',
    a: 'Saat ini belum ada sistem tier. Semua member mendapatkan benefit yang sama dan bisa langsung menukar poin.',
  },
]
