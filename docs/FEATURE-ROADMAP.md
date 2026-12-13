# Archimedes Class — Product roadmap

## Information architecture

| Route | Purpose | Main content | Delivery |
|---|---|---|---|
| `/` | Home | class identity, hero photograph, motto, 35-student count, confirmed graduation date, featured memories, navigation | M01 foundation; final content after assets are approved |
| `/students` | Class Directory | searchable/filterable grid of all approved profiles | M02 |
| `/students/:slug` | Student Profile | approved portrait, name/nickname, short bio, interests, fun fact, quote | M02 |
| `/memories` | Memory Gallery | masonry/grid gallery, categories, captions, dates, photo/video filters | M03 |
| `/memories/:slug` | Memory Detail | full media, story/caption, date, people tags only when approved | M03 |
| `/journey` | Our Journey | chronological timeline of class milestones and school events | M04 |
| `/messages` | Message Wall | curated letters, student-to-class messages, future wishes | M04 |
| `/statistics` | Class Statistics | approved aggregate stats calculated from real records | M05 |
| `/hidden` | Hidden Memories | easter eggs, inside jokes and bonus content | M05 |
| `/soundtrack` | Class Soundtrack | curated playlist links and official music embeds | M05 |
| `/time-capsule` | Time Capsule | private letters intended for future opening | M06; requires a genuinely private service |
| `/reunion` | Reunion Hub | reunion information, RSVP link, alumni updates and reunion gallery | M06 |
| `/about` | About this archive | project credits, maintainers, correction/removal contact, archive policy | M06 |

## Feature catalogue

### Core yearbook

- Home: class name, school, cohort, group photo, motto, student count, confirmed graduation date, featured sections.
- Class Directory: 35 student entries, accessible search, profile routes, optional profile fields, and a useful empty state.
- Memory Gallery: responsive masonry-style layout, category filters, date and caption metadata, optimized image loading, accessible lightbox, and video links/embeds.
- Our Journey: chronological event timeline with dates, descriptions, and linked gallery items.
- Message Wall: moderated and curated submissions; publish only after approval and explicit publication consent.

### Archive features

- Statistics: numbers derived from the actual approved dataset. Examples include number of published photos, events, and aggregate interests. Never invent counts or expose sensitive individual-level information.
- Hidden Memories: playful discoveries and easter eggs. Treat hidden as an interaction, never as privacy or access control.
- Soundtrack: official Spotify/YouTube embeds or links. No autoplay. Keep track titles and links in data files so they can be replaced later.
- Time Capsule: letters are private data. Keep them outside the public Git repository and public static build; use an authenticated storage service with an explicit opening and recovery policy.
- Reunion Hub: event information, external RSVP form, curated updates, and approved reunion media. Do not publish attendee lists or contact details.

### Experience and navigation

- Dark/light mode with a remembered preference.
- Global search across published students, captions, dates, and events.
- Photo lightbox with Escape/arrow-key support.
- Random Memory and Random Student based on the published datasets.
- On This Day: look up published memories matching the current month/day in prior years; show a calm empty state when no entry exists.
- Back to Top on long pages.
- Optional background music only after a direct user action; default off.
- Responsive design, keyboard support, readable contrast, semantic markup, and reduced-motion support.

Custom cursor and forced loading animations are intentionally excluded from the baseline: they add friction and provide little archive value. Add them only if a clear usability purpose is established.

## Milestone plan

### M01 — Foundation

Repo, Vite/React/TypeScript, design system, landing page, main navigation, theme toggle, route placeholders, static data conventions, privacy policy, GitHub Pages workflow.

**Exit criteria:** local build succeeds, all links work, theme persists, mobile layout is usable, GitHub Actions deploys the project site.

### M02 — People

Student list, profile routes, filters/search, portrait placeholders, optional profile fields, profile review/approval process.

**Exit criteria:** all 35 roster slots can be represented without forcing missing fields; search and empty states work; publication permissions are checked.

### M03 — Memories

Curated photo/video gallery, masonry layout, category filters, dates, captions, accessible lightbox, image optimization.

**Exit criteria:** no broken media, image sizes are controlled, keyboard and mobile interactions work, asset permissions are recorded.

### M04 — Timeline and messages

Class event timeline, curated message wall, moderation and approval workflow, date-linked memory cards.

**Exit criteria:** each item has source/approval metadata, no public write endpoint is simulated, and unapproved content cannot appear.

### M05 — Interactive archive

Real class statistics, Hidden Memories, soundtrack, random picks, global search, On This Day, Back to Top.

**Exit criteria:** features work from the real dataset; missing data yields clear empty states; no autoplay or misleading privacy promise.

### M06 — Future-facing features

Private Time Capsule service, Reunion Hub, public correction/removal process, maintainer handover, backup/restore procedure.

**Exit criteria:** access controls and data ownership are documented; private data is outside the public repo; handover is possible without one person's account.

### M07 — Release and preservation

Accessibility, performance, metadata, broken-link, mobile, security/privacy, deployment, backup, and archive handover audit.

**Exit criteria:** release checklist passes; source, media, and data backups exist; at least two maintainers can update the archive.

## Content model guidance

Keep content separated from layout:

- `src/data/site.ts` — site-wide facts such as school, cohort, student count, motto, graduation date, hero media.
- `src/data/students.ts` — public student profiles.
- `src/data/memories.ts` — public media records.
- Future `src/data/events.ts` — timeline entries.
- Future `src/data/messages.ts` — only approved public messages.
- Future `src/data/playlist.ts` — official music links/embeds.

Use stable slugs/IDs and ISO dates (`YYYY-MM-DD`). Avoid embedding personal details in filenames. Keep original high-resolution photos and consent records in a separately protected backup.
