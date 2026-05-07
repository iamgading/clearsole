'use client'

import { usePathname } from 'next/navigation'
import ScrollHomeButton from '@/components/ScrollHomeButton'

export default function GlobalBackHomeButton() {
  const pathname = usePathname()

  if (!pathname || pathname === '/') {
    return null
  }

  return <ScrollHomeButton />
}
