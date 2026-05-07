'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { waLink } from '@/lib/ui'

interface Props {
  message?: string
}

export default function WhatsAppFloating({
  message = 'Halo Clearsole, saya mau booking layanan',
}: Props) {
  const [open, setOpen] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (popupRef.current?.contains(target)) return
      if (triggerRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  return (
    <div className="fixed right-4 sm:right-6 lg:right-6 xl:right-8 bottom-24 lg:bottom-6 z-50 inline-flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute right-0 bottom-full mb-3 w-[300px] sm:w-[340px] lg:right-full lg:bottom-0 lg:mb-0 lg:mr-3 rounded-3xl border border-border bg-white p-5 shadow-lg"
            ref={popupRef}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary/70 mb-2">Admin Clearsole</p>
            <p className="text-sm text-foreground leading-relaxed mb-4">
              Ada pertanyaan layanan atau mau booking cepat? Tim kami siap bantu lewat WhatsApp.
            </p>
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center px-4 py-3 bg-primary text-white text-sm font-bold border border-primary rounded-full transition-transform hover:scale-[0.99] active:scale-[0.97]"
            >
              <WhatsAppIcon className="w-4 h-4 mr-2 text-[#25D366]" />
              Booking via WhatsApp
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={triggerRef}
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 0.99 }}
        whileTap={{ scale: 0.96 }}
        className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full border border-border bg-white shadow-lg transition-transform"
        aria-label="Buka chat WhatsApp"
      >
        <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
        </span>
        <span className="text-sm font-bold text-primary hidden sm:inline">Chat WhatsApp</span>
      </motion.button>
    </div>
  )
}
