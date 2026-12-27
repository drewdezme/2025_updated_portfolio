# drewdez.me

My portfolio. React 18, TypeScript, Vite, Tailwind CSS and shadcn/ui components, hosted on Cloudflare Pages.

## Run it

```bash
npm install
npm run dev
```

## Check it

```bash
npm test         # unit tests
npm run lint
npm run build    # type check and build
```

## Where things are

- `src/data/site.ts`: every fact on the homepage, and the answers in the Ask box
- `src/data/blogPosts.ts`: blog posts
- `src/components`, `src/pages`: the pages
- `src/components/ui`: shadcn/ui components
- `src/game`: nothing to see here
- `public/_redirects`: old race links go to pitroster.com
- `public/_headers`: security headers

Pushing to `main` updates the live site. Any other branch gets its own Cloudflare preview link.
