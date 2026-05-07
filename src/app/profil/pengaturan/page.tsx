'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useProfile } from '../_context'
import { updateCurrentUserProfile } from '@/lib/auth'
import { Input } from '@/components/ui/input'

export default function PengaturanPage() {
  const { user, setUser, logout } = useProfile()
  const [form, setForm] = useState({ name: user.name, phone: user.phone, address: user.address })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const save = async () => {
    setSaving(true); setMsg('')
    const r = await updateCurrentUserProfile(form)
    if (r.error || !r.user) {
      setMsg(r.error || 'Gagal menyimpan.')
    } else {
      setUser(r.user)
      setMsg('Perubahan berhasil disimpan.')
    }
    setSaving(false)
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1a1a2e]">
      {/* warm amber-tinted header */}
      <div className="bg-gradient-to-br from-[#0f2f57] to-[#4a3728] text-white">
        <header className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link href="/profil" className="text-[13px] text-white/50 hover:text-white transition-colors">
            ← Dashboard
          </Link>
          <button onClick={logout} className="text-[13px] text-white/50 hover:text-white transition-colors">
            Keluar
          </button>
        </header>
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-10 pt-2">
          <h1 className="text-xl font-semibold mb-1">Pengaturan</h1>
          <p className="text-[13px] text-white/40">Perbarui informasi akun kamu</p>
        </div>
      </div>

      <main className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-24 -mt-4">
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] p-6 sm:p-8">
          <div className="max-w-md space-y-5">
            {[
              { label: 'Nama lengkap', key: 'name' as const, type: 'text' },
              { label: 'Nomor WhatsApp', key: 'phone' as const, type: 'tel' },
              { label: 'Alamat', key: 'address' as const, type: 'text' },
            ].map((f) => (
              <label key={f.key} className="block">
                <span className="text-[13px] text-black/40 mb-1.5 block">{f.label}</span>
                <Input
                  type={f.type}
                  value={form[f.key]}
                  onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                  className="h-10 text-[14px] border-black/[0.08] rounded-xl focus:border-[#0f2f57]/30"
                />
              </label>
            ))}

            {/* read-only email */}
            <div>
              <span className="text-[13px] text-black/40 mb-1.5 block">Email</span>
              <p className="h-10 flex items-center text-[14px] text-black/30 px-3 bg-[#f5f6f8] rounded-xl border border-black/[0.04]">
                {user.email}
              </p>
              <p className="text-[11px] text-black/25 mt-1">Email tidak bisa diubah</p>
            </div>
          </div>

          {msg && (
            <p className={`text-[13px] mt-6 px-4 py-2.5 rounded-xl max-w-md ${
              msg.includes('berhasil') ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'
            }`}>
              {msg}
            </p>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
            <button
              onClick={save}
              disabled={saving}
              className="h-10 px-6 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] disabled:opacity-40 shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
            >
              {saving ? 'Menyimpan...' : 'Simpan perubahan'}
            </button>
            <Link
              href="/profil"
              className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] text-[13px] font-medium text-black/50 hover:text-black/70 transition-colors"
            >
              Batal
            </Link>
          </div>
        </div>

        <p className="text-[11px] text-black/20 mt-6">
          Member sejak {user.memberSince} · ID {user.memberNumber}
        </p>
      </main>
    </div>
  )
}
