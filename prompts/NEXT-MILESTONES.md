# Future Codex milestones

Use one prompt at a time. Read `AGENTS.md` and `DESIGN.md` before every milestone. Apply Anti-Slop DURING for user-facing changes. Never use made-up student or event data.

## M02 — Class Directory

Build a searchable and filterable directory from `src/data/students.ts`. Create a profile route for each student, handle empty optional fields, and make the card grid responsive. Do not add real names, portraits, quotes, or personal details without approval. Include a clear empty state and a 404 profile state.

## M03 — Memory Gallery

Build a masonry-like gallery from `src/data/memories.ts`, with category filters, date labels, captions, and an accessible lightbox. Provide a real empty state. Optimize image loading and do not publish files that have not passed the privacy checklist.

## M04 — Our Journey + Message Wall

Build a chronological timeline from a curated events dataset. Add a Message Wall that displays only reviewed and approved messages. Do not add a public write-to-JSON illusion or store unmoderated user input in local storage as if it were submitted.

## M05 — Archive Features

Add class statistics only when calculated from real, approved data. Add Random Student, Random Memory, and On This Day using existing published datasets. Add soundtrack links or official embeds without autoplay. Hidden Memories may be playful, but must not be described as private or secure.

## M06 — Time Capsule + Reunion + Durability

Evaluate a private, access-controlled service for time-capsule letters and external forms for reunion RSVPs. Document who owns accounts, recovery access, data export, moderation, and long-term costs. Add backup and restore instructions. Never put private letters or contact details in the public repository.

## M07 — Release hardening

Check every route and link, mobile layouts, keyboard access, contrast, alt text, reduced motion, image sizes, metadata, broken assets, and GitHub Actions deployment. Write a release checklist and an archive maintenance guide for future student maintainers.
