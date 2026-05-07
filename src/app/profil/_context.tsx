'use client'

import { createContext, useContext } from 'react'
import type { SessionUser } from '@/lib/auth'

type ProfileContextValue = {
  user: SessionUser
  setUser: (u: SessionUser) => void
  logout: () => Promise<void>
}

export const ProfileContext = createContext<ProfileContextValue | null>(null)

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used inside profil layout')
  return ctx
}
