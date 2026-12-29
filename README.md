# Malhar Mahajan × M²

The portfolio of Malhar Datta Mahajan and home of M², an independent technology studio in Halifax, Nova Scotia.

Live: [portfoliomalhar.netlify.app](https://portfoliomalhar.netlify.app/)

## The idea

The M² monogram is four folded strokes (software, automation, data, AI) and a raised 2 for what happens when they are combined. The logo, the favicon and the 3D sculpture are all built from the same points in `lib/mark.ts`.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Three.js with React Three Fiber, React Hook Form, Zod, Neon Postgres, Resend, Netlify.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run lint
npm run type-check
npm test             # Playwright, against a production build
```

## Where things are

| Path | What |
|---|---|
| `lib/content.ts` | Every fact on the site: roles, projects, skills, services, links |
| `lib/mark.ts` | The monogram's geometry |
| `components/mark/` | The 3D sculpture and its still fallback |
| `components/home/` | Home, `/m2` and `/about` sections |
| `components/case/` | Case studies and their interactive models |
| `components/motion/kit.tsx` | Shared animations |
| `app/api/contact/route.ts` | Contact form: stores in Neon, emails through Resend |
| `docs/CONTENT_INVENTORY.md` | What moved where from the previous site |

Photos in `public/photos/optimized/` need a copy 840 px wide in `optimized/sm/`; the image loader serves it to small screens.

## Accessibility and performance

- With reduced motion turned on, the 3D is replaced by a still and scroll scenes become normal sections.
- Devices without hardware 3D, or with data saver on, also get the still.
- Animated content appears without JavaScript.

## Environment variables

Set these in Netlify, never in the repository: `DATABASE_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_TO`. The table is defined in `database-setup.sql`.

## Licence

MIT for the code, see [LICENSE](./LICENSE). The Archivo typeface is under the SIL Open Font License, included in `app/fonts/`. Photos, certificates and resumes are not licensed for reuse. Employer logos in `public/logos/` belong to their owners and only show where I have worked.
