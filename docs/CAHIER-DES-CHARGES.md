# Cahier des charges — GNU FilmCritic / GNU Formulaire Critique Film

**Révision 3 · 1 janvier 2027 · Application 0.1.1 (prototype) · Formulaire 1.0.0 · Proposition à approuver**

[English specification](SPECIFICATION.en.md) · [Feuille de route](../ROADMAP.md) · [Conception](design/ARCHITECTURE.md) · [Recette](qa/ACCEPTANCE.md)

## 1. Définition du problème (indépendante de la solution)

**Source du besoin.** Demandes du propriétaire du projet des 28 décembre 2026 et 1 janvier 2027 : utiliser le formulaire de critique pendant le visionnement, préférer les sources au choix et partager une critique vers Letterboxd. Précisions du 1 janvier : privilégier l’écran mobile compact de la maquette et pouvoir régler directement le temps atteint dans le film. Le formulaire remplissable historique est le point de départ pédagogique, non une contrainte sur la technologie future. Besoins reformulés, à valider avec Steve Prud’Homme et un groupe pilote.

**Personnes concernées.** Cinéphiles, étudiants et étudiantes, enseignants et critiques amateurs. Lors d’un film en salle ou à domicile, une personne doit noter une impression sans perdre le fil. Une fiche complète demande un effort qui détourne son attention. Après le film, il est difficile de retrouver la scène exacte, de distinguer une observation d’une interprétation et de rassembler les renseignements filmographiques de plusieurs sources. Refaire le texte pour chaque plateforme entraîne des erreurs et du travail répétitif.

**Résultat recherché.** Pendant la séance, conserver l’essentiel avec un repère temporel, même sans connexion. Après la séance, retrouver les observations, les organiser, justifier une appréciation et choisir la profondeur d’analyse. La personne garde le contrôle de sa critique, des renseignements récupérés et de leur destination. Elle peut réutiliser la grille historique, corriger une source et exporter un texte qu’elle aura elle-même rédigé.

**Périmètre.** Avant, pendant et après le visionnement : identification, notes, analyse, jugement, comparaison critique, archivage et partage choisi. Inclus : mode manuel et choix des sources, français québécois et anglais, usage téléphone/tablette/ordinateur, portabilité. Exclus : lecture ou captation du film, reconnaissance automatique des scènes, rédaction automatique du jugement, collecte de mots de passe tiers, extraction non autorisée, publication sans consentement. Le PDF historique demeure intact.

**Hypothèses et inconnues.** La personne dispose d’un appareil compatible; peut avoir un réseau intermittent; certaines sources nécessitent une clé et des conditions d’utilisation. Le téléphone de référence, le nombre de gestes acceptable, la disponibilité des accès et les cibles de charge doivent être validés; aucune capacité commerciale ni conformité certifiée n’est supposée.

## 2. Besoins et parcours de référence

Les formulations à la première personne ci-dessous représentent le travail à accomplir, non des citations verbatim de Steve. UC-01 : identifier; UC-02 : observer; UC-03 : analyser et rédiger; UC-04 : archiver et exporter; UC-05 : reprendre un brouillon. Parcours témoin : « Film témoin », « Le plan fixe prolonge l’attente. », 00:12:34, note 8/10 aux dix critères, note personnelle 4,5/5; retrouver le texte à la réouverture.

**Préconditions et variantes.** L’utilisateur ouvre une première fois l’outil; en absence de réseau, poursuit manuellement. Si un lien est ambigu ou une source indisponible, corrige les champs. En quittant avant la fin, reprend le brouillon. Avant partage, confirme lui-même le contenu sur la destination; peut annuler et conserver localement.

