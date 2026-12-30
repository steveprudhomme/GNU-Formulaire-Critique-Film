# GNU Formulaire Critique Film

[English](README.en.md) · Version 1.0.0

Un outil libre et réutilisable pour passer du visionnement à une critique cinématographique argumentée. Conçu en français québécois, il synthétise des guides d'analyse filmique et des ressources pédagogiques francophones.

**[Télécharger le formulaire PDF remplissable](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/download/v1.0.0/Formulaire-critique-film.fr.pdf)** (14 pages, format Lettre, 97 champs).


**[Dépôt Git local intégral (ZIP)](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/download/v1.0.0/GNU-Formulaire-Critique-Film-v1.0.0.zip)** | [Version publiée](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/tag/v1.0.0).

> Le ZIP contient les 39 fichiers versionnés (y compris sources LaTeX, PDF, notes, scripts, tests et historique Git). La branche principale GitHub reçoit progressivement les fichiers; pour compiler, utiliser le ZIP complet.

## Utilisation

1. Télécharger le PDF et en enregistrer une copie par film.
2. Remplir les zones bleues avec un lecteur PDF qui prend en charge les formulaires AcroForm. Chaque champ comporte un repère permanent. Les champs sont facultatifs.
3. Observer et interpréter avant de consulter la réception professionnelle (Québec, pays d'origine, international).
4. Justifier les notes de la grille pondérée, calculer manuellement le total et rédiger une critique personnelle.
5. Vérifier les citations UQAM-APA, sauvegarder, rouvrir et vérifier le résultat. Les champs longs peuvent défiler : joindre une annexe si le texte dépasse la zone imprimable.

Le formulaire couvre la fiche technique, le synopsis, le récit, les personnages, les thèmes, le contexte, les images, le montage, le son, trois analyses de séquences, la réception critique, les références, la grille, la rédaction et la publication. Il peut aussi être adapté au documentaire, à l'animation et au cinéma expérimental.

## Développement

- `src/` : sources LaTeX, mise en page réutilisable, bibliographie intégrée.
- `dist/` : PDF de distribution.
- `docs/notes-fr/` : 16 fiches pédagogiques de synthèse; leurs limites de vérification sont signalées.
- `scripts/` : compilation multiplateforme.
- `tests/` : contrôle de la structure et de la saisie PDF.
- `references.bib` : données bibliographiques de maintenance; la bibliographie PDF est rendue explicitement dans les fichiers TeX.

Installer TeX Live ou MiKTeX (pdfLaTeX), puis :

```sh
bash scripts/build.sh
python -m pip install -r requirements-dev.txt
python tests/test_pdf.py
```

Sous Windows PowerShell : `powershell -ExecutionPolicy Bypass -File scripts/build.ps1`.

Voir la compilation (\`docs/BUILD.md\` dans le ZIP), [la contribution](CONTRIBUTING.md), [le journal des versions](CHANGELOG.md) et [la feuille de route](ROADMAP.md).

## Sources, licence et limites

Les références pédagogiques et les modèles sont en fin de PDF, selon le [style UQAM-APA](https://style-apa.uqam.ca/). Les pondérations constituent un choix éditorial du projet, non une norme professionnelle. Le calcul n'utilise pas de JavaScript PDF. Le formulaire n'est pas certifié PDF/UA et la compatibilité de tous les lecteurs PDF n'est pas garantie. Certaines sources antérieures sont documentées partiellement; voir les notes et la bibliographie.

Sources LaTeX, scripts, documentation originale et PDF généré : **GNU GPL v3 ou ultérieure** ([LICENSE](LICENSE)). Les œuvres, sources et marques tierces citées restent la propriété de leurs titulaires; aucune licence tierce n'est modifiée. Aucun formulaire personnel rempli ne doit être commité.
