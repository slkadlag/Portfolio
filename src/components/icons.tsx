import type { SVGProps } from 'react'

// Feather-style stroke icons; inherit color via currentColor.
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Base(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...props} />
  )
}

export const SunIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
)

export const MoonIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </Base>
)

export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Base>
)

export const DownloadIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </Base>
)

export const ArrowDownIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M12 5v14m0 0 6-6m-6 6-6-6" />
  </Base>
)

export const ArrowUpIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M12 19V5m0 0 6 6m-6-6-6 6" />
  </Base>
)

export const ArrowUpRightIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
)

export const MenuIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Base>
)

export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
)

export const MapPinIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </Base>
)

export const SparkIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p} {...stroke}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </Base>
)

// Brand icons (filled).
export const LinkedInIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z" />
  </Base>
)

export const GitHubIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" {...p}>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.57v-2c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .31.2.68.82.57A12 12 0 0 0 12 .5z" />
  </Base>
)
