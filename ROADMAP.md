# Feuille de route / Roadmap

**2027-01-01 — GNU Formulaire Critique Film + GNU FilmCritic — révision documentaire / Documentation revision 5**
Légende / Legend: [x] livré et vérifié au niveau indiqué / delivered and checked at stated level; [ ] à faire, même si code ébauché / pending even if initial code exists. Les versions du PDF et de l'application sont indépendantes. / PDF and app versions are independent.

## A. Formulaire / Form v1.0.0 (2026-12-30)

Responsable / Owner: maintenance documentaire / documentation maintenance.
- [x] PDF français LaTeX remplissable, 14 pages, 97 champs. / Fillable French LaTeX PDF, 14 pages, 97 fields. Test: `python tests/test_pdf.py`.
- [x] 16 notes pédagogiques et bibliographie UQAM-APA, limites documentées. / 16 pedagogical notes and bibliography, limitations documented.
- [x] Grille de 10 critères, poids total 100 %. / 10-criterion rubric, 100% total weight.
- [x] Dépôt local, licence GPL-3.0-or-later, commit initial et étiquette v1.0.0; publication PDF et archive GitHub vérifiée le 2026-12-30. / Local repo, initial commit/tag, public release assets verified.
- [ ] Synchroniser l'intégralité de l'historique et des fichiers avec GitHub, sans écrasement de commits distants. / Synchronize full history and files with GitHub without overwriting remote commits.
- [ ] Traduire le PDF et les 16 fiches pédagogiques en anglais, vérifier parité des champs. / Translate PDF and 16 notes, verify field parity.
- [ ] Revérifier les vidéos et métadonnées incomplètes. / Reverify incomplete source metadata.
- [ ] Tester PDF lecteurs Windows, macOS, Linux et mobiles; accessibilité clavier et lecteur d'écran. / Test PDF readers and accessibility.

## B. Application / App v0.1.0 — fondations / foundation

Responsable / Owner: maintenance technique / technical maintenance; revue du propriétaire / owner review.
Livrable / Deliverable: prototype PWA, cahier FR/EN, manuels de démarrage, dépôts et tests.
Recette / Acceptance: `npm run verify`; `npm start`; créer une critique, sauvegarder et exporter.
- [x] Restaurer la base Git v1.0.0 et auditer le roadmap; lire le guide privé de projet. / Restore Git baseline, audit roadmap, read private project guide.
- [x] Cahier des charges bilingue, décisions d’architecture, règles de contribution, sécurité, gouvernance, droits et glossaire. / Bilingual requirements, architecture, contribution, security, governance, rights, glossary.
- [x] Ébauche exécutable PWA (interface FR/EN, navigation avant/pendant/après/export), test de syntaxe et parité des libellés. / Runnable PWA skeleton, syntax and label parity checked.
- [x] Modèle JSON v1, persistance IndexedDB implémentée, sauvegarde JSON et restauration validée au niveau modèle. / JSON v1, persistence implemented; backup/restore model tested.
- [x] Moteur de chronomètre, catégories et grille pondérée (tests unitaires); interface de prise de notes incluse. / Timer/categories/rubric engine tested; viewing UI included.
- [x] Sélection unique, multiple et manuelle; adaptateurs Wikidata/TMDB/OMDb implémentés, reconnaissance des liens et fusion testées. / Source selection and adapters implemented; URL parsing and merge tested. Quatre tests d’adaptateurs simulés réussis; aucune validation réelle. / Four mocked adapter tests passed; no live validation claim.
- [x] Export CSV Letterboxd et Markdown, modèle et format testés; liens et copie manuelle; synthèse imprimable. / CSV/Markdown format tested, copy/links and print summary implemented.
- [x] Manuel FR/EN, cartes DITA et éditions HTML/PDF générées par sous-ensemble local. / FR/EN manuals, DITA maps and local subset renderer.
- [x] 11 tests du modèle et des connecteurs simulés; vérification du PDF historique et génération des documents FR/EN. / 11 model and mocked connector tests; PDF validation and bilingual docs generation.
- [x] Modèles d’issues/PR, workflow CI configuré, registre de validation. / Issue/PR templates, CI configured, validation record.
- [ ] Essai réel de bout en bout dans Chromium; puis iOS/Android et autres navigateurs. / Real end-to-end Chromium then mobile and cross-browser tests.
- [ ] Valider un appel réel à chaque API et les limites des clés; respecter les exigences d’attribution (incluant les marques TMDB applicables). / Validate live requests, key limits and attribution.
- [ ] Importer un CSV d’essai dans Letterboxd, contrôler correspondance, date, doublons et texte; ne pas publier sans confirmation. / Validate actual Letterboxd import, match, date, duplicates and text.
- [ ] Valider les contacts de maintenance et code de conduite; confirmer DCO. / Confirm maintainer/conduct contacts and DCO.
- [x] Publier une [branche de démonstration](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/tree/demo/filmcritic-v0.1.0) et [activer GitHub Pages](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/) en HTTPS (2027-01-01; déploiement réussi et navigation Avant/Pendant/Après/Exporter FR/EN vérifiée); Wikidata et saisie manuelle, TMDB/OMDb désactivés pour la démo publique. / Publish a demo branch and enable HTTPS Pages (successful deployment and FR/EN screen navigation verified); Wikidata and manual entry; TMDB/OMDb disabled in the public demo.
- [ ] Recette complète hors ligne et installation PWA, tests réels des sources, synchronisation intégrale de la branche de développement (API GitHub 403). / Full offline and PWA installation acceptance, live source trials, full development-branch synchronization (GitHub API 403).

