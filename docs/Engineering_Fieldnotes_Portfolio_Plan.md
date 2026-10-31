# Engineering Fieldnotes Portfolio Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans, if available, to implement the assigned task only. Do not automatically dispatch agents or continue into another phase. User instructions and the assigned scope override generic workflow defaults.

**Goal:** Redesign Chuanling Yu’s existing portfolio around the third visual direction, Engineering Fieldnotes, for Summer 2027 software engineering, ML/AI internship, and undergraduate research applications.

**Architecture:** Reuse the React/TypeScript/Vite/Tailwind application and centralized portfolio data. Replace its visual composition with numbered project chapters, restrained burgundy accents, readable serif headings, and concise evidence-led content. Develop in a separate source copy and preview locally; hosting remains a later decision.

**Tech stack:** Existing React, TypeScript, Vite, Tailwind CSS and npm lockfile; Node.js 24 as specified by the repository. No framework migration or new dependency is planned.

**Spec:** The design brief in this document. The third generated concept is a visual reference, not final copy or an exact screenshot to reproduce.

**Plan version:** 1.0 — October 31, 2026. Only planning has been performed in this turn.

## 1. Design brief

### Agreed direction

The user favors the third concept over the first two: warm paper, charcoal text, burgundy chapter numbers, editorial typography, fine rules, and an index in the margin. They want something professional and less generic or AI-generated.

The design must make actual technical work easy to assess. Computer Science + Philosophy appears naturally in the introduction and short About section; it is not used to manufacture an intellectual persona.

### Proposed implementation choices

These are starting choices for the first preview, not separately approved final specifications:

- A compact header: name, Work, About, Interests, Contact, and résumé.
- One clear main heading identifying Chuanling Yu, UIUC, and Computer Science + Philosophy.
- Brief Summer 2027 availability, direct résumé access, then selected work.
- Grade Predictor is the fullest chapter; City Skyline and Low-Vision Navigation receive useful medium-length sections; Digital Diary and PlantRoute receive shorter sections.
- Every project immediately exposes its summary, personal contribution, current status or period, and useful evidence or scope limit. Longer notes may expand through native disclosures.
- Desktop: a main reading column with numbered margin markers and a narrow project contents rail. Contents links track the currently visible projects if filters are active.
- Mobile: one column, small inline chapter numbers, and a wrapping contents list. No sidebar that squeezes the reading area.
- Retain existing project filters initially. Assess their placement in the first preview; any removal should be an explicit design choice.
- Start with Georgia/system sans and the existing icon component. Add a font only if its benefit is demonstrated.
- Suggested color tokens: paper #F7F3EA, ink #272522, burgundy #6B202A, muted #655F59, rule #D6CFC4. Check actual contrast for their rendered uses.
- Main body text approximately 16–18px, line height 1.6–1.75, reading width around 65–75 characters. Supporting labels should remain comfortably readable, normally 12–14px.
- No decorative paper noise that reduces legibility. No generic geometric project illustrations, oversized empty title panels, invented quotes, or vague “people, systems, and spaces between” copy.
- Do not force every project into identical Problem / Contribution / Evidence / Next steps columns. Use only the fields that have useful, supported content.

### Alternatives considered

| Direction | Advantage | Tradeoff | Decision |
| --- | --- | --- | --- |
| Technical Editorial | Warm, memorable, visually expressive | The concept’s oversized type and generic artwork distracted from evidence | Not selected |
| Systems Index | Compact and easy to scan | Felt like a generic developer dashboard to the user | Not selected |
| Engineering Fieldnotes | Restrained editorial character and room for project explanations | Must avoid tiny marginal text, excessive reading, and simulated scholarly authority | Selected direction |

## 2. Global constraints

- Do not modify the original checkout at C:\Coding\personal-website.
- Do not push to the original GitHub repository, change Vercel, publish, or deploy without explicit approval.
- Use a separate working copy, proposed location C:\workspace\portfolio-fieldnotes. Verify its resolved path before writing.
- Do not use a worktree attached to the protected checkout unless the user later authorizes changes to its Git metadata. A disconnected source copy is sufficient.
- Preserve the current source, résumé, existing accessibility behavior, project distinctions, and authorized links.
- Do not copy private career source documents or interview notes into the website source, public assets, saved screenshots, or deployment output.
- Do not invent technical achievements, screenshots, metrics, repository links, research experience, or completed integrations.
- Preserve the distinction between individual contribution and team outcome.
- Preserve the existing package manager, lockfile, and build workflow. Do not upgrade dependencies as part of the redesign.
- Do not create a Site or migrate hosting merely to prepare a local preview. Sites hosting and Vercel are later delivery options.
- Keep one implementation owner for shared layout/style files. Parallel work should be read-only or use separate files with explicitly assigned ownership.
- Generated concept images are references only. Do not ship them as project evidence or final website screenshots.
- Make checkpoints only inside the isolated working copy. Local commits there are acceptable; no remote or production action is authorized.

