'use client'

import Link from 'next/link'
import { useProfile } from '../_context'
import { formatCurrency } from '@/lib/format'

const orders = [
  { id: 'CS-2605A', service: 'Deep Clean', pairs: 1, status: 'Dikerjakan', date: '26 Mei 2026', cost: 39900 },
  { id: 'CS-2405B', service: 'Whitening Canvas', pairs: 2, status: 'Selesai', date: '24 Mei 2026', cost: 90000 },
  { id: 'CS-2005C', service: 'Repaint Sneakers', pairs: 1, status: 'Antrian', date: '20 Mei 2026', cost: 120000 },
  { id: 'CS-1205D', service: 'Basic Clean', pairs: 1, status: 'Selesai', date: '12 Mei 2026', cost: 25000 },
  { id: 'CS-0505E', service: 'Unyellowing Sole', pairs: 1, status: 'Selesai', date: '5 Mei 2026', cost: 50000 },
]

const dot: Record<string, string> = {
  Selesai: 'bg-emerald-400',
  Dikerjakan: 'bg-blue-400',
  Antrian: 'bg-amber-400',
}

export default function OrderPage() {
  const { logout } = useProfile()
  const totalSpent = orders.reduce((s, o) => s + o.cost, 0)

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1a1a2e]">
      {/* blue-tinted header */}
      <div className="bg-gradient-to-br from-[#1a3a6b] to-[#2b5ea7] text-white">
        <header className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link href="/profil" className="text-[13px] text-white/50 hover:text-white transition-colors">
            ← Dashboard
          </Link>
          <button onClick={logout} className="text-[13px] text-white/50 hover:text-white transition-colors">
            Keluar
          </button>
        </header>
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-10 pt-2">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold mb-1">Order Saya</h1>
              <p className="text-[13px] text-white/40">{orders.length} order · Total {formatCurrency(totalSpent)}</p>
            </div>
            <Link
              href="/layanan"
              className="hidden sm:inline-flex items-center h-9 px-4 rounded-xl bg-white/15 backdrop-blur text-white text-[13px] font-medium hover:bg-white/25 transition-colors"
            >
              Booking baru
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-24 -mt-4">
        {/* order list */}
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] divide-y divide-black/[0.04]">
          {orders.map((o) => (
            <div key={o.id} className="px-6 py-5 hover:bg-[#f8fafc] transition-colors">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium">{o.service}</p>
                  <p className="text-[12px] text-black/35 mt-0.5">{o.id} · {o.pairs} pasang · {o.date}</p>
                </div>
                <p className="text-[14px] font-medium whitespace-nowrap">{formatCurrency(o.cost)}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${dot[o.status] || 'bg-gray-300'}`} />
                <span className="text-[12px] text-black/45">{o.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* mobile booking CTA */}
        <div className="mt-6 sm:hidden">
          <Link
            href="/layanan"
            className="block text-center h-10 leading-10 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
          >
            Booking layanan baru
          </Link>
        </div>

        <Link
          href="/profil"
          className="block text-center text-[13px] text-black/30 hover:text-black/50 mt-6 transition-colors"
        >
          ← Kembali ke dashboard
        </Link>
      </main>
    </div>
  )
}
