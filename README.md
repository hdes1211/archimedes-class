# Archimedes Class

A bilingual (ID/EN) digital yearbook and long-lived class archive for SMP Budi Utomo Perak, cohort 2024–2027.

## Current milestone

**Milestone 02 — Class Directory**

Included:
- React + TypeScript + Vite foundation
- responsive editorial landing page
- restrained liquid-glass header and image treatment
- working navigation for the six main sections
- dark/light theme toggle and ID/EN language switch with local persistence
- reduced-motion support and visible focus states
- searchable, interest-filterable student directory and individual profile routes
- bilingual empty and not-found states; the public student dataset remains empty until approved profiles are ready
- profile publishing and portrait maintenance guidance in `docs/STUDENT-PROFILES.md`
- GitHub Actions deployment workflow for GitHub Pages
- `DESIGN.md`, `AGENTS.md`, and privacy guidance

The other sections are deliberate route placeholders. Student and memory datasets start empty; no real student information has been invented.

## 1. Requirements

- Node.js 22 LTS recommended (Vite currently requires Node.js 20.19+ or 22.12+).
- npm included with Node.js.
- Git.
- A GitHub account.
- Codex CLI installed and signed in.

Check versions:

```bash
node -v
npm -v
git --version
codex --version
```

## 2. Run locally

```bash
npm install
npm run dev
```

`npm install` creates `package-lock.json` on the first run. Keep that file in the repository so dependency versions remain reproducible. Open the local address printed by Vite, normally `http://localhost:5173`.

Before committing:

```bash
npm run typecheck
npm run build
```

## 3. Create the GitHub repository

Create a **public** repository named exactly:

```text
archimedes-class
```

Do not add a README, `.gitignore`, or licence from GitHub when creating it if you are pushing this starter folder as-is; those files are already included.

From this project's root folder:

```bash
git init
git branch -M main
git add .
git commit -m "chore: initialize Archimedes Class yearbook"
git remote add origin https://github.com/YOUR-USERNAME/archimedes-class.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## 4. Enable GitHub Pages

1. Open the repository on GitHub.
2. Select **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and watch the `Deploy Archimedes Class to GitHub Pages` workflow.
5. When the workflow succeeds, open **Settings → Pages → Visit site**.

Expected project-site address:

```text
https://YOUR-USERNAME.github.io/archimedes-class/
```

The `vite.config.ts` file sets `/archimedes-class/` as the production base path when the GitHub Actions environment builds the site. If you rename the repository, update that path too.

## 5. Connect Anti-Slop to Codex CLI

The Anti-Slop project documents the Codex plugin route:

```bash
codex plugin marketplace add miqdadbadjuber/anti-slop
codex plugin add antislop@anti-slop
```

Then start a **new Codex session** in this project. Check the installed plugin with:

```bash
codex plugin list
```

For new UI work, use Anti-Slop in **DURING** mode. The plugin is the quality filter; `DESIGN.md` is the visual direction. Do not duplicate or manually paste the full Anti-Slop rulebook into the project.

To update the plugin later:

```bash
codex plugin marketplace upgrade anti-slop
```

## 6. Start Codex in this repository

From the project root:

```bash
codex
```

Codex reads `AGENTS.md` for project instructions. Give it one milestone at a time. Start with `prompts/MILESTONE-01.md` if you want it to audit and finish the foundation before moving on.

## 7. Add the real class photograph

Replace `public/images/class-hero.svg` with a permitted, optimized group image. Update `heroImage` in `src/data/site.ts` if you use a different filename. Keep an original copy outside this public repository and remove EXIF/GPS metadata from the published copy.

## 8. Add actual class information

- `src/data/site.ts` — school, cohort, student count, motto, confirmed graduation date, hero image.
- `src/data/students.ts` — approved directory profiles.
- `src/data/memories.ts` — approved memory metadata and media paths.

Review `docs/PRIVACY-CHECKLIST.md` before adding identifiable information. A public repository and website are visible to everyone.

## 9. Branch and commit habits

For each feature, create a short-lived branch:

```bash
git switch -c feat/class-directory
git add .
git commit -m "feat: add class directory"
git push -u origin feat/class-directory
```

Review the change in GitHub before merging to `main`. Every successful push to `main` deploys the site automatically.

## Architecture note

GitHub Pages serves static files; it does not run a private application server or database. Keep public content in versioned files. For moderated submissions, genuinely private time capsules, accounts, or RSVP data, choose a separate service with suitable access controls. Never put private data in a public JSON file and call it secure because the interface hides it.
