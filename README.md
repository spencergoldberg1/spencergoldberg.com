# spencergoldberg.com

Personal portfolio. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, self-hosted Schibsted Grotesk.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

Everything on the site comes from `content/site.ts`: the opening statement, featured projects, the More work list, capabilities and contact links. Empty strings and empty arrays are hidden, so leave a field blank until it is confirmed.

- Add a project: append an object to `projects`. It gets a row on the home page and its own page at `/work/<slug>`.
- Add a resume: put `resume.pdf` in `public/` and set `site.resume` to `/resume.pdf`.
- Add project images: put them in `public/work/` and import them at the top of `content/site.ts`.

## Structure

```
app/layout.tsx            shell, metadata, header and contact footer
app/page.tsx              home: statement, featured work, more work, capabilities
app/work/[slug]/page.tsx  case study
app/globals.css           design tokens (colors, font), print styles for PDF export
components/chrome.tsx     header, status mark, contact
content/site.ts           all content
```

Printing any page (or saving as PDF) uses the print styles: navigation is hidden and link addresses are written out.
