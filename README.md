# Hazeeb Marikar — Portfolio

Personal software development portfolio featuring projects, technical skills, professional experience, and contact information.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 and Framer Motion
- Radix UI, shadcn/ui components, and Lucide icons

## Local development

Use Node.js 24.x and npm.

```bash
git clone https://github.com/ahamed-hazeeb/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation and production

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Alternatively, `npm run check` runs lint, type checking, and the production build together. The website uses local images and does not require API keys, databases, or environment variables.

## Deployment (not yet published)

Vercel Hobby supports personal portfolios within its free-plan limits.

- Framework preset: Next.js
- Root directory: repository root
- Production branch: master
- Node.js: 24.x
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: framework default

After deployment is approved, add the desired custom domain `hazeeb.is-a.dev` in Vercel and register it with [is-a.dev](https://docs.is-a.dev/guides/vercel/) using the exact verification and DNS values assigned by Vercel. The domain is not yet registered.

Contact links use email, LinkedIn, and GitHub; there is no simulated contact form or live-demo placeholder.
