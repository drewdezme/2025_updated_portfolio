# drewdez.me — Personal Portfolio

My personal site and software engineering portfolio. Built and deployed solo.

**Live site:** [drewdez.me](https://drewdez.me)

## Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Build:** Vite
- **Motion:** Framer Motion
- **Forms:** React Hook Form
- **Hosting:** Cloudflare Pages (custom domain, SSL via Cloudflare)

## What's in it

- Responsive single-page layout with dark theme and motion-driven section reveals
- Hero, Experience, Skills, Projects, and Contact sections, all hand-built (no template)
- Working contact form with client-side validation
- Direct PDF resume download
- Lighthouse-tuned: code-split, lazy-loaded media, semantic HTML for SEO

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # outputs to dist/
```

## Deployment

Auto-deploys from `main` to Cloudflare Pages.

- Build command: `npm run build`
- Output dir: `dist`

## Race registration (IAM-RC)

Hidden routes: `/race/register`, `/race/admin`, `/race/qr`. Requires Cloudflare D1 + `MODERATOR_SECRET`. See [RACE_SETUP.md](RACE_SETUP.md).

## Contact

- **Site:** [drewdez.me](https://drewdez.me)
- **GitHub:** [@drewdezco](https://github.com/drewdezco)
- **LinkedIn:** [Andrew Hernandez](https://www.linkedin.com/in/drewdezco/)
