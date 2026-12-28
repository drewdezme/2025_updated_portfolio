import type { CSSProperties } from 'react'

export function Pic({ src, className, style }: { src: string; className: string; style?: CSSProperties }) {
  return <img src={`/img/${src}.webp`} alt="" draggable={false} style={style} className={`pointer-events-none absolute max-w-none select-none ${className}`} />
}
