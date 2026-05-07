import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'
import { articles, getArticleBySlug } from '@/data/articles'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import HomeNav from '@/components/HomeNav'

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: 'Artikel tidak ditemukan' }
  return {
    title: `${article.title} | Clearsole Blog`,
    description: article.excerpt,
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2)

  return (
    <main className="bg-background min-h-screen">
      <HomeNav />

      {/* ─── Hero ─── */}
      <article className="pt-32 lg:pt-36 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">

          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Blog
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest">
              {article.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p
            className="text-lg lg:text-xl text-muted-foreground leading-relaxed italic mb-10"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {article.excerpt}
          </p>

          {/* Cover image */}
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-12 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Body */}
          <div className="prose prose-lg max-w-none">
            <p className="text-base lg:text-lg leading-[1.8] text-foreground/85 mb-10">
              {article.intro}
            </p>

            {article.sections.map((section, i) => (
              <section key={i} className="mb-10">
                <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight mb-4">
                  {section.heading}
                </h2>
                <p className="text-base lg:text-lg leading-[1.8] text-foreground/85">
                  {section.body}
                </p>
              </section>
            ))}

            {/* Closing */}
            <div className="border-l-4 border-primary pl-6 py-2 my-12">
              <p className="text-base lg:text-lg leading-[1.8] text-foreground/85 italic">
                {article.closing}
              </p>
            </div>
          </div>

          {/* CTA Box — hook to related service */}
          <div className="mt-12 rounded-2xl bg-foreground p-8 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="relative">
              <p className="text-white/60 text-xs font-bold uppercase tracking-[0.25em] mb-3">
                Layanan Terkait
              </p>
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-3">
                {article.cta.title}
              </h3>
              <p className="text-white/70 text-sm lg:text-base leading-relaxed mb-6 max-w-2xl">
                {article.cta.description}
              </p>
              <a
                href={article.cta.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white text-primary font-bold text-sm hover:bg-white/95 active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                {article.cta.label}
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* ─── Related Articles ─── */}
      {related.length > 0 && (
        <section className="py-16 bg-muted/30 border-t border-border/40">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-2xl lg:text-3xl font-extrabold mb-8">
              Baca Juga
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 border border-border/40"
                >
                  <div className="relative h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.image}
                      alt={r.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[9px] font-extrabold uppercase tracking-widest text-primary">
                      {r.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] text-muted-foreground mb-1">{r.date}</p>
                    <h3 className="font-bold mb-2 group-hover:text-primary transition-colors leading-snug">
                      {r.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                      {r.excerpt}
                    </p>
                    <span className="text-[11px] font-bold text-primary inline-flex items-center group-hover:underline">
                      Baca Selengkapnya
                      <ArrowRight className="w-3 h-3 ml-1" />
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
