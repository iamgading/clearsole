import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'
import { articles } from '@/data/articles'
import HomeNav from '@/components/HomeNav'

export const metadata = {
  title: 'Blog | Clearsole',
  description:
    'Tips perawatan sepatu, edukasi material, dan informasi seputar layanan Clearsole.',
}

export default function BlogIndexPage() {
  const [featured, ...rest] = articles

  return (
    <main className="bg-background min-h-screen">
      <HomeNav />

      {/* ─── Header ─── */}
      <section className="pt-32 lg:pt-36 pb-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Beranda
          </Link>

          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            📰 Blog Clearsole
          </span>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">
            Tips, Fakta, &<br />
            <span className="italic font-display text-foreground/70" style={{ fontFamily: 'var(--font-display)' }}>
              cerita seputar sepatu.
            </span>
          </h1>
          <p className="text-base lg:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Dari panduan perawatan, fakta unik, hingga edukasi material — semua dirangkum supaya kamu lebih dekat dengan sepatu yang kamu pakai.
          </p>
        </div>
      </section>

      {/* ─── Featured Article ─── */}
      <section className="pb-12">
        <div className="container mx-auto px-6 max-w-5xl">
          <Link
            href={`/blog/${featured.slug}`}
            className="group block rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-500 border border-border/40"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary text-white text-[10px] font-extrabold uppercase tracking-widest">
                    Pilihan Editor
                  </span>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest">
                    {featured.category}
                  </span>
                </div>
                <h2 className="text-2xl lg:text-4xl font-extrabold leading-tight tracking-tight mb-4 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {featured.readTime}
                  </span>
                </div>
                <span className="inline-flex items-center text-sm font-bold text-primary group-hover:underline">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ─── Other Articles Grid ─── */}
      {rest.length > 0 && (
        <section className="pb-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-2xl lg:text-3xl font-extrabold mb-8">
              Artikel Lainnya
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-widest text-primary">
                      {article.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold leading-tight mb-3 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                    <span className="text-xs font-bold text-primary inline-flex items-center group-hover:underline">
                      Baca Selengkapnya
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
