'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import AuthShell from '@/components/AuthShell'
import { ui } from '@/lib/ui'
import { registerWithCredentials } from '@/lib/auth'

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')

    const result = await registerWithCredentials({
      name,
      email,
      phone,
      address,
      password,
    })

    if (result.error) {
      setErrorMessage(result.error)
      setLoading(false)
      return
    }

    router.push('/login?registered=1')
  }

  return (
    <AuthShell
      title="Buat Akun Baru"
      subtitle="Daftar sebentar, langsung dapat akses booking & My Reward."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {errorMessage}
          </div>
        )}

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Nama Lengkap</label>
          <input type="text" required placeholder="Nama lengkap kamu" className={ui.inputBase} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
          <input type="email" required placeholder="kamu@email.com" className={ui.inputBase} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Nomor WhatsApp</label>
          <input type="tel" required placeholder="08xxxxxxxxxx" className={ui.inputBase} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Alamat</label>
          <input type="text" placeholder="Alamat kamu (opsional)" className={ui.inputBase} value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
              className={`${ui.inputBase} pr-12`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        <label className="flex items-start gap-2 text-sm text-muted-foreground">
          <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-border accent-primary" />
          <span>
            Saya setuju dengan <Link href="#" className="text-primary font-bold hover:underline">Syarat Layanan</Link> dan <Link href="#" className="text-primary font-bold hover:underline">Kebijakan Privasi</Link> Clearsole.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className={`${ui.buttonPrimary} w-full disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {loading ? 'Memproses...' : 'Daftar Sekarang'}
          {!loading && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
        </button>
      </form>

      <p className="text-sm text-muted-foreground text-center mt-8">
        Sudah punya akun?{' '}
        <Link href="/login" className="font-bold text-primary hover:underline">Masuk di sini</Link>
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Akun tersimpan aman melalui Supabase Auth.
      </p>
    </AuthShell>
  )
}
