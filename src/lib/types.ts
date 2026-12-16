export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourname' },
  { id: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@yourname' },
  { id: 'x', label: 'X / Twitter', placeholder: 'https://x.com/yourname' },
  { id: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@yourname' },
  { id: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourname' },
  { id: 'github', label: 'GitHub', placeholder: 'https://github.com/yourname' },
  { id: 'behance', label: 'Behance', placeholder: 'https://behance.net/yourname' },
  { id: 'dribbble', label: 'Dribbble', placeholder: 'https://dribbble.com/yourname' },
  { id: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/yourname' },
  { id: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/213000000000' },
  { id: 'telegram', label: 'Telegram', placeholder: 'https://t.me/yourname' },
  { id: 'email', label: 'Email', placeholder: 'you@example.com' },
  { id: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
] as const

export type SocialId = (typeof SOCIALS)[number]['id']
export const THEME_IDS = ['sable', 'nuit', 'menthe', 'grenade', 'brutal', 'aurore', 'papier', 'zellige'] as const
export type ThemeId = (typeof THEME_IDS)[number]

export interface LinkItem {
  id: string
  title: string
  url: string
  emoji: string
  enabled: boolean
}
export interface Social {
  id: string
  kind: SocialId
  url: string
}
export type Avatar = { kind: 'initials'; value: string } | { kind: 'emoji'; value: string } | { kind: 'image'; value: string }

export interface Profile {
  name: string
  bio: string
  location: string
  avatar: Avatar
  theme: ThemeId
  links: LinkItem[]
  socials: Social[]
}

export const uid = () => Math.random().toString(36).slice(2, 10)
export const BIO_MAX = 160
