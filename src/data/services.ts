export interface ServiceFAQ {
  q: string
  a: string
}

export interface ServiceNote {
  title: string
  detail: string
}

export interface Service {
  slug: string
  name: string
  tagline: string
  category: string
  hero: string
  summary: string
  description: string[]
  features: string[]
  inclusions: string[]
  exclusions?: string[]
  priceFrom: string
  duration: string
  faq: ServiceFAQ[]
  recommendations: { label: string; href: string }[]
  notes: ServiceNote[]
  waMessage: string
}

export const serviceNotes: ServiceNote[] = [
  {
    title: 'Tujuan Pencucian',
    detail:
      'Pencucian sepatu bertujuan merawat agar tampak lebih bersih dari sebelumnya, bukan menjamin hasil seperti baru.',
  },
  {
    title: 'Garansi Cuci Ulang',
    detail:
      'Clearsole memberikan garansi cuci ulang jika hasil tidak sesuai standar (misalnya masih bau, lembab, atau tidak kering sempurna).',
  },
  {
    title: 'Antar-Jemput',
    detail:
      'Antar-jemput gratis berlaku untuk Basic Clean minimal 3 item, Deep Clean minimal 2 item, atau layanan Deep Clean EXP/Fast meski hanya 1 item. Di luar itu dikenakan biaya Rp5.000.',
  },
  {
    title: 'Estimasi & Material',
    detail:
      'Estimasi waktu pengerjaan menyesuaikan tingkat kesulitan. Pada bahan tertentu (seperti suede, nubuck, dan kanvas) bisa terjadi perubahan warna/tekstur serta noda berat yang mungkin tidak hilang sepenuhnya.',
  },
  {
    title: 'Pembayaran',
    detail:
      'Pelunasan dapat dilakukan saat ambil/antar di toko, namun untuk layanan antar-jemput wajib kirim bukti transfer terlebih dahulu sebelum barang dikirim.',
  },
]

