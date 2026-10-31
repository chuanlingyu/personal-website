# Repository guidance

These instructions apply throughout this repository. Follow the user's current assignment and stop at its review gate.

## Read first

- Read `docs/Engineering_Fieldnotes_Portfolio_Plan.md` before redesign work. It is the source for the design brief, phases, constraints, and handoff requirements.
- Read `CONTENT_SOURCES.md`, `src/data/portfolio.ts`, and the relevant source before changing public copy.
- Treat `VALIDATION.md` as historical evidence; run fresh checks for new changes.

## Protect the original

- The original checkout is `C:\Coding\personal-website`. Do not modify it without explicit user authorization. Creating this AGENTS.md is authorized; it does not authorize redesign edits here.
- Implement the redesign in a disconnected source copy, proposed at `C:\workspace\portfolio-fieldnotes`. Verify its resolved path before writing and exclude original Git metadata, dependencies, build output, credentials, and provider-local state.
- Do not create an attached worktree, push, deploy, publish, change Vercel, or create a hosted Site without explicit authorization for that action.
- Execute only the assigned phase. Do not automatically advance phases or dispatch agents. The plan's starting assignment is Phase 1 only.
- Preserve baseline manifests, hashes, actual browser screenshots, and checkpoints in the isolated copy's ignored `.qa/`, outside `public/`.

## Implementation

- Preserve React, TypeScript, Vite, Tailwind, npm, the lockfile, and the existing build workflow. Use Node.js 24 as specified by `.nvmrc` and CI. Do not upgrade dependencies as part of the redesign.
- Use the Engineering Fieldnotes direction: warm paper, charcoal, restrained burgundy, readable serif headings, numbered project chapters, and responsive project contents.
- Preserve the exported `Project` type, `ProjectCard({ project })` interface, existing project IDs, and centralized profile/contact/resume mappings initially.
- Keep filters, counts, and contents links consistent with the visible projects. Preserve keyboard access, skip link, focus visibility, mobile-menu Escape/focus return, native disclosures, and reduced-motion support.
- Keep core contributions, results, evaluation context, and ongoing-project limitations visible without expanding notes.

## Factual boundaries

- Never invent achievements, metrics, screenshots, links, research experience, or completed integrations. Distinguish personal contributions from team outcomes.
- Grade Predictor: team course-GPA MAE of 0.159 on 15,227 held-out samples; approximately 76,000 records describes the overall dataset.
- City Skyline: road-network/API/graph/GeoJSON work; map uses bundled JSON. Frontend/API integration, integrated simulation, optimization, and runtime verification remain pending.
- Low-Vision Navigation: demonstrated C++/CMake/ONNX inference prototype; obstacle navigation, full perception pipeline, and production integration are unverified.
- Digital Diary: personal work covers friends, blocking, visibility, and authorization; do not attribute the full AI system to the portfolio owner.
- PlantRoute: personal work covers recommendations, preference-based ranking, and carbon-impact displays in a hackathon prototype. Preserve the AI coding-assistance disclosure.
- Keep private career documents and interview notes out of source, public assets, screenshots, and build output. Generated concepts are visual references, not project evidence.

## Verification and handoff

- Run the checks required by the assigned phase. Final review requires `npm run typecheck`, `npm run lint`, and `npm run build` in the isolated copy.
- For visual work, inspect actual desktop/mobile browser layouts and record screenshots. Final QA includes 320, 390, 768, 1024, and 1440px widths, 200% zoom, keyboard use, overflow, filters, anchors, resume downloads, and browser errors.
- Report the phase, working directory, checkpoint, changed files, completed/incomplete work, screenshot paths, exact checks/results, unverified claims, and deviations.
- Confirm whether the original checkout changed and whether any push, deployment, or publication occurred. Stop at the assigned review gate; obtain explicit approval before the exact release action.
