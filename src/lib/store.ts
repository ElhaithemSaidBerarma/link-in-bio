import { useEffect, useState } from 'react'
import { demoProfile } from './demo'
import { THEME_IDS, type Profile } from './types'

const KEY = 'link-in-bio:profile:v1'

function isProfile(v: unknown): v is Profile {
  if (!v || typeof v !== 'object') return false
  const p = v as Record<string, unknown>
  return (
    typeof p.name === 'string' &&
    typeof p.bio === 'string' &&
    typeof p.location === 'string' &&
    !!p.avatar &&
    typeof p.avatar === 'object' &&
    THEME_IDS.includes(p.theme as Profile['theme']) &&
    Array.isArray(p.links) &&
    Array.isArray(p.socials)
  )
}

function load(): { profile: Profile; recovered: boolean } {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw == null) return { profile: demoProfile(), recovered: false }
    const parsed: unknown = JSON.parse(raw)
    if (isProfile(parsed)) return { profile: parsed, recovered: false }
  } catch {
    /* fall through */
  }
  return { profile: demoProfile(), recovered: true }
}

export function useProfile() {
  const [{ profile: initial, recovered }] = useState(load)
  const [profile, setProfile] = useState<Profile>(initial)
  const [saveFailed, setSaveFailed] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(profile))
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }, [profile])
  return { profile, setProfile, saveFailed, recovered }
}
