import { useId } from 'react'

export function AnimatedLogo() {
  const stroke = useId()

  return (
    <svg className="intro-monogram" viewBox="0 0 160 112" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={stroke} x1="24" y1="56" x2="140" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="intro-reflection-stop intro-reflection-blue" />
          <stop offset=".32" className="intro-reflection-stop intro-reflection-silver" />
          <stop offset=".54" className="intro-reflection-stop" />
          <stop offset="1" className="intro-reflection-stop intro-reflection-red" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={'url(#' + stroke + ')'} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="intro-stroke intro-stroke-b" pathLength="1"
          d="M25 91V21h25c13 0 21 7 21 17s-8 17-21 17H25h25c14 0 23 7 23 18s-9 18-23 18H25" />
        <path className="intro-stroke intro-stroke-a" pathLength="1" d="m84 91 26-70h4l26 70" />
        <path className="intro-stroke intro-stroke-bar" pathLength="1" d="M94 65h36" />
      </g>
    </svg>
  )
}
