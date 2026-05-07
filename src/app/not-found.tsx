import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-[#0f2f57] text-white grid place-items-center text-2xl font-bold mx-auto mb-6">
          404
        </div>
        <h1 className="text-xl font-semibold text-[#1a1a2e] mb-2">Halaman Tidak Ditemukan</h1>
        <p className="text-[14px] text-black/40 mb-8 leading-relaxed">
          Maaf, halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center h-10 px-6 rounded-xl bg-[#0f2f57] text-white text-[13px] font-medium hover:bg-[#0b2545] shadow-[0_2px_8px_rgba(15,47,87,0.2)] transition-all"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
