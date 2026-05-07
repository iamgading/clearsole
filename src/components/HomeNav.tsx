'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  MapPin,
  X,
  ArrowRight,
} from 'lucide-react'
import { SikatIcon } from '@/components/icons/SikatIcon'
import { PromoIcon } from '@/components/icons/PromoIcon'
import { RewardIcon } from '@/components/icons/RewardIcon'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { AUTH_EVENTS, getAuthUser } from '@/lib/auth'

/* ─────────────── Sub-Menu Data ─────────────── */

type PanelItem = {
  label: string
  desc: string
  href: string
  image?: string
  cta?: string
}

const menuData: Record<string, {
  title: string
  description: string
  style: 'list' | 'cards'
  items: PanelItem[]
}> = {
  Layanan: {
    title: 'Layanan Kami',
    description: 'Pilih layanan perawatan yang sesuai kebutuhan Anda.',
    style: 'list',
    items: [
      { label: 'Deep Clean', desc: 'Pembersihan total hingga ke sela terdalam', href: '/layanan/deep-clean', cta: 'Lihat detail layanan' },
      { label: 'Deep Clean Express 24 Jam', desc: 'Deep clean prioritas dengan estimasi 24 jam', href: '/layanan/deep-clean-express-24-jam', cta: 'Lihat detail layanan' },
      { label: 'Deep Clean Fast 3 Jam', desc: 'Layanan kilat untuk kebutuhan sepatu cepat pakai', href: '/layanan/deep-clean-fast-3-jam', cta: 'Lihat detail layanan' },
      { label: 'Basic Clean', desc: 'Pembersihan ringan bagian luar untuk maintenance rutin', href: '/layanan/basic-clean', cta: 'Lihat detail layanan' },
      { label: 'Repaint', desc: 'Pengecatan ulang agar warna kembali segar', href: '/layanan/repaint', cta: 'Lihat detail layanan' },
      { label: 'Whitening Canvas', desc: 'Perawatan khusus untuk canvas putih', href: '/layanan/whitening-canvas', cta: 'Lihat detail layanan' },
      { label: 'Cuci Item Lainnya', desc: 'Cuci tas, topi, koper, stroller, dan item non-sepatu', href: '/layanan/cuci-item-lainnya', cta: 'Lihat detail layanan' },
    ]
  },
  Promo: {
    title: 'Promo Terbaru',
    description: 'Jangan lewatkan penawaran spesial dari Clearsole.',
    style: 'cards',
    items: [
      { label: "Member's Treat", desc: 'Benefit member untuk transaksi layanan tertentu', href: '/promo/members-treat', cta: 'Lihat detail promo', image: '/promo-1.png' },
      { label: 'Deep Clean Express', desc: 'Layanan express dengan harga promo terbatas', href: '/promo/deep-clean-express', cta: 'Lihat detail promo', image: '/promo-2.png' },
      { label: 'Gratis Biaya Antar Jemput', desc: 'Free pickup-delivery sesuai syarat item minimal', href: '/promo/gratis-antar-jemput', cta: 'Lihat detail promo', image: '/promo-3.png' },
    ]
  },
  'My Reward': {
    title: 'My Reward',
    description: 'Program membership eksklusif untuk pelanggan setia.',
    style: 'list',
    items: [
      { label: 'Mekanisme Program', desc: 'Alur kumpulkan poin dari transaksi layanan', href: '/reward/mekanisme', cta: 'Lihat detail mekanisme' },
      { label: 'Tukar Poin & Ketentuan', desc: 'Tabel reward poin + syarat penukaran yang berlaku', href: '/reward/tukar-poin', cta: 'Lihat ketentuan lengkap' },
    ]
  },
}

const sideMenuItems = [
  { icon: User, label: 'Profil' },
  { icon: SikatIcon, label: 'Layanan' },
  { icon: PromoIcon, label: 'Promo' },
  { icon: RewardIcon, label: 'My Reward' },
]

