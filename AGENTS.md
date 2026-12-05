# AGENTS.md

Study material for the subjects of the Ciência da Computação course at UNIESP, built from lesson slides. Plan: `docs/plano.md`.

## Content principles

The site is a lasting reference about the **content** of each subject. Any student, from any class or term, should be able to use it. Write and structure everything so it stays true after the current term ends.

Leave out:

- **The class and the term.** No turma, semestre or período (no "2026.2"). Subjects and aulas carry no term field.
- **Assessment logistics.** No exam, reposição, final or avaliação dates, no countdowns, no grouping or labels by prova or by unidade de avaliação.
- **Relative time.** No "hoje", "esta semana", "em 6 dias", "próxima aula".
- **What happened in one class.** No "não foi dado em sala", "o professor pediu", "visto na última aula". Describe the content's scope instead ("Mapas de 2, 3 e 4 variáveis").
- **Exam-prep framing.** No "como cai na prova", "vai cair", "decore para a prova". Frame by the content ("Como aparece nos exercícios", "Exemplos").
- **Class-only links.** No Google Classroom links or other links only enrolled students can open. Public videos (YouTube) are fine.
- **People as headline metadata.** The professor's name is not shown on subject cards or page headers. Credit the author of the slides in the source note of each aula and in `fontes/`.

Keep:

- **Aula numbers**, as the order of the material ("Aula 04"). They are the course's sequence, not a calendar.
- **Citations to slides** ("Aula 04, slide 17") on every question and worked example.
- **The slide's own examples**, including names and sentences used in them.

When slides contain any of the left-out items (dates on a cover slide, "unidade 1" titles, exam tips), `fontes/` transcribes them verbatim, and the aula pages leave them out or rephrase them by content. For example, "Revisão da unidade 1" becomes "Revisão das aulas 01 a 05".

## Answer rules

- Every truth table, verdict and Karnaugh result is computed by the engine in `src/materias/<materia>/lib/`, never typed by hand.
- The slide's answer key wins. Where the slide has no key, the page says "Resolução da página (conferida pela tabela-verdade)".
- A quiz `src` holds only the citation. The answer and its explanation go in `why`.

## Language

Code, comments and skills in English. Content and UI in Portuguese, plain and short.

## Commands

Run `pnpm verify` before reporting work.

- `pnpm dev`: Astro dev server.
- `pnpm check`: `astro check` + `tsc --noEmit`.
- `pnpm test`: Vitest (`*.test.ts` in node, `*.test.tsx` in jsdom).
- `pnpm build`: static site into `dist/`.
- `pnpm preview`: serve `dist/` (use `--ignore-lock` to keep it in the foreground when an agent runs it).
- `pnpm storybook` / `pnpm build-storybook`: component catalogue (`storybook-static/`, published under `<base>/storybook/`).
- `pnpm e2e`: Playwright smoke on every built route (360, 390, 1440; light and dark). Needs `pnpm build` first.
- `pnpm verify`: check, test, build, build-storybook, e2e; stops at the first failure.

## Layout

- `src/styles/`: `tokens.css` (colors, `--ease`, `--r`, light-dark) and `global.css` (base elements).
- `src/partials/Head.astro`: the one place for fonts and global styles on the site (Storybook's copy is `.storybook/preview-head.html`).
- `src/components/`: shared React UI, each in its own folder with `*.module.css`, `*.stories.tsx`, `*.test.tsx`.
- `src/pages/`: Astro routes. `src/materias/<materia>/{lib,components}/`: subject logic and components.
- `content/<materia>/`: MDX aulas and `fontes/` transcriptions.
- `tests/e2e/`: Playwright. `.storybook/`: Storybook config.
- `.slides/` (gitignored): input PDFs. `.migracao/` (gitignored): archived site, read-only.

## Writing an aula (MDX)

An aula is `content/<materia>/aulas/aula-NN.mdx`. `content/logica-matematica/aulas/aula-04.mdx` is the reference.

- **Frontmatter** follows the `aulas` schema in `src/content.config.ts`: `materia`, `numero`, `titulo`, `resumo`, `tipo` (aula | revisao | video), `fonte`, `video`, `secoes` (`{id, titulo, resumo}`, in page order; each id must exist as a `<Secao id>` in the body, a test checks it), `visuais_pendentes`.
- **One import** from the subject barrel: `import { Secao, Callout, TruthTable, Questoes, Termo } from '@/materias/logica-matematica/mdx';`. Never pass components through a `components` map: client directives only work on components imported in the `.mdx`.
- **Interactive components need `client:visible`** (`<Classifier client:visible />`, `<Questoes client:visible itens={[…]} />`). Static ones (TruthTable without interaction, Callout, VF, Secao) render without it.
- **Island props must be serializable**: no JSX in props. Question text is an HTML string limited to `<code>` and `<b>`.
- **Questions** use `Questoes` (a data-driven `Quiz`): answers a truth table decides are computed by the engine (`classificar`, `tautologia`, `entre`, `coluna`); a `gabarito` that disagrees with the engine fails the build. `src` is the citation only ("Aula 04, slide 33").
- **Glossary terms**: `<Termo t="Tautologia">tautologia</Termo>`; `t` must exist in `content/<materia>/glossario.yaml` (an unknown term fails the build).
- **Citations**: slide numbers come from `content/<materia>/fontes/aula-NN.md`.

## Conventions

- Internal links go through the base path: `import.meta.env.BASE_URL` (no trailing slash), as in `` `${import.meta.env.BASE_URL}/pagina/` ``.
- React components are styled with CSS Modules (`Name.module.css`) using the tokens; no hard-coded colors.
- Stories live next to the component. Storybook has a "Tema" toolbar (Claro / Escuro / Sistema) that sets `data-theme` on the root; check dark in every story.
- Logic lives in `lib/`, never in components.
- Astro does layouts, routes and content loading only; interactive pieces are React.
- TypeScript is pinned to 6.x because `astro check` does not support 7 yet. Path alias: `@/*` is `src/*`.
