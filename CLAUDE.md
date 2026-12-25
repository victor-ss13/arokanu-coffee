# CLAUDE.md

Standards: https://github.com/victor-ss13/site-standards. Read the doc for the area before changing it. This file only says what is specific to this site.

## Project

Arokanu Coffee, website of a fictional green coffee exporter (Kainantu, Papua New Guinea). Study project.

- Main goal: request a sample or a quote.
- Audience: international buyers of green coffee, not café customers.
- Languages: English at `/`, then German, Italian, French, Brazilian Portuguese and Japanese at `/de`, `/it`, `/fr`, `/pt` and `/ja`. Each language has its own copy, written for its coffee trade: "caffè crudo" and "café cru", never "caffè verde" or "café verde". The facts, numbers, sources and demo notices are the same in all six: when one changes, change the six.
- A component with `"use client"` never imports `src/i18n/locales.ts` or a dictionary: it receives its texts as props.
- The site stays in preview (`noindex`), because the company does not exist.

## Stack

As in `docs/stack.md` and `docs/architecture.md`. What differs from the standards:

- The site has several pages. `src/config/pages.ts` lists them; the sitemap, the paths and the metadata follow from it. A new page needs an entry there, its title and description in every dictionary, and its `page.tsx` in `app/(default)/` and in `app/[lang]/`.
- The structured data is `Organization`, not `LocalBusiness`: an exporter has no shop to visit.
- Lots and prices will live in `src/data/`, typed, and are always shown as example data.
- The name "Arokanu Coffee" is never translated or explained.

## Source of truth

`DESIGN.md` for the visual system. It wins over the mockups in `design/`.

## Division of work

- Victor types the code in `src/`.
- Claude Code does infrastructure and review only, and does not edit `src/` unless explicitly asked.
- Review reports are read-only. Review against `docs/review-checklist.md`.

## Git rules

`docs/git.md`. In every new clone, run once: `git config core.hooksPath .githooks`.
No push, PR, merge or deploy without an explicit request.

## Honesty

`docs/honesty.md`. For this site:

- Every page says that the company is fictional.
- No certification, award, volume, client or testimonial.
- Facts about the region need a public source in `CREDITS.md`, and are never presented as facts about Arokanu.
- Until a form service is chosen, the forms say that nothing is sent.

## Images

`docs/images.md`. For this site:

- The images in `design/` are AI-generated placeholders and never go to `public/`.
- Final photos come from Unsplash, with the caption "Illustrative image".
- Exception to "No metadata" (I3), decided by Victor on 2026-12-25: images made with Claude keep their Content Credentials (C2PA), and an sRGB profile if they have one. They hold no personal or location data. Photos still carry none.

## Next.js agent rules

@AGENTS.md
