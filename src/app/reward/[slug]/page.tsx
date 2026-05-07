import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import {
  findRewardSection,
  rewardRules,
  rewardSections,
  waysToEarn,
  waysToRedeem,
} from '@/data/reward'
import { ui, waLink } from '@/lib/ui'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return rewardSections.map((section) => ({ slug: section.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const section = findRewardSection(slug)
  if (!section) return { title: 'Halaman reward tidak ditemukan — Clearsole' }

  return {
    title: `${section.title} — My Reward Clearsole`,
    description: section.subtitle,
  }
}

export default async function RewardSlugPage({ params }: PageProps) {
  const { slug } = await params
  const section = findRewardSection(slug)
  if (!section) notFound()

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[
          { label: 'Beranda', href: '/' },
          { label: 'My Reward', href: '/reward' },
          { label: section.title },
        ]}
        eyebrow="My Reward"
        title={section.title}
        description={section.subtitle}
      >
        <a href={waLink(section.ctaMessage)} target="_blank" rel="noopener noreferrer" className={ui.buttonGlass}>
          <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
          {section.ctaLabel}
        </a>
      </PageHero>

      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Ringkasan</p>
            <p className="text-foreground/80 leading-relaxed">{section.summary}</p>
          </div>

          {slug === 'mekanisme' && (
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {waysToEarn.map((step) => (
                <div key={step.title} className="bg-white rounded-2xl border border-border/60 p-6">
                  <span className="inline-flex items-center text-[11px] font-extrabold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
                    {step.points}
                  </span>
                  <h3 className="text-base font-extrabold mb-2 leading-snug">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          )}

          {slug === 'tukar-poin' && (
            <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {waysToRedeem.map((item) => (
                <div key={item.reward} className="rounded-xl border-2 border-primary/70 bg-white overflow-hidden flex items-stretch min-h-[88px]">
                  <div className="w-[86px] shrink-0 px-3 py-3 border-r-2 border-dashed border-primary/50 flex flex-col justify-center text-center">
                    <p className="text-[34px] leading-none font-black text-primary">{item.points.split(' ')[0]}</p>
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-primary">Poin</p>
                  </div>
                  <div className="px-3 py-3 flex-1 flex flex-col justify-center">
                    <p className="text-base font-extrabold text-foreground leading-tight">{item.reward}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px] max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3 text-center">Syarat & Ketentuan</p>
          <div className="space-y-2">
            {rewardRules.map((rule) => (
              <div key={rule.title} className="rounded-xl bg-white border border-border/60 px-4 py-3 text-sm text-foreground/85 flex items-start gap-2.5">
                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>{rule.detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={waLink(section.ctaMessage)} target="_blank" rel="noopener noreferrer" className={ui.buttonPrimary}>
              <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
              {section.ctaLabel}
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <Link href="/reward" className={ui.buttonOutline}>Kembali ke My Reward</Link>
          </div>
        </div>
      </section>

      <WhatsAppFloating message={section.ctaMessage} />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
