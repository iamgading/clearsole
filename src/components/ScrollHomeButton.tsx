'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Home } from 'lucide-react'

interface Props {
  label?: string
}

export default function ScrollHomeButton({
  label = 'Kembali ke Beranda',
}: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.2 }}
          className="fixed left-4 sm:left-6 lg:left-8 bottom-24 lg:bottom-6 z-50"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full border border-[#0f2f57]/20 bg-[#0f2f57] shadow-lg text-sm font-bold text-white hover:bg-[#0b2545] hover:translate-y-[-1px] transition-all"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
