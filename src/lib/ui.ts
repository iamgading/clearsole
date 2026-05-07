// Shared UI tokens for the Clearsole brand.
// Use these strings inside `className` to keep visual rhythm consistent across pages.

export const ui = {
  section: 'py-16 lg:py-20',
  sectionMuted: 'py-16 lg:py-20 bg-muted/30',
  sectionDark: 'py-16 lg:py-20 bg-foreground relative overflow-hidden',
  heading: 'text-center mb-8 lg:mb-10',
  buttonGlass:
    'group inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md text-white font-bold text-sm border border-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-white/20 hover:border-white/50 active:scale-95 transition-all',
  buttonPrimary:
    'group inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-primary text-white font-bold text-sm shadow-xl hover:shadow-2xl hover:bg-primary/90 active:scale-95 transition-all',
  buttonOutline:
    'group inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-primary font-bold text-sm border border-border hover:bg-muted/40 active:scale-95 transition-all',
  cardSoft:
    'group bg-white rounded-2xl overflow-hidden border border-border/50 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500',
  inputBase:
    'w-full px-4 py-3 rounded-xl border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all',
} as const

export const WA_NUMBER = '6283184529498'

export const waLink = (message: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
