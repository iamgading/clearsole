import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Calendar, Check } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { findPromo, promos } from '@/data/promos'
import { ui, waLink } from '@/lib/ui'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return promos.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const promo = findPromo(slug)
  if (!promo) return { title: 'Promo tidak ditemukan — Clearsole' }
  return {
    title: `${promo.title} — Promo Clearsole`,
    description: promo.subtitle,
  }
}

export default async function PromoDetailPage({ params }: PageProps) {
  const { slug } = await params
  const promo = findPromo(slug)
  if (!promo) notFound()

  const others = promos.filter((p) => p.slug !== promo.slug)

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[
          { label: 'Beranda', href: '/' },
          { label: 'Promo', href: '/promo' },
          { label: promo.title },
        ]}
        eyebrow="Promo"
        title={promo.title}
        description={promo.subtitle}
      >
        <div className="flex items-center gap-2 text-sm text-white/70">
          <Calendar className="w-4 h-4 text-white/50" />
          {promo.period}
        </div>
      </PageHero>

      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-border/50 aspect-[4/5] bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={promo.image} alt={promo.alt} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Tentang Promo</p>
              {promo.description.map((para, i) => (
                <p key={i} className="text-foreground/80 leading-relaxed mb-4">{para}</p>
              ))}

              <h3 className="mt-8 text-lg font-extrabold mb-4">Benefit</h3>
              <ul className="space-y-2.5">
                {promo.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/85">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-extrabold mb-4">Syarat & Ketentuan</h3>
              <ul className="space-y-2 text-sm text-foreground/75 list-disc pl-5">
                {promo.terms.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(promo.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ui.buttonPrimary}
                >
                  <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
                  Klaim via WhatsApp
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link href="/promo" className={ui.buttonOutline}>
                  Promo Lain
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <h2 className="text-2xl lg:text-3xl font-extrabold mb-6">Promo Lainnya</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((p) => (
              <Link key={p.slug} href={`/promo/${p.slug}`} className={`${ui.cardSoft} block`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{p.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppFloating message={promo.waMessage} />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