### B.1. Révision documentaire r2 (application 0.1.0 inchangée) / Documentation revision r2 (app 0.1.0 unchanged)

Objectif / Objective: appliquer la dernière version du guide du propriétaire, du 2027-01-01; distinguer exigences, conception et preuves. / Apply the owner’s latest guide, dated 2027-01-01; separate requirements, design and evidence.
Responsable / Owner: DOC et DEV pour la rédaction et les tests; Steve (PO) pour approbation; QA à nommer. / DOC and DEV for writing and tests; Steve (PO) for approval; QA to appoint.
Livrables / Deliverables: [cahier FR](docs/CAHIER-DES-CHARGES.md), [specification EN](docs/SPECIFICATION.en.md), [architecture](docs/design/ARCHITECTURE.md), [plan de recette / acceptance plan](docs/qa/ACCEPTANCE.md), [RFC](docs/rfcs/README.md).
Recette / Acceptance: `npm run verify`; 8 besoins, 30 exigences (18 FR et 12 NFR), 30 essais uniques, parité FR/EN; PDF et HTML générés, historique et prototype préservés. / 8 needs, 30 requirements (18 FR/12 NFR), 30 unique tests, language parity; PDF and HTML generated; preserve history and prototype.

- [x] Lire la dernière version du guide privé (Drive, modification 2027-01-01) sans le redistribuer. / Read latest private guide without redistributing it.
- [x] Définir problème sans technologie, public, besoin, périmètre, exclusions, hypothèses et parcours témoin (B-01–B-08). / Define technology-independent problem, audience, need, scope, exclusions, assumptions and reference journey.
- [x] Conserver FR-01–FR-16 et NFR-01–NFR-10; compléter FR-17–FR-18 et NFR-11–NFR-12; relier à 30 tests avec réussite, échec, preuve, priorité, responsable et jalon. / Preserve existing IDs, append four; link all 30 tests to pass, fail, evidence, priority, owner and milestone.
- [x] Séparer conception, contrats d'interface, données et règles; plan de recette, conditions bloquantes, RFI/RFP si mandat externe; gabarits RFC originaux et bibliographie. / Separate design, interface contracts, data and rules; acceptance plan, blockers, conditional RFI/RFP, original RFC templates and references.
- [x] Contrôler la traçabilité et parité dans la commande standard, générer et vérifier les cahiers bilingues. / Check traceability/parity in standard command, generate and inspect bilingual specifications.
- [ ] Approbation de la base r2 par Steve, nomination des responsables et validation des cibles (D-01; décision proposée 2027-01-15). / Steve’s approval of r2 baseline, appoint owners and validate targets (D-01; proposed decision 2027-01-15).
- [x] Publier le ROADMAP, les cahiers FR/EN et leurs références dans une [branche documentaire GitHub](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/tree/docs/filmcritic-spec-r2) distincte, vérifiée le 2027-01-01. / Publish the roadmap, FR/EN specifications and references to a separate documentation branch, verified 2027-01-01.
- [ ] Synchroniser intégralement r2 et la branche de développement, y compris l’historique et les outils, sans écraser main; permission d’écriture API refusée (403). / Fully synchronize r2 and development branch, including history and tools, without overwriting main; API write permission refused (403).

