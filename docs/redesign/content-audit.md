# Phase 2 — Public content and evidence audit

Audit date: October 31, 2026. Accepted prior checkpoint: V0-baseline. Scope: proposed copy only, for review. No application edits or redesign implementation.

## Read this before approving copy

The copy below preserves the established factual boundaries. “Supported” means a claim appears in the authorized portfolio provenance or current résumé; it does not mean the underlying project was run or its evaluation independently reproduced during this audit. No new project runtime, integration, usability, or deployment result has been verified.

Only the passages labeled **Proposed public copy** are proposed website text. Evidence notes, source labels, contradictions, and questions are review material. Do not publish this audit as page content or place it in public assets.

S1–S7 refer to the dated source inventory below. Preserve project IDs, organizations, roles, periods, categories, profile links, and résumé mapping unless an explicitly reviewed change says otherwise. The proposed copy remains compatible with the existing Project fields; visible status/result text can be composed from the existing data during a later authorized implementation phase.

## 01 — Grade Predictor

ID: `grade-predictor`. Applied ML · ACM SIGAIDA · Team Lead · February–May 2026. Historical team project; no current deployment claim. Sources: S1, S2, S3, S4, S5.

**Proposed public copy**

- **Summary:** An ML web app for estimating performance in planned UIUC courses from historical course data and student information.
- **My contribution:** I led a four-person team and worked on data preparation, feature engineering, model training and evaluation, and integrating predictions into the web app.
- **Team result, visible with the summary:** The team’s course-GPA model achieved 0.159 MAE on 15,227 held-out samples. The overall dataset contained roughly 76,000 course records. These project evaluation results do not guarantee future grades.
- **Optional expanded note:** I used Python and pandas for GPA conversion, instructor aggregation, outlier filtering, and categorical encoding, then trained and evaluated Random Forest and Gradient Boosting regressors with scikit-learn. The team also framed student predictions relative to a student’s usual performance baseline.
- **Technologies:** Python · pandas · scikit-learn.
- **Link label:** View code for Grade Predictor — https://github.com/chuanlingyu/grade-predictor.

**Attribution, status, and evidence**

Leadership, preprocessing, training/evaluation, and prediction integration are individual contributions supported by S2/S4/S5. The application and reported evaluation are team outcomes. Course-GPA MAE must never be presented as a student-level prediction result, a personal accuracy score, or a deployed-service guarantee.

Existing evidence: the authorized repository URL, the public résumé’s matching MAE/sample-count claim, and the October 24 provenance record. Repository retrieval through the web tool failed with a cache miss on October 31; this does not establish that the repository is private, broken, or absent. No repository files or evaluation artifacts were inspected in this phase, and no training/evaluation was run. V0 screenshots demonstrate portfolio presentation only.

Evidence still useful: an immutable evaluation report or notebook identifying dataset version, split method, target, selected model, and the 15,227 samples; a commit demonstrating prediction integration; an actual app capture if available. None is required merely to make a text-first design preview.

Review question Q1 covers the additional résumé metric, which is intentionally excluded from the proposed text.

## 02 — City Skyline

ID: `city-skyline`. Software · UIUC team project · Team Member · September 2026–present in the sources. Sources: S1, S2, S3, S4, S5.

**Proposed public copy**

- **Summary:** A road-network design prototype using graph and GeoJSON representations of intersections and road segments.
- **My contribution:** I work on FastAPI endpoints for road-network nodes and edges, response schemas, router and service organization, and graph/GeoJSON representations.
- **Status and limits, visible with the summary:** In progress. The map uses bundled JSON. Frontend/API integration, integrated traffic simulation, and optimization remain pending; runtime verification is not established.
- **Optional expanded note:** The team is prototyping an interactive road-network tool with a React/TypeScript frontend and a FastAPI backend. Existing project notes identify node and edge API implementations, but they do not establish a working integrated application.
- **Stack label:** Team stack: React · TypeScript · FastAPI. My described work: API design · graph representations · GeoJSON.
- **Project link:** None currently authorized in the portfolio; omit the link control.

**Attribution, status, and evidence**

The team’s goal is an interactive traffic-network tool. Personal claims concern API and data representations. Do not imply sole frontend ownership, a running traffic simulator, optimization results, or computer-vision skyline analysis.

Existing evidence: S1/S2’s dated scope record and S4/S5’s corroborating road-network/GeoJSON description. The résumé lists Leaflet in the team prototype stack, but this audit has not inspected that implementation. No project repository, runtime log, API response capture, or integrated demo was supplied or inspected here. “Repository contains implementations” is a statement recorded by earlier sources, not a fresh code-verification result.

