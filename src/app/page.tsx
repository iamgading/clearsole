'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion'
import {
  ArrowRight,
  ChevronRight,
  Footprints,
} from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { articles } from '@/data/articles'
import { ui } from '@/lib/ui'
import Link from 'next/link'

/* ─────────────── Data ─────────────── */

const heroSlides = [
  {
    badge: '',
    title: 'Every Step Becomes A Journey',
    subtitle: 'Perjalanan harianmu dimulai dari sepatu yang bersih, rapi, dan nyaman dipakai sepanjang aktivitas.',
    highlight: '',
    image: '/hero-1.png',
    cta: 'Booking Sekarang'
  },
  {
    badge: '',
    title: 'Enjoy The Run, Forget The Stains',
    subtitle: 'Nggak usah takut kotor, yang penting terus melangkah. Sepatu olahragamu kami rawat hingga tetap fresh dan siap untuk lap berikutnya.',
    highlight: '',
    image: '/hero-2.png',
    cta: 'Cuci Sepatu Olahraga'
  },
  {
    badge: '',
    title: 'Cuci Sepatu 100% Tanpa Detergent',
    subtitle: 'Metode pembersihan aman material dengan formula khusus non-detergent: lebih lembut, bersih menyeluruh, dan tetap nyaman untuk pemakaian harian.',
    highlight: '',
    image: '/hero-3.png',
    cta: 'Lihat Layanan'
  }
]

const services = [
  { label: 'Cuci Sepatu', desc: 'Sneakers, sport, casual, leather' },
  { label: 'Cuci Tas', desc: 'Backpack, handbag, koper, hingga branded' },
  { label: 'Cuci Topi', desc: 'Snapback, cap, bucket hat' },
  { label: 'Boneka', desc: 'Boneka anak, plushy, soft toy' },
  { label: 'Lainnya', desc: 'Troli bayi, kandang kucing, dll' }
]

const promos = [
  {
    image: '/promo-1.png',
    alt: "Promo Member's Treat Clearsole",
    link: '/promo/members-treat'
  },
  {
    image: '/promo-2.png',
    alt: 'Promo Deep Clean Express Clearsole',
    link: '/promo/deep-clean-express'
  },
  {
    image: '/promo-3.png',
    alt: 'Promo Gratis Biaya Antar Jemput Clearsole',
    link: '/promo/gratis-antar-jemput'
  }
]

const homeFaq = [
  {
    q: 'Berapa lama proses cuci sepatu di Clearsole?',
    a: 'Estimasi normal 2–3 hari, dengan opsi layanan express 24 jam atau fast 3 jam untuk kebutuhan cepat.',
  },
  {
    q: 'Apakah bisa pickup dan delivery?',
    a: 'Bisa. Kami menyediakan antar-jemput, termasuk promo gratis pickup-delivery dengan syarat item minimum tertentu.',
  },
  {
    q: 'Kalau hasil cuci kurang sesuai bagaimana?',
    a: 'Kami menyediakan garansi cuci ulang jika hasil belum sesuai standar layanan — misalnya masih lembab, bau, atau belum bersih optimal.',
  },
  {
    q: 'Apakah semua jenis sepatu bisa dicuci?',
    a: 'Sebagian besar bisa. Tim kami akan cek material sepatu terlebih dulu untuk menentukan metode pencucian paling aman.',
  },
]