| ID | Besoin reformulé |
|---|---|
| B-01 | Pendant la séance, je veux noter un détail, corriger mon repère dans le film et le retrouver après, même sans réseau. |
| B-02 | Je veux choisir mes sources de données, comparer les renseignements et les corriger. |
| B-03 | Je veux passer de l’observation à une analyse structurée fondée sur le formulaire. |
| B-04 | Je veux écrire ma critique personnelle et choisir ma note. |
| B-05 | Je veux conserver, récupérer et partager mes critiques, y compris vers Letterboxd. |
| B-06 | Je veux distinguer mes jugements des critiques professionnelles et citer ces sources. |
| B-07 | Je veux accomplir les mêmes tâches simplement dans ma langue, sur mon appareil. |
| B-08 | Je veux disposer d’un outil libre, fiable, adaptable, respectueux de mes données et documenté. |

## 3. Matrice de traçabilité et priorités

M = indispensable; S = souhaitable; C = ultérieure. V = test local ciblé réussi; S (état) = test simulé; I = implémenté non validé en conditions réelles; P = planifié. Un statut combiné signifie preuve partielle. Chaque T- suivi de l’ID est un scénario indépendant. Le jalon indique la recette visée, pas une fonction livrée.

| Exigence | Besoin | Priorité | Jalon / rôle | Essai / état |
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

## 4. Exigences fonctionnelles et scénarios de recette

Pour chaque scénario, préparer un profil d’essai et des données fictives sauf essai réel autorisé. Échec : une seule condition de réussite non satisfaite, un résultat inattendu ou une preuve absente. Le scénario reste non accepté tant que le responsable n’a pas signé le relevé.

### FR-01 · T-FR-01
**Exigence.** Créer et reprendre une critique privée sans compte.
**Préparation et action.** Créer « Film témoin », renommer le brouillon, fermer puis rouvrir sur le même appareil.
**Réussite.** Le titre, le texte et l’identifiant du brouillon sont conservés; aucun compte exigé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Capture avant/après et identifiant fictif.

### FR-02 · T-FR-02
**Exigence.** Identifier un film par titre saisi ou lien pris en charge.
**Préparation et action.** Saisir « Film témoin » puis des URL IMDb, TMDB, Wikidata, Letterboxd et Rotten Tomatoes; essayer une URL piégée.
**Réussite.** Identifiants ou liens reconnus sans inventer de données; URL non fiable refusée ou ignorée; saisie manuelle disponible.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Test unitaire link parsing, plus captures réelles à faire.

### FR-03 · T-FR-03
**Exigence.** Choisir une source, plusieurs sources ou uniquement la saisie manuelle.
**Préparation et action.** Sélectionner chaque mode; dans le mode multiple, sélectionner Wikidata et TMDB, puis fusionner uniquement le titre choisi.
**Réussite.** Seules les sources choisies sont interrogées; les résultats sont distingués; seuls les champs sélectionnés sont copiés.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Test unitaire mergeFields; journal réseau expurgé et capture à faire.

### FR-04 · T-FR-04
**Exigence.** Obtenir des métadonnées de film des fournisseurs autorisés sélectionnés.
**Préparation et action.** Avec un film réel identifié, tester Wikidata, TMDB et OMDb séparément, avec la clé personnelle si requise; répéter avec erreur 429 et clé absente.
**Réussite.** Titre, année et identifiant correspondent à la fiche fournisseur; l’erreur indique la source; aucune clé ni résultat inventé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Quatre tests simulés providers.test.js; relevé réel des trois sources encore requis.

### FR-05 · T-FR-05
**Exigence.** Conserver la provenance des données et demander un choix avant remplacement d’une valeur.
**Préparation et action.** Saisir un titre différent, importer le résultat d’une source et refuser le remplacement; recommencer en l’autorisant.
**Réussite.** Le refus préserve le titre; l’accord remplace le titre; source, URL et date restent associées au champ importé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Test mergeFields et examen JSON, puis essai interface.

