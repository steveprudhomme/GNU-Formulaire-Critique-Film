# Document de conception / Architecture design — r3

2027-01-01 · Prototype 0.1.1 · Proposition / Proposal. [FR](../CAHIER-DES-CHARGES.md) · [EN](../SPECIFICATION.en.md) · [ADR-0001](../decisions/0001-web-local-first.md)

## Français québécois

### 1. Contexte et choix
B-01 à B-08 définissent les besoins, sans prescrire une technologie. Comparaison de possibilités, non un banc d'essai : une application native par plateforme demande plusieurs chaînes de distribution; un cadre multiplateforme ajoute dépendances et maintenance; un site avec serveur central facilite la synchronisation mais impose hébergement, réseau et protection des données. Pour le prototype, la PWA statique à stockage local limite les dépendances et réduit les coûts initiaux; le hors ligne dépend du navigateur et doit être vérifié. Les applications libres existantes de journal et de notation constituent des pistes de comparaison fonctionnelle, à étudier en 0.2; aucune équivalence ou licence de données n'est présumée. Voir ADR-0001. Aucun abonnement imposé; tout relais ou service payant fera l'objet d'une RFC.

### 2. Composants et interactions
| Composant | Responsabilité, entrée et sortie | Exigences |
|---|---|---|
| `web/index.html`, `web/style.css`, `web/src/app.js` | Présenter avant/pendant/après/export; gestes, titre, URL, notes; vues et messages d'erreur | FR-01–06, FR-08, NFR-01–04 |
| `web/src/watch.js` | Écran compact, pictogrammes originaux, chronomètre accessible, progressions selon durée connue; rendu HTML local sans dépendance | FR-06, NFR-01–03 |
| `web/src/core.js` | Modèle, chronomètre, fusion, calcul, validation, sérialisation CSV/Markdown/JSON; entrée domaine, résultat pur | FR-02, FR-05–10, NFR-07 |
| `web/src/db.js` | Lecture/écriture IndexedDB, identité des brouillons; gérer refus/échec à l'interface | FR-01, FR-10, NFR-04/05 |
| `web/src/providers.js` | Recherche explicite par identifiant/titre, adaptateurs, normalisation et provenance; résultat ou erreur | FR-03–05, FR-15, NFR-09 |
| `web/src/i18n.js` | Clés d'interface FR/EN; texte localisé et parité | NFR-01 |
| Service worker et manifeste | Mise en cache de la coque locale après visite, installation selon navigateur; aucune requête externe mise en cache | NFR-04/06 |
| `src/`, `tests/test_pdf.py` | Formulaire historique et test des champs; futur adaptateur d'export sans modifier l'original | FR-12, FR-17/18 |
| `tests/`, `tools/`, `docs/` | Tests isolés, compilation, spécifications, DITA et validation | NFR-07/08/10 |

Trajet : geste utilisateur → interface → validation du modèle → écriture locale → réponse visible. Recherche explicite → fournisseur autorisé → résultat normalisé → choix de fusion → provenance par champ → stockage. Export : modèle local → sérialiseur → fichier téléchargé → contrôle par la personne sur destination; aucun envoi sans accord. Une panne ne doit pas pouvoir effacer le brouillon.

### 3. Contrats et ressources critiques
| Interface | Protocole et données | Erreur et stratégie |
|---|---|---|
| Navigateur téléphone/tablette/ordinateur | HTTPS ou localhost; HTML/CSS/JS; IndexedDB, Service Worker selon navigateur | Si installation ou stockage refusé, indiquer limite et sauvegarde; ne pas promettre récupération après suppression |
| Wikidata | HTTPS JSON/API et SPARQL; titre/identifiant ; champs disponibles, URL, provenance | Résultat vide/erreur explicite; saisie manuelle |
| TMDB | HTTPS JSON, API v3; clé personnelle, titre ou identifiant | Clé manquante, quota ou réseau : message; pas de clé persistée |
| OMDb | HTTPS JSON; clé personnelle, titre ou identifiant IMDb | Même stratégie; respecter conditions |
| IMDb, Letterboxd, RT, AlloCiné, Médiafilm | URL et identifiant/lien de référence; aucune extraction non autorisée | Corriger manuellement; pas de service promis |
| Letterboxd | Export CSV UTF-8 : Title, Year, imdbID, tmdbID, Rating, WatchedDate, Rewatch, Tags, Review | Prévisualiser et vérifier doublons; annulation et import manuel |
| Archive | JSON v1 versionné, Markdown UTF-8; PDF de synthèse actuel, 97 champs ultérieurs | Schéma invalide refusé; conserver source, pas d'écrasement silencieux |

Ressources critiques : accès à l'app servie par HTTPS, capacité du stockage navigateur, droits des fournisseurs, fichier d'archive et clés temporaires. Pas de disponibilité tierce garantie; délai par requête actuel 12 s, cible utilisateur proposée NFR-09 20 s à confirmer et mesurer. NFR-11/12 fixent les objectifs de délai et volume. Avant publication publique : vérifier licences, marque/attribution, politique de confidentialité, aucun secret en historique ou journal. Les clés des API sont envoyées uniquement au fournisseur choisi et ne sont pas archivées; ne jamais journaliser leurs URL avec clé. HTTPS protège le transport, pas les données locales d'un appareil compromis.

### 4. Modèle et règles
Objet review v1 : id unique, dates, film {titres, année, identifiants, crédits}, provenance par champ {source, URL, accessed}, liens, notes [{id, at en secondes entières, category, kind, text}], chronomètre, réflexions/réception, scores {value nombre 0–10/null/na, why}, note personnelle 0–5 par demi-étoile ou absente, texte, date, tags, statut. Sauvegarde {format, schema, version si présent, reviews}. Les 10 critères totalisent 100 %, N/A renormalise, null rend provisoire; 0 est une note valide. Import : montrer conflits, appliquer choix, conserver identifiants. Aucun PDF rempli 97 champs à ce stade. Pas de synchronisation; toute évolution de stockage, schéma, relais ou publication directe nécessite RFC, migration, tests et décision.

