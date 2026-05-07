import type { SVGProps } from 'react'

export function SikatIcon({ strokeWidth: _sw, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      stroke="currentColor"
      strokeWidth="30"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Handle top */}
      <path d="M152 100h208c16 0 28 12 28 28v24c0 16-12 28-28 28H152c-16 0-28-12-28-28v-24c0-16 12-28 28-28z" />
      {/* Brush body */}
      <path d="M112 180h288c16 0 28 12 28 28v56c0 16-12 28-28 28H112c-16 0-28-12-28-28v-56c0-16 12-28 28-28z" />
      {/* Bristles */}
      <line x1="132" y1="292" x2="132" y2="400" />
      <line x1="172" y1="292" x2="172" y2="400" />
      <line x1="212" y1="292" x2="212" y2="400" />
      <line x1="252" y1="292" x2="252" y2="400" />
      <line x1="292" y1="292" x2="292" y2="400" />
      <line x1="332" y1="292" x2="332" y2="400" />
      <line x1="372" y1="292" x2="372" y2="400" />
    </svg>
  )
}
