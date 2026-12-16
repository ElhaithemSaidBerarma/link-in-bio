# Nasij — Link in bio

Build a link-in-bio page, pick one of 8 themes and share it as a single link or QR code. No account, no server: the page lives inside the link.

**Live demo:** https://elhaithemsaidberarma.github.io/link-in-bio/

![Editor with live phone preview](docs/screenshot.png)

## Features

- **Editor**: avatar (initials, emoji or photo), name, location and bio (160 characters).
- **Links**: emoji, title and URL for each; drag to reorder, or use the up/down buttons from the keyboard; show/hide toggle; delete.
- **Social icons**: 11 networks plus email and website. The icons are simple generic glyphs, not trademarked logos.
- **8 themes**: Sable, Nuit, Menthe, Grenade, Brutal, Aurore, Papier, Zellige.
- **Live phone preview**: updates as you type (mobile has Edit/Preview tabs).
- **Publish**: generates a shareable URL with the whole profile compressed (lz-string) into the hash. Opening it shows only the public page, with no editor.
- **Copy link**, native **Share…** where supported, and a **QR code** with PNG download. If a photo avatar makes the link too long for a QR code, the app says so.
- **Safe by design**: the shared hash is untrusted input, so every field is re-validated on load. Only `http(s)`, `mailto:` and `tel:` links are allowed, and only small raster data URLs are accepted as avatars.
- Autosave in `localStorage`, recovery from corrupted data, dark mode for the editor, responsive from 360 px, keyboard accessible.

![The 8 themes](docs/themes.png)

## How sharing works without a backend

```
profile → compact JSON array → lz-string compressToEncodedURIComponent → #/p/<data>
```

A typical page compresses to about 600 characters. The link *is* the page, so editing your profile means publishing a new link.

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion (Reorder) · lz-string · qrcode · React Router (HashRouter) · GitHub Pages

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/link-in-bio.git
cd link-in-bio
npm install
npm run dev
```

## Data

Data is stored locally in your browser (`localStorage`). Published pages are stored nowhere: everything is in the link.

---

The demo profile is fictional. Design and code by **El haithem Said Berarma**. MIT licensed.
