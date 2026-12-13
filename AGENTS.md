# Archimedes Class — Codex project instructions

Before changing the project:
1. Read `DESIGN.md` for the visual and interaction direction.
2. Read `README.md` for project structure and deployment constraints.
3. Read `docs/PRIVACY-CHECKLIST.md` before adding student names, portraits, quotes, personal details, messages, or media.
4. Apply the installed Anti-Slop plugin to every UI, page, user-facing copy, and code-comment task. Use **DURING** mode for new work. Run its Delivery Gate before calling a UI task complete.

## Product constraints
- This is a public, long-lived digital yearbook for SMP Budi Utomo Perak, cohort 2024–2027.
- The site is bilingual (Indonesian and English); keep navigation and important labels understandable in both languages.
- Keep the visual system minimal, editorial, photography-led, and deliberately restrained.
- Do not invent student identities, biographies, school events, graduation dates, quotes, class statistics, or memories.
- Do not add fake buttons, fake metrics, non-functional controls, or decorative features without a clear purpose.
- No autoplay audio. Respect `prefers-reduced-motion`, keyboard use, readable contrast, and touch target sizes.
- Preserve GitHub Pages compatibility. There is no server runtime or private database in this repository.
- Never commit secrets, private submissions, raw consent forms, private letters, or unapproved personal data.

## Working method
- Work in small milestones. Inspect existing patterns before creating new abstractions.
- Explain the files you intend to change, then implement the smallest coherent slice.
- Run `npm run typecheck` and `npm run build` after meaningful changes.
- Report what changed, validation results, known limitations, and any user action still required.
- Keep the source readable; prefer a small number of well-named components over generic component factories.