### FR-06 · T-FR-06
**Exigence.** Enregistrer une observation pendant le film avec un repère temporel. Permettre de toucher ou d’activer le chronomètre pour régler directement la position du film (HH:MM:SS) à tout moment, en marche ou en pause; conserver les commandes de recul et d’avance de 10 s.
**Préparation et action.** Démarrer, mettre en pause, reprendre; toucher le chronomètre, régler 00:12:34 en pause, choisir catégorie et appréciation; enregistrer « Le plan fixe prolonge l’attente. ». En marche, régler 00:34:26; essayer 00:60:01 et les commandes ±10 s.
**Réussite.** Note exacte à 754 s; réglage manuel accepté sans modifier les observations antérieures; le chronomètre continue à partir du nouveau temps si en marche, reste fixe si en pause; saisie invalide refusée sans perte; aucune dépendance au lecteur vidéo.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Tests timer pause and reload et watch.test.js (0.1.1); capture de la note, réglage manuel et chronologie réelle à vérifier.

### FR-07 · T-FR-07
**Exigence.** Calculer la note pondérée selon les dix critères historiques.
**Préparation et action.** Entrer 8/10 partout, puis N/A sur un critère, puis une note absente et un zéro.
**Réussite.** Poids total 100 %; 80/100 puis 80/100 renormalisé; grille incomplète provisoire; zéro compte, aucun score inventé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Deux tests score de core.test.js et grille de comparaison.

### FR-08 · T-FR-08
**Exigence.** Rédiger et conserver une critique personnelle complète.
**Préparation et action.** Saisir texte accentué multiligne, note 4,5/5, date, mots-clés, revisionnement et avertissement divulgâcheur; rouvrir.
**Réussite.** Toutes les valeurs réapparaissent; note personnelle indépendante de la grille; aucun envoi automatique.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Captures et JSON fictif, essai réel requis.

### FR-09 · T-FR-09
**Exigence.** Exporter une ou plusieurs critiques dans un CSV compatible avec l’importateur Letterboxd.
**Préparation et action.** Exporter le texte témoin, une virgule, un guillemet, une date et la note 4,5; prévisualiser dans l’importateur avec accord de Steve.
**Réussite.** UTF-8, colonnes documentées et texte intacts; film et note correctement associés; contrôler doublons; arrêter avant publication sans accord.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Test letterboxdCsv; capture de prévisualisation réelle expurgée.

### FR-10 · T-FR-10
**Exigence.** Conserver les critiques dans des formats portables indépendants des services.
**Préparation et action.** Exporter JSON versionné et Markdown et imprimer la synthèse; réimporter JSON sur profil de test contenant le même ID; essayer schéma inconnu.
**Réussite.** Données et accents conservés; pas d’écrasement silencieux; schéma invalide rejeté; Markdown lisible.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Test safeBackup et fichiers d’essai; recette navigateur requise.

### FR-11 · T-FR-11
**Exigence.** Distinguer réception professionnelle et appréciation personnelle.
**Préparation et action.** Renseigner les critiques du Québec, du pays d’origine et du monde avec références; afficher et masquer cette section.
**Réussite.** Trois corpus séparés et références visibles; aucune note personnelle calculée à partir d’eux; section masquée par défaut.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Fiche fictive et capture; revue pédagogique.

### FR-12 · T-FR-12
**Exigence.** Reporter les 97 champs vers une copie remplie du formulaire LaTeX.
**Préparation et action.** Générer les variantes FR/EN, remplir les 97 champs avec valeurs témoins distinctes; vérifier champs, apparences et réouverture.
**Réussite.** 97/97 champs mappés, valeurs et accents exacts, apparences lisibles; PDF original inchangé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Table champ-ID, PDF test, vérification AcroForm et rendu. Le test historique seul ne suffit pas.

### FR-13 · T-FR-13
**Exigence.** Importer un journal existant sans perdre les éléments ni créer de doublons silencieux.
**Préparation et action.** Importer un CSV fictif de 10 lignes avec doublon, film, série, animation et deux lignes erronées; relancer.
**Réussite.** Toutes les lignes ont un résultat explicite; doublon signalé, types distingués, erreurs rapportées; aucune perte silencieuse.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Jeu CSV, rapport d’import et compte des lignes avant/après.