Evidence still useful: an authorized repository/commit for the node and edge endpoints, example GeoJSON/schema output, and a reproducible API run. To strengthen integration or simulation claims, obtain an actual frontend/API trace and simulation/optimization demonstration first. Keep current qualifications until then. See Q2.

## 03 — Low-Vision Navigation

ID: `low-vision-navigation`. Applied ML · ACM SIGAIDA · Perception Team Member · September 2026–present in the sources. Sources: S1, S2, S3, S4, S5.

**Proposed public copy**

- **Summary:** A C++ inference prototype for a team project exploring low-vision navigation.
- **My contribution:** I configured a CMake-based C++ project with ONNX Runtime and built a prototype for model-session setup, input-tensor preparation, inference, and output inspection.
- **Status and limits, visible with the summary:** In progress. The demonstrated scope is an inference prototype; obstacle navigation, a complete perception pipeline, and production integration have not been verified.
- **Optional expanded note:** The team’s goal is to help people with low vision navigate their surroundings, including obstacles. My contribution so far concerns the inference setup and execution path.
- **Technologies:** C++ · CMake · ONNX Runtime.
- **Project link:** None currently authorized in the portfolio; omit the link control.

**Attribution, status, and evidence**

Inference setup is the individual contribution; navigation assistance is the team’s intended outcome. The résumé’s navigation-system wording describes purpose, not evidence of obstacle avoidance. No runtime, model-quality, navigation-safety, accessibility, or user-testing claim is established by this audit.

Existing evidence: S1/S2 record a demonstrated prototype; S4/S5 corroborate its session/tensor/inference/output scope. The demonstration itself, project code, model file, and logs were not available for inspection here.

Evidence still useful: an authorized code checkpoint, CMake build/run instructions, model/input/output description, and a sanitized actual inference trace. A complete perception or navigation claim needs separate end-to-end evidence. Do not invent latency, detection accuracy, supported devices, or successful obstacle avoidance. See Q3.

## 04 — Digital Diary

ID: `digital-diary`. Software · ACM SIGCHI · Team Member · October 2025–May 2026. Historical contribution period. Sources: S1, S2, S3, S4, S5.

**Proposed public copy**

- **Summary:** Social and privacy controls for a team journaling application.
- **My contribution:** I contributed friend management, blocking, and authorization checks for private, friends-only, and public journal entries.
- **Scope, visible with the summary:** My work focused on social relationships and entry visibility within the larger application.
- **Optional expanded note:** The team built an AI-enhanced journal. I worked on adding and removing friends, blocking users, and checking entry visibility; I did not implement the full AI system.
- **Focus labels:** Privacy · Authorization · HCI. These describe work areas, not a verified implementation stack.
- **Project link:** None currently authorized in the portfolio; omit the link control.

**Attribution, status, and evidence**

The AI-enhanced journaling application is the team project. Relationship management and entry authorization are personal contributions. S4/S5 specify server-side visibility checks, but the proposed concise wording avoids implying that this phase audited their security or completeness. A past contribution period does not prove that the entire product shipped.

Existing evidence: S1/S2’s attribution and S4/S5’s matching social/privacy account. No project repository, tests, screenshots, usage metrics, or deployed product were inspected here.

Evidence still useful: an authorized contribution diff and tests covering private/friends/public access and blocking interactions. Use synthetic journal content for any future screenshot. Do not add user counts, privacy guarantees, encryption claims, or a specific framework without evidence. See Q4.

## 05 — PlantRoute

ID: `plantroute`. Software · HackIllinois · Team Member · February 2026. Hackathon prototype. Sources: S1, S2, S3; absent from S4/S5.

**Proposed public copy**

- **Summary:** Recommendations and carbon-impact displays for a sustainable travel-planning hackathon prototype.
- **My contribution:** I contributed personalized activity recommendations, attraction ranking based on traveler preferences, and carbon-impact displays.
- **Scope and disclosure, visible with the summary:** A team hackathon prototype. I used AI coding tools extensively for implementation and debugging; my contribution did not cover the full itinerary-generation or AI system.
- **Optional expanded note:** The team explored multi-day itineraries and travel options with estimated environmental impact. My work concerned recommendations, preference-based attraction ranking, and displaying those estimates.
- **Focus labels:** Recommendations · AI-assisted prototyping. No additional framework is established for the public page.
- **Project link:** None currently authorized in the portfolio; omit the link control.

**Attribution, status, and evidence**

The travel planner and itinerary-generation scope belong to the team. The limited personal features and AI-assistance disclosure come from S1/S2. No quantitative carbon reduction, validated emissions calculation, full itinerary ownership, or production integration is established.

Existing evidence: the October 24 portfolio provenance and existing public copy. Omission from the latest résumé is not evidence that the project did not occur. The underlying career/interview references could not be retrieved in this audit, so these claims have weaker independent corroboration than the four résumé-listed projects.

