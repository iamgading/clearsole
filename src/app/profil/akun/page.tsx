'use client'

import Link from 'next/link'
import { useProfile } from '../_context'

const fields = [
  { label: 'Nama lengkap', key: 'name' },
  { label: 'Email', key: 'email' },
  { label: 'Nomor WhatsApp', key: 'phone' },
  { label: 'Alamat', key: 'address' },
  { label: 'Member ID', key: 'memberNumber' },
  { label: 'Member sejak', key: 'memberSince' },
] as const

export default function AkunPage() {
  const { user, logout } = useProfile()

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1a1a2e]">
      {/* tinted header */}
      <div className="bg-gradient-to-br from-[#0f2f57] to-[#1a4175] text-white">
        <header className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link href="/profil" className="text-[13px] text-white/50 hover:text-white transition-colors">
            ← Dashboard
          </Link>
          <button onClick={logout} className="text-[13px] text-white/50 hover:text-white transition-colors">
            Keluar
          </button>
        </header>
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-10 pt-2">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur grid place-items-center text-lg font-medium shrink-0">
              {user.avatar}
            </div>
            <div>
              <h1 className="text-xl font-semibold">Profil Saya</h1>
              <p className="text-[13px] text-white/40">Detail akun dan informasi member</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-24 -mt-4">
        {/* info card */}
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] divide-y divide-black/[0.04]">
          {fields.map((f) => {
            const val = user[f.key as keyof typeof user]
            return (
              <div key={f.key} className="px-6 py-4 sm:flex sm:items-center sm:justify-between gap-4">
                <p className="text-[13px] text-black/40 sm:w-40 shrink-0 mb-0.5 sm:mb-0">{f.label}</p>
                <p className="text-[14px] font-medium sm:text-right truncate">{String(val)}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/profil/pengaturan"
            className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
          >
            Edit profil
          </Link>
          <Link
            href="/profil"
            className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] text-[13px] font-medium text-black/50 hover:text-black/70 transition-colors"
          >
            Kembali ke dashboard
          </Link>
        </div>
      </main>
    </div>
  )
}
