'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import AuthShell from '@/components/AuthShell'
import { ui } from '@/lib/ui'
import { loginWithCredentials } from '@/lib/auth'

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')

    const result = await loginWithCredentials(email, password)

    if (!result.user) {
      setErrorMessage(result.error || 'Email / password tidak sesuai, atau akun belum didaftarkan.')
      setLoading(false)
      return
    }

    router.push('/profil')
  }

  return (
    <AuthShell
      title="Masuk ke Akun"
      subtitle="Masuk sebagai customer untuk melihat Akun, Order Saya, dan poin My Reward."
    >
      <div className="rounded-2xl border border-[#0f2f57]/12 bg-gradient-to-b from-white to-[#f7f9fc] p-5 sm:p-6 shadow-[0_16px_40px_rgba(12,35,64,0.08)]">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-[#0f2f57]/15 bg-[#0f2f57]/5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0f2f57] mb-5">
          Customer Access
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {searchParams.get('registered') === '1' && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              Pendaftaran berhasil. Silakan login menggunakan akun yang baru didaftarkan.
            </div>
          )}

          {errorMessage && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0f2f57]/70 mb-2 block">Email</label>
            <input
              type="email"
              required
              placeholder="kamu@email.com"
              className={ui.inputBase}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              suppressHydrationWarning
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0f2f57]/70">Password</label>
              <Link href="#" className="text-xs font-bold text-primary hover:underline">Lupa password?</Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Masukkan password"
                className={`${ui.inputBase} pr-12`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                suppressHydrationWarning
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-4 flex items-center text-muted-foreground hover:text-foreground"
                aria-label="Toggle password"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
            Ingatkan saya
          </label>

          <button
            type="submit"
            disabled={loading}
            suppressHydrationWarning
            className="group w-full inline-flex items-center justify-center px-7 py-3.5 bg-[#0f2f57] text-white font-bold text-sm rounded-xl shadow-xl hover:shadow-2xl hover:bg-[#0b2545] active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Memproses...' : 'Masuk'}
            {!loading && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <p className="text-[11px] text-[#0f2f57]/55 mt-4">Akses aman untuk riwayat layanan dan poin reward Anda.</p>
      </div>

      <p className="text-sm text-muted-foreground text-center mt-8">
        Belum punya akun?{' '}
        <Link href="/register" className="font-bold text-primary hover:underline">Daftar sekarang</Link>
      </p>
    </AuthShell>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  )
}