## 3. Current repository baseline

Inspected October 31, 2026. Original checkout was on main at commit:

`9f66adbec361dd0a8972867265330b86592fb0bd`

The working tree was clean at inspection. Recheck before implementation; do not assume this snapshot remains current.

| File | Current role | Planned treatment |
| --- | --- | --- |
| src/App.tsx | Page sections, project filters, result counts, About, interests, contact | Recompose the page, retaining useful behavior |
| src/components/Header.tsx | Navigation, résumé, mobile menu, Escape/focus handling | Restyle and preserve accessible interactions |
| src/components/ProjectCard.tsx | Project display, contribution, Grade Predictor results, native disclosures | Rework into chapter layout while keeping its exported interface initially |
| src/components/Icon.tsx | Existing icons | Reuse |
| src/data/portfolio.ts | Project type and data; profile and interests | Audit facts and tighten copy; preserve current schema initially |
| src/styles.css | Tailwind import, tokens, layout, responsiveness, reduced-motion rules | Replace visual styling in the working copy |
| public/ | Résumé and favicon | Preserve; add only approved evidence assets |
| CONTENT_SOURCES.md | Factual provenance and accuracy limits | Preserve and update after verified content changes |
| VALIDATION.md | Historical checks and limitations | Keep historical results distinct from fresh redesign results |
| index.html | Title and metadata | Review factual metadata; defer domain changes |
| .github/workflows/ci.yml | Node 24, npm ci, lint and production build | Preserve |

The public résumé has an existing filename containing spaces and is referenced through profile.resume. Preserve that mapping; do not casually rename the asset.

The README contains setup/deployment statements from earlier local work. Reconcile stale statements during final documentation, after checking actual repository/deployment state.

### Review focus

1. A reviewer must see Grade Predictor’s evaluation context alongside its metric, including on mobile.
2. Ongoing projects must never read as fully integrated or deployed products.
3. Filters, contents links, section IDs, and expanded notes must work together without broken targets.
4. Narrow screens, long titles, 200% zoom and keyboard use must remain readable and operable.
5. Private documents, local paths, unsupported links and generated illustrative evidence must not enter the public build.

## 4. Roles and coordination

**This chat — coordinator and reviewer:** Maintain the plan, write bounded assignments, review returned evidence, identify factual/design regressions, and recommend the next step. Work done in another chat or CLI is not automatically visible here.

**You — final decision maker:** Choose between reviewable visual alternatives and approve any later integration or publication.

**Implementation chat or Codex CLI — one primary implementer:** Own the isolated checkout and changes to shared components/styles. Complete only the assigned phase.

**Optional content helper:** Produce a public-safe content/evidence report; do not edit layout or read private sources beyond authorization.

**Optional QA helper:** Independently review the exact submitted checkpoint and report findings; do not redesign or fix unrelated areas.

For each handoff, provide the latest plan, exact working directory, assigned phase, prior review decision, and relevant source files or access. A fresh chat cannot infer files or decisions from this conversation.

## 5. Phases, deliverables and gates

### Phase 1 — Preserve and establish the baseline

**Owner:** Primary implementer. **Changes:** A new isolated working copy only.

- [ ] Confirm the original checkout’s branch, commit and working-tree state.
- [ ] Create a separate source copy in a new, verified directory. Include source, public assets, lockfile and project documentation; exclude original Git metadata, node_modules, build output, credentials and provider-local state.
- [ ] Record a source file manifest and hashes so the starting point is recoverable.
- [ ] Run npm ci in the copy if dependencies are absent. Use the locked dependencies.
- [ ] Run the existing build and open a local baseline preview.
- [ ] Capture the baseline at desktop 1440px and mobile 390px, clearly labeled as actual browser screenshots. Preserve useful existing captures if available.
- [ ] Store baseline files and review artifacts locally in the working copy’s ignored .qa directory; keep them out of public/.
- [ ] Confirm the original checkout still has no changes.

**Deliverable:** Baseline manifest, working directory, initial build result, and before screenshots.

**Gate:** Baseline exists and the isolated copy works. No redesign yet.

### Phase 2 — Audit public content and available evidence

**Owner:** Content helper or implementer. **Files:** A working-copy document docs/redesign/content-audit.md; proposed changes to src/data/portfolio.ts only after review.

