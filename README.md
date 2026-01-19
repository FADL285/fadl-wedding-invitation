# Wedding Page

A wedding announcement page for Mohamed & Omnia, built with Astro, Vue, and Tailwind CSS.

## Features

- Responsive design with elegant typography
- Countdown timer to the wedding date
- PWA support for offline access
- Google Calendar integration
- Google Maps venue link
- SEO optimized with Open Graph meta tags

## Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Vue](https://vuejs.org) - Interactive countdown component
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [@vite-pwa/astro](https://vite-pwa-org.netlify.app/frameworks/astro.html) - PWA support

## Project Structure

```text
/
├── public/
│   ├── favicon/        # Favicon assets
│   ├── images/         # Background images
│   └── og.png          # Open Graph image
├── src/
│   ├── components/     # Astro & Vue components
│   ├── layouts/        # Base layout with SEO
│   ├── pages/          # Page routes
│   └── styles/         # Global styles
└── astro.config.mjs    # Astro configuration
```

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run build`   | Build production site to `./dist/`          |
| `npm run preview` | Preview build locally before deploying      |
