# Sofiia Kolomoiets, portfolio

Static portfolio site built with [Astro](https://astro.build).

## Editing content

- Case studies: `src/content/work/*.md` (one file per project; frontmatter holds the card and summary box).
- Contact links, role and job status: `src/data/site.ts`.
- Images: `public/img/`.

A project with `externalUrl` in its frontmatter links out (e.g. to Behance) instead of getting its own page.

## Run locally

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # outputs to dist/
```

## Deploy

Import the repository in Vercel (framework: Astro). Every push to `main` deploys automatically.
