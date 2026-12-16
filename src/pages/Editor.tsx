import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Reorder, useDragControls } from 'framer-motion'
import { Glyph } from '../components/icons'
import { AvatarView, ProfileView } from '../components/ProfileView'
import { PublishDialog } from '../components/PublishDialog'
import { Button, Confirm, Field, I, IconButton, Input, Select, Svg, Textarea, useToast } from '../components/ui'
import { blankProfile, demoProfile } from '../lib/demo'
import { fileToAvatar } from '../lib/image'
import { useProfile } from '../lib/store'
import { THEMES } from '../lib/themes'
import { BIO_MAX, SOCIALS, THEME_IDS, uid, type LinkItem, type Profile, type Social, type SocialId } from '../lib/types'
import { safeUrl } from '../lib/url'
import { saveJSON } from '../storage'

const EMOJIS = ['🙂', '😎', '🎨', '📷', '🎧', '☕', '🌿', '🔥', '✨', '🧿', '🌙', '🐪', '🍊', '🏺', '💻', '🎤']

export function Mark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="12" fill="#C8553D" />
      <path d="M11 13h18M11 20h18M11 27h18" stroke="#FFF7F0" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M16 9v22M24 9v22" stroke="#2A211B" strokeOpacity=".35" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

function Card({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="rounded-3xl bg-surface p-4 ring-1 ring-line sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-semibold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-ink/20'}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-[margin] ${checked ? 'ms-[18px]' : 'ms-0.5'}`} />
    </button>
  )
}

function LinkRow({ link, index, count, onChange, onRemove, onMove }: { link: LinkItem; index: number; count: number; onChange: (p: Partial<LinkItem>) => void; onRemove: () => void; onMove: (dir: -1 | 1) => void }) {
  const controls = useDragControls()
  const [touched, setTouched] = useState(false)
  const invalid = link.url.trim() !== '' && !safeUrl(link.url)
  const n = index + 1
  return (
    <Reorder.Item value={link} dragListener={false} dragControls={controls} className="relative list-none" whileDrag={{ scale: 1.02, boxShadow: '0 18px 40px -18px rgba(0,0,0,.35)', zIndex: 5 }}>
      <div className={`flex gap-2 rounded-2xl bg-raised p-2.5 ring-1 ring-line ${link.enabled ? '' : 'opacity-60'}`}>
        <button
          type="button"
          aria-label={`Drag to reorder link ${n}`}
          onPointerDown={(e) => controls.start(e)}
          className="grid w-7 shrink-0 cursor-grab touch-none place-items-center rounded-lg text-muted hover:bg-ink/5 active:cursor-grabbing"
          tabIndex={-1}
        >
          <Svg>{I.grip}</Svg>
        </button>
        <div className="grid min-w-0 flex-1 gap-2">
          <div className="flex gap-2">
            <label className="w-14 shrink-0">
              <span className="sr-only">Emoji for link {n}</span>
              <Input value={link.emoji} maxLength={4} onChange={(e) => onChange({ emoji: e.target.value })} placeholder="✦" className="text-center" />
            </label>
            <label className="min-w-0 flex-1">
              <span className="sr-only">Title of link {n}</span>
              <Input value={link.title} onChange={(e) => onChange({ title: e.target.value })} placeholder="Title" maxLength={120} />
            </label>
          </div>
          <label>
            <span className="sr-only">URL of link {n}</span>
            <Input
              value={link.url}
              onChange={(e) => onChange({ url: e.target.value })}
              onBlur={() => setTouched(true)}
              placeholder="https://"
              inputMode="url"
              aria-invalid={invalid && touched}
              className={`font-mono text-xs ${invalid && touched ? 'border-red-500' : ''}`}
            />
          </label>
          {invalid && touched && <p className="text-xs text-red-700 dark:text-red-300">This doesn’t look like a web address, email or phone link.</p>}
        </div>
        <div className="flex shrink-0 flex-col items-center justify-between gap-1">
          <Switch checked={link.enabled} onChange={(enabled) => onChange({ enabled })} label={`${link.enabled ? 'Hide' : 'Show'} link ${n}`} />
          <div className="flex flex-col">
            <IconButton label={`Move link ${n} up`} icon={I.up} onClick={() => onMove(-1)} disabled={index === 0} className="h-7 w-7" />
            <IconButton label={`Move link ${n} down`} icon={I.down} onClick={() => onMove(1)} disabled={index === count - 1} className="h-7 w-7" />
          </div>
          <IconButton label={`Delete link ${n}`} icon={I.trash} onClick={onRemove} className="h-7 w-7 hover:text-red-700" />
        </div>
      </div>
    </Reorder.Item>
  )
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[48px] bg-[#111] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,.45)] ring-1 ring-black/40">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[38px] bg-white">
        <div className="absolute top-2 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-[#111]" aria-hidden />
        <div className="h-full overflow-y-auto overscroll-contain [scrollbar-width:none]" inert>
          {children}
        </div>
      </div>
    </div>
  )
}

