# DESIGN.md — Archimedes Class

## 1. Product identity

**Name:** Archimedes Class  
**School:** SMP Budi Utomo Perak  
**Cohort:** 2024–2027  
**Audience:** current classmates, teachers, families, and the class community  
**Languages:** Indonesian and English (`id-en`)  
**Primary purpose:** preserve the people, photographs, stories, and shared milestones of one school cohort in a public, durable digital yearbook.

The site should feel like a carefully edited archive, not a school administration dashboard, a social network, or a generic SaaS landing page.

## 2. Art direction

**Direction:** quiet archival futurism — an editorial yearbook presented through restrained liquid-glass surfaces.

The visual reference is the information hierarchy and material treatment of the supplied Opentune website: dark, content-first surfaces; layered depth; clear typography; restrained glow; and a strong sense of focus. Do not copy its layout, logo, components, assets, or exact styling.

The yearbook's own character comes from photographs, names, captions, dates, and real class artefacts. The interface must support those memories instead of competing with them.

## 3. Visual principles

1. **Memory first.** Real approved class photography is the hero. Avoid stock photos, fake student portraits, or generated imagery presented as documentary evidence.
2. **Quiet hierarchy.** Use large editorial headlines, short labels, generous whitespace, and a small number of clearly ranked actions.
3. **Liquid glass with restraint.** Reserve blur and translucent layers for navigation, image overlays, floating metadata, and occasional contextual panels. Do not turn every section into a glass card.
4. **Real content over decoration.** Do not create fake activity metrics, fake countdowns, placeholder quotes, or empty charts.
5. **Useful motion only.** Use small transitions to clarify navigation and focus. Avoid constant floating, parallax, cursor effects, or loading animations that delay access to memories.
6. **Archival longevity.** Avoid trend-dependent gimmicks. Keep page structures, media paths, and content data straightforward to maintain.

## 4. Palette

### Dark theme (default)
- Background: `#0C1116`
- Secondary background: `#111920`
- Glass surface: `rgba(21, 30, 38, 0.68)`
- Primary text: `#EDF1F3`
- Secondary text: `#9AA7AF`
- Quiet text: `#6E7A83`
- Warm archival accent: `#D7C5A2`
- Borders: white at 12–20% opacity

### Light theme
- Background: `#E9ECEC`
- Surface: `rgba(255, 255, 255, 0.65)`
- Primary text: `#1B252C`
- Secondary text: `#637079`
- Accent: `#806B48`
- Borders: dark ink at 12–20% opacity

Do not introduce extra accent colours without a content or accessibility reason. Photographs may introduce their own colours.

## 5. Typography

- Display and body: Manrope with system sans-serif fallbacks.
- Metadata and compact labels: DM Mono with monospace fallbacks.
- Headlines: medium weight, tight tracking, short line lengths.
- Body: readable line height; avoid long paragraphs on landing sections.
- Labels: small uppercase mono, used sparingly and never as the only way to convey meaning.

Fonts may be self-hosted later for better archival resilience. Keep system fallbacks in place.

## 6. Layout and shape

- Maximum desktop content width: approximately 1160px.
- Desktop page margins: 32px; mobile: 18px.
- Use asymmetrical editorial grids when the content benefits from them.
- Photo panels should have clear crops and captions; do not crop faces or important context.
- Card radii should generally sit between 10px and 23px; avoid excessive pill shapes.
- On mobile, navigation must remain usable without hiding core destinations. Horizontal scrolling is acceptable when clearly indicated.

## 7. Liquid-glass treatment

Use translucent layers with:
- a subtle background tint,
- backdrop blur only where the surface overlays content,
- a thin light/dark edge,
- a restrained inset highlight,
- enough opacity to preserve text contrast.

Never use blur as a substitute for contrast. Provide a solid or near-solid fallback where `backdrop-filter` is unsupported.

## 8. Interaction standards

- Dark mode is the default; remember the user's theme choice locally.
- Provide a visible ID / EN language switch and remember the language choice locally.
- All interactive elements must have a real destination or action.
- Provide visible keyboard focus, accessible names, semantic headings, and meaningful image alt text.
- Respect `prefers-reduced-motion`.
- No autoplay music or video with sound.
- Photo lightboxes must close with Escape and have labelled controls when implemented.
- Search must return useful results and an empty state; it must not be a decorative input.

## 9. Content voice

Use concise, warm, specific language. Avoid inflated marketing language, empty superlatives, excessive exclamation marks, and generic phrases such as "unlock your journey" or "where memories come alive".

For bilingual content, Indonesian should read naturally rather than as a literal machine translation. English labels can be short and editorial. Do not mix languages randomly inside one sentence.

## 10. What to avoid

- Generic purple-blue gradient SaaS hero sections.
- Repeated identical glass cards for every content type.
- Fake statistics, fake countdowns, or invented personal quotes.
- Stock imagery presented as class memories.
- Custom cursor, forced intro animation, autoplay music, and unnecessary parallax.
- Tiny low-contrast text and hover-only interactions.
- A design that looks impressive in a screenshot but is awkward on a phone.

## 11. Milestone 01 acceptance criteria

- Landing page communicates the class, school, cohort, and purpose.
- Student count is 35, not a fabricated live metric.
- Missing class photo is clearly a replaceable placeholder.
- Navigation routes work for all six top-level sections.
- Dark/light toggle and ID/EN language switch work and persist locally.
- Layout reflows on narrow screens and has a visible keyboard focus state.
- The site builds as a static Vite output suitable for GitHub Pages.

## 12. Milestone 01 design dials

- **ENERGY 2:** calm typography and one warm archival accent keep attention on approved class material.
- **RHYTHM 3:** alternate the split hero, ruled information row, open editorial text, and archive index list.
- **MOTION 1:** use brief hover, focus, and theme transitions only; reduce them when the visitor requests reduced motion.
- **Identity motif:** numbered folio labels and short captions carry the yearbook's archival character across sections.