### B.2. v0.1.1 — écran de visionnement compact / compact viewing screen

Exigences / Requirements: FR-06, NFR-01–03 (T-FR-06, T-NFR-01–03). Demande Steve, 2027-01-01; aucun changement du schéma JSON ni du PDF historique. / Steve’s request, 2027-01-01; no JSON schema or historical PDF change.

- [x] Reprendre la maquette : fond charbon, chronomètre lisible, commandes compactes, neuf pictogrammes avec libellés dans une grille 3 × 3, observation libre et dernières observations horodatées; conserver les appréciations et le mode discret. / Implement the mock-up: charcoal background, readable timer, compact controls, nine labeled pictograms in a 3 × 3 grid, free text and recent timestamped observations; retain assessment and discreet mode.
- [x] Toucher ou activer le grand chronomètre pour régler HH:MM:SS directement, en marche ou en pause; maintenir ±10 s, refuser un temps invalide et préserver les repères antérieurs; progression réelle si durée connue. / Tap or activate the large timer to set HH:MM:SS directly, running or paused; keep ±10 s, reject invalid time and retain earlier timestamps; show actual progress if duration known.
- [x] Cahiers des charges r3 FR/EN, tutoriel, tests ciblés du réglage manuel, de la progression et de l’interface bilingue. / FR/EN r3 requirements, tutorial, targeted manual time, progress and bilingual UI tests.
- [ ] Recette à 320/393 px et sur appareils réels, audit clavier/lecteur d’écran, hors ligne, mesures NFR-03 et validation de la maquette par Steve. / Acceptance at 320/393 px and on real devices, keyboard/screen reader audit, offline, NFR-03 measurements and mock-up approval by Steve.
- [x] Publier la [démo 0.1.1](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/?v=0.1.1) et vérifier sur navigateur réel le réglage manuel en pause et en marche, le rejet de 00:60:01, les notes horodatées préservées et la bascule FR/EN. / Publish demo 0.1.1; verify manual adjustment paused and running, invalid timestamp rejection, retained note times and FR/EN switch in live browser.

### B.3. v0.1.2 — évaluation, export et thèmes / rating, export and themes

Exigences / Requirements: FR-07, FR-09–10, FR-12, FR-14, FR-19–22, NFR-01–02. Maquettes du propriétaire, 2027-01-01; 34 exigences traçables (22 FR + 12 NFR). / Owner mock-ups, 34 traceable requirements.

