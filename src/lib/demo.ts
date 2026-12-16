import { uid, type Profile } from './types'

export function demoProfile(): Profile {
  const link = (title: string, url: string, emoji: string, enabled = true) => ({ id: uid(), title, url, emoji, enabled })
  return {
    name: 'Lina Haddad',
    bio: 'Illustratrice & céramiste à Oran. Je dessine la Méditerranée et je la cuis à 1 250 °C. Commandes ouvertes pour le printemps.',
    location: 'Oran, Algérie',
    avatar: { kind: 'initials', value: 'LH' },
    theme: 'sable',
    links: [
      link('Portfolio — illustrations 2026', 'https://example.com/lina/portfolio', '🎨'),
      link('Boutique céramique', 'https://example.com/lina/shop', '🏺'),
      link('Commandes & collaborations', 'https://example.com/lina/commissions', '✉️'),
      link('Zine n°4 : « Bleu Santa Cruz »', 'https://example.com/lina/zine-4', '📖'),
      link('Atelier découverte — samedi 14h', 'https://example.com/lina/atelier', '🗓️'),
      link('Ancienne boutique (fermée)', 'https://example.com/lina/old-shop', '🔒', false),
    ],
    socials: [
      { id: uid(), kind: 'instagram', url: 'https://instagram.com/example' },
      { id: uid(), kind: 'behance', url: 'https://behance.net/example' },
      { id: uid(), kind: 'tiktok', url: 'https://tiktok.com/@example' },
      { id: uid(), kind: 'email', url: 'mailto:lina@example.com' },
    ],
  }
}

export function blankProfile(): Profile {
  return { name: '', bio: '', location: '', avatar: { kind: 'initials', value: '' }, theme: 'sable', links: [], socials: [] }
}
