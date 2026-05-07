import type { User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from './supabase'

export type SessionUser = {
  name: string
  email: string
  phone: string
  address: string
  memberNumber: string
  memberSince: string
  points: number
  avatar: string
}

const AUTH_CHANGE_EVENT = 'cs-auth-changed'

const notifyAuthChanged = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT))
  }
}

const getAvatar = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'CS'

const getMemberNumber = (id: string) => `CS-${id.slice(0, 8).toUpperCase()}`

const mapUserToSession = (user: User): SessionUser => {
  const meta = user.user_metadata ?? {}
  const name = String(meta.name || user.email?.split('@')[0] || 'Solemate')

  return {
    name,
    email: user.email ?? '',
    phone: String(meta.phone || 'Belum diisi'),
    address: String(meta.address || 'Belum diisi'),
    memberNumber: String(meta.member_number || getMemberNumber(user.id)),
    memberSince: user.created_at
      ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date(user.created_at))
      : 'Hari ini',
    points: Number(meta.points || 0),
    avatar: getAvatar(name),
  }
}

export const getAuthUser = async (): Promise<SessionUser | null> => {
  if (!supabase) return null
  const { data } = await supabase.auth.getUser()
  return data.user ? mapUserToSession(data.user) : null
}

export const isLoggedIn = async () => Boolean(await getAuthUser())

export const loginWithCredentials = async (email: string, password: string) => {
  if (!supabase) {
    return {
      user: null,
      error: 'Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.',
    }
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  })

  notifyAuthChanged()

  return {
    user: data.user ? mapUserToSession(data.user) : null,
    error: error?.message ?? null,
  }
}

export const registerWithCredentials = async (account: {
  name: string
  email: string
  phone: string
  address: string
  password: string
}) => {
  if (!supabase) {
    return {
      user: null,
      error: 'Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.',
    }
  }

  const { data, error } = await supabase.auth.signUp({
    email: account.email.trim().toLowerCase(),
    password: account.password,
    options: {
      data: {
        name: account.name.trim(),
        phone: account.phone.trim(),
        address: account.address.trim() || 'Belum diisi',
        points: 0,
      },
    },
  })

  notifyAuthChanged()

  return {
    user: data.user ? mapUserToSession(data.user) : null,
    error: error?.message ?? null,
  }
}

export const updateCurrentUserProfile = async (updates: {
  name: string
  phone: string
  address: string
}) => {
  if (!supabase) return { user: null, error: 'Supabase belum dikonfigurasi.' }

  const { data, error } = await supabase.auth.updateUser({
    data: {
      name: updates.name.trim(),
      phone: updates.phone.trim(),
      address: updates.address.trim() || 'Belum diisi',
    },
  })

  notifyAuthChanged()

  return {
    user: data.user ? mapUserToSession(data.user) : null,
    error: error?.message ?? null,
  }
}

export const logoutAndClearAllAuthData = async () => {
  if (!supabase) return
  await supabase.auth.signOut()
  notifyAuthChanged()
}

export const AUTH_EVENTS = {
  CHANGE: AUTH_CHANGE_EVENT,
}

export { isSupabaseConfigured }
