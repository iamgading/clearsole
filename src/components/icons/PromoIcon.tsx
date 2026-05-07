import type { SVGProps } from 'react'

export function PromoIcon({ strokeWidth: _sw, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      stroke="currentColor"
      strokeWidth="28"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Back ticket (tilted) */}
      <rect x="60" y="100" width="320" height="200" rx="24" transform="rotate(-12 220 200)" />
      {/* Front ticket */}
      <rect x="120" y="170" width="330" height="200" rx="24" />
      {/* Notches */}
      <path d="M200 170c0 16-12 28-28 28s-28-12-28-28" />
      <path d="M200 370c0-16-12-28-28-28s-28 12-28 28" />
      {/* Dashed line */}
      <line x1="210" y1="200" x2="210" y2="240" strokeDasharray="12 12" />
      <line x1="210" y1="300" x2="210" y2="340" strokeDasharray="12 12" />
      {/* Percent symbol */}
      <circle cx="310" cy="240" r="18" />
      <circle cx="390" cy="310" r="18" />
      <line x1="300" y1="320" x2="400" y2="230" />
    </svg>
  )
}
