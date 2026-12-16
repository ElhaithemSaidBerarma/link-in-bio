import type { ReactNode } from 'react'
import type { SocialId } from '../lib/types'

/**
 * Generic glyphs for each platform — deliberately *not* the platforms' trademarked logos.
 * The platform name is always given as the accessible label.
 */
export const SOCIAL_GLYPH: Record<SocialId, ReactNode> = {
  instagram: (
    <>
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  tiktok: <path d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5H9V5l10-2v12.5a2.5 2.5 0 1 1-2.5-2.5H19M9 9l10-2" />,
  x: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.4 6.8" />
    </>
  ),
  youtube: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10 8.8v6.4l5.2-3.2z" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 12.5h17" />
    </>
  ),
  github: <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 5l-3 14" />,
  behance: (
    <>
      <rect x="3.5" y="4.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="4.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="14.5" width="7" height="5" rx="1.5" />
      <rect x="13.5" y="14.5" width="7" height="5" rx="1.5" />
    </>
  ),
  dribbble: <path d="M4 20l3.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10zM13.5 7l3 3" />,
  facebook: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 6a3 3 0 0 1 0 6M17.5 14.5A5 5 0 0 1 20.5 19" />
    </>
  ),
  whatsapp: <path d="M4 20l1.3-3.9A8 8 0 1 1 8.2 19zM9 9.5c.3 2.6 2.4 4.9 5.5 5.5l1-1.5-2-1-1 .8c-1-.5-1.9-1.3-2.3-2.3l.8-1-1-2z" />,
  telegram: <path d="M21 4L3 11l6.5 2.5M21 4l-3 16-8.5-6.5M21 4L9.5 13.5V19l3-3" />,
  email: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  website: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" />
    </>
  ),
}

export function Glyph({ kind, className = 'h-5 w-5' }: { kind: SocialId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {SOCIAL_GLYPH[kind]}
    </svg>
  )
}
