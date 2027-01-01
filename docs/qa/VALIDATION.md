# Validation du prototype / Prototype validation

2027-01-01 · Application 0.1.0, formulaire 1.0.0

| Contrôle / Check | Résultat / Result |
|---|---|
| `npm run verify` (Node 24.24.0, Python 3.12.16) | Réussi / Pass |
| Syntaxe, assets, parité FR/EN, manifeste, poids et version / Syntax, assets, label parity, manifest, weights and version | Réussi / Pass |
| 7 tests unitaires du modèle / 7 model tests | Réussis / Pass |
| 4 tests de contrats connecteurs (réponses simulées) / 4 mocked connector tests | Réussis / Pass |
| `python tests/test_pdf.py` | Réussi : 14 pages Lettre, 97 noms uniques, 100 %; accents et multiligne / Pass |
| `python tools/build_docs.py` | Réussi : 4 PDF + 4 HTML, manuels DITA sous-ensemble; pages PDF rendues et inspectées / Pass: 4 PDF and 4 HTML; DITA subset, rendered and visually inspected |
| `npm run browser-test` | Bloqué : Chromium exécutable absent de l'environnement; navigateur distant 401 sur localhost. / Blocked: Chromium executable missing; remote browser received 401 for localhost. |
| Appels API réels / Live API calls | Non exécutés / Not run |
| Import réel Letterboxd / Real Letterboxd import | Non exécuté / Not run |
| Compatibilité mobile, audit WCAG et langue claire / Mobile compatibility, WCAG and plain-language audit | À faire / Pending |
| CI distante et publication / Remote CI and publishing | Écriture API GitHub refusée (403); publication documentaire sur branche distincte via interface Web, vérifiée; CI et synchronisation intégrale non validées. / GitHub API write refused (403); separate documentation branch publication verified via Web interface; CI and full synchronization not validated. |
| DITA-OT DTD / DITA-OT DTD | À faire : moteur local seulement / Pending: local renderer only |

Ne pas interpréter les tests unitaires comme une recette complète. Les tests navigateur sont préparés et configurés dans CI; les données d'essai sont fictives et les appels simulés ne démontrent pas la disponibilité des fournisseurs. Les limites de stockage navigateur, les droits de données, la preuve de conformité et le PDF 97 champs restent ouverts.

Do not interpret unit tests as full acceptance. Browser tests are prepared and configured in CI; test data is fictional and mocked calls do not establish provider availability. Browser-storage limitations, data rights, compliance evidence and 97-field PDF remain open.

## Révision documentaire r2 / Documentation revision r2 (2027-01-01)

- `npm run verify` : 11 tests JS réussis (7 modèle, 4 réseau simulé), test PDF historique réussi (97 champs, 14 pages), `python tools/check_requirements.py` réussi (8 besoins, 30 exigences et essais, parité structurelle FR/EN), HTML/PDF générés et pages inspectées. / 11 JS tests passed (7 model, 4 mocked network), historical PDF test passed (97 fields, 14 pages), requirements check passed (8 needs, 30 requirements/tests, FR/EN structural parity), HTML/PDF generated and pages inspected.
- Ces résultats ne prouvent pas la recette complète de ces 30 exigences. Les nouvelles cibles et les rôles sont à approuver. Le formulaire et le moteur de l’application demeurent inchangés. / These results do not establish complete acceptance of the 30 requirements. New targets and roles require approval. Form and app engine remain unchanged.
- Écriture par API de branche GitHub refusée (403); [branche documentaire](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/tree/docs/filmcritic-spec-r2) publiée et vérifiée via interface Web (ROADMAP, cahiers FR/EN, références). La branche principale et le déploiement restent inchangés. / GitHub branch API write refused (403); documentation branch published and verified via Web interface (roadmap, FR/EN specifications, references). Main and deployment remain unchanged.

## Démonstration Web / Web demo (2027-01-01)

- [Déploiement HTTPS / HTTPS deployment](https://steveprudhomme.github.io/GNU-Formulaire-Critique-Film/) : GitHub Pages build/report/deploy réussis, source `demo/filmcritic-v0.1.0`, commit GitHub `5a62861`. / Pages build/report/deploy successful.
- Test de fumée en navigateur réel : ouverture, navigation Avant/Pendant/Après/Exporter, passage FR → EN → FR, retour au formulaire. / Live browser smoke test: load, navigate Before/During/After/Export, FR → EN → FR, return to film form.
- `python tools/build_pages_demo.py` valide les références relatives, la syntaxe des modules, les fichiers de cache et le PDF d’origine. Les adaptateurs TMDB/OMDb ne sont pas activés dans la démo publique (conditions et attribution à valider). / Build validates relative references, module syntax, cache files and original PDF. TMDB/OMDb adapters are disabled in the public demo pending terms and attribution review.
- Recette automatisée Chromium complète toujours bloquée : lanceur présent, binaire absent. Les essais réels API, Letterboxd, hors ligne, iOS/Android et accessibilité restent à faire. / Full automated Chromium acceptance remains blocked: launcher present, executable missing. Live API, Letterboxd, offline, iOS/Android and accessibility trials pending.

## Application 0.1.1 · Cahiers r3 / Specifications r3 (2027-01-01)

- FR-06, NFR-01–03 : écran compact, neuf pictogrammes originaux, temps modifiable par activation du chronomètre; le réglage préserve l'état marche/pause et les repères précédents. / Compact screen, nine original pictograms, timer activation sets time; adjustment preserves run/pause state and previous markers.
- `npm run verify` : 15 tests JS réussis, dont 4 nouveaux (`watch.test.js`); PDF historique intact (97 champs), traçabilité FR/EN et génération des cahiers r3 réussies. Pages des cahiers rendues et inspectées. / 15 JS tests passed, including 4 new; original PDF unchanged (97 fields), FR/EN traceability and r3 generation passed. Rendered and inspected requirements PDFs.
- `npm run browser-test` : lanceur Chromium présent, binaire absent; les tests mobiles automatisés, hors ligne, accessibilité et essais utilisateurs restent nécessaires. / Chromium launcher present, binary absent; automated mobile, offline, accessibility and user trials remain necessary.
- Démo HTTPS 0.1.1 : GitHub Pages run 2 réussi; écran compact visible. Test de fumée réel : 00:60:01 rejeté, 00:34:26 accepté en pause, observation fictive ajoutée à 00:34:26, réglage à 00:12:34 en marche, observation antérieure inchangée, traduction EN puis FR; exemple de test retiré et temps initial restauré. Aucun test de largeur réelle 320/393 px ou d’accessibilité certifiée. / Pages run 2 successful; compact screen visible. Live smoke test: invalid time rejected; 00:34:26 accepted while paused; fictional note saved at 00:34:26; reset to 00:12:34 while running, prior note unchanged, EN/FR switch; test note removed and original time restored. No actual 320/393 px or accessibility certification trial.
