import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import { SOCIALS, THEME_IDS, uid, type Avatar, type Profile, type SocialId } from './types'
import { safeImage, safeUrl } from './url'

/**
 * Compact positional packing so the share link stays short:
 * [1, name, bio, location, avatarKind, avatarValue, themeIndex, [[title,url,emoji]...], [[socialIndex,url]...]]
 * Only enabled links with valid URLs are published.
 */
type Packed = [1, string, string, string, number, string, number, [string, string, string][], [number, string][]]
const AVATAR_KINDS: Avatar['kind'][] = ['initials', 'emoji', 'image']

export function pack(p: Profile): Packed {
  return [
    1,
    p.name.trim(),
    p.bio.trim(),
    p.location.trim(),
    AVATAR_KINDS.indexOf(p.avatar.kind),
    p.avatar.value,
    THEME_IDS.indexOf(p.theme),
    p.links.filter((l) => l.enabled && safeUrl(l.url)).map((l) => [l.title.trim(), safeUrl(l.url) as string, l.emoji]),
    p.socials
      .filter((s) => safeUrl(s.url, s.kind))
      .map((s) => [SOCIALS.findIndex((x) => x.id === s.kind), safeUrl(s.url, s.kind) as string]),
  ]
}

export function encodeProfile(p: Profile): string {
  return compressToEncodedURIComponent(JSON.stringify(pack(p)))
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '')

/** Decodes and *re-validates* everything — the hash is untrusted input. */
export function decodeProfile(data: string): Profile | null {
  try {
    const json = decompressFromEncodedURIComponent(data)
    if (!json) return null
    const a: unknown = JSON.parse(json)
    if (!Array.isArray(a) || a[0] !== 1 || a.length < 9) return null
    const kind = AVATAR_KINDS[Number(a[4])] ?? 'initials'
    let avatar: Avatar = { kind: 'initials', value: str(a[5], 3) }
    if (kind === 'emoji') avatar = { kind, value: str(a[5], 16) }
    if (kind === 'image') {
      const img = safeImage(str(a[5], 60000))
      avatar = img ? { kind, value: img } : { kind: 'initials', value: str(a[1], 1) }
    }
    const links = (Array.isArray(a[7]) ? a[7] : []).slice(0, 50).flatMap((l: unknown) => {
      if (!Array.isArray(l)) return []
      const url = safeUrl(str(l[1], 2000))
      return url ? [{ id: uid(), title: str(l[0], 120), url, emoji: str(l[2], 16), enabled: true }] : []
    })
    const socials = (Array.isArray(a[8]) ? a[8] : []).slice(0, 20).flatMap((s: unknown) => {
      if (!Array.isArray(s)) return []
      const def = SOCIALS[Number(s[0])]
      const url = def ? safeUrl(str(s[1], 2000), def.id as SocialId) : null
      return def && url ? [{ id: uid(), kind: def.id as SocialId, url }] : []
    })
    return {
      name: str(a[1], 80),
      bio: str(a[2], 300),
      location: str(a[3], 80),
      avatar,
      theme: THEME_IDS[Number(a[6])] ?? 'sable',
      links,
      socials,
    }
  } catch {
    return null
  }
}

export function shareUrl(p: Profile) {
  return `${location.origin}${location.pathname}#/p/${encodeProfile(p)}`
}