export const services: Service[] = [
  {
    slug: 'deep-clean',
    name: 'Deep Clean',
    tagline: 'Pembersihan detail menyeluruh seluruh bagian sepatu.',
    category: 'Cuci Sepatu',
    hero: '/menu/layanan/deep-clean.png',
    summary:
      'Pembersihan seluruh bagian sepatu (upper, midsole, outsole, insole, dan tali) dengan antiseptic disinfectant agar sepatu higienis dan terawat.',
    description: [
      'Deep Clean adalah layanan utama Clearsole untuk sepatu yang butuh pembersihan detail dan menyeluruh.',
      'Proses dikerjakan manual dengan formula non-detergent agar kotoran terangkat tanpa merusak karakter material.',
    ],
    features: [
      'Cuci detail upper, midsole, outsole, insole, dan tali',
      'Antiseptic disinfectant untuk higienitas',
      'Pengeringan terkontrol agar sepatu siap pakai',
      'Pengecekan standar hasil sebelum serah terima',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: [
      'Proses awal noda ringan sampai sedang',
      'Pembersihan seluruh area sepatu',
      'Disinfectant dan deodorizer',
      'Finishing touch sebelum dikirim',
    ],
    exclusions: [
      'Perbaikan warna pudar (repaint)',
      'Perawatan oksidasi kuning khusus',
    ],
    priceFrom: 'Rp39.900',
    duration: 'Estimasi 2-3 hari',
    faq: [
      {
        q: 'Apa bedanya dengan Basic Clean?',
        a: 'Deep Clean membersihkan seluruh bagian sepatu secara detail, sementara Basic Clean fokus pembersihan luar.',
      },
    ],
    recommendations: [
      { label: 'Butuh cepat? Pilih Deep Clean Fast 3 Jam', href: '/layanan/deep-clean-fast-3-jam' },
      { label: 'Lihat opsi lebih hemat: Basic Clean', href: '/layanan/basic-clean' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Deep Clean',
  },
  {
    slug: 'deep-clean-express-24-jam',
    name: 'Deep Clean Express 24 Jam',
    tagline: 'Deep Clean dengan prioritas selesai dalam 24 jam.',
    category: 'Cuci Sepatu Express',
    hero: '/menu/layanan/repaint.png',
    summary:
      'Pembersihan seluruh bagian sepatu + antiseptic disinfectant dengan proses lebih cepat, siap dipakai kembali dalam 24 jam.',
    description: [
      'Untuk kebutuhan cepat, layanan Express menjaga standar deep clean dengan alur pengerjaan prioritas.',
      'Cocok untuk sepatu yang harus digunakan keesokan hari tanpa mengorbankan proses pembersihan.',
    ],
    features: [
      'Scope pembersihan setara Deep Clean',
      'Proses express sekitar 24 jam',
      'Cocok untuk kebutuhan event atau kerja',
      'Tetap melalui quality check',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: [
      'Detail cleaning seluruh area sepatu',
      'Antiseptic disinfectant',
      'Pengeringan prioritas',
      'Finishing rapi siap pakai',
    ],
    priceFrom: 'Rp65.000',
    duration: 'Express 24 jam',
    faq: [
      {
        q: 'Apakah hasil express sama dengan Deep Clean reguler?',
        a: 'Ya, scope pembersihan tetap sama. Bedanya di prioritas waktu pengerjaan.',
      },
    ],
    recommendations: [
      { label: 'Jika lebih urgent, gunakan Deep Clean Fast 3 Jam', href: '/layanan/deep-clean-fast-3-jam' },
      { label: 'Bandingkan dengan Deep Clean reguler', href: '/layanan/deep-clean' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Deep Clean Express 24 Jam',
  },
  {
    slug: 'deep-clean-fast-3-jam',
    name: 'Deep Clean Fast 3 Jam',
    tagline: 'Layanan deep clean prioritas super cepat 3 jam.',
    category: 'Cuci Sepatu Fast',
    hero: '/menu/layanan/deep-clean.png',
    summary:
      'Pembersihan seluruh bagian sepatu + antiseptic disinfectant dengan proses sangat cepat untuk kebutuhan mendesak.',
    description: [
      'Fast 3 Jam direkomendasikan untuk kamu yang butuh sepatu bersih dipakai hari yang sama.',
      'Tim akan memprioritaskan antrian layanan tanpa mengurangi standar finishing.',
    ],
    features: [
      'Prioritas pengerjaan 3 jam',
      'Cuci detail seluruh area sepatu',
      'Antiseptic disinfectant',
      'Quality control sebelum serah terima',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: [
      'Pembersihan upper sampai tali',
      'Disinfectant + deodorizer',
      'Pengeringan cepat terkontrol',
      'Final check prioritas',
    ],
    priceFrom: 'Rp75.000',
    duration: 'Fast 3 jam',
    faq: [
      {
        q: 'Bisa untuk semua jenis material?',
        a: 'Bisa untuk banyak material umum. Untuk material sensitif, tim akan konfirmasi dulu sebelum proses.',
      },
    ],
    recommendations: [
      { label: 'Ingin harga lebih hemat? pilih Deep Clean reguler', href: '/layanan/deep-clean' },
      { label: 'Lihat juga opsi Express 24 Jam', href: '/layanan/deep-clean-express-24-jam' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Deep Clean Fast 3 Jam',
  },
  {
    slug: 'basic-clean',
    name: 'Basic Clean',
    tagline: 'Pembersihan ringan untuk menjaga sepatu tetap rapi.',
    category: 'Cuci Sepatu Basic',
    hero: '/menu/layanan/premium-care.png',
    summary:
      'Pembersihan ringan pada bagian luar sepatu (upper, midsole, dan tali) untuk maintenance rutin.',
    description: [
      'Basic Clean cocok untuk sepatu yang tidak terlalu kotor tetapi butuh tampilan tetap segar.',
      'Layanan ini efisien untuk perawatan berkala dan daily usage.',
    ],
    features: [
      'Fokus pembersihan bagian luar',
      'Waktu pengerjaan relatif cepat',
      'Cocok untuk maintenance mingguan',
      'Tetap aman untuk material umum',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: [
      'Pembersihan upper',
      'Pembersihan midsole',
      'Pembersihan tali',
      'Finishing ringan',
    ],
    priceFrom: 'Rp25.000',
    duration: 'Estimasi 2 hari',
    faq: [
      {
        q: 'Kapan sebaiknya pilih Basic Clean?',
        a: 'Saat kondisi sepatu masih ringan-kotor dan kamu ingin perawatan rutin dengan biaya lebih hemat.',
      },
    ],
    recommendations: [
      { label: 'Jika kotor berat, upgrade ke Deep Clean', href: '/layanan/deep-clean' },
      { label: 'Lihat juga Deep Clean Express 24 Jam', href: '/layanan/deep-clean-express-24-jam' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Basic Clean',
  },
  {
    slug: 'repaint',
    name: 'Repaint',
    tagline: 'Pengecatan ulang agar warna sepatu kembali segar.',
    category: 'Perawatan Khusus',
    hero: '/hero-2.png',
    summary:
      'Layanan pengecatan ulang sepatu agar warna kembali tajam dan rapi, cocok untuk sepatu dengan warna pudar atau tergores.',
    description: [
      'Repaint dikerjakan bertahap mulai persiapan area, pewarnaan, hingga finishing coat agar hasil merata.',
      'Konsultasi warna dilakukan sebelum pengerjaan supaya hasil sesuai kebutuhan.',
    ],
    features: [
      'Pengecatan area sesuai kebutuhan',
      'Pilihan warna menyesuaikan request',
      'Finishing agar warna lebih tahan',
      'Pengerjaan detail oleh tim khusus',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: ['Pembersihan awal area repaint', 'Masking area detail', 'Coating warna', 'Finishing protector'],
    priceFrom: 'Rp40.000 - Rp100.000',
    duration: 'Estimasi 3-5 hari',
    faq: [
      {
        q: 'Bisa repaint sebagian area saja?',
        a: 'Bisa, tim akan cek kondisi sepatu dan merekomendasikan area repaint yang paling efektif.',
      },
    ],
    recommendations: [
      { label: 'Sebelum repaint, lihat layanan Deep Clean', href: '/layanan/deep-clean' },
      { label: 'Canvas kusam? cek layanan Whitening Canvas', href: '/layanan/whitening-canvas' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Repaint',
  },
  {
    slug: 'whitening-canvas',
    name: 'Whitening Canvas',
    tagline: 'Perawatan canvas putih agar lebih terang dan bersih.',
    category: 'Perawatan Khusus',
    hero: '/clearsole_hero.png',
    summary:
      'Perawatan mendalam untuk sepatu berbahan canvas putih agar tampilan lebih terang, bersih, dan tetap terawat.',
    description: [
      'Whitening Canvas dirancang khusus untuk sepatu berbahan canvas yang mulai kusam atau menguning.',
      'Proses dilakukan hati-hati agar kebersihan meningkat dengan tetap menjaga karakter bahan canvas.',
    ],
    features: [
      'Fokus material canvas putih',
      'Membantu mencerahkan tampilan sepatu',
      'Pengerjaan bertahap dan terkontrol',
      'Cocok untuk perawatan berkala',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: ['Pre-cleaning canvas', 'Proses whitening', 'Pengeringan terkontrol', 'Finishing akhir'],
    priceFrom: 'Rp45.000',
    duration: 'Estimasi 3-5 hari',
    faq: [
      {
        q: 'Apakah cocok untuk semua warna canvas?',
        a: 'Layanan ini direkomendasikan khusus canvas putih atau warna sangat terang.',
      },
    ],
    recommendations: [
      { label: 'Kombinasikan dengan Basic Clean untuk maintenance', href: '/layanan/basic-clean' },
      { label: 'Butuh cepat? lihat Deep Clean Fast 3 Jam', href: '/layanan/deep-clean-fast-3-jam' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Whitening Canvas',
  },
  {
    slug: 'cuci-item-lainnya',
    name: 'Cuci Item Lainnya',
    tagline: 'Layanan cuci untuk item non-sepatu sesuai jenis material.',
    category: 'Cuci Selain Sepatu',
    hero: '/promo-2.png',
    summary:
      'Melayani cuci item lain seperti tas, topi, koper, stroller, pet carrier, hingga aksesori berbahan kain/leather tertentu.',
    description: [
      'Untuk kebutuhan selain sepatu, Clearsole menyediakan layanan cuci item harian dengan metode pencucian menyesuaikan material.',
      'Estimasi dan harga disesuaikan jenis item, tingkat kotor, ukuran, dan detail pengerjaan.',
    ],
    features: [
      'Bisa untuk tas, topi, koper, stroller, dan item serupa',
      'Metode cuci disesuaikan karakter material',
      'Dikerjakan manual agar hasil lebih aman',
      'Konsultasi dulu sebelum proses untuk item sensitif',
      'Sudah menggunakan dustbag yang bisa digunakan berulang',
    ],
    inclusions: [
      'Pengecekan material dan kondisi awal',
      'Pembersihan area utama item',
      'Pengeringan sesuai kebutuhan bahan',
      'Finishing dan pengecekan akhir',
    ],
    exclusions: [
      'Tidak termasuk perbaikan struktur/kerusakan fisik',
      'Tidak termasuk repaint khusus item non-sepatu',
    ],
    priceFrom: 'Rp15.000 - Rp100.000',
    duration: 'Estimasi 3-5 hari',
    faq: [
      {
        q: 'Item apa saja yang paling sering dicuci?',
        a: 'Tas, topi, koper, stroller, pet carrier, dan beberapa aksesori berbahan kain/leather.',
      },
      {
        q: 'Apakah semua item pasti bisa diterima?',
        a: 'Tim akan cek dulu kondisi dan material. Jika berisiko tinggi, kami akan infokan sebelum proses.',
      },
    ],
    recommendations: [
      { label: 'Untuk sepatu ringan, cek layanan Basic Clean', href: '/layanan/basic-clean' },
      { label: 'Untuk sepatu kotor berat, pilih Deep Clean', href: '/layanan/deep-clean' },
    ],
    notes: serviceNotes,
    waMessage: 'Halo Clearsole, saya mau booking layanan Cuci Item Lainnya',
  },
]

export const findService = (slug: string) =>
  services.find((service) => service.slug === slug)
