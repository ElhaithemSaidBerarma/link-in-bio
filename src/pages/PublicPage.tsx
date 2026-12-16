import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ProfileView } from '../components/ProfileView'
import { decodeProfile } from '../lib/codec'
import { THEMES } from '../lib/themes'
import { Mark } from './Editor'

/** The shared page: everything it shows comes from the URL itself. */
export function PublicPage() {
  const { pathname } = useLocation()
  const data = pathname.replace(/^\/p\//, '')
  const profile = useMemo(() => decodeProfile(data), [data])

  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector('meta[name="theme-color"]')
    const prevColor = meta?.getAttribute('content')
    if (profile) {
      document.title = `${profile.name || 'Links'} · Nasij`
      const bg = THEMES[profile.theme].swatch[0]
      meta?.setAttribute('content', bg)
    }
    return () => {
      document.title = prevTitle
      if (prevColor) meta?.setAttribute('content', prevColor)
    }
  }, [profile])

  if (!profile) {
    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <div className="max-w-sm">
          <Mark className="mx-auto h-12 w-12" />
          <h1 className="mt-5 text-2xl font-extrabold">This link looks broken</h1>
          <p className="mt-2 text-muted">The page is stored inside the link itself, so a link that was cut short or edited can’t be opened. Ask the owner to send it again.</p>
          <Link to="/" className="mt-6 inline-flex h-11 items-center rounded-xl bg-primary px-5 font-semibold text-on-primary">
            Create your own page
          </Link>
        </div>
      </main>
    )
  }
  return (
    <main>
      <ProfileView profile={profile} />
    </main>
  )
}