export default function HomeNav() {
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userAvatar, setUserAvatar] = useState('')

  useEffect(() => {
    const syncAuth = () => {
      getAuthUser().then((u) => {
        setIsLoggedIn(!!u)
        setUserAvatar(u?.avatar ?? '')
      })
    }

    syncAuth()
    window.addEventListener('storage', syncAuth)
    window.addEventListener(AUTH_EVENTS.CHANGE, syncAuth)
    return () => {
      window.removeEventListener('storage', syncAuth)
      window.removeEventListener(AUTH_EVENTS.CHANGE, syncAuth)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMenu(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Prevent body scroll when panel is open
  useEffect(() => {
    if (activeMenu) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [activeMenu])

  const handleMenuClick = useCallback((label: string) => {
    if (label === 'Profil') {
      setActiveMenu(null)
      router.push('/profil')
      return
    }

    if (label === 'My Reward') {
      setActiveMenu(null)
      router.push('/reward')
      return
    }

    setActiveMenu(prev => prev === label ? null : label)
  }, [router])

  const panelData = activeMenu ? menuData[activeMenu] : null
  const useCompactSingleColumn = activeMenu === 'Layanan'

  return (
    <>
      {/* ─── Floating Top Bar ─── */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0c2340]/95 backdrop-blur-2xl shadow-[0_2px_30px_rgba(0,0,0,0.2)] border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/#hero" className="flex items-center space-x-2.5 group">
              <div className="h-11 w-11 bg-white rounded-xl p-1 flex items-center justify-center shadow-md shrink-0">
                <img
                  src="/logo-clearsole.png"
                  alt="Clearsole"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white transition-colors">
                  Clearsole
                </span>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/70 transition-colors">
                  Palangka Raya
                </p>
              </div>
            </Link>

            {/* Right Icons */}
            <div className="flex items-center space-x-2">
              {isLoggedIn && (
                <Link
                  href="/profil"
                  className="h-8 w-8 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center text-white text-[11px] font-bold hover:bg-white/25 transition-all duration-300"
                  aria-label="Akun saya"
                >
                  {userAvatar}
                </Link>
              )}
              <a
                href="https://maps.apple.com/?daddr=Clearsole,+Jl.+Ahmad+Yani,+Langkai,+Pahandut,+Palangka+Raya&dirflg=d"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300 sm:hidden"
                aria-label="Lokasi di Apple Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
              <a
                href="https://maps.app.goo.gl/jhTvKGcwjAQGt7Sc8"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300 hidden sm:block"
                aria-label="Lokasi di Google Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/6283184529498"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl hover:bg-white/10 transition-all duration-300"
                aria-label="Chat WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              </a>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ─── Desktop Right-Side Menu (BCA-style) ─── */}
      <motion.aside
        className="fixed right-0 top-1/2 -translate-y-1/2 z-[90] hidden lg:flex flex-col"
        animate={{ x: activeMenu ? '100%' : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
      >
        {sideMenuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleMenuClick(item.label)}
            suppressHydrationWarning
            className="group flex items-center justify-end transition-all duration-300"
          >
            <motion.div
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              transition={{ delay: 0.5 + index * 0.08, type: 'spring', stiffness: 120, damping: 20 }}
              className="flex items-center"
            >
              {/* Tooltip label on hover */}
              <span className="mr-2 px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider text-white shadow-xl transition-all duration-300 whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 bg-foreground/90 backdrop-blur-md">
                {item.label}
              </span>
              {/* Icon button — BCA-style bigger size */}
              <div className={`w-[92px] h-[92px] flex items-center justify-center text-white bg-primary/90 hover:bg-primary transition-all duration-300 ${
                index === 0 ? 'rounded-tl-2xl' : ''
              } ${index === sideMenuItems.length - 1 ? 'rounded-bl-2xl' : ''}`}>
                <div className="flex flex-col items-center space-y-1.5">
                  <item.icon className="w-8 h-8" strokeWidth={2} />
                  <span className="text-[11px] font-bold uppercase tracking-wide">{item.label}</span>
                </div>
              </div>
            </motion.div>
          </button>
        ))}
      </motion.aside>

      {/* ─── Mobile Bottom Navigation ─── */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="bg-primary text-white flex items-stretch justify-between relative shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
          {sideMenuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleMenuClick(item.label)}
              suppressHydrationWarning
              className={`flex-1 flex flex-col items-center justify-center py-4 gap-1.5 transition-colors active:bg-white/20 ${
                activeMenu === item.label
                  ? 'bg-white/20'
                  : 'hover:bg-white/10'
              }`}
            >
              <item.icon className="w-7 h-7" strokeWidth={2} />
              <span className="text-[11px] font-bold uppercase tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* ─── Overlay Backdrop (click to close) ─── */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
            onClick={() => setActiveMenu(null)}
          />
        )}
      </AnimatePresence>

      {/* ─── Sliding Panel (BCA-style) ─── */}
      <AnimatePresence mode="wait">
        {activeMenu && panelData && (
          <>
            {/* DESKTOP: Half-screen panel from right */}
            <motion.div
              key={`desktop-${activeMenu}`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className="fixed top-0 right-0 bottom-0 w-[480px] z-[80] hidden lg:flex flex-col bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.15)] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-xl z-10 px-8 pr-[88px] pt-8 pb-6 border-b border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-extrabold text-foreground">{panelData.title}</h2>
                  <button
                    onClick={() => setActiveMenu(null)}
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-red-50 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-all duration-300 active:scale-90"
                    aria-label="Tutup"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">{panelData.description}</p>
              </div>

              {/* Sub-menu items as cards */}
              <div className="flex-1 px-8 pr-[88px] py-6">
                {panelData.style === 'cards' ? (
                  <div className={`grid ${useCompactSingleColumn ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-4'}`}>
                    {panelData.items.map((item, i) => (
                      <motion.a
                        key={i}
                        href={item.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className={`group relative bg-white rounded-xl border border-border/60 hover:border-primary/30 shadow-sm hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] transition-all duration-400 cursor-pointer overflow-hidden ${useCompactSingleColumn ? 'p-3 flex items-start gap-3' : 'p-5'}`}
                      >
                        {item.image && (
                          <div className={`relative overflow-hidden rounded-lg border border-border/60 bg-muted ${useCompactSingleColumn ? 'h-20 w-24 shrink-0' : 'mb-3 h-24 w-full'}`}>
                            <Image src={item.image} alt={item.label} fill sizes="(max-width: 1024px) 50vw, 220px" className="object-cover" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
                            {item.label}
                          </h3>
                          <p className={`text-xs text-muted-foreground leading-relaxed ${useCompactSingleColumn ? 'line-clamp-2' : ''}`}>
                            {item.desc}
                          </p>
                          <div className="mt-2 flex items-center text-[11px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
                            Selengkapnya <ArrowRight className="w-3 h-3 ml-1" />
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {panelData.items.map((item, i) => (
                      <motion.a
                        key={i}
                        href={item.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className="group block bg-white rounded-xl p-5 border border-border/60 hover:border-primary/30 shadow-sm hover:shadow-[0_8px_24px_rgba(37,99,235,0.10)] transition-all duration-300"
                      >
                        <h3 className="font-bold text-base text-foreground mb-1">{item.label}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        <div className="mt-3 inline-flex items-center text-xs font-bold text-primary">
                          {item.cta ?? 'Lihat detail'}
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* MOBILE: Full-screen panel from bottom */}
            <motion.div
              key={`mobile-${activeMenu}`}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className="fixed inset-0 z-[80] lg:hidden flex flex-col bg-white overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-xl z-10 px-6 pt-6 pb-4 border-b border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-extrabold text-foreground">{panelData.title}</h2>
                  <button
                    onClick={() => setActiveMenu(null)}
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-red-50 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-all duration-300 active:scale-90"
                    aria-label="Tutup"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">{panelData.description}</p>
              </div>

              {/* Sub-menu items as compact 2-column cards */}
              <div className="flex-1 px-5 py-6">
                {panelData.style === 'cards' ? (
                  <div className={`grid ${useCompactSingleColumn ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-3'}`}>
                    {panelData.items.map((item, i) => (
                      <motion.a
                        key={i}
                        href={item.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className={`group bg-white rounded-xl border border-border/60 hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer active:scale-[0.98] ${useCompactSingleColumn ? 'p-3 flex items-start gap-3' : 'p-3'}`}
                      >
                        {item.image && (
                          <div className={`relative overflow-hidden rounded-lg border border-border/60 bg-muted ${useCompactSingleColumn ? 'h-16 w-20 shrink-0' : 'mb-2 h-20 w-full'}`}>
                            <Image src={item.image} alt={item.label} fill sizes="50vw" className="object-cover" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-[13px] text-foreground mb-0.5 leading-tight">
                            {item.label}
                          </h3>
                          <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                            {item.desc}
                          </p>
                          <div className="mt-2 flex items-center text-[11px] font-bold text-primary">
                            Buka <ArrowRight className="w-3 h-3 ml-1" />
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {panelData.items.map((item, i) => (
                      <motion.a
                        key={i}
                        href={item.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className="group block bg-white rounded-xl p-4 border border-border/60 hover:border-primary/30 shadow-sm transition-all duration-300"
                      >
                        <h3 className="font-bold text-sm text-foreground mb-0.5">{item.label}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                        <div className="mt-2 inline-flex items-center text-[11px] font-bold text-primary">
                          {item.cta ?? 'Buka'}
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                )}
              </div>

              {/* Safe area spacing for mobile bottom nav */}
              <div className="h-20" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
