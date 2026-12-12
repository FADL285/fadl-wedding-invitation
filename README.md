# Mohamed & Omnia’s anniversary

The static Astro site at https://wedding.fadl.info celebrates June 1, 2026. A Vue island counts calendar days in Africa/Cairo and switches to an anniversary greeting every June 1. The original wedding artwork remains the social share image.

## Local development

Use Node.js 22.23.4 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run `node --test` for the date boundaries. Run `npm run build` and `npm run preview` to check the production service worker. Vercel supplies the analytics endpoint only on deployment.

## Dependency maintenance

SVGO 4.1.0 and its css-select dependency request css-what 7. The scoped npm override selects 8.1.0 for security fixes. Remove the override once both upstream ranges accept a patched version and a clean install passes npm audit.
