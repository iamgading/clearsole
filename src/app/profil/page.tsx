'use client'

import Link from 'next/link'
import { useProfile } from './_context'
import { isSupabaseConfigured } from '@/lib/auth'
import { formatNumber } from '@/lib/format'

const menu = [
  {
    label: 'Profil Saya',
    desc: 'Lihat data akun dan info member kamu',
    href: '/profil/akun',
  },
  {
    label: 'Order Saya',
    desc: 'Pantau status pesanan cuci sepatu',
    href: '/profil/order',
  },
  {
    label: 'My Reward',
    desc: 'Cek poin aktif dan tukar reward',
    href: '/profil/reward',
  },
  {
    label: 'Pengaturan',
    desc: 'Ubah nama, nomor HP, dan alamat',
    href: '/profil/pengaturan',
  },
]

const accents = ['border-l-[#0f2f57]', 'border-l-blue-400', 'border-l-emerald-400', 'border-l-amber-400']

export default function ProfilDashboard() {
  const { user, logout } = useProfile()

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1a1a2e]">
      {/* navy hero */}
      <div className="bg-gradient-to-br from-[#0f2f57] to-[#1a4175] text-white">
        <header className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-lg backdrop-blur transition-all duration-200"
          >
            ← Beranda
          </Link>
          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 text-[13px] text-red-300/80 hover:text-white bg-red-500/10 hover:bg-red-500/30 px-3.5 py-1.5 rounded-lg backdrop-blur transition-all duration-200"
          >
            Keluar
          </button>
        </header>

        <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-10 pt-2">
          {!isSupabaseConfigured && (
            <p className="mb-6 text-[13px] text-amber-200 bg-white/10 rounded-xl px-4 py-3">
              Supabase belum dikonfigurasi — isi .env.local untuk mengaktifkan fitur akun.
            </p>
          )}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur grid place-items-center text-lg font-medium shrink-0">
              {user.avatar}
            </div>
            <div>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mb-0.5">Halo, Solemate</p>
              <h1 className="text-xl sm:text-2xl font-semibold leading-tight">{user.name}</h1>
              <p className="text-[13px] text-white/40 mt-0.5">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 -mt-1 pb-24">
        {/* summary strip – overlapping hero */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 -mt-4">
          {[
            { label: 'Poin reward', value: formatNumber(user.points) },
            { label: 'Member ID', value: user.memberNumber },
            { label: 'Total order', value: '5' },
            { label: 'Member sejak', value: user.memberSince },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl shadow-[0_4px_20px_rgba(15,47,87,0.08)] px-4 py-3.5">
              <p className="text-[11px] text-black/30 mb-1">{s.label}</p>
              <p className="text-[14px] font-medium truncate">{s.value}</p>
            </div>
          ))}
        </div>

        {/* menu grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {menu.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group bg-white rounded-2xl border-l-[3px] ${accents[i]} shadow-[0_2px_12px_rgba(0,0,0,0.04)] px-6 py-6 hover:shadow-[0_8px_30px_rgba(15,47,87,0.1)] transition-all duration-200`}
            >
              <p className="text-[15px] font-medium mb-1 group-hover:text-[#0f2f57] transition-colors">{item.label}</p>
              <p className="text-[13px] text-black/40 leading-relaxed">{item.desc}</p>
              <p className="text-[13px] text-[#0f2f57]/40 mt-3 group-hover:text-[#0f2f57] transition-colors">
                Buka →
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
