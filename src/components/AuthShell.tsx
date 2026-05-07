import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface Props {
  title: string
  subtitle: string
  children: React.ReactNode
}

export default function AuthShell({ title, subtitle, children }: Props) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Visual panel */}
      <div className="hidden lg:flex relative bg-foreground text-white p-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between h-full w-full">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50 mb-4">Clearsole</p>
            <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight">
              Sepatu kesayangan,<br />
              <span className="italic text-white/70">tetap dalam kondisi terbaiknya.</span>
            </h1>
            <p className="text-white/60 leading-relaxed mt-5 max-w-md">
              Akses booking, status order, riwayat layanan, dan poin My Reward dalam satu tempat.
            </p>
          </div>

          <p className="text-xs text-white/40">© 2026 Clearsole — Palangka Raya</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col justify-center px-6 py-14 lg:py-16">
        <div className="w-full max-w-md mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors mb-8 lg:hidden">
            <ArrowLeft className="w-3.5 h-3.5" />
            Beranda
          </Link>

          <h2 className="text-3xl font-extrabold mb-2">{title}</h2>
          <p className="text-sm text-muted-foreground mb-8">{subtitle}</p>

          {children}
        </div>
      </div>
    </div>
  )
}