### FR-14 · T-FR-14
**Exigence.** Adapter l’export aux autres plateformes sans publication non autorisée.
**Préparation et action.** Choisir une destination autorisée, prévisualiser texte/note, annuler l’envoi et tester le refus d’autorisation.
**Réussite.** Annulation ou refus ne publie rien; copie manuelle possible; publication offerte uniquement si API et consentement explicite valides.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Contrat fournisseur, preuve d’autorisation et envoi simulé; réel seulement avec accord.

### FR-15 · T-FR-15
**Exigence.** Permettre l’ajout d’un connecteur autorisé sans modifier le modèle de critique.
**Préparation et action.** Ajouter un adaptateur d’essai fictif et exécuter ses tests de contrat, erreurs et provenance.
**Réussite.** Même modèle et interface de résultats; activation explicite, gestion des erreurs et attribution.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Contrat SDK et adapter test dans CI; SDK à documenter.

### FR-16 · T-FR-16
**Exigence.** Synchroniser facultativement les critiques entre appareils sans imposer un compte.
**Préparation et action.** Sur deux profils fictifs, activer le mécanisme proposé, créer deux modifications concurrentes, retirer le consentement.
**Réussite.** Conflit visible sans perte; accès et chiffrement vérifiés; retrait arrête la sync; export indépendant et mode local restent possibles.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** RFC, modèle de menace, journal de sync anonymisé et test de conflit.

### FR-17 · T-FR-17
**Exigence.** Passer entre les parcours express, standard et approfondi sans perdre les réponses.
**Préparation et action.** Renseigner « Film témoin » en express, ajouter des champs en approfondi, revenir en express puis rouvrir approfondi.
**Réussite.** Les réponses ajoutées sont conservées et retrouvables; aucun champ masqué supprimé.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Fiche avant/après et test aller-retour.

### FR-18 · T-FR-18
**Exigence.** Relier une observation à l’analyse de séquence et aux critères concernés.
**Préparation et action.** Associer la note à 00:12:34 à une séquence, à deux critères et distinguer observation, effet, interprétation, jugement.
**Réussite.** Liens retrouvés dans les deux langues; texte original inchangé, distinctions lisibles dans le formulaire.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Exemple fictif, table de correspondance et PDF.

## 5. Exigences de qualité mesurables et scénarios

Les cibles nouvelles sont des hypothèses à approuver (D-01). Un essai local ou simulé ne prouve ni disponibilité réelle ni conformité complète.

### NFR-01 · T-NFR-01
**Exigence.** Offrir une expérience équivalente en français québécois et en anglais.
**Préparation et action.** Exécuter le même parcours « Film témoin » dans les deux langues; comparer libellés, exemples et commandes; faire relire.
**Réussite.** Toutes les clés et exigences ont leur équivalent; accents intacts; aucune tâche exclusive à une langue.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** check-web.mjs et contrôle des spécifications; grille de revue humaine.

### NFR-02 · T-NFR-02
**Exigence.** Rendre les tâches essentielles accessibles, cible WCAG 2.2 AA; objectif additionnel 3.1.5.
**Préparation et action.** Tester clavier seul, foyer, lecteur d’écran, contraste 4,5:1 texte ordinaire, zoom 200 %, largeur 320 px et lisibilité en salle sombre.
**Réussite.** Tâches achevées sans blocage; critères AA applicables audités et écarts consignés; 3.1.5 évalué distinctement.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Rapport axe + vérifications humaines, appareil, navigateur et écarts.

### NFR-03 · T-NFR-03
**Exigence.** Permettre une prise de note rapide en situation de visionnement. Présenter un écran compact et sombre inspiré de la maquette : grand temps modifiable, commandes de lecture/pause, neuf catégories avec pictogramme et libellé en trois colonnes, champ libre et observations récentes horodatées.
**Préparation et action.** Vérifier l’écran à 320 px et sur le téléphone de référence; cinq personnes débutantes enregistrent une note courte puis exportent sans assistance. Vérifier les deux langues, le clavier et la correction du minutage.
**Réussite.** Neuf catégories visibles et identifiables; aucune troncature ni défilement horizontal à 320 px. Cible proposée : au moins 4/5 notent en 10 s ou moins et exportent sans aide; aucun blocage.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** watch.test.js pour le rendu logique bilingue, captures à 320 et 393 px; temps, réussite, commentaires anonymisés et appareil, sans collecte superflue.

