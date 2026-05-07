import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface Crumb {
  label: string
  href?: string
}

interface Props {
  eyebrow?: string
  title: React.ReactNode
  description?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
}

export default function PageHero({ eyebrow, title, description, crumbs, children }: Props) {
  return (
    <section className="relative pt-32 lg:pt-36 pb-12 lg:pb-16 bg-foreground text-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-white/[0.04] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-white/[0.04] rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:pr-[88px] relative z-10">
        {crumbs && crumbs.length > 0 && (
          <nav className="flex items-center text-xs text-white/50 mb-5">
            {crumbs.map((crumb, i) => (
              <span key={i} className="flex items-center">
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="w-3.5 h-3.5 mx-1.5 text-white/30" />}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/60 mb-3">
            {eyebrow}
          </p>
        )}

        <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight max-w-3xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 text-white/70 leading-relaxed max-w-2xl text-sm lg:text-base">
            {description}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
