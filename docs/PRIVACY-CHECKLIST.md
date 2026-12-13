# Public yearbook — privacy and consent checklist

This site and its GitHub repository are public. Treat every committed image, JSON record, caption, and message as information that anyone can copy, index, archive, or screenshot.

Before publishing:

- [ ] Obtain school approval for the project and its public-facing content.
- [ ] Obtain clear permission from each identifiable student before publishing their portrait, full name, quote, biography, or personal contribution. Because this is a middle-school cohort, follow school policy and obtain parent/guardian permission where required.
- [ ] Let students review the exact information attributed to them.
- [ ] Offer a way to request correction or removal, and name a responsible maintainer/contact in the site.
- [ ] Do not publish home addresses, personal phone numbers, personal email addresses, precise birth dates, live locations, private social accounts, health details, family circumstances, or sensitive personal stories.
- [ ] Do not publish private messages, time-capsule letters, or anonymous submissions in the public repository.
- [ ] Remove EXIF/GPS metadata from photos before committing them.
- [ ] Check the background of every photo for school IDs, schedules, documents, phone screens, or other private information.
- [ ] Use only media you have permission to publish. Credit creators where appropriate and check music/video embedding terms.
- [ ] Keep original full-resolution files and consent records in a separate, access-controlled backup, not in this public repository.

A "hidden" section, an obscure URL, CSS hiding, or client-side password prompt is not private protection. If content must remain private, do not place it in a public static build or public Git repository.

## Safer feature design

- **Message Wall:** accept submissions through a moderated external form; publish only approved, attributed messages after the contributor confirms publication.
- **Time Capsule:** never put letters in the public JSON or repository. Use a genuinely private service with access controls and a plan for future account ownership and export.
- **Reunion Hub:** link to an external form for RSVP; do not expose attendee lists or contact details.
- **Class Directory:** publish only the minimum fields the student agrees to share. A nickname and selected interests may be enough.
