import type { Metadata } from 'next'
import ProfilAuthGate from './_auth-gate'

export const metadata: Metadata = {
  title: 'Dashboard — Clearsole',
  description: 'Kelola akun, pantau order, dan tukar reward di dashboard Clearsole.',
}

export default function ProfilLayout({ children }: { children: React.ReactNode }) {
  return <ProfilAuthGate>{children}</ProfilAuthGate>
}
