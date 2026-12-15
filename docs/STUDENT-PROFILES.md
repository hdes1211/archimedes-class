# Maintaining student and homeroom teacher profiles

Profiles are public content served by GitHub Pages and stored in a public repository. Changes are made by editing the source files in this repository; there is no public profile form or private database. Before publishing, obtain approval for the exact information and images, including parent or guardian approval where school policy requires it. Keep consent records outside this repository. Do not publish home addresses, personal phone numbers, personal email addresses, precise birth dates, live location, sensitive details, or private social accounts. In particular, a WhatsApp URL can expose a phone number: only add an approved official contact URL if school policy permits it.

## Student data source

Production records are maintained in `src/data/students.ts` as the exported `students` array. The `Student` type in that file is the source of truth. `id` and `fullName` are required; all other fields are optional. Keep IDs stable and URL-safe because they form `/students/:studentId` URLs. Update the existing record when correcting information; remove the record when publication approval is withdrawn. An empty optional value should be omitted or set to `undefined` (for example, `portrait: undefined`); omit an empty `socials` object and empty gallery or interests arrays.

The accepted fields are `id`, `fullName`, `nickname`, `portrait`, `gallery`, `bio`, `interests`, `funFact`, `quote`, `spotifyUrl`, and `socials`. A gallery contains up to four local image paths as strings. An entry may instead be an object `{ src, alt }` when it needs a specific alternative description. String entries receive bilingual default alt text using the student's name and gallery order. Bio, fun fact, and quote have no application character limit and may contain line breaks. Spotify accepts HTTPS links to `open.spotify.com/playlist/...`, `/track/...`, or `/album/...`. Social links are shown only when they use recognized profile/invite URL formats: Instagram, TikTok, Discord, and WhatsApp. Invalid or empty URLs are omitted from the profile display. Never generate an account or playlist link from a student's name.

### Minimal record

This is a schema example only. Replace every placeholder with approved information before adding a real record; do not publish the example as a profile.

```ts
{
  id: 'approved-url-safe-id',
  fullName: 'Approved full name',
}
```

### Complete record

This is also a schema example only. The URLs and text below are placeholders, not real student details. Include only fields approved for publication. `gallery` can contain zero to four photos.

```ts
{
  id: 'approved-url-safe-id',
  fullName: 'Approved full name',
  nickname: 'Approved nickname',
  portrait: 'images/students/approved-url-safe-id.webp',
  gallery: [
    'images/students/approved-url-safe-id-gallery-01.webp',
    'images/students/approved-url-safe-id-gallery-02.webp',
    'images/students/approved-url-safe-id-gallery-03.webp',
    { src: 'images/students/approved-url-safe-id-gallery-04.webp', alt: 'Approved description of this photo' },
  ],
  bio: 'Approved biography.\nA second paragraph is supported.',
  interests: ['Approved interest', 'Another approved interest'],
  funFact: 'Approved fun fact.',
  quote: 'Approved quote.',
  spotifyUrl: 'https://open.spotify.com/playlist/REPLACE_WITH_APPROVED_ID',
  socials: {
    instagram: 'https://www.instagram.com/APPROVED_ACCOUNT/',
    tiktok: 'https://www.tiktok.com/@APPROVED_ACCOUNT',
    discord: 'https://discord.com/users/APPROVED_USER_ID',
    // WhatsApp URLs include a number. Add only an approved official contact link if policy allows.
    whatsapp: 'https://wa.me/APPROVED_OFFICIAL_NUMBER',
  },
}
```

The `REPLACE_...` and `APPROVED_...` placeholders above are not valid publication data. Never commit them unchanged.

## Portrait and gallery photos

Store approved, optimized WebP or AVIF files in `public/images/students/`. Use the stable student ID and these names:

- Formal portrait: `<student-id>.webp` (or `.avif`), set as `portrait`. This is the directory thumbnail and the main profile photo.
- Gallery photos: `<student-id>-gallery-01.webp` through `-gallery-04.webp` (or `.avif`), each referenced in `gallery` as a path string. Use `{ src, alt }` when a specific alternative description is needed.

For example, ID `approved-url-safe-id` maps to `images/students/approved-url-safe-id.webp` and `images/students/approved-url-safe-id-gallery-01.webp`. Paths are relative to `public/`; the app adds the Vite base path for GitHub Pages. Keep filenames lowercase and URL-safe. Never include an image in data unless the file exists. If no portrait is supplied, the site shows its neutral fallback; if gallery photos are absent or fail to load, the gallery is omitted. Remove EXIF/GPS metadata, check image backgrounds for private information, and confirm publication permission. See `public/images/students/README.md`.

## Spotify and social links

Add a Spotify playlist, track, or album URL in `spotifyUrl`; the site renders a safe external link and does not embed third-party content. Social links belong in `socials` under `instagram`, `tiktok`, `discord`, or `whatsapp`. Use the student's approved profile URL, not a guessed or private account. Links open in a new tab with safe `rel` attributes. Leave the field out when permission is absent or withdrawn. Do not add personal phone numbers: WhatsApp is supported for approved school/official links only and requires an HTTPS `wa.me` or `api.whatsapp.com/send` URL.

## Homeroom teacher

The separate `/teacher` page reads `src/data/teacher.ts`. Its `teacher` export is `null` until approved information is ready. To add or update the teacher, replace `null` with a `Teacher` object containing required `fullName`, `role`, and `bio`, and only add optional `portrait`, `quote`, or `socials` if approved. Store the portrait as `public/images/students/homeroom-teacher.webp` (or `.avif`) and reference it as `images/students/homeroom-teacher.webp`. To remove or temporarily hide the profile, set `teacher` back to `null`; the page will show a bilingual fallback. The directory links to this distinct page.

## Development fixtures and production safety

The three fictional development fixtures live in `src/data/students.fixtures.ts`. They are selected only when both `import.meta.env.DEV` and `VITE_ENABLE_STUDENT_FIXTURES === 'true'` are true. Production always selects `src/data/students.ts`; never put fixtures or test data in that production array.

To enable fixtures locally, put this in the ignored `.env.development.local` file and restart Vite:

```dotenv
VITE_ENABLE_STUDENT_FIXTURES=true
```

Remove that line (or the file) and restart Vite to disable fixtures. Do not store private information in environment files. Before publishing, review the production dataset and generated build to ensure no demo names or unapproved content are included.

## Before publication

1. Confirm field-by-field and image approval, including guardian approval where required by school policy.
2. Update the source data, verify all referenced image files and URLs, and check that omitted fields do not render empty sections.
3. Review ID and EN language modes, dark and light themes, keyboard focus, and mobile and desktop layouts.
4. Run `npm run typecheck`, `npm run build`, and `git diff --check`.
5. For corrections or removal requests, follow the school's approved contact and record-handling process; do not place consent documents or private submissions in this repository.
