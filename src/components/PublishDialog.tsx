import { useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { shareUrl } from '../lib/codec'
import type { Profile } from '../lib/types'
import { safeUrl } from '../lib/url'
import { Button, I, Modal, Svg, useToast } from './ui'

const QR_MAX = 2900 // bytes a version-40 QR code holds at the lowest error correction (2953)

export function PublishDialog({ open, onClose, profile }: { open: boolean; onClose: () => void; profile: Profile }) {
  const toast = useToast()
  const url = useMemo(() => (open ? shareUrl(profile) : ''), [open, profile])
  const canvas = useRef<HTMLCanvasElement>(null)
  const [qrOk, setQrOk] = useState(true)
  const skipped = profile.links.filter((l) => l.enabled && !safeUrl(l.url)).length
  const hidden = profile.links.filter((l) => !l.enabled).length
  const tooLong = url.length > QR_MAX

  useEffect(() => {
    if (!open || tooLong) return
    const id = window.setTimeout(() => {
      if (!canvas.current) return
      QRCode.toCanvas(canvas.current, url, { errorCorrectionLevel: url.length < 1200 ? 'M' : 'L', margin: 2, width: 464, color: { dark: '#111111', light: '#ffffff' } })
        .then(() => {
          // qrcode sets the CSS size to the pixel size; show it at half for a crisp 2× render
          if (canvas.current) canvas.current.style.width = canvas.current.style.height = '232px'
          setQrOk(true)
        })
        .catch(() => setQrOk(false))
    }, 40)
    return () => window.clearTimeout(id)
  }, [open, url, tooLong])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast('Link copied')
    } catch {
      window.prompt('Copy your link:', url)
    }
  }
  const downloadQr = async () => {
    const data = await QRCode.toDataURL(url, { errorCorrectionLevel: url.length < 1200 ? 'M' : 'L', margin: 2, width: 1024 })
    const a = document.createElement('a')
    a.href = data
    a.download = `${(profile.name || 'nasij').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-qr.png`
    a.click()
  }
  const share = async () => {
    try {
      await navigator.share({ title: profile.name || 'My links', url })
    } catch {
      /* dismissed */
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Your page is ready">
      <p className="text-sm leading-relaxed text-muted">
        There is no server: your whole page is compressed into this link. Anyone who opens it sees your page, nothing to sign up for. Change something and publish again to get a new link.
      </p>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-medium text-muted">Share link · {url.length.toLocaleString('en')} characters</span>
        <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} className="h-11 w-full rounded-xl border border-line bg-raised px-3 font-mono text-xs text-ink" />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="primary" icon={I.copy} onClick={copy}>
          Copy link
        </Button>
        <a href={url} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-xl bg-surface px-3.5 text-sm font-medium ring-1 ring-line hover:ring-ink/30">
          <Svg>{I.external}</Svg>
          Open page
        </a>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <Button icon={I.share} onClick={share}>
            Share…
          </Button>
        )}
      </div>

      {(skipped > 0 || hidden > 0) && (
        <ul className="mt-4 space-y-1 text-sm text-muted">
          {skipped > 0 && (
            <li className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <Svg>{I.alert}</Svg>
              {skipped} link{skipped > 1 ? 's have' : ' has'} an invalid URL and {skipped > 1 ? 'were' : 'was'} left out.
            </li>
          )}
          {hidden > 0 && (
            <li className="flex items-center gap-2">
              <Svg>{I.eyeOff}</Svg>
              {hidden} hidden link{hidden > 1 ? 's are' : ' is'} not published.
            </li>
          )}
        </ul>
      )}

      <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl bg-raised p-4 ring-1 ring-line sm:flex-row sm:items-start">
        {tooLong || !qrOk ? (
          <div className="flex-1 text-sm leading-relaxed">
            <p className="font-semibold">This link is too long for a QR code</p>
            <p className="mt-1 text-muted">
              QR codes hold about 2,900 characters; yours is {url.length.toLocaleString('en')}. A photo avatar is usually the reason: switch to initials or an emoji to get a scannable QR code. The link itself works everywhere.
            </p>
          </div>
        ) : (
          <>
            <canvas ref={canvas} width={464} height={464} style={{ width: 232, height: 232 }} className=" shrink-0 rounded-lg bg-white" role="img" aria-label="QR code for your page" />
            <div className="text-sm">
              <p className="font-semibold">QR code</p>
              <p className="mt-1 leading-relaxed text-muted">Print it on a business card, a shop window or a product tag. It opens the same page as the link.</p>
              <Button icon={I.download} className="mt-3" onClick={downloadQr}>
                Download PNG
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
