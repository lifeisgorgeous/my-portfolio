# CLAUDE.md

Personal portfolio website of Solaiman Hridoy, a Technical Product Manager.
It is a single-page site: one route (`/`) made of stacked sections.

**Stack:** Next.js 13 (Pages Router), React 18, TypeScript, plain CSS plus
styled-jsx. Hosted on Netlify.

## Commands

Use **yarn** (not npm) and the Node version in `.nvmrc` (`nvm use`).
`yarn.lock` is the only lockfile; do not add a `package-lock.json`.

```bash
yarn install --frozen-lockfile   # install
yarn dev                         # dev server at http://localhost:3000
yarn build                       # production build into .next
yarn lint                        # next lint, then prettier --check
yarn format                      # prettier --write on the WHOLE repo
```

`yarn lint` should pass before every PR.

## Where things live

- `portfolio.ts`: **edit this for site content** (hero, projects, career,
  process, skills, certificates, articles, contact, nav, SEO). The Writing
  section stays hidden until `articles` has an entry.
- `types/sections.ts`: types for that content; update when its shape changes.
- `components/`: one file per section, each with its own `<style jsx>` styles.
  Section headings and the JSON-LD in `SEO.tsx` are hardcoded here.
- `pages/index.tsx`: which sections appear, and in what order.
- `pages/_app.tsx`: loads the global stylesheet.
- `styles/global.css`: design tokens (CSS variables) and shared classes.
  Yellow is the only accent and means "featured or selected".
- `public/`: images, favicon, `manifest.json`, `robots.txt`.

## Deployment

Netlify runs `yarn build` and publishes `.next`, using
`@netlify/plugin-nextjs` (see `netlify.toml`). It is not a static export;
there is no `/out` folder.

## Rules

- Always work on a branch and open a PR. Never push to `master`.
- Run `yarn build` before opening a PR.
- Keep changes small and limited to what was asked.
- Check layouts at mobile width (about 375px) as well as desktop.
- Never commit secrets. `.env` is tracked in git and public, so real secrets
  go in Netlify environment variables. Never give a secret a `NEXT_PUBLIC_`
  name: Next.js exposes those values to the browser.