- [x] Grille harmonisée : dix curseurs 0–10, poids historiques, total /100, équivalent indicatif /5, options non évalué/sans objet et justification; note personnelle indépendante. / Harmonized rubric with ten sliders, historical weights, weighted score, indicative equivalent, missing/N/A states, justification and independent personal rating.
- [x] Six cartes de sortie avec pictogrammes : PDF de synthèse imprimable, Markdown, CSV Letterboxd, JSON, HTML autonome, BibTeX des données et liens connus. / Six file cards: printable summary PDF, Markdown, Letterboxd CSV, JSON, standalone HTML and known-data BibTeX.
- [x] Cinq destinations avec aperçu, copie et ouverture manuelle : Letterboxd, IMDb, Rotten Tomatoes, AlloCiné, Facebook (court ou long). Aucun envoi automatique. / Five targets with preview, copy and manual opening; Facebook short/long. No automatic submission.
- [x] Jour/Nuit dans l’en-tête, choix local mémorisé; mode discret sombre sans effacer la préférence. / Header Day/Night preference stored locally; discreet mode stays dark without erasing preference.
- [x] Cahiers r4 FR/EN, RFC, manuels, tests unitaires de conversion, sécurité HTML, BibTeX, aperçus et thèmes. / r4 bilingual requirements, RFC, manuals and focused tests.
- [ ] Recette navigateur et appareils: sliders à 320/393 px, clavier, contraste des deux palettes, persistance; ouvrir et examiner les six fichiers. / Browser and device acceptance, keyboard, contrast, persistence, open all six outputs.
- [ ] FR-12 : générer le formulaire LaTeX réellement rempli (97 champs), FR/EN; ne pas confondre avec la synthèse imprimable. / Generate the actual filled LaTeX form (97 fields) FR/EN, distinct from the printable summary.
- [ ] Vérifier le CSV dans l’importateur Letterboxd et les règles de chaque plateforme; ne connecter une API de publication qu’après autorisation et confirmation explicite. / Verify actual CSV import and platform rules; connect publication APIs only after authorization and explicit confirmation.
- [x] [Démo Pages 0.1.2](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/?v=0.1.2) publiée (commit distant aad33b0, run Pages 3 réussi); navigateur réel : 85/100 → 4,5/5, six cartes, cinq destinations, aperçu IMDb et Facebook, Jour/Nuit, préférence conservée au rechargement, priorité du mode discret vérifiés. / Pages demo published; live browser: 85/100 → 4.5/5, six cards, five destinations, IMDb/Facebook previews, Day/Night, preference reload and discreet override verified.

## C. v0.2 — recette mobile et sources / mobile and source acceptance

Responsable / Owner: développement + test utilisateur / development + user testing.
Livrable / Deliverable: alpha installable, gestion de conflits fiable.
Recette / Acceptance: `npm run verify` + `npm run browser-test`; note test à 00:12:34 conservée hors ligne; trois sources autorisées vérifiées (FR-04). / Note retained offline; three authorized providers verified (FR-04).
Exigences / Requirements: FR-01–FR-10, FR-19–FR-22; NFR-01–NFR-11 selon matrice; revue D-01–D-04/D-07/D-08. / FR-01–FR-10; NFR-01–NFR-11 per matrix; review D-01–D-04/D-07/D-08.
- [ ] Approuver cibles et appareil de référence puis chronométrer NFR-03, NFR-09 et NFR-11; 20 essais de stockage et preuve hors ligne NFR-04. / Approve targets/reference device, time NFR-03, NFR-09 and NFR-11; 20 saves and NFR-04 offline evidence.
- [ ] Recette indépendante : FR-01–FR-10, qualité M du jalon; preuves et échecs bloquants selon plan. / Independent acceptance: FR-01–FR-10 and milestone M quality; evidence and blockers per plan.
- [ ] Tests débutant, clavier, contraste, 320 px, zoom, lecteur d’écran, WCAG 2.2 AA + 3.1.5 cible. / Beginner and accessibility trials.
- [ ] Valider en situation réelle le mode cinéma compact et la correction de minutage 0.1.1; améliorer au besoin l’accès à une main, les alternatives au tactile et la modification d’observation. / Validate compact cinema mode and 0.1.1 timestamp adjustment in real use; improve one-handed access, alternatives to touch and note editing as needed.
- [ ] Préférences sources persistantes sans clés, ordre de priorité, comparaison de valeurs côte à côte, meilleure gestion d’identités; média de provenance valide. / Persist preferences without keys; priority, comparisons, identity and provenance.
- [ ] Gestion des quotas, annulation, erreurs réseau, signalement des sources indisponibles, droits de données, relais facultatif. / Quotas, cancellation, network errors, data rights, optional relay.
- [ ] Adapter recherche par URL Letterboxd/RT avec autorisation officielle ou correspondance manuelle; aucun scraping. / Authorized or manual matching only.
- [ ] Tests de fumée, de régression et couverture; CI verte avant fusion. / Smoke/regression and coverage; green CI.

### C.1. 0.2.0-alpha.1 — itération locale / local iteration

