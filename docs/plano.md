# Plan: uniesp-ciencia-da-computacao (study portal for every subject)

Status: approved · 2026-12-05 (professor credit: only in each aula's source note)

## Goal

One public repository, `FidelisClayton/uniesp-ciencia-da-computacao`, that holds study material for every subject of the Ciência da Computação course at UNIESP. The material is built from the lesson slides. It replaces the hand-built HTML of the archived Lógica Matemática portal with Astro + MDX + React, a Storybook catalogue of components, and three repo-local skills that turn new slides into new pages.

Lógica Matemática (aulas 01–10) is the first subject. It is migrated from the archived site with no loss of content, questions, answer keys or interactions.

## Settled decisions

- **Stack:** Astro 7 (static output) + `@astrojs/mdx` + `@astrojs/react` (React 19), TypeScript strict, pnpm (via mise), Vitest, Storybook 11 (`@storybook/react-vite`). Versions on 2026-12-05: astro 7.4.14, @astrojs/mdx 8.1.6, @astrojs/react 7.1.9, react 19.3.1, storybook 11.0.2, vitest 5.1.2. These majors are newer than most model knowledge: every worker reads the current official docs before using an API.
- **Hosting:** GitHub Pages via GitHub Actions. `site: https://fidelisclayton.github.io`, `base: /uniesp-ciencia-da-computacao`. The site is public, and so is the repository.
- **Storybook is published too**, at `<site>/uniesp-ciencia-da-computacao/storybook/`, so the component catalogue is one link away.
- **Unit of content is the aula.** Each aula is one `.mdx` page. A topic taught across several aulas (for example "Traduzir" in 01, 02 and 03) appears in each aula with that aula's exercises. The rules are explained once, in the aula that teaches them first, and later aulas link back.
- **Content principles (AGENTS.md):** no term, class, exam dates, relative time, class-only links or exam-prep framing; the professor is credited in each aula's source note, not on cards. Pages list by aula; no grouping by prova.
- **Home page:** prototype variant D ("apple.com": giant title "Ciência da Computação." + bento grid, the subject with content as the large tile), `prototypes/home-materias/index.html?variant=D`, minus the term, professor and date lines.
- **Slides are input only.** PDFs never enter git (`.slides/` is gitignored). The `extrair-aula` skill writes a full text transcription to `content/<materia>/fontes/aula-NN.md`, which is committed and public. That transcription is the permanent reference for citations and answer keys.
- **The archived site stays as it is.** No link from it to the new site.
- **Visual world:** carried over from the archived site: the `light-dark()` oklch tokens, the system/Inter type stack, JetBrains Mono for code only, the Noto Sans Math subset for arrows, radii, `--ease`. The subject page uses the "Editorial" layout the user shipped (draft 5: sticky 01–10 jump bar, one band per aula).
- **Interactive and visual pieces are React components** (Storybook renders React, not `.astro`). Astro does only layouts, routes and content loading.
- **Answer rules from the archived site become tests:**
  - every truth table, verdict and Karnaugh result is computed by the engine, never typed;
  - the slide's answer key wins; where the slide has none, the page says "Resolução da página (conferida pela tabela-verdade)";
  - a quiz `src` holds only the citation ("Aula 04, slide 17") and never the answer; the answer goes in `why`.
- **Code and skills in English; content and UI in Portuguese.**
- **Three repo-local skills** in `.claude/skills/`: `extrair-aula`, `gerar-material` (derived from the global `create-artifact`, which stays untouched), `make-it-visual`.

## Repository layout

```
uniesp-ciencia-da-computacao/
  AGENTS.md                      content principles (exists), commands, checks, conventions (CLAUDE.md -> @AGENTS.md)
  astro.config.mjs
  .storybook/                    main.ts, preview.tsx (tokens, light/dark toolbar, 390px viewport)
  .github/workflows/deploy.yml   check, test, build site + storybook, deploy Pages
  .claude/skills/
    extrair-aula/                SKILL.md + scripts/render.mjs (mupdf: page text + PNG per slide)
    gerar-material/              SKILL.md + references/ (rules, MDX component catalogue)
    make-it-visual/              SKILL.md
  .slides/                       gitignored: PDFs dropped here as input
  .migracao/                     gitignored: archived site sources + slides (already copied)
  content/
    logica-matematica/
      materia.yaml               nome, descricao, glyph, hue, autoria (credit line for the slides)
      aulas/aula-01.mdx … aula-10.mdx
      fontes/aula-01.md … aula-08.md   (09 and 10 are videos: fonte holds the links only)
      glossario.yaml
  src/
    content.config.ts            collections: materias, aulas, fontes, glossarios (zod schemas)
    styles/tokens.css, global.css
    components/                  shared React UI + *.stories.tsx + *.test.tsx
    materias/logica-matematica/
      lib/                       proposicional.ts, booleana.ts, karnaugh.ts + *.test.ts
      components/                subject-specific React components + stories
    layouts/BaseLayout.astro, AulaLayout.astro
    pages/index.astro            list of subjects (prototype variant D)
    pages/[materia]/index.astro  subject page (Editorial layout, by aula)
    pages/[materia]/[aula].astro aula page (renders the MDX)
    pages/[materia]/glossario.astro
  tests/e2e/smoke.spec.ts        every route at 360/390/1440, light/dark: no overflow, no console errors
  docs/plano.md                  this file
```

### Aula frontmatter (zod-validated)

```yaml
materia: logica-matematica
numero: 4
titulo: Tautologia, contradição e contingência
resumo: Sempre V, sempre F ou depende da linha.
tipo: aula            # aula | revisao | video
fonte: content/logica-matematica/fontes/aula-04.md
video: null           # YouTube URL for tipo: video
secoes:               # drives the subject page's topic links; a test checks each id exists in the MDX
  - { id: tautologia, titulo: Tautologia, resumo: "Sempre V, sempre F ou depende" }
visuais_pendentes: [] # written by gerar-material, consumed by make-it-visual
```

## Component inventory (from the archived pages)

Shared (`src/components/`): `Quiz` (items `{q, o, a, why, src}`, onDone, win/label; dev-time error when `src` matches /gabarito/i), `Reveal`, `VF` chip, `GlossaryTerm` + `Glossary`, `Secao` (band with id and heading), `JumpBar` (sticky, current-aula highlight), `LinkRows` (topic rows with chevron / external icon), `Callout`, `Burst` (success feedback), `ProgressMark` (markDone).

Lógica, unit 1 (`src/materias/logica-matematica/components/`):
`ExpressionInput` (keypad with ¬ ∧ ∨ ⊻ → ↔ ( ) V F, accepts slide spellings ~ ^ v v̲), `TruthTable` (one column per subexpression, class row order), `TruthTableWalkthrough` (click-to-advance, aula 02 atividade 1), `ConnectiveToggles` (p, q switches → 6 live results), `PropositionSorter` (É proposição?), `ValueCalculator` (set P Q R S, step-by-step substitution), `Classifier` (tautologia / contradição / contingência), `EquivalenceChecker` (two inputs, final columns side by side), `LawCard` (law with Conferir), `ContrapositiveBuilder` (Monte a equivalente), `SlideColumnCheck` (aula 04 ex 3–6: "última coluna no slide" + Certo/Errado).

Lógica, unit 2:
`BitSwitches`, `GateDemo` (E, OU, NÃO with switches and lamp), `GateSymbol` (SVG for the 7 gates), `DerivedGateQuiz`, `DeMorganProof` (two circuits, same S), `CircuitDiagram` (SVG from an expression), `CircuitBuilderSteps` (inside-out, aula 07 example), `CircuitReader` (write the expression, checker), `ValueChallenge` (random values), `BooleanTruthTable` (one column per gate), `ExpressionCircuitCalculator`, `KarnaughWalkthrough`, `KarnaughEditor` (click cells), `KarnaughTrainer` (random maps), `FinalExercises` (paper-first, reveal).

The workers confirm this list against `.migracao/legacy/` before building and report anything missing.

Engines (`lib/`): `proposicional.ts` = the archived `LP` (parse, vars, eval, str, sub, rows, table, kind, equiv, steps, test, err; V/F constants; unknown variables throw; precedence ¬ > ∧ > ∨/⊻ > → > ↔, → right-associative). `booleana.ts` = gate algebra, expression ↔ circuit, truth tables in 0/1. `karnaugh.ts` = the archived kSolve/kTerms/group logic for 2–4 variables.

## Tasks

Each task is one `worker` brief. Workers in the same phase touch disjoint folders and run in parallel. Every worker runs the checks in AGENTS.md before reporting.

### Phase 1: scaffold (1 worker)

**T1. Repository scaffold.** `git init`, pnpm, Astro 7 + MDX + React, TS strict, Vitest, Storybook 11 with the tokens loaded, light/dark toolbar and a 390px viewport, `tests/e2e` with Playwright (Chromium), the deploy workflow (site + Storybook under `/storybook/`), `.gitignore` (`.slides/`, `.migracao/`), AGENTS.md: keep the existing content principles and add the commands below, `CLAUDE.md` containing `@AGENTS.md`. Tokens and base styles ported from `.migracao/legacy/prova-2-src.html` and `home.html`. One placeholder story and one placeholder test so every command passes.
Commands: `pnpm dev`, `pnpm check` (astro check + tsc), `pnpm test`, `pnpm build`, `pnpm storybook`, `pnpm build-storybook`, `pnpm e2e`, `pnpm verify` (all of them in order).

### Phase 2: engines and shared UI (3 workers, parallel)

**T2a. `proposicional.ts` + tests.** Port the archived `LP` engine (`.migracao/legacy/prova-1-src/src/05-engine.html`). Tests: the self-test list in `.migracao/legacy/prova-1-src/PLAN.md` (6 connective tables; `(¬p) ∨ (q → r)` matches aula 02 slide 28; aula 04 ex 2 tautology; revisão 10 (a)–(h); De Morgan; P → Q ≡ ¬P ∨ Q ≡ ¬Q → ¬P; P → Q ≢ ¬P → ¬Q; parser round-trips; v̲ parses; unknown variable throws).
**T2b. `booleana.ts` + `karnaugh.ts` + tests.** Port from `.migracao/legacy/prova-2-src.html`. Tests: every worked example and exercise answer of aulas 07–10 that the archived page shows.
**T2c. Shared components** (`src/components/`) with stories (default, edge cases, dark) and tests for `Quiz` (answer flow, `src` guard).

### Phase 3: subject components (3 workers, parallel) + first real aula

**T3a. Unit 1 components** with stories. **T3b. Gates and circuits** with stories. **T3c. Karnaugh** with stories. Each story uses real slide examples. Logic lives in `lib/`, never in the component.
**T4. Vertical slice** (starts when T3a reports `TruthTable`, `ExpressionInput`, `Classifier` done): content collections + schemas, `BaseLayout`/`AulaLayout`, the three routes, the subject page in the Editorial layout, the subjects index, and `aula-04.mdx` fully migrated. Deploy a preview. This proves MDX + islands + base path before the rest is migrated.

### Phase 4: sources and the first skill (parallel with Phase 3)

**T5. `extrair-aula` skill.** `scripts/render.mjs` (mupdf, as in `.migracao/legacy/tools/x1.mjs`) renders each page to PNG and text into a temp folder. The skill then writes `fontes/aula-NN.md`: frontmatter (matéria, aula, título, autoria, slides count), one `## Slide N` section per page with the verbatim text, tables as Markdown tables, formulas with the right symbols read from the image, one line per figure, the answer key marked as on the slide, slide errors noted and never corrected. Final check: section count equals page count.
**T6. Run `extrair-aula`** on the 8 PDFs in `.migracao/slides/` (one worker per 2–3 PDFs). Aulas 09–10 get a fonte with the two YouTube links and a scope note by content (Karnaugh with 2, 3 and 4 variables). Existing text in `.migracao/textos/` is a cross-check, not a substitute for reading the images.

### Phase 5: migration (4 workers, parallel by aula group)

**T7.** Aulas 01–03 · 04–06 · 07–08 · 09–10. Each worker moves the archived content into `aula-NN.mdx` using the components:
- quiz items go to the aula their `src` cites (`.migracao/legacy/audit/quiz.json` lists all of them);
- explanation sections go to the aula the archived plan names;
- the two "Cola" summaries attach to aula 06 (unit 1) and aula 10 (07–10), and the 10-question simulado to aula 10;
- every citation is checked against the new `fontes/`;
- left-out items from AGENTS.md (dates, "unidade", "não foi dado em sala", "como cai na prova") are removed or rephrased by content; a test greps the built HTML for them.
A parity script (`scripts/parity.ts`) compares, per aula, the archived quiz items against the MDX ones: same count, same answers. It must pass.

### Phase 6: the other two skills (2 workers, parallel)

**T8. `gerar-material`.** From a fonte, write `aula-NN.mdx` with the existing components only. It carries over from `create-artifact`: plain-language rules, glossary hover terms, one idea per section. Project rules: computed tables, answer key in `why`, slide citation on every question, "Resolução da página" where the slide has no key. It ends by listing `visuais_pendentes` (trecho, slide, why a visual would help). It ships a generated catalogue of the available components and their props (`references/componentes.md`, regenerated by a script from the stories).
**T9. `make-it-visual`.** Reads `visuais_pendentes` or a given aula. For each trecho it proposes 2–3 visual ideas as quick drafts and waits for the user's pick. Then it builds the React component in `src/materias/<materia>/components/`, with its logic in `lib/` plus tests checked against the fonte, a story, and the MDX change, and removes the item from the list. Rule: when a second subject needs a component, propose moving it to `src/components/`.
Both skills follow `writing-great-skills` and are tested once on a real case: `gerar-material` regenerates aula 04 from its fonte and the diff against the migrated aula is reviewed; `make-it-visual` runs on one pending item.

### Phase 7: integration and review

- `pnpm verify` on the whole repo; the e2e smoke covers every route.
- `/ce-code-review` with this plan, at most two review rounds; findings go back to workers.
- Create the public GitHub repo, push, enable Pages (Actions), confirm the site and Storybook URLs return 200 and render.

## Out of scope

- Other subjects (the structure supports them; content comes when the user sends slides).
- Progress tracking, accounts, search.
- Changing the archived site.

## Risks

- **Astro 7 / Storybook 11 APIs** may differ from what workers know. Mitigation: read the current docs first; T1 pins versions.
- **Per-aula split of cross-aula topics** may repeat or orphan content. Mitigation: the parity script plus a manual read of the subject page.
- **Vision transcription errors in `fontes/`.** Mitigation: section count check, symbol spot-checks against the images, and the answer-key tests in `lib/`.
- **Public transcription of the professor's slides.** Accepted by the user on 2026-12-05.