- [ ] Read src/data/portfolio.ts and CONTENT_SOURCES.md. Check the latest résumé or career references if accessible; note their dates.
- [ ] Produce one compact public-safe record per project: summary, personal contribution, team scope, verified result/status, supported technologies, authorized links and evidence.
- [ ] Record contradictions or newer claims separately. Do not silently promote a prototype to a completed integration.
- [ ] Distinguish evidence that exists from evidence that still needs to be obtained. Do not block the redesign because screenshots are unavailable.
- [ ] Rewrite generic introductory/About copy into short factual statements, without overstating philosophy’s connection to engineering.
- [ ] Return a proposed public-copy diff and a list of unresolved factual questions. Keep private source excerpts out of the report.

**Required accuracy checks:**

| Project | Existing factual boundary to preserve |
| --- | --- |
| Grade Predictor | Team course-GPA result: 0.159 MAE on 15,227 held-out samples. Roughly 76,000 is the overall dataset, not the held-out count. Attribute leadership/data/ML contributions separately from team results. |
| City Skyline | Road-network/API/graph/GeoJSON work. Map uses bundled JSON in the current notes. Frontend/API integration, integrated traffic simulation and optimization remain pending; runtime verification is not established. Not a skyline computer-vision project. |
| Low-Vision Navigation | Demonstrated C++/CMake/ONNX inference prototype. Do not claim verified obstacle navigation, a complete perception pipeline or production integration. |
| Digital Diary | Personal contributions concern friends, blocking, entry visibility and authorization. Do not imply ownership of the full AI system. |
| PlantRoute | Personal work concerns recommendations, preference-based attraction ranking and carbon-impact displays in a hackathon prototype. Preserve the AI coding-assistance disclosure; do not claim ownership of the full itinerary/AI system. |

**Deliverable:** Proposed copy plus an evidence inventory with source/date/status.

**Gate:** Content used in the first preview has no unresolved conflicting claims.

### Phase 3 — Build one representative design slice

**Owner:** Primary implementer. **Files:** src/App.tsx, src/styles.css, src/components/Header.tsx, src/components/ProjectCard.tsx; verified copy in src/data/portfolio.ts if needed.

**Existing interfaces to retain initially:**

- ProjectCard accepts `{ project: Project }` and remains exported from its current file.
- Project remains the exported type in src/data/portfolio.ts.
- Existing project IDs remain stable: grade-predictor, city-skyline, low-vision-navigation, digital-diary, plantroute.
- Existing profile fields and résumé URL remain the source for contact/download links.
- Filters retain All work / Applied ML / Software and correct counts.

- [ ] Apply the proposed paper/ink/burgundy tokens and readable typography.
- [ ] Recompose the header and compact introduction.
- [ ] Convert Grade Predictor into one complete chapter with its contribution, team result and evaluation context visible before expanding notes.
- [ ] Add the project contents rail/list using native anchor links. Add stable article IDs; avoid duplicate IDs.
- [ ] Keep the remaining projects functional while making clear that their visual conversion is not finished. Do not drop their facts merely to make the slice look tidy.
- [ ] Provide a desktop 1440px screenshot and a mobile 390px screenshot of the actual local page.
- [ ] Check that the completed chapter, résumé and navigation work with keyboard input.
- [ ] Run npm run typecheck and npm run build.

**Deliverable:** First local preview, two screenshots, changed-file summary and build output.

**Gate — design review:** This chat checks hierarchy, text density, authenticity, readability, and fit with the chosen direction. The user chooses whether to continue or revise the slice. Do not expand the design to all projects before this checkpoint is accepted.

### Phase 4 — Complete the portfolio

**Owner:** The same primary implementer. **Files:** Existing components/data/styles; optional src/components/ProjectContents.tsx only if extraction makes the contents logic clearer.

- [ ] Apply the accepted chapter system to City Skyline and Low-Vision Navigation, keeping their limitations visibly attached to their summaries.
- [ ] Add concise Digital Diary and PlantRoute chapters with their individual contributions.
- [ ] Use native expandable notes for secondary detail; keep core substance visible.
- [ ] Complete a brief About/skills section, clearly labeled research interests, and contact/footer.
- [ ] Keep filters functional and derive contents links from visibleProjects so every contents target exists. Preserve pressed state and live result counts.
- [ ] Restore/preserve skip links, heading hierarchy, visible focus, menu Escape/focus return, reduced motion and descriptive link text.
- [ ] Add evidence visuals only where Phase 2 established their basis. A text-first chapter is a valid final result.
- [ ] If a technical diagram is useful, build a precise SVG/HTML diagram from documented facts. Mark planned integrations explicitly, provide a textual equivalent, and avoid image-generated technical diagrams.
- [ ] Record an accepted preview checkpoint with desktop/mobile screenshots and a local source snapshot or local commit.

**Deliverable:** Complete local portfolio and updated public-safe provenance notes.

**Gate:** All five projects, navigation, résumé, contact and mobile layout are present. No placeholders masquerade as final content.

### Phase 5 — Independent review and targeted fixes

**Owner:** QA helper or this chat, followed by the primary implementer for fixes.