### NFR-04 · T-NFR-04
**Exigence.** Retrouver les brouillons et notes en l’absence de réseau après une première ouverture réussie.
**Préparation et action.** Ouvrir en ligne; activer mode avion, saisir « Le plan fixe prolonge l’attente. », fermer, rouvrir hors ligne. Tester stockage refusé/effacé sur profil isolé.
**Réussite.** Texte et minutage intacts sur même appareil; si stockage refusé ou effacé, avertissement et voie de sauvegarde; aucune promesse après effacement.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Vidéo/captures hors ligne, version, appareil, navigateur, date et résultat.

### NFR-05 · T-NFR-05
**Exigence.** Ne transmettre ni conserver de secrets ou données de critiques au-delà du choix explicite de la personne.
**Préparation et action.** Observer le réseau sans recherche puis avec recherche choisie; inspecter stockage, export, fichiers et historique; saisir clé fictive.
**Réussite.** Aucune télémétrie; seules requêtes nécessaires à la source sélectionnée; clé non persistée/exportée/commitée et journaux expurgés.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Audit réseau et stockage expurgés; test TMDB simulé partiel.

### NFR-06 · T-NFR-06
**Exigence.** Exécuter le parcours de référence sur les appareils et navigateurs cibles.
**Préparation et action.** Windows 11 Edge/Chrome, macOS Safari, iOS/iPadOS Safari, Android Chrome, Linux Firefox/Chromium; créer, noter, rouvrir, exporter.
**Réussite.** Chaque combinaison testée termine le parcours; compatibilité déclarée uniquement pour versions testées; écarts bloquants corrigés.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Matrice appareils/versions, résultats et captures.

### NFR-07 · T-NFR-07
**Exigence.** Rendre le projet constructible et vérifiable depuis un clonage propre.
**Préparation et action.** Depuis la racine, exécuter npm run verify puis npm run browser-test lorsque le navigateur est installé; relever versions et artefacts.
**Réussite.** Vérifications automatiques vertes, version et schéma documentés; recette navigateur indépendante; aucune clé requise pour tests simulés.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Sortie CI, versions Node/Python, SHA-256 et rapport reproductible.

### NFR-08 · T-NFR-08
**Exigence.** Respecter les droits du code, des données, médias, marques et sources.
**Préparation et action.** Examiner NOTICE, registre, licences, documentation par fournisseur, références APA-UQAM et exemples de distribution.
**Réussite.** GPL-3.0-or-later pour code du projet; droits externes documentés distinctement; données non autorisées exclues; aucune licence inconnue bloquante.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Inventaire, revue des conditions et attribution approuvée.

### NFR-09 · T-NFR-09
**Exigence.** Préserver le brouillon lors des défaillances de fournisseurs.
**Préparation et action.** Avec brouillon ouvert, simuler hors ligne, 429, délai et données malformées; revenir à la saisie manuelle.
**Réussite.** Cible proposée : erreur visible en 20 s ou moins, brouillon intact, mode manuel utilisable; résultats invalides non importés.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Tests HTTP simulés et chronométrage réel; traces expurgées.

### NFR-10 · T-NFR-10
**Exigence.** Fournir des manuels et spécifications bilingues reproductibles et structurés.
**Préparation et action.** Construire HTML/PDF dans les deux langues; vérifier cartes DITA 1.3, rubriques Diátaxis, exemples, références et relecture.
**Réussite.** Deux cartes et éditions FR/EN; contrôle identifiants et liens; DITA-OT et revue humaine avant conformité déclarée.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Fichiers générés, rapport de parité, DITA-OT à réaliser.

