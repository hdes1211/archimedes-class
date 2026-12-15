# Student and homeroom teacher images

Store only approved, optimized WebP or AVIF images here. The directory is public and ships with the website. Obtain the required publication permission, remove EXIF/GPS metadata, and check the image background for private details before adding a file.

Use lowercase URL-safe names based on the stable student ID:

- Formal portrait and directory thumbnail: `<student-id>.webp` (or `.avif`)
- Gallery photos: `<student-id>-gallery-01.webp` through `<student-id>-gallery-04.webp` (or `.avif`)
- Homeroom teacher portrait: `homeroom-teacher.webp` (or `.avif`)

Reference paths relative to `public/`, for example `images/students/student-id.webp`. The app resolves these paths with the configured Vite base URL for GitHub Pages. Store the formal portrait in `portrait`; store up to four path strings in a student's `gallery`. An entry may use `{ src, alt }` when a specific alternative description is needed. Missing formal portraits use the neutral site fallback, and missing or failed gallery images are omitted. Do not add unused, unapproved, or fictional portraits. See `docs/STUDENT-PROFILES.md` for data entry and privacy guidance.
