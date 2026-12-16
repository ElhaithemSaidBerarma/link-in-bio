import type { CSSProperties } from 'react'
import type { ThemeId } from './types'

export interface Theme {
  id: ThemeId
  name: string
  bg: string
  text: string
  muted: string
  font: string
  nameFont: string
  nameWeight: number
  button: CSSProperties
  buttonHover: { y?: number; scale?: number; boxShadow?: string }
  avatarBg: string
  avatarText: string
  ring: string
  chip: CSSProperties
  swatch: [string, string]
}

const BRICO = '"Bricolage Grotesque", system-ui, sans-serif'
const SERIF = '"DM Serif Display", Georgia, serif'
const MONO = '"Space Mono", ui-monospace, monospace'
const STAR = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56"><path d="M28 14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="none" stroke="#F5EDE0" stroke-opacity=".12" stroke-width="1.5"/></svg>',
)

export const THEMES: Record<ThemeId, Theme> = {
  sable: {
    id: 'sable', name: 'Sable', bg: '#F3EDE3', text: '#2A211B', muted: '#6E6157', font: BRICO, nameFont: BRICO, nameWeight: 700,
    button: { background: '#FFFFFF', color: '#2A211B', borderRadius: 16, boxShadow: '0 1px 0 rgba(42,33,27,.08), 0 6px 18px -10px rgba(42,33,27,.35)' },
    buttonHover: { y: -2 }, avatarBg: '#C8553D', avatarText: '#FFF7F0', ring: '#FFFFFF',
    chip: { background: '#FFFFFF', color: '#2A211B' }, swatch: ['#F3EDE3', '#C8553D'],
  },
  nuit: {
    id: 'nuit', name: 'Nuit', bg: 'radial-gradient(120% 80% at 50% 0%, #1E293B 0%, #0B1120 70%)', text: '#E2E8F0', muted: '#94A3B8', font: BRICO, nameFont: BRICO, nameWeight: 700,
    button: { background: 'rgba(255,255,255,.06)', color: '#E2E8F0', borderRadius: 14, border: '1px solid rgba(255,255,255,.14)' },
    buttonHover: { y: -2, boxShadow: '0 0 0 1px rgba(125,211,252,.6), 0 10px 30px -12px rgba(56,189,248,.5)' }, avatarBg: '#38BDF8', avatarText: '#0B1120', ring: 'rgba(255,255,255,.15)',
    chip: { background: 'rgba(255,255,255,.08)', color: '#E2E8F0' }, swatch: ['#0B1120', '#38BDF8'],
  },
  menthe: {
    id: 'menthe', name: 'Menthe', bg: '#DDF3E8', text: '#0E3B2E', muted: '#3F6B5C', font: BRICO, nameFont: BRICO, nameWeight: 800,
    button: { background: '#0E3B2E', color: '#E9FBF2', borderRadius: 999 },
    buttonHover: { scale: 1.02 }, avatarBg: '#0E3B2E', avatarText: '#DDF3E8', ring: '#FFFFFF',
    chip: { background: '#0E3B2E', color: '#DDF3E8' }, swatch: ['#DDF3E8', '#0E3B2E'],
  },
  grenade: {
    id: 'grenade', name: 'Grenade', bg: 'linear-gradient(165deg, #7F1D1D 0%, #9F1239 55%, #BE123C 100%)', text: '#FFF1F2', muted: '#FECDD3', font: BRICO, nameFont: SERIF, nameWeight: 400,
    button: { background: '#FFF1F2', color: '#7F1D1D', borderRadius: 12 },
    buttonHover: { y: -2, boxShadow: '0 12px 30px -12px rgba(0,0,0,.5)' }, avatarBg: '#FFF1F2', avatarText: '#9F1239', ring: 'rgba(255,241,242,.35)',
    chip: { background: 'rgba(255,241,242,.14)', color: '#FFF1F2' }, swatch: ['#9F1239', '#FFF1F2'],
  },
  brutal: {
    id: 'brutal', name: 'Brutal', bg: '#FDE047', text: '#111111', muted: '#3F3F00', font: MONO, nameFont: MONO, nameWeight: 700,
    button: { background: '#FFFFFF', color: '#111111', borderRadius: 0, border: '3px solid #111111', boxShadow: '5px 5px 0 #111111' },
    buttonHover: { y: -2, boxShadow: '7px 7px 0 #111111' }, avatarBg: '#111111', avatarText: '#FDE047', ring: '#111111',
    chip: { background: '#FFFFFF', color: '#111111', border: '2px solid #111111' }, swatch: ['#FDE047', '#111111'],
  },
  aurore: {
    id: 'aurore', name: 'Aurore', bg: 'linear-gradient(140deg, #3730A3 0%, #9D174D 55%, #B45309 100%)', text: '#FFFFFF', muted: '#F5F3FF', font: BRICO, nameFont: BRICO, nameWeight: 800,
    button: { background: 'rgba(255,255,255,.16)', color: '#FFFFFF', borderRadius: 18, border: '1px solid rgba(255,255,255,.28)', backdropFilter: 'blur(8px)' },
    buttonHover: { y: -2, scale: 1.01 }, avatarBg: '#FFFFFF', avatarText: '#9D174D', ring: 'rgba(255,255,255,.4)',
    chip: { background: 'rgba(255,255,255,.18)', color: '#FFFFFF' }, swatch: ['#3730A3', '#B45309'],
  },
  papier: {
    id: 'papier', name: 'Papier', bg: '#FBFAF7', text: '#1C1917', muted: '#57534E', font: BRICO, nameFont: SERIF, nameWeight: 400,
    button: { background: 'transparent', color: '#1C1917', borderRadius: 4, border: '1px solid #1C1917' },
    buttonHover: { y: -1, boxShadow: '0 1px 0 #1C1917' }, avatarBg: '#1C1917', avatarText: '#FBFAF7', ring: '#E7E5E4',
    chip: { background: 'transparent', color: '#1C1917', border: '1px solid #D6D3D1' }, swatch: ['#FBFAF7', '#1C1917'],
  },
  zellige: {
    id: 'zellige', name: 'Zellige', bg: `url("data:image/svg+xml,${STAR}") , #0F4C4A`, text: '#F5EDE0', muted: '#BFD8D4', font: BRICO, nameFont: SERIF, nameWeight: 400,
    button: { background: '#F5EDE0', color: '#0F4C4A', borderRadius: 14 },
    buttonHover: { y: -2, boxShadow: '0 10px 28px -12px rgba(0,0,0,.55)' }, avatarBg: '#D9A441', avatarText: '#0F4C4A', ring: 'rgba(245,237,224,.3)',
    chip: { background: 'rgba(245,237,224,.12)', color: '#F5EDE0' }, swatch: ['#0F4C4A', '#D9A441'],
  },
}
