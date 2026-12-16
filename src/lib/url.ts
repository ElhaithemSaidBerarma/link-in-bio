import type { SocialId } from './types'

/**
 * Normalises what a user typed into a safe, absolute URL — or null.
 * Only http(s), mailto: and tel: are allowed: shared profiles come from the URL hash,
 * which anyone can craft, so `javascript:` and friends must never reach an href.
 */
export function safeUrl(raw: string, kind?: SocialId): string | null {
  const v = raw.trim()
  if (!v) return null
  if (kind === 'email' || (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(v) && !/^https?:/i.test(v))) {
    const addr = v.replace(/^mailto:/i, '')
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) ? `mailto:${addr}` : null
  }
  if (/^tel:\+?[\d\s().-]{5,}$/i.test(v)) return v.replace(/\s+/g, '')
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`
  try {
    const u = new URL(withScheme)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null
    if (!u.hostname.includes('.') && u.hostname !== 'localhost') return null
    return u.href
  } catch {
    return null
  }
}

/** Only small raster data URLs are accepted as avatars. */
export function safeImage(v: string): string | null {
  return /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(v) && v.length < 60000 ? v : null
}

export function prettyUrl(href: string) {
  return href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
