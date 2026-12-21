# The Library of Meseret Birhanu

A personal portfolio presented as a library. Each project, community role and reference volume is a book on a shelf: pick a spine, the book opens, and its pages hold the story, the stack, the evidence and the links.

Live site: [meseretportfolio.vercel.app](https://meseretportfolio.vercel.app)

## Features

- **Bookshelf navigation.** Shelves for Selected Works, Web3, Community, and two reference volumes (The Author, The Method).
- **Real URLs for every book.** Each book is a statically generated route (`/works/[slug]`, `/web3/[slug]`, `/community/[slug]`, `/author`, `/method`) and also opens as a dialog over the shelf when browsed in-app.
- **Single source of truth.** All content lives in [`data/portfolio.json`](data/portfolio.json). Empty fields are hidden automatically, so unfinished entries never render as blank sections.
- **SEO and discoverability.** Per-page metadata, canonical URLs, Open Graph images, JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, `manifest.webmanifest` and `llms.txt`.
- **Accessible by default.** Keyboard-operable spines and dialogs, focus management, visible focus rings, semantic landmarks, and full `prefers-reduced-motion` support.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, React 19) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Motion | Framer Motion |
| Icons | Lucide |
| Analytics | Vercel Analytics |
| Hosting | Vercel |

## Getting started

Requires Node.js 20+ and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Messibre/myPortfolio.git
cd myPortfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run the linter |

No environment variables are required.

## Project structure

```
app/
  (library)/          Shelf layout plus one route per book
  cv/route.ts         Redirects /cv to the PDF in public/cv
  sitemap.ts, robots.ts, manifest.ts, llms.txt/
  icon.tsx, apple-icon.tsx, opengraph-image.tsx
components/
  library/            Header, shelves, spines, footer
  book/               Book dialog, tabs, plate viewer, and one component per book type
data/portfolio.json   All site content
lib/
  portfolio.ts        Typed access to the content, shelf helpers, URL helpers
  seo.ts              Metadata and JSON-LD builders
public/
  cv/                 Downloadable CV
  plates/             Project screenshots ("plates")
```

## Editing content

Everything visible on the site comes from `data/portfolio.json`.

- **Add a project:** append an object to `projects` with a unique `slug` and a `shelf` of `"works"` or `"web3"`. It appears on the shelf, gets its own route, and is added to the sitemap.
- **Add screenshots:** place images in `public/plates/<slug>/` and list them in the project's `plates` array (`src`, `alt`, `caption`). Every plate needs meaningful `alt` text.
- **Leave a field blank** (`""`, `[]` or omit it) to hide that section.
- **Replace the CV:** overwrite `public/cv/Meseret_Birhanu_Nigus_Resume.pdf`.

## Deployment

The repository is connected to Vercel; every push to `main` deploys to production and every other branch gets a preview URL. To deploy your own copy, import the repository at [vercel.com/new](https://vercel.com/new) with the default settings.

## License

The **source code** is released under the [MIT License](LICENSE).

The **content** (text in `data/portfolio.json`, the CV, screenshots, and personal branding) is © Meseret Birhanu Nigus, all rights reserved. If you fork this project, replace the content with your own.

## Contact

- GitHub: [@Messibre](https://github.com/Messibre)
- Website: [meseretportfolio.vercel.app](https://meseretportfolio.vercel.app)
