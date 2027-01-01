# Plan de recette / Acceptance plan — r2

2027-01-01 · Proposition à approuver / Proposed for approval  
[Exigences FR](../CAHIER-DES-CHARGES.md) · [Requirements EN](../SPECIFICATION.en.md) · [Validation existante / Existing validation](VALIDATION.md)

## Français québécois
- Préparer un clonage propre, un profil navigateur de test et des données fictives sans clés réelles dans les fichiers. Consigner version du logiciel, commit, OS, appareil, navigateur, date, langue et résultat. Exécuter `npm run verify` et `npm run browser-test`, puis les scénarios T-FR-01 à T-FR-18, T-NFR-01 à T-NFR-12 dans le cahier selon leur jalon. Les tests automatiques du moteur et les tests simulés des services ne remplacent pas les essais en situation réelle.
- Parcours de référence : « Film témoin », « Le plan fixe prolonge l’attente. », 00:12:34 (754 s), 8/10 partout = 80/100, note personnelle 4,5/5. Même texte accentué dans les deux langues. Pour hors ligne, première ouverture en ligne, mode avion, enregistrer, fermer et rouvrir sur le même appareil.
- Tests de qualité : NFR-03 cinq débutants volontaires, observer gestes et durées; NFR-11 vingt sauvegardes avec 100 notes locales, mesurer du geste à confirmation et vérifier réouverture; NFR-12 100 critiques × 100 notes courtes, exporter et restaurer sur profil vierge. Cibles proposées, non approuvées. NFR-02 tester notamment clavier, lecteur d'écran et contraste, pas seulement un outil automatisé. Pour les tests d'API et import réels, valider droits, clés personnelles et titre réel; arrêter avant publication sans accord.
- Responsable QA désigné par Steve : consigner preuve anonyme, lien vers artefact/rapport, résultats exacts et écarts. Une personne distincte du développement revoit les preuves, reconstruit/déploie depuis le tag final et valide avec Steve. Aucun compte externe ni équipement supposé disponible.
- Bloquants : perte/corruption, échec du parcours principal, secrets, écrasement silencieux, publication sans consentement, exigence M non acceptée pour la version cible. Pour un écart non bloquant, consigner responsable, échéance et accord du propriétaire. Pas de sortie stable sans audit accessibilité, essais réels, inventaire droits, CI verte et archivage.
- Ressources et maintenance : appareil de référence à confirmer avant 2027-01-15; temps de test, de revue et dépenses chiffrés à partir des essais, pas d'estimation inventée. Conserver preuves anonymisées dans docs/qa/ ou stockage privé selon droits; ne pas commiter secrets, critiques personnelles ou captures de comptes.

## English
- Prepare a clean clone, test browser profile and fictional data without real keys in files. Record software version, commit, OS, device, browser, date, language and outcome. Run `npm run verify` and `npm run browser-test`, then scenarios T-FR-01 to T-FR-18, T-NFR-01 to T-NFR-12 in specification for their milestones. Automatic model and mocked provider tests do not replace real-use trials.
- Reference journey: “Film témoin”, “Le plan fixe prolonge l’attente.”, 00:12:34 (754 s), all 8/10 = 80/100, personal rating 4.5/5. Same accented text in both languages. For offline, first open online, enable airplane mode, save, close and reopen on same device.
- Quality tests: NFR-03 five volunteer beginners, observe actions and times; NFR-11 twenty saves with 100 local notes, measure gesture to confirmation and verify reopening; NFR-12 100 reviews × 100 short notes, export and restore in clean profile. Proposed, unapproved targets. NFR-02 test keyboard, screen reader and contrast, not only automated tool. For live API and import tests, validate rights, personal keys and real title; stop before publishing without consent.
- QA owner appointed by Steve: record anonymous evidence, artifact/report link, exact results and anomalies. A person other than developer reviews evidence, rebuilds/deploys from final tag and accepts with Steve. No assumed external account or equipment availability.
- Blockers: loss/corruption, core flow failure, secrets, silent overwrite, publication without consent, unaccepted M requirement for target release. Nonblocking deviations require owner, due date and owner approval. No stable release without accessibility audit, live trials, rights register, green CI and archive.
- Resources and maintenance: confirm reference device by 2027-01-15; estimate test/review time and spending from evidence, no invented estimate. Retain anonymized evidence in docs/qa/ or private storage subject to rights; never commit secrets, personal reviews or account screenshots.

## Fiche de preuve / Evidence record (à remplir / to fill)

| Champ / Field | Valeur / Value |
|---|---|
| Exigence / Requirement | FR-xx ou NFR-xx |
| Essai / Test | T-ID |
| Version, commit, date / Version, commit, date | — |
| Appareil, OS, navigateur, langue / Device, OS, browser, language | — |
| Préparation et données / Setup and inputs | — |
| Actions, mesures / Actions, measurements | — |
| Résultat attendu, obtenu / Expected, actual | — |
| Statut / Status | Proposé / Proposed; réussi / Passed; échoué / Failed; bloqué / Blocked |
| Preuve expurgée / Redacted evidence | — |
| Écart, responsable, échéance / Finding, owner, due date | — |
| Recette indépendante / Independent acceptance | Nom et date à confirmer / Name and date to confirm |

Aucun scénario réel n'a été approuvé par cette seule révision. / No real scenario was accepted merely by this revision.