Livrable / Deliverable : candidat de développement, pas une recette alpha approuvée. / Development candidate, not an accepted alpha. RFC 0003, FR-03–06, FR-10, NFR-04/09/11.
- [x] Éditeur d’observations (repère, catégorie, appréciation, texte), validation atomique, identifiant et chronomètre préservés par test unitaire. / Note editor, atomic validation, ID and timer preserved in unit test.
- [x] Persistance du mode de sources et ordre de priorité sans clés; test de normalisation et comparaison sur identifiants communs sans conflit. / Source mode and priority persistence implemented; key-free normalization and ID comparison tested.
- [x] Annulation et délai global (18 s), gestion distincte des erreurs 429/401/403/délai, avertissement des sources manuelles; tests réseau simulés. / Cancellation and global deadline, distinct errors, manual provider warning; mocked network tests.
- [x] Plan d’import JSON avec décompte, rejet d’observations malformées, transaction sans remplacement implémentée; plan et validation du modèle testés. / Counted JSON import plan, malformed note rejection, no-replacement transaction implemented; plan and model validation tested.
- [x] Indicateurs d’état et instructions d’installation, sauvegarde de secours JSON en cas d’échec; écran de visionnement conserve la maquette. / State indicators and installation guidance, emergency JSON export on failure; viewing mock-up retained.
- [x] Cahiers r5 FR/EN, RFC, manuels et scénarios de recette mis à jour; 28 tests JS et contrôle de traçabilité; formulaire historique inchangé. / Updated r5 bilingual specs, RFC, manuals and acceptance scenarios; 28 JS tests and traceability check; historical form unchanged.
- [x] Publier la [démo 0.2.0-alpha.1](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/?v=0.2.0-alpha.1) sur branche de démonstration (commit 466a204, run Pages 4 réussi); vérifier installation guidée, état service worker, ordre des sources après rechargement, note modifiée et persistante, repère invalide refusé et indépendance du chronomètre en navigateur réel. / Publish demo and check install guidance, service-worker readiness, provider order after reload, edited persistent note, invalid timestamp rejected and independent clock in live browser.
- [x] Essai réel Wikidata : Metropolis (1927), Fritz Lang, Q151599/tt0017136; refus de remplacement préservant le texte puis confirmation et provenance visibles; fiche fictive retirée. / Live Wikidata trial: identified film, replacement refusal and confirmation, visible provenance; fictional fixture removed.
- [x] Cahiers PDF FR/EN r5 et feuille de route initiale publiés sur branche documentaire (commit 805e92b); les sources complètes et l'historique restent à synchroniser. / FR/EN r5 PDFs and initial roadmap published on documentation branch; full source and history synchronization remains open.
- [ ] Exécuter la recette Chromium complète (nouveaux scénarios de 0.2), vérifier IndexedDB et hors ligne en navigateur réel, puis iOS/Android et accessibilité. / Execute full Chromium acceptance, actual IndexedDB and offline trials, then physical iOS/Android and accessibility.
- [ ] Valider les trois fournisseurs autorisés et la prévisualisation CSV Letterboxd (aucune publication); confirmer objectifs et appareil de référence. / Validate three authorized providers and actual CSV preview (no submission); confirm targets and reference device.
- [ ] Synchroniser le dépôt de développement et l’intégralité des fichiers / de l’historique avant merge; confirmer CI distante. / Synchronize full development repository and history before merge; confirm remote CI.
- [ ] Accepter v0.2 après recette indépendante et correction des écarts bloquants. / Accept v0.2 after independent acceptance and blocking fixes.

## D. v0.3 — intégration du formulaire / full form integration

Responsable / Owner: LaTeX + développement / LaTeX + development.
Livrable / Deliverable: schéma complet 97 champs, PDF AcroForm renseigné.
Recette / Acceptance: `python tests/test_pdf.py` + T-FR-11, T-FR-12, T-FR-17, T-FR-18; valeur et apparence / values and appearances. Revue D-05 / Review D-05.
- [ ] Trois modes express, standard, approfondi; passer de l'un à l'autre sans perte. / Three depths with lossless promotion.
- [ ] Lier chaque note à plusieurs champs et trois analyses de séquence; observation, effet, interprétation, jugement distincts. / Map notes to fields and scenes.
- [ ] Reprendre les 97 champs, repères pédagogiques et validations FR/EN; ajouter export exact PDF LaTeX, annexe de texte long, BibTeX et références APA-UQAM. / Map all fields, export exact PDF, long-text appendix, BibTeX.
- [ ] Vérifier PDF source inchangé, champs uniques, texte accentué, valeurs et apparences. / Test source integrity, unique fields, accented text, values and appearances.
- [ ] Comparer les critiques professionnelles Québec, origine, monde; citations, biais, corpus, convergence/divergence. / Professional review comparison and citations.