export function Editor() {
  const { profile, setProfile, saveFailed, recovered } = useProfile()
  const toast = useToast()
  const [publish, setPublish] = useState(false)
  const [tab, setTab] = useState<'edit' | 'preview'>('edit')
  const [confirm, setConfirm] = useState<'demo' | 'blank' | null>(null)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const photo = useRef<HTMLInputElement>(null)
  const set = (p: Partial<Profile>) => setProfile((x) => ({ ...x, ...p }))
  const setLink = (id: string, p: Partial<LinkItem>) => setProfile((x) => ({ ...x, links: x.links.map((l) => (l.id === id ? { ...l, ...p } : l)) }))
  const setSocial = (id: string, p: Partial<Social>) => setProfile((x) => ({ ...x, socials: x.socials.map((s) => (s.id === id ? { ...s, ...p } : s)) }))
  const used = new Set(profile.socials.map((s) => s.kind))
  const nextSocial = SOCIALS.find((s) => !used.has(s.id))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    saveJSON('link-in-bio:theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    if (recovered) toast('Saved data was unreadable, so the demo was loaded.', 'error')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (saveFailed) toast('Browser storage is full: the last change was not saved.', 'error')
  }, [saveFailed, toast])

  const onPhoto = async (file?: File) => {
    if (!file) return
    try {
      set({ avatar: { kind: 'image', value: await fileToAvatar(file) } })
    } catch (e) {
      toast((e as Error).message === 'size' ? 'That image is over 8 MB.' : 'Please choose a PNG, JPG, WebP or GIF image.', 'error')
    } finally {
      if (photo.current) photo.current.value = ''
    }
  }
  const moveLink = (i: number, dir: -1 | 1) =>
    setProfile((x) => {
      const links = [...x.links]
      ;[links[i], links[i + dir]] = [links[i + dir], links[i]]
      return { ...x, links }
    })

  const live = profile.links.filter((l) => l.enabled && safeUrl(l.url)).length

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-6">
          <Mark />
          <div className="leading-tight">
            <p className="text-lg font-extrabold tracking-tight">Nasij</p>
            <p className="hidden text-xs text-muted sm:block">Your links, woven into one page</p>
          </div>
          <div className="ms-auto flex items-center gap-1.5">
            <IconButton label="Load the demo profile" icon={I.refresh} onClick={() => setConfirm('demo')} />
            <IconButton label={dark ? 'Switch to light mode' : 'Switch to dark mode'} icon={dark ? I.sun : I.moon} onClick={() => setDark((d) => !d)} />
            <Button variant="primary" icon={I.share} onClick={() => setPublish(true)}>
              Publish
            </Button>
          </div>
        </div>
      </header>

      <div role="tablist" aria-label="Editor view" className="mx-4 mt-4 grid grid-cols-2 gap-1 rounded-xl bg-ink/5 p-1 lg:hidden">
        {(['edit', 'preview'] as const).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-lg py-2 text-sm font-medium capitalize ${tab === k ? 'bg-surface shadow-sm' : 'text-muted'}`}>
            {k}
          </button>
        ))}
      </div>

      <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-6 md:px-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:py-10">
        <div className={`space-y-5 ${tab === 'preview' ? 'hidden lg:block' : ''}`}>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Your page</h1>
            <p className="mt-1 text-muted">Edit on the left, watch the phone update, then publish a link or QR code.</p>
          </div>

          <Card title="Profile">
            <div className="flex flex-wrap items-center gap-4">
              <AvatarView profile={profile} size={72} />
              <div className="min-w-0 flex-1">
                <div role="radiogroup" aria-label="Avatar style" className="inline-flex rounded-xl bg-ink/5 p-1 text-sm">
                  {(['initials', 'emoji', 'image'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={profile.avatar.kind === k}
                      onClick={() => (k === 'image' ? photo.current?.click() : set({ avatar: { kind: k, value: k === 'emoji' ? '🙂' : '' } }))}
                      className={`rounded-lg px-3 py-1.5 font-medium ${profile.avatar.kind === k ? 'bg-surface shadow-sm' : 'text-muted hover:text-ink'}`}
                    >
                      {k === 'image' ? 'Photo' : k === 'emoji' ? 'Emoji' : 'Initials'}
                    </button>
                  ))}
                </div>
                <input ref={photo} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden" onChange={(e) => onPhoto(e.target.files?.[0])} aria-label="Upload a photo" />
                {profile.avatar.kind === 'initials' && (
                  <label className="mt-2 flex items-center gap-2 text-sm text-muted">
                    Letters
                    <Input value={profile.avatar.value} maxLength={3} placeholder="Auto" onChange={(e) => set({ avatar: { kind: 'initials', value: e.target.value.toUpperCase() } })} className="h-9 w-24" />
                  </label>
                )}
                {profile.avatar.kind === 'emoji' && (
                  <div role="radiogroup" aria-label="Emoji" className="mt-2 flex flex-wrap gap-1">
                    {EMOJIS.map((e) => (
                      <button key={e} type="button" role="radio" aria-checked={profile.avatar.value === e} aria-label={e} onClick={() => set({ avatar: { kind: 'emoji', value: e } })} className="grid h-9 w-9 place-items-center rounded-lg text-xl hover:bg-ink/5 aria-checked:bg-primary/15 aria-checked:ring-1 aria-checked:ring-primary">
                        {e}
                      </button>
                    ))}
                  </div>
                )}
                {profile.avatar.kind === 'image' && <p className="mt-2 text-xs text-muted">Photos make the share link long, so it may no longer fit in a QR code.</p>}
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Field label="Name">{(id) => <Input id={id} value={profile.name} maxLength={80} onChange={(e) => set({ name: e.target.value })} autoComplete="name" />}</Field>
              <Field label="Location (optional)">{(id) => <Input id={id} value={profile.location} maxLength={80} onChange={(e) => set({ location: e.target.value })} />}</Field>
              <Field label="Bio" className="sm:col-span-2" hint={`${profile.bio.length} / ${BIO_MAX}`}>
                {(id) => <Textarea id={id} rows={3} value={profile.bio} maxLength={BIO_MAX} onChange={(e) => set({ bio: e.target.value })} />}
              </Field>
            </div>
          </Card>

          <Card
            title={`Links · ${live} live`}
            aside={
              <Button icon={I.plus} onClick={() => setProfile((x) => ({ ...x, links: [...x.links, { id: uid(), title: '', url: '', emoji: '', enabled: true }] }))}>
                Add link
              </Button>
            }
          >
            {profile.links.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">No links yet. Add your portfolio, shop or latest video.</p>
            ) : (
              <Reorder.Group axis="y" values={profile.links} onReorder={(links) => set({ links })} className="space-y-2.5">
                {profile.links.map((l, i) => (
                  <LinkRow
                    key={l.id}
                    link={l}
                    index={i}
                    count={profile.links.length}
                    onChange={(p) => setLink(l.id, p)}
                    onRemove={() => setProfile((x) => ({ ...x, links: x.links.filter((y) => y.id !== l.id) }))}
                    onMove={(dir) => moveLink(i, dir)}
                  />
                ))}
              </Reorder.Group>
            )}
            <p className="mt-3 text-xs text-muted">Drag the handle or use the arrows to reorder. Hidden links stay in your editor but are not published.</p>
          </Card>

          <Card
            title="Social icons"
            aside={
              nextSocial && (
                <Button icon={I.plus} onClick={() => setProfile((x) => ({ ...x, socials: [...x.socials, { id: uid(), kind: nextSocial.id, url: '' }] }))}>
                  Add icon
                </Button>
              )
            }
          >
            {profile.socials.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line px-4 py-6 text-center text-sm text-muted">Add the networks people can find you on.</p>
            ) : (
              <ul className="space-y-2">
                {profile.socials.map((s, i) => {
                  const def = SOCIALS.find((x) => x.id === s.kind)
                  const bad = s.url.trim() !== '' && !safeUrl(s.url, s.kind)
                  return (
                    <li key={s.id} className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink/5">
                        <Glyph kind={s.kind} />
                      </span>
                      <label className="w-[calc(100%-3rem)] sm:w-40">
                        <span className="sr-only">Network {i + 1}</span>
                        <Select value={s.kind} onChange={(e) => setSocial(s.id, { kind: e.target.value as SocialId })}>
                          {SOCIALS.filter((o) => o.id === s.kind || !used.has(o.id)).map((o) => (
                            <option key={o.id} value={o.id}>
                              {o.label}
                            </option>
                          ))}
                        </Select>
                      </label>
                      <label className="min-w-0 flex-1">
                        <span className="sr-only">{def?.label} address</span>
                        <Input value={s.url} placeholder={def?.placeholder} onChange={(e) => setSocial(s.id, { url: e.target.value })} aria-invalid={bad} className={`font-mono text-xs ${bad ? 'border-red-500' : ''}`} />
                      </label>
                      <IconButton label={`Remove ${def?.label}`} icon={I.trash} onClick={() => setProfile((x) => ({ ...x, socials: x.socials.filter((y) => y.id !== s.id) }))} className="hover:text-red-700" />
                    </li>
                  )
                })}
              </ul>
            )}
            <p className="mt-3 text-xs text-muted">Icons are simple generic glyphs, labelled with each network’s name.</p>
          </Card>

          <Card title="Theme">
            <div role="radiogroup" aria-label="Theme" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {THEME_IDS.map((id) => {
                const th = THEMES[id]
                const active = profile.theme === id
                return (
                  <button key={id} type="button" role="radio" aria-checked={active} onClick={() => set({ theme: id })} className="group text-left">
                    <span className={`block overflow-hidden rounded-2xl p-3 transition ${active ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface' : 'ring-1 ring-line group-hover:ring-ink/30'}`} style={{ background: th.bg, color: th.text, fontFamily: th.font }}>
                      <span className="mx-auto block h-7 w-7 rounded-full" style={{ background: th.avatarBg, boxShadow: `0 0 0 2px ${th.ring}` }} />
                      <span className="mt-2 block h-1.5 rounded-full opacity-70" style={{ background: th.text, width: '60%', margin: '8px auto 0' }} />
                      <span className="mt-2.5 block h-5" style={{ ...th.button, boxShadow: 'none', transform: 'none' }} />
                      <span className="mt-1.5 block h-5" style={{ ...th.button, boxShadow: 'none', transform: 'none' }} />
                    </span>
                    <span className={`mt-1.5 block text-sm font-medium ${active ? 'text-ink' : 'text-muted'}`}>{th.name}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-primary/10 p-5">
            <p className="text-sm">
              <span className="font-semibold">Ready?</span> Publishing creates a link (and QR code) that carries your whole page.
            </p>
            <Button variant="primary" icon={I.share} onClick={() => setPublish(true)}>
              Publish
            </Button>
          </div>
          <p className="text-center text-xs text-muted">
            Saved automatically in this browser ·{' '}
            <button type="button" onClick={() => setConfirm('blank')} className="underline underline-offset-2 hover:text-ink">
              Start from a blank page
            </button>
          </p>
        </div>

        <aside className={`${tab === 'edit' ? 'hidden lg:block' : ''}`} aria-label="Live preview">
          <div className="lg:sticky lg:top-24">
            <p className="mb-3 text-center text-xs font-medium text-muted">Live preview</p>
            <Phone>
              <ProfileView profile={profile} preview />
            </Phone>
          </div>
        </aside>
      </main>

      <PublishDialog open={publish} onClose={() => setPublish(false)} profile={profile} />
      <Confirm
        open={confirm !== null}
        title={confirm === 'demo' ? 'Load the demo profile?' : 'Start from a blank page?'}
        body="This replaces everything currently in your editor."
        confirmLabel={confirm === 'demo' ? 'Load demo' : 'Clear everything'}
        cancelLabel="Cancel"
        onClose={() => setConfirm(null)}
        onConfirm={() => setProfile(confirm === 'demo' ? demoProfile() : blankProfile())}
      />
    </div>
  )
}
