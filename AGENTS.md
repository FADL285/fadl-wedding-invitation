# Mohamed & Omnia’s wedding site

The wedding took place on June 1, 2026 in Egypt. Preserve the original date and names. Use Africa/Cairo calendar dates for anniversaries. Verify the day before, on and after June 1, including year rollover.

## Project layout

- Compose the homepage in src/pages/index.astro. Keep static sections in src/components/*.astro and use Vue for interactive islands.
- Keep shared styles in src/styles/global.css. Check narrow screens, keyboard navigation and reduced motion when changing the UI.
- When changing invitation wording, check src/layouts/BaseLayout.astro, public/og.png, the PWA manifest in astro.config.mjs and README.md.
- Use only photos and personal messages approved for public display.

## Development

Use npm and keep package-lock.json in sync. Run npm ci for a clean install and npm run dev for local development. Run npm run build before delivery. Use npm run preview to check production output and service worker updates. Run `node --test` for anniversary dates. No lint script is configured.
