# Portfolio redesign: design and plan

**Intent:** help Farisy get hired as an AI Engineer. Recruiters must find proof fast; non-technical visitors must understand and enjoy it.

**Decided by Farisy:** the "portfolio you can ask" concept, AI Engineer focus, no contact form, thesis is person re-identification (YOLOv8, DeepSORT, OSNet), CV of Dec 2026 is the source of truth for dates.

**Approaches:** (1) restyle the nine sections: cheap, keeps the repetition; (2) *chosen* rebuild into six sections plus project pages around the ask box; (3) chatbot backed by an LLM: running cost and invented answers.

**Non-goals:** CMS, blog, LLM calls. **Anti-goals:** invented results, skill levels without proof, an animation that could be mistaken for real thesis output.

## Design system (third version)
Farisy asked for logos and images, and for interface patterns from Stockbit, Bitget and Pluang. Patterns are borrowed, their branding is not.
- Pluang: two-tone headings, phone in front of a browser, image tiles. Bitget: filterable table, chart with ranges. Stockbit: watchlist rows with logos, bottom tab bar on phones.
- The chart counts real entries in the experience list. No invented numbers.
- Colour: soft charcoal or off-white with one green; muted tints behind pictures. The night landscape of Bandung closes the page.
- Type: Plus Jakarta Sans.
- Logos: Simple Icons (CC0) for tools, official files for PTDI and ITENAS, initials where no file was supplied.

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