### 5. Vérification et maintenance
`npm run verify` couvre modèle, adaptateurs simulés, PDF historique et documentation; `npm run browser-test` requiert Chromium. Les tests réels sur appareils et services sont ouverts. En cas de panne fournisseur, revenir au formulaire manuel et sauvegarder; documenter version, erreur expurgée et action de reprise. Un mainteneur nommé examine dépendances et conditions avant chaque version; correctifs par PR avec exigences et preuve. Validation indépendante et livraison décrites dans qa/ACCEPTANCE.md.

## English

### 1. Context and choice
B-01 to B-08 specify needs without prescribing technology. Options comparison, not a benchmark: native apps per platform require multiple distribution toolchains; cross-platform frameworks add dependencies and maintenance; a central-server site facilitates synchronization but requires hosting, network and data protection. For the prototype, a static local-storage PWA minimizes dependencies and initial cost; offline depends on the browser and needs verification. Existing open diary and rating tools are functional comparison candidates to explore in 0.2; no equivalence or data license assumed. See ADR-0001. No mandatory subscription; any relay or paid service needs an RFC.

### 2. Components and interactions
| Component | Responsibility, input and output | Requirements |
|---|---|---|
| `web/index.html`, `web/style.css`, `web/src/app.js` | Before/during/after/export UI; gestures, title, URL, notes; views and error messages | FR-01–06, FR-08, NFR-01–04 |
| `web/src/watch.js` | Compact screen, original pictograms, accessible timer and progress based on known duration; local HTML rendering without dependencies | FR-06, NFR-01–03 |
| `web/src/core.js` | Model, timer, merge, scoring, validation, CSV/Markdown/JSON serialization; domain input, pure result | FR-02, FR-05–10, NFR-07 |
| `web/src/db.js` | IndexedDB read/write, draft identity; handle refusal/failure in UI | FR-01, FR-10, NFR-04/05 |
| `web/src/providers.js` | Explicit title/ID search, adapters, normalization and provenance; result or error | FR-03–05, FR-15, NFR-09 |
| `web/src/i18n.js` | FR/EN UI keys; localized text and parity | NFR-01 |
| Service worker and manifest | Cache local shell after visit, browser-dependent installation; no external request cached | NFR-04/06 |
| `src/`, `tests/test_pdf.py` | Historical form and field test; future export adapter without changing original | FR-12, FR-17/18 |
| `tests/`, `tools/`, `docs/` | Isolated tests, build, specs, DITA and validation | NFR-07/08/10 |

Flow: user action → UI → model validation → local write → visible response. Explicit search → authorized provider → normalized result → merge choice → field provenance → storage. Export: local model → serializer → downloaded file → user check at destination; no send without consent. Provider failure must not erase a draft.

### 3. Contracts and critical resources
| Interface | Protocol and data | Failure and strategy |
|---|---|---|
| Phone/tablet/desktop browser | HTTPS or localhost; HTML/CSS/JS; IndexedDB, Service Worker if supported | If installation/storage refused, indicate limit and backup; do not promise recovery after deletion |
| Wikidata | HTTPS JSON/API and SPARQL; title/ID; available fields, URL, provenance | Empty result/explicit error; manual input |
| TMDB | HTTPS JSON, API v3; personal key, title or ID | Missing key, quota or network: message; no persisted key |
| OMDb | HTTPS JSON; personal key, title or IMDb ID | Same strategy; respect terms |
| IMDb, Letterboxd, RT, AlloCiné, Médiafilm | URL and reference ID/link; no unauthorized extraction | Correct manually; no promised service |
| Letterboxd | UTF-8 CSV export: Title, Year, imdbID, tmdbID, Rating, WatchedDate, Rewatch, Tags, Review | Preview and check duplicates; cancel or manual import |
| Archive | Versioned JSON v1, UTF-8 Markdown; current summary PDF, later 97 fields | Reject invalid schema; retain source; no silent overwrite |

Critical resources: app served via HTTPS, browser storage capacity, provider rights, backup file and temporary keys. No guaranteed third-party uptime; current per-request timeout 12 s, proposed user-facing NFR-09 target 20 s to confirm and measure. NFR-11/12 set response and volume targets. Before public release: verify licenses, branding/attribution, privacy policy, no secrets in history or logs. API keys sent only to selected provider and never archived; never log keyed URLs. HTTPS protects transport, not local data on a compromised device.

### 4. Model and rules
Review v1 object: unique id, dates, film {titles, year, IDs, credits}, field provenance {source, URL, accessed}, links, notes [{id, at whole seconds, category, kind, text}], timer, reflections/reception, scores {value number 0–10/null/na, why}, personal rating 0–5 by half-star or absent, text, date, tags, status. Backup {format, schema, version if present, reviews}. Ten criteria total 100%; N/A renormalizes; null makes provisional; 0 is a valid score. Import: show conflicts, honor choice, retain identifiers. No 97-field filled PDF at this stage. No sync; changes to storage, schema, relay or direct publishing require RFC, migration, tests and decision.

### 5. Verification and maintenance
`npm run verify` covers model, mocked adapters, historical PDF and documentation; `npm run browser-test` requires Chromium. Real device and service tests remain open. For provider failure, return to manual form and back up; document version, redacted error and recovery. An appointed maintainer reviews dependencies and terms before each release; fixes via PR with requirements and evidence. Independent acceptance and handover described in qa/ACCEPTANCE.md.
