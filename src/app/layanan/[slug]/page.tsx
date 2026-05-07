import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, Clock, Tag, X } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { findService, services } from '@/data/services'
import { ui, waLink } from '@/lib/ui'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const service = findService(slug)
  if (!service) return { title: 'Layanan tidak ditemukan — Clearsole' }
  return {
    title: `${service.name} — Clearsole`,
    description: service.summary,
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const service = findService(slug)
  if (!service) notFound()

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[
          { label: 'Beranda', href: '/' },
          { label: 'Layanan', href: '/layanan' },
          { label: service.name },
        ]}
        eyebrow={service.category}
        title={service.name}
        description={service.summary}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
          <span className="flex items-center gap-2"><Tag className="w-4 h-4 text-white/50" />{service.priceFrom}</span>
          <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-white/50" />{service.duration}</span>
        </div>
      </PageHero>

      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">
                Tentang Layanan
              </p>
              {service.description.map((para, i) => (
                <p key={i} className="text-foreground/80 leading-relaxed mb-4">
                  {para}
                </p>
              ))}

              <h3 className="mt-8 text-lg font-extrabold mb-4">Keunggulan</h3>
              <ul className="space-y-2.5">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/85">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                <div className="bg-muted/40 rounded-2xl p-5 border border-border/50">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Termasuk</p>
                  <ul className="space-y-2">
                    {service.inclusions.map((inc, i) => (
                      <li key={i} className="text-sm text-foreground/85 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-primary mt-1 shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                {service.exclusions && service.exclusions.length > 0 && (
                  <div className="bg-muted/40 rounded-2xl p-5 border border-border/50">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Tidak Termasuk</p>
                    <ul className="space-y-2">
                      {service.exclusions.map((exc, i) => (
                        <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                          <X className="w-3.5 h-3.5 text-muted-foreground mt-1 shrink-0" />
                          {exc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(service.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ui.buttonPrimary}
                >
                  <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
                  Booking {service.name}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link href="/layanan" className={ui.buttonOutline}>
                  Layanan Lain
                </Link>
              </div>

              <div className="mt-8 rounded-2xl border border-border/60 bg-muted/30 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3">Rekomendasi</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.recommendations.map((rec) => (
                    <Link
                      key={rec.href}
                      href={rec.href}
                      className="group rounded-xl border border-border/60 bg-white px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {rec.label}
                      <ArrowRight className="inline w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px] max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3 text-center">Catatan Layanan</p>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-center mb-7">Hal penting sebelum booking</h2>
          <div className="space-y-3">
            {service.notes.map((note) => (
              <div key={note.title} className="rounded-2xl bg-white border border-border/60 p-5">
                <p className="text-sm font-bold text-foreground mb-1">{note.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section className={ui.sectionMuted}>
          <div className="container mx-auto px-6 lg:pr-[88px] max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3 text-center">FAQ</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight text-center mb-8">
              Pertanyaan yang sering ditanya
            </h2>
            <div className="space-y-3">
              {service.faq.map((item, i) => (
                <details key={i} className="group bg-white border border-border/50 rounded-2xl p-5">
                  <summary className="cursor-pointer flex items-center justify-between text-sm font-bold text-foreground list-none">
                    {item.q}
                    <span className="ml-3 text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl lg:text-3xl font-extrabold">Layanan Lain</h2>
            <Link href="/layanan" className="text-sm font-bold text-primary inline-flex items-center group">
              Lihat Semua
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((s) => (
              <Link key={s.slug} href={`/layanan/${s.slug}`} className={`${ui.cardSoft} block p-5`}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{s.category}</p>
                <h3 className="text-sm font-bold leading-snug group-hover:text-primary transition-colors">{s.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppFloating message={service.waMessage} />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
