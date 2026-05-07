import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login — Clearsole',
  description: 'Masuk ke akun Clearsole untuk melihat status order, poin reward, dan pengaturan akun.',
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
