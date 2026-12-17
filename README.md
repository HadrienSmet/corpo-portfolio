# Hadrien Smet — Portfolio

Personal portfolio of Hadrien Smet, Full-Stack Software Engineer (React · TypeScript · Node.js · AWS).

**Live:** https://hadri-smet-portfolio.netlify.app

## Features

- Pages: home, about me (background, hobbies, soft skills), about my work (experience, projects, tech stack) and a contact form.
- Available in English, French and Dutch (i18next), with locale-prefixed routes (`/en/...`, `/fr/...`, `/nl/...`).
- Light and dark themes.
- Project pages with screenshot carousels and videos.
- Downloadable CV in each language (`public/docs`).
- Contact form that sends emails through [EmailJS](https://www.emailjs.com/), with no backend.

## Stack

React 19 · TypeScript · Vite · React Router 7 · i18next · SCSS · EmailJS · deployed on Netlify.

## Project structure

```
src/
  app/          # App root and global styles
  screens/      # Pages: home, aboutMe, aboutWork
  layout/       # Header, footer, background
  components/   # Design system (buttons, carousel, modal, selects, togglers) and router
  contexts/     # Locale, theme and header state
  data/         # Content: experiences, projects, hobbies, CV links
  i18n/         # Translations (en, fr, nl)
  hooks/, types/, assets/
public/
  docs/         # CV in PDF
  images/       # Screenshots and illustrations
  _redirects    # Netlify SPA fallback
```

Text content lives in `src/i18n/translations/*.ts`; the structure of experiences and projects lives in `src/data/`.

## Getting started

Requirements: Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # type-check and production build in dist/
pnpm lint
```

### Environment variables

The contact form needs an EmailJS account. Create a `.env` file at the root:

```bash
VITE_SERVICE_ID=<emailjs-service-id>
VITE_TEMPLATE_ID=<emailjs-template-id>
VITE_PUBLIC_KEY=<emailjs-public-key>
```

These values end up in the client bundle; EmailJS public keys are designed for that.
Without them, the rest of the site works but the form does not send anything.

## Deployment

Netlify builds the site from `main` (`pnpm build`, publish directory `dist`).
`public/_redirects` sends every route to `index.html` so that client-side routes survive a reload.
