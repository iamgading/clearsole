'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Clearsole Error]', error)
  }, [error])

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-red-500 text-white grid place-items-center text-xl font-bold mx-auto mb-6">
          !
        </div>
        <h1 className="text-xl font-semibold text-[#1a1a2e] mb-2">Terjadi Kesalahan</h1>
        <p className="text-[14px] text-black/40 mb-8 leading-relaxed">
          Maaf, terjadi gangguan saat memuat halaman. Coba muat ulang atau kembali ke beranda.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center h-10 px-6 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
          >
            Coba lagi
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center h-10 px-6 rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] text-[13px] font-medium text-black/50 hover:text-black/70 transition-colors"
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  )
}
