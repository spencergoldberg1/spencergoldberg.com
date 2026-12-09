# spencergoldberg.com

Personal portfolio. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, self-hosted Schibsted Grotesk.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

Everything on the site comes from `content/site.ts`: the opening statement, projects, experience, education and contact links. Empty strings and empty arrays are hidden, so leave a field blank until it is confirmed.

- Add a project: append an object to `projects`. It gets a row on the home page and its own page at `/work/<slug>`.
- Add a resume: put `resume.pdf` in `public/` and set `site.resume` to `/resume.pdf`.
- Publish: set `site.draft` to `false`. While it is `true` the site shows a draft banner, lists what each project still needs, and blocks search engines.

## Structure

```
app/layout.tsx            shell, metadata, header and contact footer
app/page.tsx              home: statement, work index, process, experience
app/work/[slug]/page.tsx  case study
app/globals.css           design tokens (colors, font), print styles for PDF export
components/chrome.tsx     header, draft banner, status mark, contact
content/site.ts           all content
```

Printing any page (or saving as PDF) uses the print styles: navigation is hidden and link addresses are written out.
