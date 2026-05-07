import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { rewardFAQ, rewardSections, waysToEarn, waysToRedeem } from '@/data/reward'
import { ui, waLink } from '@/lib/ui'

export const metadata = {
  title: 'My Reward — Clearsole',
  description:
    'Program loyalty Clearsole. Kumpulkan poin dari setiap booking dan tukarkan dengan layanan gratis, voucher, atau merchandise.',
}

export default function RewardPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[{ label: 'Beranda', href: '/' }, { label: 'My Reward' }]}
        eyebrow="My Reward"
        title={
          <>
            Setiap perawatan,<br />
            <span className="italic text-white/70">selalu ada nilainya.</span>
          </>
        }
        description="Program loyalty eksklusif Clearsole. Setiap booking, review, dan referral kamu dihitung jadi poin yang bisa ditukar layanan, voucher, atau merchandise."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink('Halo Clearsole, saya mau gabung program My Reward')}
            target="_blank"
            rel="noopener noreferrer"
            className={ui.buttonGlass}
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Daftar via WhatsApp
          </a>
          <Link href="/login" className={ui.buttonGlass}>
            Login Member
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/reward/mekanisme" className={ui.buttonGlass}>
            Lihat Mekanisme
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </PageHero>

      {/* Cara Gabung */}
      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Cara Gabung</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Gabung membership My Reward
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              Biaya pendaftaran hanya Rp10.000 (berlaku 1 tahun). Langkah-langkahnya:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {[
              'Hubungi Admin Clearsole via WhatsApp (083184529498)',
              'Kirim nama lengkap & nomor WhatsApp aktif',
              'Lakukan pembayaran Rp10.000',
              'Terima kartu membership digital (PDF) berisi nama & kode member',
              'Selesai! Membership & promo My Reward bisa langsung digunakan',
            ].map((step, i) => (
              <div key={i} className="bg-white rounded-2xl border border-border/50 p-5 relative">
                <span className="absolute top-3 right-4 w-6 h-6 rounded-full bg-[#0f2f57] text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed pr-6">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Dapat Poin */}
      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Cara Kerja / Mekanisme</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Alur sederhana program My Reward.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {waysToEarn.map((way) => {
              return (
                <div key={way.title} className="bg-white rounded-2xl border border-border/50 p-6">
                  <span className="inline-flex items-center text-[11px] font-extrabold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
                    {way.points}
                  </span>
                  <h3 className="text-base font-extrabold mb-2 leading-snug">{way.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{way.description}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Link href="/reward/mekanisme" className={ui.buttonOutline}>
              Buka Detail Mekanisme
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cara Tukar Poin */}
      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Tukar Poin</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Katalog reward poin member.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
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

          <div className="text-center mt-8">
            <Link href="/reward/tukar-poin" className={ui.buttonOutline}>
              Detail Tukar Poin
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Sub-Page My Reward</p>
            <h2 className="text-2xl lg:text-3xl font-extrabold">Pilih halaman detail yang kamu butuhkan</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {rewardSections.map((section) => (
              <Link key={section.slug} href={`/reward/${section.slug}`} className="bg-white rounded-2xl border border-border/60 p-5 hover:border-primary/40 transition-colors">
                <h3 className="text-base font-extrabold mb-1">{section.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{section.subtitle}</p>
                <span className="mt-3 inline-flex items-center text-xs font-bold text-primary">
                  Buka halaman
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px] max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3 text-center">FAQ</p>
          <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight text-center mb-8">
            Pertanyaan tentang My Reward
          </h2>
          <div className="space-y-3">
            {rewardFAQ.map((item, i) => (
              <details key={i} className="group bg-white border border-border/50 rounded-2xl p-5">
                <summary className="cursor-pointer flex items-center justify-between text-sm font-bold list-none">
                  {item.q}
                  <span className="ml-3 text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${ui.section} bg-foreground relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            Yuk gabung, Solemate.
          </h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Cuma Rp10.000/tahun, langsung bisa kumpulkan poin dan tukar reward. Chat admin buat daftar sekarang.
          </p>
          <a
            href={waLink('Halo Clearsole, saya mau daftar My Reward')}
            target="_blank"
            rel="noopener noreferrer"
            className={ui.buttonGlass}
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Daftar via WhatsApp
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      <WhatsAppFloating message="Halo Clearsole, saya mau gabung program My Reward" />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
