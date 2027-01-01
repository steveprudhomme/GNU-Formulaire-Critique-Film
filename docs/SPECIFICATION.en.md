# Requirements specification — GNU FilmCritic / GNU Formulaire Critique Film

**Revision 3 · 1 January 2027 · Application 0.1.1 (prototype) · Form 1.0.0 · Proposed for approval**

[Spécification française](CAHIER-DES-CHARGES.md) · [Roadmap](../ROADMAP.md) · [Design](design/ARCHITECTURE.md) · [Acceptance](qa/ACCEPTANCE.md)

## 1. Problem definition (solution-independent)

**Source of need.** The project owner’s requests of 28 December 2026 and 1 January 2027: use the review form during viewing, choose information sources, and share a review to Letterboxd. Clarification on 1 January: prefer the compact mobile mock-up and allow direct adjustment of the current film time. The historical fillable form is the educational starting point, not a constraint on future technology. Needs are paraphrased, for validation with Steve Prud’Homme and a pilot group.

**People affected.** Film enthusiasts, students, educators and amateur reviewers. During a film in a theatre or at home, people need to capture an impression without losing the thread. A complete form takes effort that distracts from viewing. Afterwards it is hard to find the exact scene, distinguish observation from interpretation, and gather film information from multiple sources. Reworking the text for each platform creates errors and repeated work.

**Desired outcome.** During screening, preserve key details with a time marker even without a connection. Afterwards, retrieve observations, organize them, justify an appraisal and choose the depth of analysis. People retain control of their own reviews, retrieved information and its destination. They can reuse the historical rubric, correct a source and export text they wrote themselves.

**Scope.** Before, during and after viewing: identification, notes, analysis, judgment, critical reception, archiving and chosen sharing. In scope: manual mode and source choice, Quebec French and English, phone/tablet/computer use, portability. Out of scope: film playback or recording, automatic scene recognition, automatic judgment writing, collection of third-party passwords, unauthorized extraction, publishing without consent. Preserve the historical PDF.

**Assumptions and unknowns.** The user has a compatible device and may have intermittent network access; some sources require keys and terms of use. Reference phone, acceptable number of actions, access availability and load targets require validation; no commercial capability or certified compliance is assumed.

## 2. Needs and reference journey

The first-person statements below represent the jobs to be done, not verbatim quotations from Steve. UC-01: identify; UC-02: observe; UC-03: analyze and write; UC-04: archive and export; UC-05: resume a draft. Test journey: “Film témoin”, “Le plan fixe prolonge l’attente.”, 00:12:34, 8/10 across ten criteria, personal rating 4.5/5; retrieve the text after reopening.

**Preconditions and alternatives.** User opens the tool for the first time; if network unavailable, proceeds manually. If a link is ambiguous or a source unavailable, corrects fields. If leaving before finishing, resumes draft. Before sharing, personally confirms content at the destination; can cancel and retain locally.

| ID | Paraphrased need |
|---|---|
| B-01 | During the screening, I want to record a detail, correct my position in the film and retrieve the note later, even offline. |
| B-02 | I want to choose my data sources, compare information and correct it. |
| B-03 | I want to move from observation to structured analysis based on the form. |
| B-04 | I want to write my own review and choose my rating. |
| B-05 | I want to retain, recover and share my reviews, including to Letterboxd. |
| B-06 | I want to distinguish my judgments from professional reviews and cite those sources. |
| B-07 | I want to complete the same tasks simply in my language on my device. |
| B-08 | I want a free, reliable, adaptable, privacy-respecting, documented tool. |

## 3. Traceability matrix and priorities

M = must; S = should; C = could later. V = targeted local test passed; S (status) = simulated test; I = implemented, not validated in actual use; P = planned. Combined status means partial evidence. Each T- followed by the ID is an independent scenario. Milestone indicates intended acceptance, not delivered functionality.

