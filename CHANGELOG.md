# Journal des versions / Changelog

Deux séries de versions indépendantes / Two independent version series. Format inspiré de Keep a Changelog et SemVer.

## Application 0.2.0-alpha.1 — 2027-01-01 — Candidat mobile / Mobile candidate

- Éditeur des observations : texte, catégorie, appréciation et minutage, sans altérer le chronomètre. / Observation editor: text, category, assessment and timestamp without altering timer.
- Préférences des sources et priorité locales sans clé; comparaison des valeurs avec identifiants compatibles, confirmation de remplacement. / Local key-free provider preferences and priority; comparison of values with compatible IDs, overwrite confirmation.
- Annulation des recherches et délai global de 18 s, signalement de quotas, accès refusés et sources manuelles. / Cancel searches, 18 s global deadline, quota, access denial and manual sources.
- Indicateurs de connexion, préparation hors ligne et enregistrement; instructions PWA selon navigateur, JSON de secours et import transactionnel sans remplacement. / Connection, offline-readiness and save indicators; browser PWA instructions, emergency JSON and transactional no-replacement restore.
- Cahiers r5, RFC 0003, 28 tests JS; schéma v1 et formulaire 1.0.0 inchangés. Recette navigateur, appareils physiques, fournisseurs et import réel encore ouverts. / r5 specifications, RFC 0003, 28 JS tests; schema v1 and form 1.0.0 unchanged. Browser acceptance, physical devices, providers and live import still open.

## Application 0.1.2 — 2027-01-01 — Évaluation, export et thèmes / Rating, export and themes

- Dix curseurs et équivalent sur 5; aucun changement de poids ni de note personnelle. / Ten sliders and equivalent out of 5; weights and personal rating unchanged.
- Six cartes de formats, HTML autonome et BibTeX des données connues, PDF de synthèse distinct du formulaire historique. / Six format cards, standalone HTML and known-data BibTeX, printable summary distinct from historical form.
- Aperçus de partage manuel Letterboxd, IMDb, Rotten Tomatoes, AlloCiné et Facebook. / Manual sharing previews for five destinations.
- Préférence Jour/Nuit locale; mode discret maintenu. / Local Day/Night preference; discreet mode retained.
- Cahiers r4, RFC, tests et manuels FR/EN; schéma JSON v1 et PDF historique inchangés. / r4 specifications, RFC, tests and FR/EN manuals; schema v1 and historical PDF unchanged.

## Application 0.1.1 — 2027-01-01 — visionnement compact / Compact viewing

### Changed / Modifié
- Interface de visionnement conforme à la demande de maquette : gris charbon, temps modifiable en touchant le chronomètre, neuf pictogrammes et observations horodatées; progression basée sur la durée renseignée. / Viewing UI based on the mock-up request: charcoal grey, tap-to-edit timer, nine pictograms and timestamped observations; progress based on the entered running time.
- FR-06 : réglage manuel en marche ou en pause; validation HH:MM:SS, raccourcis ±10 s et conservation des minutages des notes existantes. / Manual time setting while playing or paused; HH:MM:SS validation, ±10 s controls and preservation of existing note timestamps.
- Cahiers r3, tutoriel et tests FR/EN. Aucun changement de schéma, de données existantes ni du PDF historique. / r3 specifications, tutorial and FR/EN tests. No change to schema, existing data or historical PDF.

## Non publié / Unreleased — spécification r2 (2027-01-01)
- Cahiers FR/EN révisés selon guide actuel : 8 besoins, 30 exigences et 30 scénarios traçables; architecture et recette distinctes; critères de réussite/échec, preuves et cibles proposées. / FR/EN specifications revised against current guide: 8 needs, 30 requirements and 30 traceable scenarios; separate design and acceptance; pass/fail, evidence and proposed targets.
- RFC, revue de livraison et contrôle automatisé de parité des exigences; ROADMAP révisé. / RFCs, handover review and automated requirements parity checks; revised ROADMAP.
- Application et formulaire inchangés, pas de nouvelle version exécutable ni validation réelle revendiquée. / App and form unchanged, no new executable version or live acceptance claim.
- [Démonstration publique 0.1.0](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/) publiée sur GitHub Pages, navigation FR/EN vérifiée; Wikidata et saisie manuelle. / Published public 0.1.0 demo on GitHub Pages, FR/EN navigation checked; Wikidata and manual entry.

## Application 0.1.0 — 2027-01-01 — prototype local / Local prototype

### Added / Ajouté
- Interface FR/EN, chronomètre, notes, grille pondérée et rédaction. / FR/EN interface, timer, notes, weighted rubric and writing.
- Choix des sources, adaptateurs et fusion avec provenance. / Source selection, adapters and provenance-aware merging.
- Export CSV Letterboxd, Markdown, JSON, synthèse imprimable. / Letterboxd CSV, Markdown, JSON and print summary.
- Cahier bilingue, ROADMAP, manuels DITA, gouvernance, tests automatisés. / Bilingual specification, roadmap, DITA manuals, governance and automated tests.

### Security / Sécurité
- Pas de clé persistante, pas de collecte de compte, recherches explicites. / No persistent keys, no account collection, explicit searches.

### Known limitations / Limites
- Recette réelle navigateur/API/Letterboxd et PDF AcroForm complet à faire. / Real browser/API/Letterboxd acceptance and complete AcroForm export pending.

## Formulaire / Form 1.0.0 — 2026-12-30

- Première version publique préparée : PDF interactif de 14 pages, 97 champs, consignes permanentes, citations et références UQAM-APA.
- Intégration des 16 notes pédagogiques, analyse de trois séquences, réception critique régionale, grille pondérée et rédaction.
- Sources LaTeX, scripts Linux/macOS et Windows, tests automatisés, documentation FR/EN et licence GPL-3.0-or-later.
- Initial public-ready release: 14-page interactive PDF, 97 fields, permanent prompts, UQAM-APA references, pedagogical notes, weighted scoring, cross-platform builds, tests and French/English project documentation.