Evidence still useful: user confirmation of current wording, an authorized hackathon submission/repository or contribution record, and the source/method for displayed carbon estimates if the page is to explain them. Do not invent a submission URL, award, emissions methodology, or demo. See Q5.

## Proposed introduction, About, and surrounding copy

**Proposed public copy — introduction**

- **Main heading:** Chuanling Yu — Computer Science + Philosophy at UIUC.
- **Introduction:** I study Computer Science + Philosophy at the University of Illinois Urbana-Champaign, with a minor in Statistics. My project work spans applied machine learning, data preparation, and software development.
- **Availability:** Seeking Summer 2027 software engineering and ML/AI internships and undergraduate research opportunities.
- **Actions:** Selected work · Download résumé.

**Proposed public copy — About**

I’m a UIUC undergraduate, graduating in May 2028. My strongest project experience is in Python, data preparation, and model evaluation. I’m developing my skills in C++, APIs, frontend and backend development, and computer vision through team projects.

I’m looking for opportunities to contribute to engineering work and learn the research process, from reading papers and framing questions to experiments and evaluation.

- **Foundation:** Python · pandas · scikit-learn · data preparation · model evaluation.
- **Developing:** C++ · React · TypeScript · FastAPI · computer vision · ONNX Runtime.

**Other proposed replacements**

- Work heading: “Selected work.” Supporting line: “Team projects, my contributions, and the results and limits of each.”
- Research heading: “Research interests.” Retain the existing three topics and their status as interests; do not imply research employment or publications.
- Contact heading: “Contact.” Supporting line: “For internship and undergraduate research opportunities, email me or download my résumé.”
- Footer: name and back-to-top control; remove the generic “Made with curiosity and care” line.
- Optional metadata title: “Chuanling Yu — UIUC Computer Science + Philosophy.” Optional description: “Selected software and applied machine-learning projects, individual contributions, and research interests from UIUC undergraduate Chuanling Yu.” Domain and hosting metadata remain deferred.

Education/graduation are corroborated by S4/S5. Skill levels and availability come from S1/S2 and existing page copy. Keep exact mid-May–mid-August dates and broad U.S. availability out of newly written copy until Q6 is answered; preserve existing source unchanged in this phase. No GPA, awards, phone number, additional language inventory, or invented philosophy/engineering persona is proposed.

## Proposed change map — for review only

- In `src/data/portfolio.ts`, replace the five summaries, contribution wording where specified, and supporting details with the proposed passages above after approval. Retain IDs, numbering, organizations, roles, periods, category membership, existing technology arrays, and the single supplied project repository link. Stack/focus distinctions are proposed display labels, not a new schema requirement.
- In `src/App.tsx`, replace the generic hero, About, section, contact, and footer wording with the proposed passages. Preserve résumé/contact bindings. No source patch has been applied.
- In a later authorized chapter layout, keep Grade Predictor’s result and sample context visible together, City Skyline/Low-Vision limitations adjacent to their summaries, and PlantRoute’s prototype/AI-assistance disclosure visible. Current expandable-note placement is not enough for these essentials.
- In `index.html`, consider the optional title/description only after approval. Do not change canonical URLs, hosting, or social-preview assets as part of this audit.
- When approved copy is eventually applied, update factual provenance separately; do not overwrite historical validation as if it were a fresh result.

## Source inventory and dates

- **S1 — Engineering Fieldnotes Portfolio Implementation Plan, version 1.0, October 31, 2026:** inspected in the isolated copy. Establishes the chosen direction, project boundaries, phase scope, and review gate. It is a design/accuracy specification, not primary runtime evidence.
- **S2 — CONTENT_SOURCES.md:** initial review October 22; audit updates October 24, 2026. Inspected directly. Records the user’s October 24 evaluation/sample-count and City Skyline clarifications. It summarizes earlier sources, not a new reproduction of their results.
- **S3 — Accepted V0 application source, inspected October 31, 2026:** `src/data/portfolio.ts`, `src/App.tsx`, `src/components/ProjectCard.tsx`, `src/components/Header.tsx`, and `index.html`. These establish current copy, controls, links, hard-coded metrics, and placement. Exact starting files are preserved by the V0 snapshot/hash manifest. Source inspection alone does not verify the projects described.
- **S4 — Current local public résumé:** `public/Chuanling Yu Resume.pdf`, one page, 88,435 bytes; SHA-256 `CD176AF85D2A9EA03D464C5AA6B81FF4A23C7A43B529C81E13C8C98D2B6AA106`. Text and link annotations read October 31. Filesystem last-write date October 30, 2026 is a file timestamp, not a self-declared content revision. PDF metadata contains no explicit revision date. Preserved unchanged.
- **S5 — Connected current résumé:** “Chuanling Yu Resume,” provider modification time October 30, 2026 at 17:08:54.971 UTC; fetched read-only October 31 after Drive metadata discovery. Its material project/education statements agree with S4. The native document and PDF are not claimed to be byte-identical. Only public-safe factual synthesis is included here; no raw Drive document export was saved.
- **S6 — Earlier authorized career references:** Career Master Context, Projects & Interview Stories, and Internship & Research Search Profile, each recorded by S2 as updated October 17, 2026. Not present in the isolated docs folder and not located through exact-title and broader title searches in the connected work Drive. Their current contents and any newer revisions are unavailable for this audit. This is not a claim that they do not exist elsewhere. No private excerpts were copied.
- **S7 — Supporting historical/local artifacts:** README and VALIDATION.md inspected as context; validation is dated October 24. Accepted V0 captures and checks are dated October 31. They establish website rendering/serving, not project performance. The Grade Predictor repository URL was attempted October 31 through the web tool; cache-miss retrieval failure leaves repository contents and current availability unverified in this phase.