| Requirement | Need | Priority | Milestone / role | Test / status |
|---|---|---|---|---|
| FR-01 | B-01 | M | 0.2 / DEV | T-FR-01 / I |
| FR-02 | B-02 | M | 0.2 / DEV | T-FR-02 / V/I |
| FR-03 | B-02 | M | 0.2 / DEV | T-FR-03 / V/I |
| FR-04 | B-02 | M | 0.2 / API | T-FR-04 / S/I |
| FR-05 | B-02 | M | 0.2 / DEV | T-FR-05 / V/I |
| FR-06 | B-01 | M | 0.2 / DEV | T-FR-06 / V/I |
| FR-07 | B-03 | M | 0.2 / DEV | T-FR-07 / V |
| FR-08 | B-04 | M | 0.2 / DEV | T-FR-08 / I |
| FR-09 | B-05 | M | 0.2 / DEV | T-FR-09 / V/I |
| FR-10 | B-05 | M | 0.2 / DEV | T-FR-10 / V/I |
| FR-11 | B-06 | S | 0.3 / DOC | T-FR-11 / I |
| FR-12 | B-03 | S | 0.3 / DOC | T-FR-12 / P |
| FR-13 | B-05 | S | 0.4 / DEV | T-FR-13 / P |
| FR-14 | B-05 | S | 0.4 / API | T-FR-14 / P |
| FR-15 | B-02 | C | 0.4 / API | T-FR-15 / I/P |
| FR-16 | B-05 | C | 0.5 / DEV | T-FR-16 / P |
| FR-17 | B-03 | S | 0.3 / DOC | T-FR-17 / P |
| FR-18 | B-03 | S | 0.3 / DOC | T-FR-18 / P |
| NFR-01 | B-07 | M | 0.2 / DOC | T-NFR-01 / V/I |
| NFR-02 | B-07 | M | 0.2–1.0 / QA | T-NFR-02 / P |
| NFR-03 | B-01 | M | 0.2 / QA | T-NFR-03 / P |
| NFR-04 | B-01 | M | 0.2 / QA | T-NFR-04 / I |
| NFR-05 | B-08 | M | 0.2 / SEC | T-NFR-05 / I/S |
| NFR-06 | B-07 | M | 0.2–1.0 / QA | T-NFR-06 / P |
| NFR-07 | B-08 | M | 0.2–1.0 / DEV | T-NFR-07 / V/I |
| NFR-08 | B-08 | M | 0.2–1.0 / SEC | T-NFR-08 / I |
| NFR-09 | B-01 | M | 0.2 / DEV | T-NFR-09 / S/I |
| NFR-10 | B-08 | M | 0.2–1.0 / DOC | T-NFR-10 / V/I |
| NFR-11 | B-01 | M | 0.2 / QA | T-NFR-11 / P |
| NFR-12 | B-01 | S | 0.5 / QA | T-NFR-12 / P |

## 4. Functional requirements and acceptance scenarios

For each scenario, prepare a test profile and fictional data except for an authorized live trial. Fail: any pass criterion unmet, unexpected result or missing evidence. Scenario remains unaccepted until the owner signs the record.

### FR-01 · T-FR-01
**Requirement.** Create and resume a private review without an account.
**Setup and action.** Create “Film témoin”, rename the draft, close and reopen on the same device.
**Pass.** Draft title, text and ID are retained; no account required.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Before/after screenshot and fictional ID.

### FR-02 · T-FR-02
**Requirement.** Identify a film by an entered title or supported link.
**Setup and action.** Enter “Film témoin”, then IMDb, TMDB, Wikidata, Letterboxd and Rotten Tomatoes URLs; try a deceptive URL.
**Pass.** Recognized IDs or links without fabricated data; unsafe URL rejected or ignored; manual entry available.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Link parsing unit test, plus live screenshots pending.

### FR-03 · T-FR-03
**Requirement.** Choose one source, several sources or manual entry only.
**Setup and action.** Select each mode; in multiple mode choose Wikidata and TMDB, then merge only the chosen title.
**Pass.** Only selected sources are queried; results are distinguished; only selected fields are copied.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** mergeFields unit test; redacted network log and screenshot pending.

