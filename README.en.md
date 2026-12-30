# GNU Formulaire Critique Film

[Français](README.md) · Version 1.0.0

A free, reusable film review workflow: from viewing and close analysis to an evidence-based personal review. The current 14-page, US Letter, 97-field PDF is in Canadian French.

**[Download the fillable French PDF](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/download/v1.0.0/Formulaire-critique-film.fr.pdf).**


**[Complete local Git repository (ZIP)](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/download/v1.0.0/GNU-Formulaire-Critique-Film-v1.0.0.zip)** | [Published release](https://github.com/steveprudhomme/GNU-Formulaire-Critique-Film/releases/tag/v1.0.0).

> The ZIP contains the 39 tracked files (including LaTeX sources, PDF, notes, scripts, tests and Git history). The GitHub main branch is being populated; use the full ZIP to build.

## Workflow

Save one PDF copy per film; use an AcroForm-capable reader. Follow the permanent prompts in each field. Start with independent impressions, then analyse narrative, form, meaning and three specific sequences. Compare professional reviews from Quebec, the film's country of origin and other countries. Document sources, justify each score, calculate the weighted score manually, draft and revise the final review. Save, reopen and check the result before sharing. Attach longer material separately.

## Build and test

Install TeX Live or MiKTeX with pdfLaTeX.

```sh
bash scripts/build.sh
python -m pip install -r requirements-dev.txt
python tests/test_pdf.py
```

Windows: `powershell -ExecutionPolicy Bypass -File scripts/build.ps1`.

See build guide (\`docs/BUILD.md\` in the ZIP), [contribution guidelines](CONTRIBUTING.md), [changelog](CHANGELOG.md) and [roadmap](ROADMAP.md). The 16 French pedagogical notes are in `docs/notes-fr/`; bibliographic data are maintained in `references.bib`. The end of the form includes source references and citation models following [UQAM-APA](https://style-apa.uqam.ca/).

The weights are editorial choices, not an industry standard. No PDF JavaScript is needed. PDF/UA certification and every viewer's compatibility are not guaranteed. Some earlier source metadata and materials were only partially available. The original sources, scripts, documentation and generated PDF are licensed GPL-3.0-or-later; third-party materials and trademarks retain their own rights. Do not commit personal completed reviews.
