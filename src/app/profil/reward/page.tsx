'use client'

import Link from 'next/link'
import { useProfile } from '../_context'
import { formatNumber } from '@/lib/format'

const history = [
  { desc: 'Deep Clean 1 pasang', date: '26 Mei 2026', pts: 40 },
  { desc: 'Whitening Canvas 2 pasang', date: '24 Mei 2026', pts: 90 },
  { desc: 'Tukar Voucher Diskon 15%', date: '18 Mei 2026', pts: -50 },
  { desc: 'Repaint Sneakers 1 pasang', date: '10 Mei 2026', pts: 120 },
  { desc: 'Basic Clean 1 pasang', date: '5 Mei 2026', pts: 25 },
  { desc: 'Tukar Gratis Unyellowing', date: '1 Mei 2026', pts: -100 },
]

export default function RewardPage() {
  const { user, logout } = useProfile()
  const earned = history.filter((h) => h.pts > 0).reduce((s, h) => s + h.pts, 0)
  const redeemed = Math.abs(history.filter((h) => h.pts < 0).reduce((s, h) => s + h.pts, 0))

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1a1a2e]">
      {/* emerald-tinted header */}
      <div className="bg-gradient-to-br from-[#0f2f57] to-[#14533c] text-white">
        <header className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link href="/profil" className="text-[13px] text-white/50 hover:text-white transition-colors">
            ← Dashboard
          </Link>
          <button onClick={logout} className="text-[13px] text-white/50 hover:text-white transition-colors">
            Keluar
          </button>
        </header>
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-10 pt-2">
          <h1 className="text-xl font-semibold mb-1">My Reward</h1>
          <p className="text-[13px] text-white/40">Poin dan riwayat reward kamu</p>
        </div>
      </div>

      <main className="max-w-2xl lg:max-w-5xl mx-auto px-5 sm:px-8 pb-24 -mt-4">
        {/* stats */}
        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] px-6 py-5 border-l-[3px] border-l-[#0f2f57]">
            <p className="text-[11px] text-black/30 mb-1">Poin aktif</p>
            <p className="text-2xl font-semibold">{formatNumber(user.points)}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] px-6 py-5 border-l-[3px] border-l-emerald-400">
            <p className="text-[11px] text-black/30 mb-1">Total didapat</p>
            <p className="text-2xl font-semibold text-emerald-600">+{formatNumber(earned)}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] px-6 py-5 border-l-[3px] border-l-red-300">
            <p className="text-[11px] text-black/30 mb-1">Total ditukar</p>
            <p className="text-2xl font-semibold text-red-400">-{formatNumber(redeemed)}</p>
          </div>
        </div>

        {/* how it works */}
        <div className="bg-[#f8faf8] rounded-2xl border border-emerald-100 px-6 py-5 mb-8">
          <p className="text-[14px] font-medium mb-2">Cara kerja poin</p>
          <ul className="space-y-1.5 text-[13px] text-black/50 leading-relaxed">
            <li>Setiap belanja Rp 1.000 kamu mendapatkan 1 poin.</li>
            <li>Poin bisa ditukar dengan voucher diskon atau layanan gratis.</li>
            <li>Poin berlaku selama 12 bulan sejak tanggal perolehan.</li>
          </ul>
        </div>

        {/* history */}
        <p className="text-[14px] font-medium mb-4">Riwayat poin</p>
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,47,87,0.08)] divide-y divide-black/[0.04]">
          {history.map((h, i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#f8fafc] transition-colors">
              <div className="min-w-0">
                <p className="text-[14px] truncate">{h.desc}</p>
                <p className="text-[12px] text-black/30 mt-0.5">{h.date}</p>
              </div>
              <span className={`text-[14px] font-medium tabular-nums whitespace-nowrap ${h.pts > 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                {h.pts > 0 ? '+' : ''}{h.pts} poin
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/reward"
            className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
          >
            Lihat katalog reward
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