### FR-04 · T-FR-04
**Requirement.** Retrieve film metadata from selected authorized providers.
**Setup and action.** With an identified real film, test Wikidata, TMDB and OMDb separately, with a personal key when required; repeat with a 429 error and missing key.
**Pass.** Title, year and ID match the provider record; error identifies the source; no key or fabricated result.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Four mocked tests in providers.test.js; live record for all three still required.

### FR-05 · T-FR-05
**Requirement.** Preserve data provenance and require a choice before replacing a value.
**Setup and action.** Enter a different title, import a source result and decline replacement; repeat and authorize replacement.
**Pass.** Decline preserves the title; approval replaces it; source, URL and date remain attached to the imported field.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** mergeFields test and JSON examination, then UI trial.

### FR-06 · T-FR-06
**Requirement.** Record an observation during a film with a time marker. Allow tapping or activating the timer to set the current film position directly (HH:MM:SS) at any time, running or paused; retain 10-second back and forward controls.
**Setup and action.** Start, pause, resume; tap the timer, set 00:12:34 when paused, choose category and assessment; save “Le plan fixe prolonge l’attente.”. While running, set 00:34:26; try 00:60:01 and ±10 s controls.
**Pass.** Exact note at 754 s; manual adjustment accepted without changing earlier observations; timer continues from the new value if running and remains fixed if paused; invalid value rejected without loss; no dependency on video player.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Timer pause and reload and watch.test.js tests (0.1.1); note screenshot, manual adjustment and real timing still to verify.

### FR-07 · T-FR-07
**Requirement.** Calculate the weighted score using the ten historical criteria.
**Setup and action.** Set every score to 8/10, then N/A for one criterion, then a missing score and a zero.
**Pass.** Total weight 100%; 80/100 then renormalized 80/100; incomplete rubric provisional; zero counts, no fabricated score.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Two score tests in core.test.js and comparison rubric.

### FR-08 · T-FR-08
**Requirement.** Write and retain a complete personal review.
**Setup and action.** Enter accented multiline text, rating 4.5/5, date, tags, rewatch and spoiler warning; reopen.
**Pass.** All values reappear; personal rating is independent of rubric; no automatic send.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Screenshots and fictional JSON, real trial required.

### FR-09 · T-FR-09
**Requirement.** Export one or more reviews in CSV compatible with the Letterboxd importer.
**Setup and action.** Export the test sentence, a comma, a quote, a date and rating 4.5; preview in the importer with Steve’s consent.
**Pass.** UTF-8, documented columns and text intact; film and rating correctly matched; check duplicates; stop before publication without consent.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** letterboxdCsv test; redacted live preview screenshot.

### FR-10 · T-FR-10
**Requirement.** Retain reviews in portable formats independent of services.
**Setup and action.** Export versioned JSON and Markdown and print the summary; reimport JSON in test profile with same ID; try unknown schema.
**Pass.** Data and accents retained; no silent overwrite; invalid schema rejected; readable Markdown.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** safeBackup test and test files; browser acceptance required.

### FR-11 · T-FR-11
**Requirement.** Distinguish professional reception from personal appraisal.
**Setup and action.** Enter Quebec, country of origin and international reviews with references; show and hide this section.
**Pass.** Three separate corpora and visible references; no personal rating calculated from them; section hidden by default.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Fictional record and screenshot; educational review.

### FR-12 · T-FR-12
**Requirement.** Transfer all 97 fields into a filled copy of the LaTeX form.
**Setup and action.** Generate FR/EN variants, fill all 97 fields with distinct test values; verify fields, appearances and reopening.
**Pass.** 97/97 fields mapped, exact values and accents, readable appearances; original PDF unchanged.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Field-ID table, test PDF, AcroForm check and render. Historical test alone is insufficient.

### FR-13 · T-FR-13
**Requirement.** Import an existing diary without losing items or silently duplicating them.
**Setup and action.** Import a fictional 10-row CSV with duplicate, film, series, animation and two invalid rows; repeat.
**Pass.** All rows have an explicit outcome; duplicate flagged, types distinguished, errors reported; no silent loss.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** CSV fixture, import report and before/after row count.

