# Chuanling Yu · Engineering Fieldnotes portfolio

A responsive personal portfolio built with the existing React, TypeScript, Vite and Tailwind application. The Fieldnotes redesign uses warm paper, charcoal, burgundy accents and numbered project chapters. It needs no backend, credentials, analytics or external font service.

## Working copy and review

The reviewed Engineering Fieldnotes design has been applied to this original project at `C:\Coding\personal-website`, following the user's explicit request. The separate development copy and V0/V1/V2/V3 checkpoints remain at `C:\workspace\portfolio-fieldnotes`.
The replacements are uncommitted working-tree changes. Git branch creation was unavailable in the execution environment; Git history and the existing deployment are unchanged. Do not push or publish without explicit approval.

The integrated local preview is available at http://127.0.0.1:4183/ while its server is running.
To start it after building:

```powershell
npm.cmd run build
npm.cmd run preview -- --port 4183 --strictPort
```

If port 4183 is already in use, open that preview rather than starting another server.

## Development

Use Node.js 24 (see `.nvmrc` and CI) and the existing npm lockfile.

```sh
npm ci
npm run dev
```

Filters and project contents follow the same project selection. Core contributions, status and evaluation context stay visible; native disclosures contain additional notes.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

Fresh integration checks are recorded in `docs/redesign/INTEGRATION.md`; `docs/redesign/FINAL_REVIEW.md` is the earlier review of the isolated redesign.
`VALIDATION.md` remains the historical October 24 report.

Integration browser evidence and the pre-replacement backup are under this project's ignored `.qa/` directory. Earlier V0/V1/V2/V3 checkpoints remain under `C:\workspace\portfolio-fieldnotes\.qa`. They are not public assets and are not included in the static build. No project test framework or dependency was added.

## Content

- `src/data/portfolio.ts`: projects, individual contributions, visible scope, interests, contact URLs and résumé mapping.
- `src/components/ProjectCard.tsx`: shared project chapter; Grade Predictor includes the established team evaluation.
- `src/components/Header.tsx`: navigation with mobile Escape/focus handling.
- `src/styles.css`: design tokens, responsive layout, keyboard focus and reduced-motion behavior.
- `public/Chuanling Yu Resume.pdf`: preserved public résumé. Keep `profile.resume` in sync if its filename is ever changed.
- `CONTENT_SOURCES.md`: factual provenance and boundaries.
- `docs/redesign/content-audit.md`: review material, not website copy.

Only Grade Predictor has an authorized project repository link. Other project links and evidence assets have not been invented. Team outcomes remain distinct from personal contributions. Research is presented as interests, not prior employment or publications.

## Build and future release

`npm run build` emits the static site in `dist/`. Existing Vercel configuration and CI are retained.
This project retains its existing Git history, remotes and Vercel configuration. The reviewed redesign is now in its working tree; no commit or push was performed.

Domain-specific canonical/social-image metadata is deferred until a release target and image are approved. No hosting migration, repository push or deployment occurred.

## Accessibility

One main heading, semantic landmarks, skip link, visible focus, native disclosures, live filter counts, responsive contents links, reduced motion, accessible downloads and announced external-tab behavior. See the fresh review report for tested viewports and remaining limits.
