import { type CSSProperties, type ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  /** Stagger the reveal by this many milliseconds. */
  delay?: number
  className?: string
  style?: CSSProperties
}

/** Wraps children in a scroll-revealed container. */
export function Reveal({ children, delay = 0, className = '', style }: RevealProps) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
    >
      {children}
    </div>
  )
}