### FR-14 · T-FR-14
**Requirement.** Adapt export to other platforms without unauthorized publication.
**Setup and action.** Choose an authorized destination, preview text/rating, cancel submission and test denied authorization.
**Pass.** Cancellation or denial publishes nothing; manual copy possible; publishing offered only with a valid API and explicit consent.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Provider contract, authorization evidence and simulated send; live only with consent.

### FR-15 · T-FR-15
**Requirement.** Allow an authorized connector to be added without changing the review model.
**Setup and action.** Add a fictional test adapter and run contract, error and provenance tests.
**Pass.** Same model and results interface; explicit activation, error handling and attribution.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** SDK contract and adapter test in CI; SDK documentation pending.

### FR-16 · T-FR-16
**Requirement.** Optionally synchronize reviews across devices without requiring an account.
**Setup and action.** On two fictional profiles, enable proposed mechanism, create concurrent edits, withdraw consent.
**Pass.** Visible conflict without loss; access and encryption verified; withdrawal stops sync; independent export and local mode remain available.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** RFC, threat model, anonymized sync log and conflict test.

### FR-17 · T-FR-17
**Requirement.** Switch between express, standard and in-depth flows without losing answers.
**Setup and action.** Fill “Film témoin” in express, add fields in in-depth, return to express then reopen in-depth.
**Pass.** Added answers are retained and retrievable; no hidden field is deleted.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Before/after record and round-trip test.

### FR-18 · T-FR-18
**Requirement.** Link an observation to scene analysis and relevant rubric criteria.
**Setup and action.** Link the note at 00:12:34 to one sequence and two criteria; distinguish observation, effect, interpretation and judgment.
**Pass.** Links found in both languages; original text unchanged, distinctions readable in the form.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Fictional example, mapping table and PDF.

## 5. Measurable quality requirements and scenarios

New targets are hypotheses to approve (D-01). Local or simulated trials establish neither live availability nor full compliance.

### NFR-01 · T-NFR-01
**Requirement.** Provide an equivalent experience in Quebec French and English.
**Setup and action.** Run the same “Film témoin” flow in both languages; compare labels, examples and commands; conduct human review.
**Pass.** All keys and requirements have equivalents; accents intact; no task limited to one language.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** check-web.mjs and specification check; human review checklist.

### NFR-02 · T-NFR-02
**Requirement.** Make essential tasks accessible, targeting WCAG 2.2 AA; additional goal 3.1.5.
**Setup and action.** Test keyboard alone, focus, screen reader, 4.5:1 ordinary text contrast, 200% zoom, 320 px width and dark-room readability.
**Pass.** Tasks completed without blockers; applicable AA criteria audited and findings logged; 3.1.5 evaluated separately.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** axe report plus human checks, device, browser and findings.

### NFR-03 · T-NFR-03
**Requirement.** Enable quick note-taking while watching a film. Present a compact, dark screen based on the mock-up: large editable time, play/pause controls, nine labeled category pictograms in three columns, free note field and recent timestamped observations.
**Setup and action.** Check the screen at 320 px and on the reference phone; five beginner participants save a short note then export without help. Check both languages, keyboard and manual time adjustment.
**Pass.** Nine visible, identifiable categories; no clipping or horizontal scrolling at 320 px. Proposed target: at least 4/5 record a note within 10 s and export without help; no blocker.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** watch.test.js for bilingual logical rendering, captures at 320 and 393 px; times, success, anonymized feedback and device, without excess collection.

### NFR-04 · T-NFR-04
**Requirement.** Retrieve drafts and notes without network after first successful opening.
**Setup and action.** Open online; enable airplane mode, enter “Le plan fixe prolonge l’attente.”, close, reopen offline. Test denied/cleared storage on isolated profile.
**Pass.** Text and time marker intact on same device; if storage is denied or cleared, warning and backup path; no promise after deletion.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Offline video/screenshots, version, device, browser, date and result.

### NFR-05 · T-NFR-05
**Requirement.** Do not transmit or retain secrets or review data beyond the user’s explicit choice.
**Setup and action.** Observe network before and during chosen search; inspect storage, export, files and history; enter fictional key.
**Pass.** No telemetry; only necessary requests to selected source; key not persisted/exported/committed and logs redacted.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Redacted network/storage audit; partial mocked TMDB test.

