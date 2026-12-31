# TAROT.EXE — PWA deployment files

This archive preserves the original app files and adds Progressive Web App support for:
https://easylandx.github.io/taro/

## Added
- `manifest.webmanifest` — install metadata and `/taro/` scope/start URL.
- `service-worker.js` — offline cache for the local app pages and media.
- `icons/` — 192px, 512px, maskable and Apple touch icons.
- `favicon-16.png`, `favicon-32.png`
- `og-image.png` — Open Graph / social sharing preview.
- `pwa-proposals/` — ten generated visual identity proposals and the overview sheet.

## Default visual
The exact user-selected Sun Tarot icon image is used for the active PWA icons. All ten concepts are included in
`pwa-proposals/`; choose another proposal by replacing the active files in `icons/` and
regenerating the favicon and OG image if desired.

## Deploy
Upload the contents of the `taro-main` folder to the repository's `taro/` site root
(the existing GitHub Pages project path). Keep the directory structure intact.
The site must be served over HTTPS for service-worker installation.


Final icon treatment: the complete TAROT.EXE Sun card is centered on black; the outer neon tile border and decorations are excluded.


## Install button fix
The home page now includes a visible `INSTALL TAROT.EXE` control. On browsers
that expose the native PWA install prompt, it opens that prompt. On iPhone/iPad,
it displays the Safari Share → Add to Home Screen instructions. If the browser
does not yet consider the site installable, it explains where to find the
browser's Install App menu. The service worker also caches files independently
so a missing optional page cannot block worker installation.
