import type { SVGProps } from 'react'

export function RewardIcon({ strokeWidth: _sw, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Crown body */}
      <path
        d="M72 380h368c12 0 20-10 18-22L420 210l-72 60-80-110c-6-8-18-8-24 0l-80 110-72-60-38 148c-2 12 6 22 18 22z"
        fill="none"
        stroke="currentColor"
        strokeWidth="36"
        strokeLinejoin="round"
      />
      {/* Top jewels */}
      <circle cx="256" cy="120" r="24" />
      <circle cx="92" cy="200" r="24" />
      <circle cx="420" cy="200" r="24" />
    </svg>
  )
}
