# Farisy Ilman's portfolio

Bilingual (English and Indonesian) portfolio built with Next.js 16, TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # search and content checks
npm run lint
npm run build
```

## Updating the site

| To change | Edit |
| --- | --- |
| Any text, project, experience or skill | `data/content.ts` (every text has an `en` and an `id` version) |
| CV | replace `public/cv.pdf` |
| Photo | replace `public/farisy.jpg` |
| Company and organisation logos | put the file in `public/logos` and set `logo` on the experience in `data/content.ts` (add `logoFills: true` if the logo has a coloured background) |
| Tool logos | `data/logos.ts` |
| Colours and type | the variables at the top of `app/globals.css` |
| Domain | set `NEXT_PUBLIC_SITE_URL` in the hosting settings |

A new project gets its own page, a place in the ask box and links from the skills list automatically. A skill in `SKILL_GROUPS` needs evidence: list it under `tech` in a project, an experience, or `OTHER_WORK` (work without its own page, linked to GitHub).

## The ask box

`lib/search.ts` ranks the site's own sentences with BM25 in the browser. There is no AI service behind it, so it costs nothing and cannot make things up. Synonyms in both languages live in the same file.
