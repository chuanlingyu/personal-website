# Final local review — Engineering Fieldnotes

> Historical review of the isolated V3 snapshot, before integration. See INTEGRATION.md for the later user-authorized replacements in the original project and fresh checks there.

Date: October 31, 2026. Workspace: C:\workspace\portfolio-fieldnotes.
Accepted basis: V0-baseline, Phase 2 content audit, and user-approved V1-slice.
The user authorized completion of all remaining local work in one stage.

## Result

All five projects now use numbered chapters. Grade Predictor is featured; the remaining four use shorter sections. About, research interests, contact and footer use the same editorial layout. The introduction removes repeated education wording. Styling is consolidated instead of layering the old green/card theme beneath the new one.

No original-checkout edits, Git initialization, remote, push, deployment, hosted Site or provider change occurred. Release is not authorized by this report.

## Source changes since V1

- src/App.tsx: shorter introduction; complete supporting sections and chapter list.
- src/components/ProjectCard.tsx: shared chapter template; visible contribution and optional scope.
- src/data/portfolio.ts: optional scope field and conservative summaries/scope from the reviewed audit.
- src/styles.css: consolidated Fieldnotes styling, responsive chapter layouts and mobile menu.
- index.html: factual title/description and matching theme color; no domain-specific metadata.
- public/favicon.svg: burgundy/paper palette.
- README.md: accurate working-copy, preview and review instructions.
- CONTENT_SOURCES.md: dated redesign provenance addendum.
- docs/redesign/FINAL_REVIEW.md: this report.

Existing Project export, ProjectCard({project}) interface, IDs, categories, profile mappings, résumé bytes, lockfile and build workflow are preserved. No new dependency or generated project illustration was added.

## Verification

| Check | Result / evidence |
| --- | --- |
| npm.cmd run typecheck | Passed |
| npm.cmd run lint | Passed |
| npm.cmd run build | Passed: TypeScript and Vite |
| Actual browser | Microsoft Edge 156.0.4314.58 using the existing Playwright installation |
| Widths | 320, 390, 768, 1024, 1440px |
| Filters / contents | 5/2/3 counts, pressed state, live counts and exactly one visible target per contents link |
| Keyboard | Skip link, visible focus, all five disclosures with Enter/Space, menu Escape/focus return, Work navigation |
| Anchors | Unique IDs; targets exist; project anchor clears sticky header by approximately 100px |
| Résumé | Each visible download activated by keyboard; downloaded bytes equal unchanged source PDF |
| Reflow | No horizontal overflow with notes closed or all notes open at all five widths |
| Browser errors | No page errors, console errors or console warnings |
| Contrast | 19 rendered text/background pairs; minimum ratio 5.68:1 |
| Enlarged content | 200% CSS content zoom, all notes open, no horizontal overflow; native browser-toolbar zoom not verified |
| GitHub destinations | Profile and Grade Predictor repository returned HTTP 200 |
| LinkedIn destination | Returned HTTP 999; availability remains unverified; existing URL preserved |
| Public output | Only HTML, compiled JS/CSS, favicon and existing résumé; no audit documents, private notes, QA files or source maps |
| Preservation | Fresh original/V0/V1/protected-artifact hash results in .qa/final/preservation.json |

Browser checks: `.qa/final/final-check.cjs`, `.qa/final/browser-results.json`.
Additional evidence: `.qa/final/contrast-results.json`, `.qa/final/content-zoom-results.json`, `.qa/final/external-links.json`.

The sandboxed command-line browser launch failed before page execution. The existing host runtime then launched the installed Edge binary by its explicit path and completed the same browser script successfully. No application fix or dependency change was needed for that runner issue.

## Visual review

Actual desktop/mobile screenshots were inspected, including the full page and the opening viewport.
The page retains the accepted V1 hierarchy and gives Grade Predictor the most detail. Later chapters are shorter; green cards and green supporting panels have been removed.

Final captures are `.qa/final/V3-reviewed-1440.png`, `.qa/final/V3-reviewed-390.png`, and `V3-overview-1440.png` / `V3-overview-390.png`.

## Distinct final self-review

A separate read of final components, data, styles, metadata and output was performed against the plan's five review-focus items. No unresolved material code or factual regression was found in the reviewed scope.

This was an author self-review, not an independent agent review. Repository instructions prohibit automatic agent dispatch, so none was used.

Decisions:
- Kept a disconnected source copy and recoverable .qa snapshots; no Git/worktree helper changes.
- Used a single shared chapter component and an optional scope field to keep factual qualifications centralized.
- Retained native anchors/disclosures and current fonts; no speculative dependencies or fabricated evidence diagrams.
- Preserved the established Grade Predictor metric context; excluded 79.2% from HTML.
- Preserved the existing PDF, including its existing contents.
- Removed unconfirmed exact summer dates from newly written contact copy while keeping Summer 2027 availability.
- No new style-mirroring unit tests; extended the existing meaningful browser checks.
- Kept full-browser zoom, physical devices, Safari/Firefox and screen-reader testing explicitly unverified.

## Limitations and release gate

Physical phones, Safari/Firefox, screen-reader use and native browser-toolbar zoom have not been verified. 200% CSS content zoom plus narrow-viewport reflow were checked separately. Project model evaluations, APIs and navigation runtimes were not reproduced; existing public qualifications remain.

No final canonical URL, social image or hosting migration is selected. Public copy uses the conservative established project status. Publication still requires review of the exact version and explicit authorization for the release action.

## Handoff

Open http://127.0.0.1:4178/ for the local preview. Restart with:

```powershell
cd C:\workspace\portfolio-fieldnotes
npm.cmd run preview -- --port 4178 --strictPort
```

Recoverable checkpoints: `.qa/V2-complete/` and `.qa/V3-reviewed/`.
Original comparison: `.qa/V0-baseline-source/` and `.qa/V1-slice/source/`.

