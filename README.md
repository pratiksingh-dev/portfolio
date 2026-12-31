# Pratik Singh — Portfolio

Personal product portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Motion for React and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploying on Vercel

In the Vercel project, go to **Settings → Build and Deployment → Framework Preset** and choose **Next.js**. Leave the build command and output directory on their defaults.

## Editing content

All text and data live in `src/content/`. You shouldn't need to touch components to update the site.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, hero copy, email, LinkedIn, location, photos, nav, process steps |
| `projects.ts` | Selected work rows and every case study (`/work/[slug]`) |
| `journey.ts` | Journey timeline chapters and recognition |
| `built.ts` | "Beyond the job description" gallery |
| `principles.ts` | "How I think" |
| `about.ts` | About copy, education, toolkit, certificates |
| `case-sections.ts` | The fixed case-study structure and section labels |

### Placeholders

Anything not yet verified shows as a dashed **Placeholder** block. Nothing is invented. To fill one in, find the matching `todo(...)` in `projects.ts` (or the empty field in other files) and replace it with real content.

### Adding photos and screenshots

1. Put the file in `public/images/`, e.g. `public/images/pratik.jpg`.
2. Profile photo: in `site.ts`, set
   `photo: { src: "/images/pratik.jpg", alt: "Pratik Singh", width: 1200, height: 1500 }`.
3. Project preview: in `projects.ts`, set
   `preview: { kind: "image", src: "/images/lender.png", alt: "Lender selection screen" }`.
4. Screenshot inside a case study: add a block
   `{ type: "image", src: "/images/lender-after.png", alt: "…", width: 1600, height: 1000, caption: "…" }`.

### Adding a project

Add an object to the `projects` array in `projects.ts`. The homepage row, its case-study page, previous/next links and the sitemap all update automatically. Case-study sections you leave out render as placeholders.

## Structure

```
src/
  app/            routes: /, /work/[slug], not-found, sitemap, robots, icon
  components/
    layout/       header/nav, footer, scroll progress, back to top
    theme/        theme provider and light/dark/system toggle
    home/         hero, process visual, journey, gallery, principles, about
    work/         project rows and previews
    case-study/   case-study layout, contents nav, content blocks
    ui/           shared primitives (reveal, placeholder, buttons, badges)
  content/        all site content and types
  lib/            utilities and motion tokens
```
