import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HomeNav from '@/components/HomeNav'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import PageHero from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { services } from '@/data/services'
import { ui, waLink } from '@/lib/ui'

export const metadata = {
  title: 'Layanan — Clearsole',
  description:
    'Daftar layanan Clearsole: Deep Clean, Express 24 Jam, Fast 3 Jam, Basic Clean, Repaint, Whitening Canvas, dan cuci item lainnya. #PastiTerawat',
}

const steps = [
  {
    title: 'Booking',
    desc: 'Pesan via WhatsApp, beri tahu jenis layanan dan jumlah sepatu.',
  },
  {
    title: 'Pickup',
    desc: 'Tim kami menjemput langsung di lokasi (gratis dalam radius kota).',
  },
  {
    title: 'Proses Cuci',
    desc: 'Sepatu dicuci sesuai layanan — bersih, rapi, dan dijaga kualitasnya.',
  },
  {
    title: 'Delivery',
    desc: 'Sepatu dikembalikan dalam packaging rapi, siap dipakai.',
  },
]

export default function LayananPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HomeNav />

      <PageHero
        crumbs={[{ label: 'Beranda', href: '/' }, { label: 'Layanan' }]}
        eyebrow="Layanan Kami"
        title={
          <>
            Setiap material butuh<br />
            <span className="italic text-white/70">perawatan yang tepat.</span>
          </>
        }
        description="Pilih layanan sesuai kebutuhan sepatu, tas, atau topi Anda. Setiap layanan dikerjakan oleh teknisi berpengalaman dengan standar quality control yang ketat."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink('Halo Clearsole, saya mau konsultasi layanan')}
            target="_blank"
            rel="noopener noreferrer"
            className={ui.buttonGlass}
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Konsultasi via WhatsApp
          </a>
          <Link href="/promo" className={ui.buttonGlass}>
            Lihat Promo
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </PageHero>

      {/* Service Grid */}
      <section className={ui.section}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/layanan/${service.slug}`}
                className="group bg-white rounded-2xl border border-border/60 p-5 shadow-[0_2px_8px_rgba(15,47,87,0.06)] hover:shadow-[0_8px_24px_rgba(15,47,87,0.12)] hover:border-primary/25 transition-all duration-300 flex flex-col"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70 mb-2">
                  {service.category}
                </span>
                <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors mb-1.5">
                  {service.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
                  {service.summary}
                </p>
                <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{service.priceFrom}</span>
                  <span className="text-muted-foreground">{service.duration.split('(')[0].trim()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section className={ui.sectionMuted}>
        <div className="container mx-auto px-6 lg:pr-[88px]">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">Cara Kerja</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              4 langkah, sepatumu kembali bersih.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl border border-border/50 p-6 relative">
                <span className="absolute top-3 right-4 w-7 h-7 rounded-full bg-[#0f2f57] text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <h3 className="text-base font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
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
            Mau langsung booking?
          </h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Chat aja langsung, Solemate. Tinggal bilang mau cuci apa, nanti tim Clearsole yang bantu urus semuanya.
          </p>
          <a
            href={waLink('Halo Clearsole, saya mau booking layanan')}
            target="_blank"
            rel="noopener noreferrer"
            className={ui.buttonGlass}
          >
            <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
            Booking Sekarang
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      <WhatsAppFloating />
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  )
}
