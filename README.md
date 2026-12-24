# Pallavi Pandey — Portfolio

Personal portfolio site: experience, talks and workshops, projects, skills, and contact details.

**Live:** https://pallavipandey.vercel.app

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion for animations (respects the OS "reduce motion" setting)
- Lucide icons

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
```

## Run with Docker

```bash
docker compose up --build   # http://localhost:3001
```

## Project structure

```
src/
  app/
    layout.tsx            # fonts, metadata, link previews, global providers
    page.tsx              # page sections and footer
    opengraph-image.tsx   # generated link-preview image
    globals.css           # theme colors (monochrome palette) and utilities
    icon.svg              # favicon / logo
  components/             # Hero, About, Experience, Activities, Projects, Skills, Contact, Navbar
public/
  Pallavi_Pandey_Resume.pdf
  Pallavi_Pandey_Trainer_Resume.pdf
```

## Updating content

Each section keeps its content in an array at the top of its component file:

| To change… | Edit |
| --- | --- |
| Jobs | `src/components/Experience.tsx` → `experiences` |
| Talks, workshops, teaching | `src/components/Activities.tsx` → `activities` |
| Projects | `src/components/Projects.tsx` → `projects` |
| Skills | `src/components/Skills.tsx` → `categories` |
| Résumés | replace the PDFs in `public/` (keep the file names) |
| Colors | the `@theme` block in `src/app/globals.css` |

## Deployment

Hosted on Vercel at https://pallavipandey.vercel.app.