### NFR-06 · T-NFR-06
**Requirement.** Run reference journey on target devices and browsers.
**Setup and action.** Windows 11 Edge/Chrome, macOS Safari, iOS/iPadOS Safari, Android Chrome, Linux Firefox/Chromium; create, note, reopen, export.
**Pass.** Each tested combination completes journey; compatibility claimed only for tested versions; blockers corrected.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Device/version matrix, results and screenshots.

### NFR-07 · T-NFR-07
**Requirement.** Make the project buildable and verifiable from a clean clone.
**Setup and action.** From root, run npm run verify then npm run browser-test when browser is installed; record versions and artifacts.
**Pass.** Automated checks green, version/schema documented; independent browser acceptance; no key needed for mocked tests.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** CI output, Node/Python versions, SHA-256 and reproducible report.

### NFR-08 · T-NFR-08
**Requirement.** Respect rights in code, data, media, trademarks and sources.
**Setup and action.** Review NOTICE, register, licenses, provider documentation, APA-UQAM references and distributable examples.
**Pass.** GPL-3.0-or-later for project code; external rights documented separately; unauthorized data excluded; no blocking unknown license.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Inventory, terms review and approved attribution.

### NFR-09 · T-NFR-09
**Requirement.** Preserve the draft during provider failures.
**Setup and action.** With draft open, simulate offline, 429, timeout and malformed data; return to manual entry.
**Pass.** Proposed target: visible error within 20 s, draft intact, manual mode usable; invalid results not imported.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Mocked HTTP tests and real timing; redacted traces.

### NFR-10 · T-NFR-10
**Requirement.** Provide reproducible, structured bilingual manuals and specifications.
**Setup and action.** Build HTML/PDF in both languages; verify DITA 1.3 maps, Diátaxis topics, examples, references and review.
**Pass.** Two maps and FR/EN editions; ID/link check; DITA-OT and human review before claiming conformance.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Generated files, parity report, DITA-OT pending.

### NFR-11 · T-NFR-11
**Requirement.** Confirm local observation saving quickly.
**Setup and action.** On reference phone with 100 local notes, measure from save action to visible confirmation, 20 trials.
**Pass.** Proposed target: at least 19/20 durations strictly under 1 s; reopening confirms all 20 notes.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** 20 timings in ms, device, version and note count.

### NFR-12 · T-NFR-12
**Requirement.** Retain and export a representative volume of reviews without loss.
**Setup and action.** Load 100 fictional reviews of 100 short notes each; save, reopen, export and restore to a clean profile.
**Pass.** Proposed target: 10,000 notes and 100 reviews intact; JSON ≤50 MiB and export ≤10 s on reference device; report insufficient quota.
**Fail.** Any deviation from pass or missing evidence.
**Evidence.** Byte size, duration, count, hash and quota report; targets to confirm.

## 6. Design, interfaces and business rules

Design is deliberately separate: [architecture document](design/ARCHITECTURE.md), [ADR-0001](decisions/0001-web-local-first.md). Current design is a local-first PWA with separate interface, domain model, persistence, provider adapters and export. Rubric retains 10 criteria and 100% weights; N/A renormalizes; missing score renders outcome provisional. Time uses whole seconds (754 s = 00:12:34); personal rating out of five is independent. Observations and external data remain separate; no automatic publishing.

**External interfaces.** The three existing adapters use HTTPS, JSON or Web API; public Wikidata, TMDB/OMDb with personal key subject to terms. IMDb: identifier recognition; Letterboxd, Rotten Tomatoes, AlloCiné and Médiafilm: links until official access is validated. Destination CSV is UTF-8; versioned JSON is the archive and Markdown is readable text. Manual entry remains available if an interface fails. Availability, load and memory requirements are targets to confirm, not third-party service guarantees.

## 7. Review, risks, decisions and changes

**Proposed owners, to be confirmed.** PO: Steve Prud’Homme, project owner and need approver; DEV: development maintainer; API: connector owner; QA: test owner (a different person for final acceptance); DOC: educational/documentation owner; SEC: rights and security owner. Steve appoints individuals; until appointment the milestone depends on his agreement. Roles are responsibilities, not accepted commitments.

