import { m } from 'framer-motion'
import { THEMES } from '../lib/themes'
import { SOCIALS, type Profile } from '../lib/types'
import { safeImage, safeUrl } from '../lib/url'
import { Glyph } from './icons'

function initialsOf(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('') || '✦'
  )
}

export function AvatarView({ profile, size = 96 }: { profile: Profile; size?: number }) {
  const th = THEMES[profile.theme]
  const img = profile.avatar.kind === 'image' ? safeImage(profile.avatar.value) : null
  const content = img ? null : profile.avatar.kind === 'emoji' ? profile.avatar.value || '🙂' : profile.avatar.value.trim() || initialsOf(profile.name)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: th.avatarBg,
        color: th.avatarText,
        boxShadow: `0 0 0 4px ${th.ring}`,
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        fontSize: profile.avatar.kind === 'emoji' ? size * 0.5 : size * 0.36,
        fontWeight: 700,
        fontFamily: th.nameFont,
        flexShrink: 0,
      }}
    >
      {img ? <img src={img} alt="" width={size} height={size} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : content}
    </div>
  )
}

/** The public link-in-bio page. Used both in the phone preview and on the shared page. */
export function ProfileView({ profile, preview = false }: { profile: Profile; preview?: boolean }) {
  const th = THEMES[profile.theme] ?? THEMES.sable
  const links = profile.links.filter((l) => l.enabled && safeUrl(l.url))
  const socials = profile.socials.filter((s) => safeUrl(s.url, s.kind))
  const appear = (i: number) => (preview ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.08 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } })

  return (
    <div style={{ background: th.bg, color: th.text, fontFamily: th.font, minHeight: preview ? '100%' : '100dvh' }} className="flex flex-col">
      <div className="mx-auto flex w-full max-w-[460px] flex-1 flex-col items-center px-5 pt-12 pb-8 text-center">
        <m.div {...appear(0)}>
          <AvatarView profile={profile} size={preview ? 88 : 104} />
        </m.div>
        <m.h1 {...appear(1)} className="mt-5 text-[1.75rem] leading-tight" style={{ fontFamily: th.nameFont, fontWeight: th.nameWeight }}>
          {profile.name || 'Your name'}
        </m.h1>
        {profile.location && (
          <m.p {...appear(2)} className="mt-1 flex items-center gap-1 text-sm" style={{ color: th.muted }}>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
              <circle cx="12" cy="10" r="2.3" />
            </svg>
            {profile.location}
          </m.p>
        )}
        {profile.bio && (
          <m.p {...appear(3)} className="mt-3 text-[0.95rem] leading-relaxed break-words whitespace-pre-line" style={{ color: th.muted }}>
            {profile.bio}
          </m.p>
        )}

        {socials.length > 0 && (
          <m.ul {...appear(4)} className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Social profiles">
            {socials.map((s) => {
              const label = SOCIALS.find((x) => x.id === s.kind)?.label ?? s.kind
              return (
                <li key={s.id}>
                  <a
                    href={safeUrl(s.url, s.kind) ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    tabIndex={preview ? -1 : undefined}
                    className="grid h-11 w-11 place-items-center rounded-full transition-transform hover:-translate-y-0.5"
                    style={th.chip}
                  >
                    <Glyph kind={s.kind} />
                  </a>
                </li>
              )
            })}
          </m.ul>
        )}

        <ul className="mt-7 w-full space-y-3">
          {links.length === 0 && <li className="rounded-2xl border border-dashed px-4 py-6 text-sm opacity-70" style={{ borderColor: th.muted }}>No links yet</li>}
          {links.map((l, i) => (
            <m.li key={l.id} {...appear(5 + i)}>
              <m.a
                href={safeUrl(l.url) ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={preview ? -1 : undefined}
                whileHover={th.buttonHover}
                whileTap={{ scale: 0.98 }}
                className="relative flex min-h-14 w-full items-center justify-center px-12 py-3 text-[0.95rem] font-semibold"
                style={th.button}
              >
                {l.emoji && (
                  <span className="absolute left-4 text-xl" aria-hidden>
                    {l.emoji}
                  </span>
                )}
                <span className="break-words">{l.title || l.url}</span>
              </m.a>
            </m.li>
          ))}
        </ul>

        <div className="mt-auto pt-10 text-xs" style={{ color: th.muted }}>
          {preview ? (
            <span>Made with Nasij</span>
          ) : (
            <a href="#/" className="underline-offset-4 hover:underline">
              Made with Nasij · Create your own
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