### NFR-11 · T-NFR-11
**Exigence.** Confirmer rapidement l’enregistrement local d’une observation.
**Préparation et action.** Sur téléphone de référence, charger 100 notes locales; mesurer du geste d’enregistrement à confirmation visible, 20 essais.
**Réussite.** Cible proposée : au moins 19/20 durées strictement inférieures à 1 s; réouverture confirme les 20 notes.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** 20 mesures en ms, appareil, version et décompte des notes.

### NFR-12 · T-NFR-12
**Exigence.** Conserver et exporter un volume représentatif de critiques sans perte.
**Préparation et action.** Charger 100 critiques fictives de 100 notes courtes chacune; sauvegarder, rouvrir, exporter et restaurer sur profil vierge.
**Réussite.** Cible proposée : 10 000 notes et 100 critiques intactes; JSON ≤50 Mio et export ≤10 s sur appareil de référence; signaler quota insuffisant.
**Échec.** Tout écart à la réussite ou preuve manquante.
**Preuve.** Taille en octets, durée, comptage, empreinte et rapport quota; cibles à confirmer.

## 6. Conception, interfaces et règles de gestion

La conception est volontairement séparée : [document d’architecture](design/ARCHITECTURE.md), [ADR-0001](decisions/0001-web-local-first.md). L’architecture actuelle est une PWA locale, avec interface, modèle de domaine, persistance, adaptateurs des fournisseurs et export distincts. La grille conserve 10 critères et 100 % de poids; N/A renormalise; une note manquante rend le résultat provisoire. Le minutage utilise les secondes entières (754 s = 00:12:34); la note personnelle sur 5 demeure indépendante. Les observations et les données externes restent séparées; aucune publication automatique.

**Interfaces externes.** Les trois adaptateurs existants utilisent HTTPS, JSON ou Web API; Wikidata public, TMDB/OMDb avec clé personnelle selon les conditions. IMDb : reconnaissance d’identifiant; Letterboxd, Rotten Tomatoes, AlloCiné et Médiafilm : liens tant que l’accès officiel n’est pas validé. Le CSV de destination est UTF-8; JSON versionné constitue l’archive et Markdown un texte lisible. L’entrée manuelle reste possible si une interface échoue. Les exigences de disponibilité, charge et mémoire sont des cibles à confirmer, non une garantie de service tiers.

## 7. Revue, risques, décisions et changements

**Responsables proposés, à confirmer.** PO : Steve Prud’Homme, propriétaire et approbateur du besoin; DEV : mainteneur développement; API : responsable connecteurs; QA : responsable des essais (personne distincte pour recette finale); DOC : responsable pédagogique/documentation; SEC : responsable droits et sécurité. Steve désigne les titulaires; en l’absence de nomination, le jalon dépend de son accord. Les rôles sont des responsabilités, pas des engagements déjà acceptés.

**Dates proposées.** Revue de cette révision, cible des appareils et cibles chiffrées : 15 janvier 2027; avant 0.2 : accès et droits des API, procédure Letterboxd et stockage; avant 0.3 : correspondance PDF et parcours; avant 0.5 : décision sur sync. Ces dates sont des demandes de décision, pas une promesse de livraison.

| Inconnue / risque | Effet et mesure | Responsable / décision |
|---|---|---|
| D-01 Appareils et cibles NFR-03/09/11/12 | Résultats incomparables; fixer appareils, mesures et budget de test; cibles proposées seulement | PO/QA · 2027-01-15 |
| D-02 Accès API et droits | Source indisponible; saisie manuelle, inventaire et autorisation; aucune extraction interdite | API/SEC · avant 0.2 |
| D-03 Effacement du stockage | Perte de notes; sauvegarde explicite, avertissement, test profil isolé | DEV/QA · avant 0.2 |
| D-04 Import Letterboxd | Mauvaise association/doublon; prévisualiser et arrêter avant publication sans accord | PO/API · avant 0.2 |
| D-05 97 champs et traductions | Perte ou rendu erroné; table champ-ID, recette AcroForm, préserver source | DOC/QA · avant 0.3 |
| D-06 Relais/sync et secrets | Coût, vie privée, conflits; RFC et analyse de menace; local d’abord | SEC/DEV · avant 0.5 |
| D-07 Accès GitHub | Publication bloquée; branche locale et archive; ne pas écraser main | PO/DEV · avant démo |
| D-08 Ressources et licence | Coûts/conditions externes inconnus; vérifier versions, licences et budget avant commande | PO/SEC · avant 0.2 |

