export type Article = {
  slug: string
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  readTime: string
  intro: string
  sections: { heading: string; body: string }[]
  closing: string
  cta: {
    title: string
    description: string
    label: string
    link: string
  }
}

export const articles: Article[] = [
  {
    slug: '5-fakta-unik-sepatu',
    title: '5 Fakta Unik Sepatu yang Mungkin Belum Kamu Tahu',
    excerpt:
      'Dari sejarah ribuan tahun hingga statistik mengejutkan — inilah fakta menarik tentang sepatu yang kamu pakai setiap hari.',
    image: '/artikel-1.png',
    category: 'Fakta',
    date: '12 April 2026',
    readTime: '4 menit baca',
    intro:
      'Setiap hari kita memakai sepatu, tapi jarang berpikir betapa kompleks dan menariknya benda ini. Dari sejarah panjang hingga teknologi modern, sepatu menyimpan banyak cerita yang bikin kamu lebih menghargainya. Berikut 5 fakta unik yang mungkin baru kamu dengar.',
    sections: [
      {
        heading: '1. Sepatu Tertua di Dunia Berusia 5.500 Tahun',
        body: 'Pada tahun 2008, arkeolog menemukan sepasang sepatu kulit di sebuah gua di Armenia yang diperkirakan dibuat sekitar tahun 3500 SM. Bentuknya mirip moccasin modern, dijahit rapi dengan tali kulit, dan kondisinya masih sangat utuh karena lapisan kotoran domba mengawetkannya. Ini membuktikan manusia sudah peduli tentang alas kaki sejak ribuan tahun lalu.',
      },
      {
        heading: '2. Rata-rata Manusia Berjalan 115.000 Kilometer Seumur Hidup',
        body: 'Kalau dijumlah, jarak ini setara dengan tiga kali keliling Bumi. Bayangkan beban yang ditanggung sepatumu setiap hari. Tidak heran kalau material sepatu yang berkualitas baik bisa bertahan lama — dan sebaliknya, sepatu yang tidak dirawat akan cepat rusak meski jarang dipakai.',
      },
      {
        heading: '3. Sneakers Pertama Lahir Tahun 1892',
        body: 'Perusahaan U.S. Rubber Company memperkenalkan sepatu bersol karet pertama bernama "Keds" pada tahun 1892. Disebut sneakers karena solnya tidak bersuara saat berjalan — pemakainya bisa "sneak" (mengendap) tanpa terdengar. Sebelumnya, semua sepatu bersol kayu atau kulit keras yang berisik di atas lantai.',
      },
      {
        heading: '4. Bau Sepatu Bukan Disebabkan Keringat',
        body: 'Keringat itu sendiri sebenarnya tidak berbau. Aroma tidak sedap pada sepatu berasal dari bakteri yang berkembang biak di lingkungan lembab. Itulah kenapa mengeringkan sepatu dengan benar lebih penting daripada sekadar menyemprotkan parfum. Pencucian rutin membantu membunuh koloni bakteri ini.',
      },
      {
        heading: '5. Satu Sepatu Bisa Memiliki 200+ Komponen',
        body: 'Sepatu olahraga modern bukan benda sederhana. Satu pasang sneakers performa tinggi dirakit dari 150–200 komponen berbeda — mulai dari upper, midsole, outsole, eyelet, lining, hingga insole. Setiap bagian punya material dan fungsinya sendiri, dan inilah alasan kenapa cuci sembarangan bisa merusak struktur sepatu.',
      },
    ],
    closing:
      'Kalau sepatu sekompleks dan seberharga itu, sayang kalau dirawat asal-asalan. Sepatu yang dicuci dengan teknik dan formula yang tepat akan tetap awet, bersih, dan nyaman dipakai bertahun-tahun.',
    cta: {
      title: 'Rawat Sepatumu di Clearsole',
      description:
        'Layanan cuci dengan teknik profesional yang aman untuk semua material sepatu. Antar-jemput tersedia di Palangka Raya.',
      label: 'Pesan Layanan Cuci Sepatu',
      link: 'https://wa.me/6283184529498?text=Halo%20Clearsole%2C%20saya%20mau%20pesan%20layanan%20cuci%20sepatu',
    },
  },
  {
    slug: 'kenapa-sepatu-menguning',
    title: 'Kenapa Sepatu Putihmu Berubah Kuning? Ini Penyebab & Solusinya',
    excerpt:
      'Midsole putih perlahan berubah kuning meski jarang dipakai. Apa penyebabnya dan bagaimana cara mengembalikan warnanya?',
    image: '/artikel-2.png',
    category: 'Edukasi',
    date: '8 April 2026',
    readTime: '5 menit baca',
    intro:
      'Pernah punya sepatu putih kesayangan yang lama-lama berubah kuning, padahal jarang dipakai? Banyak yang mengira itu kotoran biasa, padahal sebenarnya reaksi kimia kompleks. Yuk, pahami kenapa hal ini terjadi dan bagaimana cara mengatasinya.',
    sections: [
      {
        heading: 'Bukan Kotoran, Tapi Reaksi Kimia',
        body: 'Warna kuning pada midsole atau sol karet putih bukan disebabkan oleh debu yang menempel. Itu adalah hasil oksidasi — reaksi antara material karet/plastik dengan oksigen di udara. Reaksi ini terjadi pelan-pelan dan tidak bisa dihindari sepenuhnya, tapi bisa diperlambat dan dibalik prosesnya.',
      },
      {
        heading: 'Sinar UV: Musuh Utama Sepatu Putih',
        body: 'Sinar matahari mengandung radiasi ultraviolet yang mempercepat oksidasi pada karet dan plastik. Itulah kenapa sepatu yang sering dijemur di bawah matahari langsung akan menguning lebih cepat dibanding yang disimpan di tempat teduh. Mengeringkan sepatu di tempat yang sejuk dan berventilasi adalah pilihan terbaik.',
      },
      {
        heading: 'Oksidasi Karet & Plastik Tidak Bisa Dicegah Total',
        body: 'Material modern seperti EVA dan TPU memang dirancang tahan lama, tapi tetap akan bereaksi dengan oksigen seiring waktu. Faktor kelembaban, suhu, dan paparan udara terbuka semua mempercepat proses ini. Sepatu yang disimpan di kotak tertutup dengan silica gel cenderung lebih tahan dari pada yang dibiarkan terbuka.',
      },
      {
        heading: 'Salah Cuci Bisa Memperparah Warna Kuning',
        body: 'Banyak orang berusaha "memutihkan" sepatu yang kuning dengan pemutih klorin atau detergen kuat. Hasilnya justru sering kebalikannya — bahan kimia keras malah merusak struktur material dan mempercepat oksidasi. Inilah kenapa cuci sepatu putih butuh teknik khusus, bukan asal sikat.',
      },
      {
        heading: 'Solusi: Proses Whitening Profesional',
        body: 'Whitening adalah teknik restorasi khusus untuk membalik warna kuning pada midsole atau sol putih. Prosesnya melibatkan formula khusus yang menetralkan oksidasi dan mengembalikan warna asli, tanpa merusak material. Dilakukan di workshop dengan kondisi terkontrol, hasilnya sepatu kembali putih bersih seperti baru.',
      },
    ],
    closing:
      'Sepatu putih yang sudah menguning bukan berarti harus dibuang. Dengan proses pencucian yang tepat, warna asli bisa kembali. Yang penting, jangan tunggu terlalu lama — semakin parah oksidasinya, semakin lama prosesnya.',
    cta: {
      title: 'Kembalikan Warna Putih Sepatumu',
      description:
        'Layanan Whitening Canvas Clearsole memakai formula khusus yang aman untuk midsole dan sol karet. Hasil maksimal tanpa risiko kerusakan material.',
      label: 'Pesan Whitening Canvas',
      link: 'https://wa.me/6283184529498?text=Halo%20Clearsole%2C%20saya%20mau%20pesan%20whitening%20canvas',
    },
  },
  {
    slug: 'non-detergent-cuci-sepatu',
    title: 'Apa Itu Non-Detergent? Cara Aman Mencuci Sepatu Premium',
    excerpt:
      'Detergen biasa bisa merusak material sepatu. Inilah kenapa pencucian non-detergent menjadi standar industri perawatan sepatu modern.',
    image: '/artikel-3.png',
    category: 'Teknik',
    date: '3 April 2026',
    readTime: '4 menit baca',
    intro:
      'Kalau kamu pernah lihat sepatu mahal dicuci dengan deterjen biasa, mungkin terlihat bersih sebentar. Tapi seiring waktu, warna pudar, material kaku, dan jahitan retak. Kenapa? Karena deterjen rumah tangga tidak dirancang untuk material sepatu. Di sinilah teknik non-detergent berperan.',
    sections: [
      {
        heading: 'Apa Itu Detergent dan Kenapa Berbahaya untuk Sepatu',
        body: 'Detergen rumah tangga dirancang untuk pakaian dengan kandungan alkali (basa) yang kuat. Bahan ini efektif mengangkat noda di kain katun, tapi terlalu keras untuk material sepatu seperti suede, knit, leather, atau mesh modern. Hasilnya: warna pudar, lapisan pelindung rusak, dan struktur material melemah.',
      },
      {
        heading: 'Material Sepatu Modern Sensitif Terhadap Bahan Kimia',
        body: 'Sneakers modern seperti Yeezy, Jordan, atau lari premium memakai material yang sangat spesifik. Primeknit, Flyknit, dan suede butuh penanganan ekstra hati-hati. Detergen bisa membuat serat menjadi kaku, midsole foam menyusut, dan pewarna luntur secara permanen.',
      },
      {
        heading: 'Bagaimana Non-Detergent Bekerja',
        body: 'Pencucian non-detergent menggunakan formula pH-neutral atau sedikit asam yang lembut tapi efektif. Cara kerjanya: mengangkat kotoran lewat aksi enzim atau surfaktan ringan, bukan dengan mengikis lapisan material. Hasilnya, kotoran terangkat tanpa merusak warna, tekstur, atau struktur sepatu.',
      },
      {
        heading: 'Perbedaan Sebelum & Sesudah Cuci Non-Detergent',
        body: 'Sepatu yang dicuci dengan teknik non-detergent akan tetap memiliki warna asli yang vivid, bahan tetap lentur dan empuk, serta jahitan tidak melemah. Bandingkan dengan sepatu yang dicuci pakai detergen biasa berulang kali — biasanya akan terlihat lebih kusam dan terasa lebih kaku setelah beberapa kali cuci.',
      },
      {
        heading: 'Standar Clearsole: 100% Non-Detergent',
        body: 'Setiap layanan cuci di Clearsole memakai formula non-detergent khusus yang sudah teruji aman untuk berbagai material sepatu. Mulai dari sneakers harian hingga sepatu hypebeast bernilai puluhan juta — semua mendapat perlakuan yang sama: aman, lembut, dan efektif.',
      },
    ],
    closing:
      'Investasi sepatu premium yang baik harus dibarengi dengan perawatan yang tepat. Memilih jasa cuci yang menggunakan formula non-detergent adalah cara paling aman untuk menjaga nilai dan kondisi sepatu kamu dalam jangka panjang.',
    cta: {
      title: 'Cuci Aman dengan Formula Non-Detergent',
      description:
        'Setiap sepatu yang masuk ke Clearsole diperlakukan dengan formula khusus yang aman untuk semua material. Hasil bersih maksimal tanpa risiko.',
      label: 'Pesan Cuci Non-Detergent',
      link: 'https://wa.me/6283184529498?text=Halo%20Clearsole%2C%20saya%20mau%20pesan%20cuci%20non%20detergent',
    },
  },
]

export const getArticleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug)
