# Portfolio redesign: design and plan

**Intent:** help Farisy get hired as an AI Engineer. Recruiters must find proof fast; non-technical visitors must understand and enjoy it.

**Decided by Farisy:** the "portfolio you can ask" concept, AI Engineer focus, no contact form, thesis is person re-identification (YOLOv8, DeepSORT, OSNet), CV of Dec 2026 is the source of truth for dates.

**Approaches:** (1) restyle the nine sections: cheap, keeps the repetition; (2) *chosen* rebuild into six sections plus project pages around the ask box; (3) chatbot backed by an LLM: running cost and invented answers.

**Non-goals:** CMS, blog, LLM calls. **Anti-goals:** invented results, skill levels without proof, an animation that could be mistaken for real thesis output.

## Design system
- Colour: paper `#F2F5FA`, ink `#17206B`, soft ink `#4A5388`, marker `#FFE83D`, correction pen `#D42A2A`. Dark theme uses ink navy as the page.
- Type: Familjen Grotesk throughout, bold and tight for headings, regular for text.
- Marker yellow always means "this is the evidence". Pen red always means "this is wrong". Neither decorates.
- Memorable pieces: the ask box, and the two-camera Re-ID demo in the thesis project.

## Structure
- `/en`, `/id` (root redirects by browser language), `/[lang]/projects/[slug]`
- Sections: hero + ask, projects, experience, about, skills, contact
- `data/content.ts` all bilingual content; `lib/search.ts` pure BM25 search; `lib/docs.ts` content to search documents; `components/` UI

## Tasks
- [x] Search engine and content, tests in `tests/`
- [x] Layout, theme, language, routes
- [x] Sections, Re-ID demo, project pages
- [x] Metadata, sitemap, 404, CV replacement
- [x] Verify: tests, lint, build, screenshots (desktop, mobile, dark)

## Review focus
Unknown questions, empty questions, questions in the other language, content missing a translation, reduced motion.
