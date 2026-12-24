# Farisy Ilman's portfolio

**Live:** https://portofolio-website-2026-six.vercel.app

![The home page in light mode](docs/screenshot.jpg)

The portfolio of an Informatics student at ITENAS Bandung who is working towards becoming an AI Engineer. It is written for recruiters and for people who have never written code, in English and Indonesian.

## What is on it

- **Ask box:** type a question such as "What have you done with AI?" and get an answer with a link to the evidence.
- **Projects:** 12 projects with a filter for AI, web, and hardware and security. Each has its own page: the problem, what I did, and where it stands.
- **Person Re-ID demo:** an interactive illustration of my thesis topic. It explains the idea and is not output from my model.
- **Skills:** pick one to see which projects used it.
- **Experience:** a chart of the roles I have taken on, by year.
- Light and dark themes, a bottom tab bar on phones, and support for reduced motion.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Lucide icons. No database, no AI service and no environment variables are needed to run it.

## Run it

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
