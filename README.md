# Solaiman Hridoy: Portfolio

The source of my personal portfolio website. It is a single-page site covering
my work as a Technical Product Manager: experience, case studies, skills,
certifications, and contact links.

Built with Next.js 13, React 18, and TypeScript.

## Local setup

You need [Yarn](https://classic.yarnpkg.com/) 1.x and the Node version in
[`.nvmrc`](.nvmrc). With [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install
yarn install --frozen-lockfile
yarn dev
```

Then open http://localhost:3000.

## Commands

| Command       | What it does                             |
| ------------- | ---------------------------------------- |
| `yarn dev`    | Start the development server             |
| `yarn build`  | Create a production build in `.next`     |
| `yarn start`  | Serve the production build locally       |
| `yarn lint`   | Run ESLint and check Prettier formatting |
| `yarn format` | Format the whole repo with Prettier      |

## Editing content

Most of the site's text and links are in [`portfolio.ts`](portfolio.ts). Each
section's layout is in [`components/`](components), and the section order is set
in [`pages/index.tsx`](pages/index.tsx).

## Deployment

The site is set up to deploy on Netlify, which runs `yarn build` and publishes
`.next` using `@netlify/plugin-nextjs`. The settings are in
[`netlify.toml`](netlify.toml).

`.env` is committed to this repository, so do not put secrets in it. Set them as
environment variables in Netlify instead.

## License

See [`LICENSE`](LICENSE).