/* ─────────────── Component ─────────────── */

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [serviceExpanded, setServiceExpanded] = useState(false)

  const trackRef = useRef<HTMLDivElement>(null)
  const dragX = useMotionValue(0)
  const labelOpacity = useTransform(dragX, [0, 80], [1, 0])
  const fillOpacity = useTransform(dragX, [0, 60], [0, 1])
  const fillWidth = useTransform(dragX, (v) => `${v + 56}px`)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide])

  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }
  }


  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 overflow-x-hidden">
      <HomeNav />

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section id="hero" className="relative h-[100dvh] min-h-[600px] max-h-[900px] overflow-hidden">
        {/* Slides — all stacked, smooth crossfade between them */}
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1.4s] ease-in-out"
            style={{ opacity: i === currentSlide ? 1 : 0, zIndex: i === currentSlide ? 1 : 0 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-[position:65%_center] md:bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          <div className="max-w-2xl mx-auto text-center px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${currentSlide}`}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {heroSlides[currentSlide].badge && (
                  <motion.p
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white/90 mb-1 drop-shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05, duration: 0.6 }}
                  >
                    {heroSlides[currentSlide].badge}
                  </motion.p>
                )}
                <motion.h1
                  className="text-[1.9rem] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5 drop-shadow-lg italic"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {heroSlides[currentSlide].title}
                </motion.h1>
                <motion.p
                  className="text-sm sm:text-base md:text-lg text-white/80 mb-4 max-w-2xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {heroSlides[currentSlide].subtitle}
                </motion.p>
                {heroSlides[currentSlide].highlight && (
                  <motion.p
                    className="text-sm sm:text-base md:text-lg text-white font-bold max-w-2xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.6 }}
                  >
                    {heroSlides[currentSlide].highlight}
                  </motion.p>
                )}
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Permanent CTA — fixed anchor position (does not move per slide text) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="absolute left-1/2 -translate-x-1/2 bottom-44 sm:bottom-40 z-20 flex items-center justify-center"
          >
            <Link href="/layanan" className={ui.buttonGlass}>
              Lihat Semua Layanan
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Slide Dots — auto-slide, no prev/next buttons */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === currentSlide
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
                suppressHydrationWarning
              />
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4V16M10 16L5 11M10 16L15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ TENTANG KAMI ═══════════════ */}
      <section id="tentang" className={`${ui.section} bg-background`}>
        <div className="container mx-auto px-6 lg:pr-[88px]">

          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 lg:mb-10"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Tentang Kami</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight max-w-lg tracking-tight">
                Bukan sekadar cuci.<br />
                <span className="text-primary">Ini perawatan.</span>
              </h2>
              <p className="text-muted-foreground max-w-sm leading-relaxed text-sm lg:text-base">
                Clearsole lahir dari kepedulian terhadap sepatu kesayangan Solemate. Kami menghadirkan standar profesional dengan sentuhan personal.
              </p>
            </div>
          </motion.div>

          {/* Main content — asymmetric grid */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

            {/* Left — image col, 3 of 5 */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 relative"
            >
              <div className="overflow-hidden rounded-2xl bg-white flex items-center justify-center h-[340px] lg:h-full lg:min-h-[470px] p-8 lg:p-10 border border-[#0f2f57]/12">
                <div className="w-full max-w-sm aspect-square flex items-center justify-center p-8">
                  <img
                    src="/logo-clearsole.png"
                    alt="Clearsole Logo"
                    className="w-full h-full object-contain rounded-3xl"
                  />
                </div>
              </div>
              {/* Overlay caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/95 via-white/75 to-transparent rounded-b-2xl p-6">
                <p className="text-[#0f2f57]/65 text-xs uppercase tracking-widest font-bold">Workshop Clearsole Palangka Raya</p>
                <p className="text-[#0f2f57] font-bold mt-1">Palangka Raya — Beroperasi sejak 2023</p>
              </div>
            </motion.div>

            {/* Right — details col, 2 of 5 */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              {/* Big stats */}
              <div className="grid grid-cols-2 gap-px bg-border">
                {[
                  { value: '4K+', label: 'Sepatu dicuci', sub: 'sejak 2023' },
                  { value: '98.5%', label: 'Pelanggan puas', sub: 'garansi' },
                  { value: '4.9', label: 'Rating bintang', sub: 'dari 5.0' },
                  { value: '1K+', label: 'Pelanggan', sub: '& terus bertambah' },
                ].map((stat, i) => (
                  <div key={i} className="bg-background p-5 lg:p-6">
                    <p className="text-3xl font-extrabold text-foreground tracking-tight">{stat.value}</p>
                    <p className="text-sm font-semibold text-foreground mt-1">{stat.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-border pt-5">
                <Link
                  href="/layanan"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all duration-300"
                >
                  Lihat Layanan <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ═══════════════ LAYANAN SECTION (Interactive) ═══════════════ */}
      <section id="layanan" className={`${ui.section} bg-foreground relative overflow-hidden`}>
        {/* Decorative subtle pattern */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-3xl" />

        <div className="container mx-auto px-6 lg:pr-[88px] relative z-10">

          {/* Section header */}
          <motion.div {...fadeUp} className={ui.heading}>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight">
              Lebih dari<br />
              <span className="italic text-white/70">Sekadar Sepatu.</span>
            </h2>
          </motion.div>

          <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-6xl mx-auto"
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 200, damping: 28 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                {!serviceExpanded ? (
                  <motion.div
                    key="hook"
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative bg-gradient-to-br from-[#e9eef5] via-[#f1f5fb] to-[#dde4ee] py-16 lg:py-24 px-6 overflow-hidden"
                  >
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-foreground/10" />
                    <div className="absolute top-[calc(50%+12px)] left-0 right-0 h-px bg-foreground/5" />

                    <div className="relative max-w-3xl mx-auto text-center">
                      <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-sans font-black text-foreground uppercase leading-[0.95] tracking-tight text-[2.5rem] sm:text-5xl lg:text-7xl mb-2"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        Masih Mikir<br />
                        <span className="italic font-display normal-case text-foreground/70" style={{ fontFamily: 'var(--font-display)' }}>Clearsole</span><br />
                        cuma merawat<br />
                        <span className="italic font-display normal-case text-foreground/70" style={{ fontFamily: 'var(--font-display)' }}>Sepatu?</span>
                      </motion.h3>

                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-12 mx-auto w-full max-w-sm"
                      >
                        <div
                          ref={trackRef}
                          className="relative h-16 rounded-full bg-foreground/5 border border-foreground/10 overflow-hidden p-1"
                        >
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-foreground/0 via-foreground/15 to-foreground/25 rounded-full pointer-events-none"
                            style={{
                              width: fillWidth,
                              opacity: fillOpacity,
                            }}
                          />

                          <div className="absolute right-1 top-1 bottom-1 aspect-square rounded-full border-2 border-dashed border-foreground/25 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-foreground/40" />
                          </div>

                          <motion.span
                            style={{ opacity: labelOpacity }}
                            className="absolute inset-0 flex items-center justify-center text-foreground/60 text-sm font-bold tracking-wide pointer-events-none select-none"
                          >
                            Geser untuk telusuri
                          </motion.span>

                          <motion.button
                            drag="x"
                            dragConstraints={trackRef}
                            dragElastic={0.05}
                            dragMomentum={false}
                            style={{ x: dragX }}
                            onDragEnd={() => {
                              const containerWidth = trackRef.current?.offsetWidth ?? 320
                              const maxDrag = containerWidth - 56 - 8
                              if (dragX.get() >= maxDrag * 0.85) {
                                animate(dragX, maxDrag, {
                                  type: 'spring',
                                  stiffness: 300,
                                  damping: 30,
                                  onComplete: () => setServiceExpanded(true),
                                })
                              } else {
                                animate(dragX, 0, { type: 'spring', stiffness: 300, damping: 30 })
                              }
                            }}
                            className="relative z-10 w-14 h-14 rounded-full bg-foreground text-white flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg hover:shadow-xl transition-shadow touch-none"
                            aria-label="Geser untuk mengungkap layanan"
                          >
                            <Footprints className="w-5 h-5" />
                          </motion.button>
                        </div>

                        <p
                          className="text-center mt-4 text-foreground/50 text-xs italic"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Geser untuk melihat layanan lengkap
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="expanded"
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="grid lg:grid-cols-2 gap-0"
                  >
                    <div className="relative aspect-video lg:aspect-auto lg:min-h-[420px] bg-foreground overflow-hidden group">
                      <video
                        src="/intro.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      <div className="absolute top-0 left-0 right-0 p-5 lg:p-6 bg-gradient-to-b from-foreground/70 to-transparent pointer-events-none">
                        <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest mb-1">Video Pengenalan Layanan</p>
                        <p className="text-white text-base lg:text-lg font-bold">Sepatu, Tas, Topi — Semua Kami Rawat</p>
                      </div>
                    </div>

                    <div className="p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <p className="text-white/60 text-xs font-bold uppercase tracking-[0.25em] mb-3">
                          Layanan Unggulan
                        </p>
                        <h3 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-6">
                          Beragam Layanan,<br />
                          <span className="italic text-white/70">satu tempat.</span>
                        </h3>

                        <ul className="space-y-3 mb-6">
                          {services.map((s, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -16 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                              className="border-l-2 border-white/20 pl-4"
                            >
                              <p className="text-white font-bold text-sm">{s.label}</p>
                              <p className="text-white/50 text-xs leading-relaxed">{s.desc}</p>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center gap-3 flex-wrap pt-4 border-t border-white/10">
                        <Link
                          href="/layanan"
                          className={ui.buttonGlass}
                        >
                          Lihat Semua Layanan
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button
                          onClick={() => setServiceExpanded(false)}
                          className="text-white/60 hover:text-white text-xs font-bold underline-offset-4 hover:underline transition-colors"
                        >
                          Tutup
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* ═══════════════ PROMO SECTION ═══════════════ */}
      <section id="promo" className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">

          {/* Section header */}
          <motion.div {...fadeUp} className={ui.heading}>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
              Promo Bulan Ini
            </h2>
            <p className="text-muted-foreground text-sm lg:text-base max-w-md mx-auto">
              Klik poster untuk lihat detail promo dan rekomendasi klaim.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {promos.map((promo, i) => (
              <motion.a
                key={i}
                href={promo.link}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative block overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500 aspect-[4/5] border border-border/50"
              >
                <img
                  src={promo.image}
                  alt={promo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/15 transition-colors duration-500" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                  <div className="bg-white/95 backdrop-blur-md rounded-xl px-4 py-2.5 flex items-center justify-between shadow-xl">
                    <span className="text-sm font-bold text-foreground">Lihat Detail Promo</span>
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* See all CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-center mt-10"
          >
            <Link
              href="/promo"
              className={ui.buttonPrimary}
            >
              Lihat Semua Promo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* ═══════════════ ARTICLES / BERITA ═══════════════ */}
      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-extrabold">
                Artikel &amp; Berita
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden sm:flex items-center text-sm font-bold text-primary hover:text-primary/80 transition-colors group"
            >
              Lihat Semua Artikel
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:pr-16">
            {articles.map((article, i) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className={ui.cardSoft}
              >
              <Link href={`/blog/${article.slug}`} className="block cursor-pointer">
                <div className="relative h-32 sm:h-36 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[9px] font-extrabold uppercase tracking-widest text-primary">
                    {article.category}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] text-muted-foreground mb-1">{article.date}</p>
                  <h3 className="text-sm font-bold mb-1 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="mt-3 pt-3 border-t border-border/40">
                    <span className="text-[10px] font-bold text-primary flex items-center group-hover:underline">
                      Baca Selengkapnya <ChevronRight className="w-3 h-3 ml-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px] max-w-5xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">Pertanyaan yang sering ditanya</h2>
          </div>
          <div className="space-y-3">
            {homeFaq.map((item) => (
              <details key={item.q} className="group rounded-xl border border-border/60 bg-white px-5 py-4">
                <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-bold text-foreground">
                  {item.q}
                  <span className="ml-3 text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA SECTION ═══════════════ */}
      <section className={`${ui.section} bg-foreground relative overflow-hidden`}>
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2260%22%20height=%2260%22%3E%3Crect%20fill=%22none%22%20stroke=%22rgba(255,255,255,0.03)%22%20width=%2260%22%20height=%2260%22/%3E%3C/svg%3E')]" />

        <div className="container mx-auto px-6 lg:pr-[88px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Sepatu kotor?<br />Serahin aja ke Clearsole.
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed max-w-xl mx-auto">
              Udah 1.000+ Solemate yang percaya sama Clearsole. Cuci aman tanpa detergent, garansi hasil, dan poin reward nanti bisa ditukar. #PastiTerawat
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10 max-w-md mx-auto">
              {[
                { value: '4K+', label: 'Sepatu Dicuci' },
                { value: '4.9/5', label: 'Rating' },
                { value: '1K+', label: 'Pelanggan' }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl lg:text-3xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-xs text-white/50 font-medium mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-row gap-3 justify-center items-center flex-wrap">
              <a
                href="https://wa.me/6283184529498"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-primary font-bold text-sm shadow-xl hover:shadow-2xl hover:bg-white/95 active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 mr-2 text-[#25D366]" />
                Booking Sekarang
              </a>
              <Link href="/layanan" className={ui.buttonGlass}>
                Lihat Semua Layanan
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <WhatsAppFloating />

      <Footer />

      {/* Bottom spacing for mobile nav */}
      <div className="h-20 lg:hidden" />

    </div>
  )
}