**Proposed dates.** Review this revision, reference devices and numerical targets: 15 January 2027; before 0.2: API access/rights, Letterboxd process and storage; before 0.3: PDF mapping and flows; before 0.5: sync decision. These are decision requests, not a delivery promise.

| Unknown / risk | Effect and mitigation | Owner / decision |
|---|---|---|
| D-01 Devices and NFR-03/09/11/12 targets | Incomparable results; choose devices, measurements and test budget; proposed targets only | PO/QA · 2027-01-15 |
| D-02 API access and rights | Source unavailable; manual entry, register and permission; no prohibited extraction | API/SEC · before 0.2 |
| D-03 Storage clearance | Note loss; explicit backup, warning, isolated profile test | DEV/QA · before 0.2 |
| D-04 Letterboxd import | Wrong match/duplicate; preview and stop before publication without consent | PO/API · before 0.2 |
| D-05 97 fields and translations | Loss or incorrect rendering; field-ID table, AcroForm acceptance, preserve source | DOC/QA · before 0.3 |
| D-06 Relay/sync and secrets | Cost, privacy, conflicts; RFC and threat analysis; local first | SEC/DEV · before 0.5 |
| D-07 GitHub access | Publishing blocked; local branch and archive; do not overwrite main | PO/DEV · before demo |
| D-08 Resources and licensing | Unknown third-party costs/terms; review versions, licenses and budget before procurement | PO/SEC · before 0.2 |

**Change control.** Each ordinary change identifies affected IDs, test, risk, measured cost/effort estimate and milestone in PR. A multi-component, provider, model or security change opens a bilingual RFC in docs/rfcs/ (templates included) with proposed seven-day discussion, reasoned Steve decision, objections, migration, tests and links. IDs are never reused; retire with reason and replacement. An approved baseline must be tagged separately from the software version.

## 8. Acceptance and release conditions

From root run `npm run verify`, then `npm run browser-test` when Chromium is installed; start with `npm start`. Check historical form with `python tests/test_pdf.py`. Independent [ACCEPTANCE.md](qa/ACCEPTANCE.md) gives evidence record, profiles, measures and owners. Existing tests are partial: seven unit, four mocked providers; physical device, live network, accessibility and actual Letterboxd import trials remain pending.

**0.2 exit (alpha)**: approve measurable targets, pass required M milestone requirements and archive evidence for offline flow, basic WCAG, authorized sources, CSV format and live preview. Block on text loss, corruption, silent overwrite, secret exposure, unconsented publishing or reproducible failure of the core journey. For 0.3, 0.4 and 0.5–1.0, verify affected requirements in matrix and M regressions; approve nonblocking deviations. No complete conformance, user acceptance or external authorization is claimed.

**Handover and possible supplier procurement (not commissioned).** No contract or budget approved. If needed: RFI for open solutions, costs, maintenance, dependencies and licenses; RFP with needs/IDs, proposed evaluation criteria (functionality 40%, quality and acceptance 30%, rights/portability 20%, maintenance/cost 10%), deliverables and blocking criteria. Require agreed repository and visibility, GPL-3.0-or-later project code, inventory and necessary modification/redistribution rights, proprietary exceptions approved in writing and terms reviewed by commissioning party. Handover: tag/commit, sources, versions, commands, artifacts and SHA-256, review and rebuild/deploy by another person, published source-to-instance link, responsibility transfer, documentation and correction of deviations.

## 9. References and classification

Private owner guide, latest edition consulted 1 January 2027: method applied, not reproduced or published. Project draws on public arc42, Rust RFC and IREB requirements engineering practices; no ISO/IEC/IEEE 29148 or NF EN 16271 conformance claim or reproduction of paid texts. New templates authored for project under GPL-3.0-or-later; no adaptation of an external differently licensed template. APA-UQAM references at end; teaching references in src/references-fr.tex. Proposed Dewey classification: 005.1 (programming) for technical specification; 791.43 for film manual, confirm against cataloguing edition.
