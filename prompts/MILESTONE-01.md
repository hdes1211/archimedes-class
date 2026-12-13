# Codex task — Milestone 01 (Foundation)

Read `AGENTS.md`, `DESIGN.md`, `README.md`, and `docs/PRIVACY-CHECKLIST.md` before changing anything. Apply the installed Anti-Slop plugin in DURING mode for UI work.

## Goal

Complete and verify the Archimedes Class foundation without inventing class content.

## Product facts

- Name: Archimedes Class
- School: SMP Budi Utomo Perak
- Cohort: 2024–2027
- Student count: 35
- Languages: Indonesian and English
- Public GitHub Pages website
- Direction: minimal editorial yearbook with restrained liquid-glass surfaces

## Scope

1. Audit the current Vite + React + TypeScript app and compare it with `DESIGN.md`.
2. Keep the landing page responsive and photography-led. The provided abstract image is a placeholder, not a real class photo.
3. Verify all navigation destinations: Home, Students, Memories, Journey, Messages, and Archive.
4. Verify dark/light toggle and ID/EN language switch state persist after reload.
5. Check mobile layout at approximately 360px, 390px, 768px, and 1440px widths.
6. Verify keyboard navigation, focus states, semantic heading structure, image alt text, and reduced-motion behavior.
7. Keep all unbuilt sections clearly marked as in progress; do not create fake forms or fake data.
8. Verify the GitHub Pages base path and the workflow in `.github/workflows/deploy.yml`.
9. Do not add actual student data or photos.

## Validation

Run:

```bash
npm run typecheck
npm run build
```

If browser testing is available, test all links and the theme toggle at desktop and mobile widths. Check the console for errors.

## Delivery

Before reporting completion:
- Fix every build/typecheck failure.
- Run the Anti-Slop Delivery Gate and report PASS/FAIL with evidence.
- List the exact files changed.
- State anything that still requires the owner's action.
- Do not claim that the GitHub deployment is live unless the workflow has actually run successfully.