## E. v0.4 — portabilité et connecteurs / portability and connectors

Responsable / Owner: maintenance connecteurs / connector maintenance.
Livrable / Deliverable: import/export multiplateforme, SDK documenté.
Recette / Acceptance: parser CSV, JSON et export Markdown reproductibles; lot pilote vérifié; T-FR-13, T-FR-14, T-FR-15 et régressions FR-09/10. / Reproducible parser and pilot batch; T-FR-13, T-FR-14, T-FR-15 and FR-09/10 regressions.
- [ ] Importer les critiques et journaux Letterboxd existants; correspondances, dédoublonnage, rapport des non-importés; films, séries, animation. / Import prior diary and reviews, matching, deduplication, failed report, types.
- [ ] Export individuel et par lot CSV Letterboxd, lien direct + texte adapté, notes sur autres échelles. / Robust individual/batch export; fit target formats.
- [ ] Export HTML/bloc blogue, PDF final, Markdown, JSON, BibTeX et sauvegarde de bibliothèque. / Full portable exports.
- [ ] Connecteurs IMDb, Rotten Tomatoes, AlloCiné, Mediafilm et autres seulement selon droits/API; publication directe Letterboxd si autorisation et confirmation explicite. / Authorized integrations only; user-confirmed publishing.
- [ ] Paramètres de langue, distinction données film vs notes personnelles, éventuels conflits, provenance et dates. / Language, ownership separation and attribution.
- [ ] Documentation SDK et tests de contrat; vérification des licences et notices. / Connector SDK and contract tests.

## F. v0.5 à 1.0 — stabilisation / stabilization

Responsable / Owner: responsable de version / release maintainer.
Livrable / Deliverable: publication stable FR/EN, rapports et archives reproductibles. / Stable bilingual release, reproducible reports/archives.
Recette / Acceptance: test de clonage propre, CI verte, audit accessibilité, manuels FR/EN, versions et archives vérifiées; FR-16, NFR-12, régressions M et décision D-06/RFC. / Clean clone, green CI, accessibility audit, FR/EN manuals, verified versions and archives; FR-16, NFR-12, M regressions and D-06/RFC decision.
- [ ] Essai de charge T-NFR-12 après approbation des cibles : 100 critiques × 100 notes et export/restauration sans perte. / Load trial after target approval: 100 reviews × 100 notes and lossless export/restore.
- [ ] Option de synchronisation chiffrée facultative, sans compte imposé (décision d’architecture). / Optional encrypted sync, no mandatory account (ADR).
- [ ] Contrôles FIRST, couverture, mutation périodique, analyse statique et CodeQL si disponible. / FIRST, coverage, mutation, static analysis, CodeQL if available.
- [ ] Vérification réelle des appareils et accessibilité; objectifs de langage clair OQLF/CAN-ASC-3.1:2025/ASD-STE100 9, revue bilingue. / Real device/accessibility tests and bilingual plain-language review.
- [ ] DITA-OT validation complète (DTD, HTML/PDF), relecture débutant, références et registre de droits. / Full DITA-OT validation and novice review.
- [ ] CI, protection main, versions SemVer, changelog, archives zip et tar.gz, SHA-256, signatures si clé disponible; publication stable. / CI, main protection, SemVer, archives, checksums, signing if key available, stable release.

Les statuts I/V/S/P plus précis figurent dans le [cahier des charges](docs/CAHIER-DES-CHARGES.md) et le [rapport de vérification](docs/qa/VALIDATION.md). / See the [specification](docs/SPECIFICATION.en.md) and validation record.