**Gestion des changements.** Toute modification ordinaire indique les IDs concernés, le test, le risque, le coût/effort estimé à partir des mesures et le jalon dans la PR. Un changement qui touche plusieurs composants, un fournisseur, le modèle ou la sécurité ouvre une RFC bilingue dans docs/rfcs/ (gabarits inclus) avec délai de discussion proposé de 7 jours, décision motivée de Steve, objections, migration, essais et liens. Les identifiants ne sont jamais recyclés; retirer avec motif et remplacement. Une base approuvée doit être étiquetée séparément de la version logicielle.

## 8. Recette et conditions de livraison

Exécuter depuis la racine : `npm run verify`, puis `npm run browser-test` quand Chromium est installé; démarrer avec `npm start`. Vérifier le formulaire historique par `python tests/test_pdf.py`. Le plan indépendant [ACCEPTANCE.md](qa/ACCEPTANCE.md) précise la fiche de preuve, les profils, les mesures et les responsables. Les tests existants sont partiels : sept unitaires, quatre simulés de fournisseurs; les essais physiques, réseau réel, accessibilité et import réel Letterboxd restent à faire.

**Sortie 0.2 (alpha)** : approuver les objectifs mesurables, faire réussir les exigences M du jalon et archiver les preuves de parcours hors ligne, WCAG de base, sources autorisées, format CSV et prévisualisation réelle. Bloquer si perte de texte, corruption, écrasement silencieux, exposition de secret, publication non consentie ou défaillance reproductible du parcours de base. Pour 0.3, 0.4 et 0.5–1.0, vérifier les exigences affectées dans la matrice et les régressions M; faire approuver les écarts non bloquants. Aucune conformité complète, recette utilisateur ou autorisation externe n’est déclarée acquise.

**Remise et commande externe éventuelle (non mandatée).** Aucun contrat ni budget n’est approuvé. Si nécessaire : RFI pour solutions libres, coûts, maintenance, dépendances et licences; RFP avec besoins/IDs, critères de notation proposés (fonctionnalité 40 %, qualité et recette 30 %, droits/portabilité 20 %, maintenance/coût 10 %), livrables et critères bloquants. Exiger dépôt et visibilité convenus, licence GPL-3.0-or-later du code, inventaire et droits nécessaires à la modification/redistribution, exceptions propriétaires approuvées par écrit et clauses revues par le mandant. À la remise : tag/commit, sources, versions, commandes, artefacts et SHA-256, revue et reconstruction/déploiement par une autre personne, lien entre source publiée et instance, transfert des responsabilités, documentation et correction des écarts.

## 9. Références et classement

Guide privé du propriétaire, édition la plus récente consultée le 1 janvier 2027 : méthode appliquée et non reproduite ni publiée. Le projet s’inspire des pratiques publiques d’arc42, des RFC de Rust et de l’ingénierie des exigences IREB; pas de revendication de conformité ISO/IEC/IEEE 29148 ou NF EN 16271 ni de reproduction de leurs textes payants. Les nouveaux gabarits sont rédigés pour le projet, sous GPL-3.0-or-later; aucune adaptation d’un gabarit externe sous licence différente. Bibliographie APA-UQAM à la fin; références pédagogiques dans src/references-fr.tex. Cote Dewey proposée : 005.1 (programmation) pour le cahier technique; 791.43 pour le manuel cinéma, à confirmer dans l’édition de catalogage.
