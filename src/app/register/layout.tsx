import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Daftar — Clearsole',
  description: 'Buat akun Clearsole untuk mulai booking layanan cuci sepatu dan kumpulkan poin reward.',
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
