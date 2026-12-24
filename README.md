![Simulado CNH: the 1,500 official questions of Brazil's driving theory exam, free to practice](docs/images/cover.png)

# Simulado CNH

A free study site for the written exam of the Brazilian driver's licence (the interface is in
Portuguese). It has the 1,500 questions of Senatran's official question bank, plus 152 written from
the national workbook.

- **Mock exam**: 30 official questions in the bank's proportion, 60 minutes, 20 right answers to pass.
- **Practice**: by topic or filter (not seen, hard, with signs), corrected at once, with the workbook page.
- **PDF exams**: 50 fixed exams that cover the 1,500 official questions without repeating any, to view
  or download with commented answers.
- **Summary, signs and flashcards** for what has to be memorized; a click on a sign opens its questions.
- **My mistakes**: missed questions are kept until you get them right.

There is no server, account or tracking: progress stays in the browser's `localStorage`.

## Screens

| Mock exam | Signs |
| --- | --- |
| ![A question of the mock exam, with the timer and the progress bar](docs/images/exam.png) | ![Traffic signs grouped by type](docs/images/signs.png) |
| **PDF exams** | **Flashcards** |
| ![The list of 50 exams to view or download](docs/images/pdf.png) | ![A flashcard about licence points](docs/images/flashcards.png) |

## Running it

Needs a current Node LTS.

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run lint` | oxlint |
| `npm run typecheck` | TypeScript |
| `npm test` | Vitest: exam rules, the pages and the integrity of the question bank |
| `npm run build` | Static site in `dist/`, ready for any static host |

## Structure

React 19 and TypeScript, built with Vite.

| Path | Contents |
| --- | --- |
| `public/data/` | Official questions and signs, loaded when the site opens |
| `src/data/` | Topics, workbook questions and the summary |
| `src/lib/` | Rules without React: drawing an exam, filters, scoring, storage |
| `src/hooks/` | Question bank, saved progress, the current exam and the hash routes |
| `src/pages/`, `src/components/` | The interface |

## Security

- The build carries a Content-Security-Policy that only allows this site's own scripts, styles and data.
- Signs are shown as images, never as inline SVG, so they can't run scripts.
- CI, CodeQL and a weekly `npm audit` run on GitHub; Dependabot opens monthly updates.

## Sources and licences

The code is under the [MIT licence](LICENSE). The content is not covered by it:

- **Official questions**: [Banco Nacional de Questões 1.0](https://sp.sindautoescola.org.br/assets/files/detran/28108973169455ea3a391d.pdf)
  (Senatran), which [Contran Resolution 1.020/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf)
  (art. 33, §6) makes available to the public. The text was extracted from the PDF by [Roundeprigous](https://github.com/Roundeprigous/simulado-cnh),
  [ricodealma](https://github.com/ricodealma/simula_cnh) and
  [IsmarWolf](https://github.com/IsmarWolf/carteira-de-primeira). Those repositories declare no
  licence; only the official text is used here, none of their code.
- **Signs**: Wikimedia Commons (`Brasil_*.svg`), by DNIT and Denatran in the public domain and by
  Amateria1121 and Big guy 637, some under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/);
  five come from Senatran's workbook.

This is an independent project, not affiliated with Detran or Senatran. Found a mistake in the
content? [Open an issue](https://github.com/luizgustavogr/simulado-cnh/issues/new).