- [ ] Review the exact source snapshot/commit submitted by the implementer.
- [ ] Run npm run typecheck, npm run lint and npm run build on the final source.
- [ ] Inspect actual page layouts at 320, 390, 768, 1024 and 1440px, including long titles and notes expanded.
- [ ] Check 200% zoom, visible focus, skip link, full keyboard navigation and mobile-menu Escape/focus return.
- [ ] Confirm five projects under All work, two under Applied ML and three under Software unless an approved content change altered categories. Every visible contents link must have a visible target.
- [ ] Verify Grade Predictor’s numbers and their context, plus all ongoing-project qualifications.
- [ ] Check résumé downloads, internal anchors, existing contact links and the supplied Grade Predictor repository link. Record any external destination that cannot be verified.
- [ ] Check for horizontal overflow, console errors and reduced-motion regressions.
- [ ] Inspect the public build and asset list for private documents, notes, local filesystem references and accidental source disclosures.
- [ ] Record failed checks, fixes and remaining limits. Do not treat October’s historical VALIDATION.md as new proof.
- [ ] Re-run affected checks after fixes; avoid repeatedly running the whole suite when nothing relevant changed.

**Deliverable:** QA report with checkpoint ID, commands/results, actual screenshots and remaining limitations.

**Gate:** No material factual, navigation, readability or mobile defects remain. Any untested environments are disclosed.

### Phase 6 — Final approval and delivery choice

**Owner:** This chat organizes; user approves.

- [ ] Compare the preserved original and final preview side by side.
- [ ] Confirm current project status, availability, résumé and public wording.
- [ ] Present the exact final checkpoint, changed files and validation summary.
- [ ] Choose a delivery route: keep the preview only, integrate into the existing Vercel-backed repository, or prepare a separate Sites version.
- [ ] Obtain explicit approval for the exact integration/push/deployment/publication action before performing it.
- [ ] After an authorized release, verify its URL and retain the prior version/rollback path.

**Deliverable:** Approved final preview and, only if separately authorized, a verified release.

## 6. Checkpoint and handoff protocol

Use these labels, independent of whether Git is available:

| Label | Meaning |
| --- | --- |
| V0-baseline | Preserved current site before redesign |
| V1-slice | Header, intro and Grade Predictor in the proposed style |
| V2-complete | All five projects and supporting sections |
| V3-reviewed | Final fixes and validation |

Keep screenshots and source checkpoints in the same isolated workspace, not in public/. If a local repository is initialized there, do not add a remote. Record the local commit SHA with each report; otherwise provide the dated source snapshot path.

After every assigned task, the worker returns:

1. Task/phase and working-directory path.
2. Checkpoint or commit ID and files changed.
3. What was completed and what remains incomplete.
4. Screenshot files and local-preview instructions if relevant.
5. Exact checks run, their results, and unverified claims.
6. Any proposed content changes, dependencies, or deviations.
7. Confirmation of no original-checkout changes, push, deployment or publication.

This chat reviews those actual files/reports; it cannot automatically observe another chat or a CLI session. Share the resulting diff/report/screenshots or make their exact local paths available here.

## 7. Copy-paste worker assignment

Use the following with a fresh chat or Codex CLI after downloading this plan:

```text
Read the attached Engineering Fieldnotes Portfolio Implementation Plan.
Your assigned phase is: [PHASE NUMBER AND TITLE].
The protected original checkout is C:\Coding\personal-website.
The isolated working copy is [EXACT PATH; CREATE IT IN PHASE 1 ONLY].
The approved prior checkpoint is [CHECKPOINT, OR NONE].

Inspect the repository and any applicable AGENTS.md instructions first.
Execute only the assigned phase and its required checks.
Preserve React/TypeScript/Vite/Tailwind and the npm lockfile.
Do not edit the original checkout, push, deploy, publish, create a hosted
Site, upgrade dependencies, or invent project facts.
Keep private reference documents out of public content and source artifacts.
Treat the generated concept as visual guidance, not approved project copy.
If a fact is missing, preserve the current qualification and report the gap.
Return the seven-item completion report specified in the plan.
Stop at the phase's review gate.
```

For a reviewer, change the assignment to:

```text
Review checkpoint [EXACT ID] against the attached plan and content sources.
Do not change files. Prioritize factual accuracy, individual/team attribution,
mobile readability, keyboard access, broken links and missing disclosures.
Return findings with exact file locations, evidence, severity and suggested
minimal fixes. Distinguish verified failures from untested concerns.
```

## 8. Starting point

**Next assignment:** Phase 1 only. A content helper may independently prepare Phase 2 as a read-only audit, provided they do not modify shared source files.

No hosting decision or migration is needed to begin. The first meaningful design decision comes from the actual V1 desktop/mobile preview.

