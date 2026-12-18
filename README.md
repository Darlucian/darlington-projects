<<<<<<< HEAD
# Darlington Iroegbu - Portfolio

A responsive, one-page portfolio for Darlington Iroegbu, built with the Next.js
App Router, React, TypeScript, and original CSS. It uses no component library or
remote font downloads.

## Features

- Sticky navigation to Home, Services, Work, About, and Contact.
- Portfolio content for AI automation, AI software development, and AI video.
- Responsive layouts, keyboard-visible focus styles, and a skip link.
- In-view section transitions using Motion. They are disabled when
  `prefers-reduced-motion: reduce` is enabled.
- Contact and project links use the supplied email and profiles.
- Canonical, Open Graph, robots, and sitemap metadata are prepared for a
  deployed site URL.

## Requirements

- Node.js and npm

## Run locally

From this project directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create the optimized production build. |
| `npm run start` | Serve the production build locally. |

For a production preview, run `npm run build` first, then `npm run start`.

## Configure the deployed URL

The portfolio has no deployed domain configured yet. Before deployment, set
`NEXT_PUBLIC_SITE_URL` to the real canonical origin, including its scheme, in
the hosting provider's environment settings or a local `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://your-deployed-domain
```

Replace the example value with the actual domain. When configured, the site
uses it for the canonical URL, Open Graph and Twitter image URLs, the sitemap
entry, and the sitemap URL in `robots.txt`. Without it, those absolute URLs are
omitted rather than generated with a placeholder domain.

## Project structure

```text
app/
  components/
    SectionInViewMotion.tsx  # In-view section animations
  globals.css               # Global styles and reduced-motion handling
  layout.tsx                # Metadata and root layout
  page.module.css           # Portfolio layout and component styles
  page.tsx                  # One-page content and section data
  robots.ts                 # Robots rules
  sitemap.ts                # Sitemap route
public/
  autom.jpg                 # Automation project image
  ava.jpg                   # AI video project image
  bra.jpg                   # Brandify project image
  og-image.png              # Supplied portrait and social preview image
```

Repeated sections and project/tool cards are driven by data in `app/page.tsx`.
Update the CSS Modules file for page-specific styling and `app/globals.css` for
global styles.
=======
# darlington-projects
A well-designed showcase of my projects, with animations, case studies and experience.
>>>>>>> a79a6293a22e2c1de5b648c5ebcfc9c03988360b
