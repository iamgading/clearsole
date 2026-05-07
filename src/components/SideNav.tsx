'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Package, 
  Wrench, 
  Gift, 
  FileText, 
  MessageCircle,
  Home,
  PlusCircle,
  Bell,
  Search,
  ChevronLeft,
  Settings
} from 'lucide-react'

export default function SideNav() {
  const [activeItem, setActiveItem] = useState('Home')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const sideMenuItems = [
    { icon: User, label: 'Login', color: 'text-blue-600' },
    { icon: Package, label: 'Produk', color: 'text-blue-600' },
    { icon: Wrench, label: 'Layanan', color: 'text-blue-600' },
    { icon: Gift, label: 'Promo', color: 'text-blue-600' },
    { icon: FileText, label: 'Form', color: 'text-blue-600' },
    { icon: MessageCircle, label: 'Chat', color: 'text-blue-600' }
  ]

  const bottomMenuItems = [
    { icon: Home, label: 'Home' },
    { icon: Search, label: 'Cari' },
    { icon: PlusCircle, label: 'Booking', isCenter: true },
    { icon: Bell, label: 'Notif' },
    { icon: User, label: 'Akun' }
  ]

  if (!mounted) return null

  return (
    <>
      {/* Desktop side navigation (BCA-inspired Right Sidebar) */}
      <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col space-y-4">
        {sideMenuItems.map((item, index) => (
          <motion.button
            key={index}
            whileHover={{ x: -10, scale: 1.1 }}
            className="group flex items-center justify-end"
          >
            <div className="flex items-center">
              <span className="opacity-0 group-hover:opacity-100 mr-3 px-3 py-1.5 rounded-lg bg-white/80 backdrop-blur-md border border-border text-[10px] font-bold uppercase tracking-widest text-primary shadow-sm transition-all duration-300">
                {item.label}
              </span>
              <div className="w-14 h-14 bg-white/90 backdrop-blur-md border border-border rounded-2xl flex items-center justify-center text-primary shadow-premium group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <item.icon className="w-6 h-6" />
              </div>
            </div>
          </motion.button>
        ))}
      </aside>

      {/* Mobile bottom navigation (BCA-inspired Bottom Bar) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden px-4 pb-4">
        <div className="bg-white/90 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl flex items-end justify-between px-6 py-3 relative overflow-hidden">
          {/* Active Accent background */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
          
          {bottomMenuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveItem(item.label)}
              className={`flex flex-col items-center justify-center transition-all duration-300 relative z-10 ${
                item.isCenter ? 'mb-4 translate-y-[-10px]' : ''
              }`}
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                activeItem === item.label && !item.isCenter ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
              } ${item.isCenter ? 'bg-primary text-white p-4 rounded-2xl shadow-lg shadow-primary/30 scale-125 hover:rotate-12 active:scale-100' : ''}`}>
                <item.icon className={item.isCenter ? 'w-6 h-6' : 'w-5 h-5'} />
              </div>
              {!item.isCenter && (
                <span className={`text-[10px] font-bold mt-1 tracking-tight transition-colors ${
                  activeItem === item.label ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {item.label}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile context - Floating badge for notifications/alerts */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed top-24 right-6 lg:hidden z-40 w-12 h-12 glass rounded-2xl flex items-center justify-center text-primary shadow-xl"
      >
        <Bell className="w-5 h-5" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
      </motion.div>
    </>
  )
}
