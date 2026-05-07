'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getAuthUser, logoutAndClearAllAuthData, type SessionUser } from '@/lib/auth'
import { ProfileContext } from './_context'

export default function ProfilAuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ok = true
    getAuthUser().then((u) => {
      if (!ok) return
      if (!u) { router.replace('/login'); return }
      setUser(u)
      setLoading(false)
    })
    return () => { ok = false }
  }, [router])

  const logout = async () => {
    await logoutAndClearAllAuthData()
    router.replace('/login')
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center">
        <p className="text-[13px] text-[#0f2f57]/40 animate-pulse">Memuat akun...</p>
      </div>
    )
  }

  return (
    <ProfileContext.Provider value={{ user, setUser, logout }}>
      {children}
    </ProfileContext.Provider>
  )
}
