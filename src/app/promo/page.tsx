import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { promos } from '@/data/promos'
import { ui, waLink } from '@/lib/ui'

export const metadata = {
  title: 'Promo — Clearsole',
  description:
    'Promo terbaru dari Clearsole. Klaim langsung via WhatsApp dan nikmati layanan dengan harga lebih hemat.',
}

const statusLabel: Record<string, { label: string; className: string }> = {
  aktif: { label: 'Aktif', className: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30' },
  'segera-berakhir': {
    label: 'Segera Berakhir',
    className: 'bg-amber-500/15 text-amber-700 border-amber-500/30',
  },
  berakhir: { label: 'Berakhir', className: 'bg-muted text-muted-foreground border-border' },
}

export default function PromoPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Promo' }]}
        eyebrow="Promo Terbaru"
        title={
          <>
            Hemat lebih,<br />
            <span className="italic text-white/70">tanpa kompromi kualitas.</span>
          </>
        }
        description="Klaim promo dengan menghubungi admin via WhatsApp. Sebagian promo bisa digabung dengan program My Reward untuk benefit tambahan."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/reward" className={ui.buttonGlass}>
            Lihat My Reward
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </PageHero>

      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo) => {
              const status = statusLabel[promo.status]
              return (
                <Link
                  key={promo.slug}
                  href={`/promo/${promo.slug}`}
                  className={`${ui.cardSoft} block`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={promo.image}
                      alt={promo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border backdrop-blur-md bg-white/85 ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold leading-tight group-hover:text-primary transition-colors">
                      {promo.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">
                      {promo.subtitle}
                    </p>
                    <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        {promo.period}
                      </span>
                      <span className="inline-flex items-center text-primary font-bold group-hover:translate-x-1 transition-transform">
                        Detail <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px] max-w-2xl text-center">
          <h2 className="text-2xl lg:text-3xl font-extrabold leading-tight mb-3">Mau promo khusus?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Kalau kamu booking dalam jumlah banyak (event, komunitas, atau tim), tim kami siap kasih harga spesial. Hubungi langsung via WhatsApp.
          </p>
          <a
            href={waLink('Halo Clearsole, saya mau tanya promo khusus untuk booking banyak')}
            target="_blank"
            rel="noopener noreferrer"
            className={ui.buttonPrimary}
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Tanya Promo Khusus
          </a>
        </div>
      </section>

      <WhatsAppFloating />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