Search boundaries: used the Drive account matching the portfolio owner. Only the current résumé content was fetched; unrelated application trackers, CV/cover-letter files, and unrelated project documents were not opened. Older résumé archive/PDF search results were not treated as newer sources.

## Contradictions, newer claims, and factual questions

1. **Q1 — Grade Predictor evaluation:** S4/S5 add a claim that 79.2% of predictions are within 0.25 GPA points. Is this the same course-GPA model and the same 15,227 held-out samples? Can an evaluation artifact identify the model, split, and calculation? The proposed copy retains only the established 0.159/15,227/~76,000 claims. No new percentage is proposed. Exact model selection and split methodology remain unknown; do not invent them.
2. **Q2 — City Skyline status:** Since the October 24 clarification, has frontend/API integration, runtime verification, simulation, or optimization changed? If so, provide the supporting checkpoint/demo and confirm which work is yours. The October 30 résumé adds Leaflet but does not establish completed integration; this is compatible with the qualified proposed copy. No status promotion or additional technology tag is proposed.
3. **Q3 — Low-Vision Navigation status:** Is the inference prototype still the latest demonstrated milestone? Any newer perception/navigation integration needs a dated demonstration and contribution attribution. Until confirmed, retain the current limitations.
4. **Q4 — Digital Diary scope:** Does the stated friends/blocking/visibility contribution remain accurate, and is any repository or synthetic-data demonstration authorized for public linking? No stack, production-readiness, or comprehensive privacy/security claim is proposed.
5. **Q5 — PlantRoute confirmation:** Confirm the project name, February 2026 period, individual features, and extensive AI coding assistance. It is omitted from the latest résumé, while the original career references were unavailable. Preserve the narrow existing account pending review; do not treat omission as a contradiction or silently drop its disclosure.
6. **Q6 — Profile and availability:** Confirm the degree/minor, May 2028 graduation, Summer 2027 search, and whether mid-May–mid-August/U.S.-wide availability still apply. The résumé corroborates education, but it does not state summer availability. Broad availability wording is carried forward from authorized existing copy, not independently reconfirmed here.
7. **Q7 — Source and résumé provenance:** Can current versions/locations of the three October 17 references be provided if their facts have changed? S2 calls the old source “My Resume” with an October 17 modification date; the current connected document is titled “Chuanling Yu Resume” and modified October 30. The local PDF is 88,435 bytes, while historical validation recorded 89,614 bytes. This is a version/provenance discrepancy, not proof of a faulty PDF. Which version should remain the eventual public download? The accepted V0 PDF and mapping remain untouched.
8. **Q8 — Public evidence permissions:** Are any code checkpoints, actual screenshots, or demos for the four currently unlinked projects approved for publication? None is required to continue a text-first design after review. Preserve existing contact URLs; the PDF’s HTTP profile links point to the same account paths as the source’s HTTPS versions. Its existing portfolio link is not authorization to change hosting or deployment.

No direct contradiction was found between the proposed conservative project claims and S4/S5. Important evidence gaps remain, especially the unretrieved original references and unreproduced evaluations. “No contradiction found” must not be read as a project certification.

## Review gate

Phase 2 deliverable is ready for review. Application source, résumé, dependencies, and V0 artifacts remain unchanged. No Phase 3 work is authorized by this report.

For the first preview, approve the proposed conservative copy or supply corrections. Q1’s extra metric and any stronger integration/navigation claims are excluded pending evidence. Current-status and PlantRoute confirmation remain explicit user questions; they have not been silently resolved. Missing screenshots alone need not block a text-first preview.
