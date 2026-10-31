# Engineering Fieldnotes integration

Date: October 31, 2026. Destination: C:\Coding\personal-website.

The user explicitly authorized replacing the original project's files with the reviewed redesign. Application files were copied from the hash-verified V3-reviewed source snapshot, not from an unreviewed working directory.

## Result

The original project now contains the complete Fieldnotes design: all five numbered project chapters, shorter introduction, About, research interests, contact, updated metadata and burgundy favicon.

Nine tracked files changed: src/App.tsx, src/components/Header.tsx, src/components/ProjectCard.tsx, src/data/portfolio.ts, src/styles.css, index.html, public/favicon.svg, CONTENT_SOURCES.md and README.md. Added docs/redesign/content-audit.md, the archived FINAL_REVIEW.md and this integration report. README and provenance notes were adapted to accurately describe the integrated original project.

AGENTS.md and docs/Engineering_Fieldnotes_Portfolio_Plan.md were already untracked before this task and were preserved. No blanket directory replacement, deletion, Git metadata copy or dependency installation occurred.

## Recovery

A pre-replacement backup and original hashes are saved in:
`.qa/before-fieldnotes-integration-20261031-210913/`.

V0, V1, V2 and V3 checkpoints remain in C:\workspace\portfolio-fieldnotes\.qa.

Git history remains at main / 9f66adbec361dd0a8972867265330b86592fb0bd. A new local branch was attempted, but the environment could not write .git/refs/heads/redesign/engineering-fieldnotes. Changes are uncommitted and unstaged on main. No alternate method was used to bypass that restriction.

## Fresh checks in this project

- npm.cmd run typecheck: passed.
- npm.cmd run lint: passed.
- npm.cmd run build: passed.
- Integration browser script: passed at 320, 390, 768, 1024 and 1440px in Edge 156.0.4314.58.
- Filters/counts 5/2/3, visible contents targets, all five disclosures, keyboard focus, skip link, mobile-menu Escape/focus return and anchor/header clearance passed.
- All visible resume downloads returned byte-identical original PDF content.
- No horizontal overflow with notes open or closed, page errors, console errors or warnings.
- Source/public-file hashes were compared to V3; package/lockfile, resume, CI and Vercel settings were preserved.

Logs, browser results, screenshots, replacement list and final hashes are in `.qa/integration/`.
Earlier limits still apply: physical phones, Safari/Firefox, screen readers, native browser-toolbar zoom and underlying project runtimes/evaluations are not newly verified.

## Local preview

Open http://127.0.0.1:4183/ while its server is running. Restart:

```powershell
cd C:\Coding\personal-website
npm.cmd run preview -- --port 4183 --strictPort
```

No Git commit, push, deployment, publication, remote change or Vercel change was performed. The public website remains on its previous deployment until a separately authorized release.

