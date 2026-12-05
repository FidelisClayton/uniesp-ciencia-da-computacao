---
name: make-it-visual
description: Turn a passage of an aula into a visual component, after the user picks from quick drafts. Use when the user says "make it visual", "deixar mais visual", "criar um visual para", "visuais pendentes", or after `gerar-material` lists `visuais_pendentes`.
---

# make-it-visual

Turn one passage that text and the existing components explain poorly into one visual, interactive component. The user picks the idea from throwaway drafts; the skill builds it only after the pick. The visual shows **what the slide teaches** and adds nothing the slide does not support (AGENTS.md, Content principles).

Input: an aula `content/<materia>/aulas/aula-NN.mdx`, usually its `visuais_pendentes` (`{trecho, slide, motivo}`, written by `gerar-material`), or a passage the user names. Work one item at a time through steps 1 to 3, then build (4 to 6). Every step names the item's slide, so a build never outruns its source.

## 1. Read the item

Read the passage in the MDX, its slide in `content/<materia>/fontes/aula-NN.md` (the slide, its neighbours, any `[Nota: …]`), and run from the repo root:

```sh
node .claude/skills/gerar-material/scripts/catalogo.mjs
```

Read the regenerated `.claude/skills/gerar-material/references/componentes.md`.

Done when you can state in one line what the student must *see* to get the idea, and which slide supports it.

## 2. Check the catalogue

Does an existing component already show that idea (a table, a toggle, a step-by-step walkthrough, a practice mode)? Check each candidate's props and stories, not only its name.

- **Yes:** say which component and which props, propose using it instead of building, and **stop here** for this item. Remove the item from `visuais_pendentes` only after the user agrees.
- **Partly:** name what it already covers, and aim the new visual at the part it leaves out.
- **No:** continue.

Done when the verdict names a component or states why none fits.

## 3. Draft 2-3 ideas, then wait

Propose **2 or 3 structurally different** ideas (different interaction or different picture, not recolours of one). Each is a throwaway draft the user opens on their phone:

1. One self-contained HTML per idea in `.migracao/make-it-visual-<slug>/` (or one HTML switched by `?variant=`). Start from `references/rascunho.html`: it carries the repo tokens (light and dark) and a 390px-first layout. Plain HTML, CSS and a few lines of JS; draft values may be typed, since the real component computes them.
2. Publish the folder: `artifact publish .migracao/make-it-visual-<slug> --name "<aula, slide>"`. It prints a URL that opens on the user's devices.
3. Send the URL and **one line per idea**: what the student does and what they see.

Then **STOP and wait for the user's pick.** Never build, never choose, never touch `src/` or `content/` before the user answers. (Only when the user explicitly delegates the choice, say so in the report and state why you picked.)

Done when the URL works and each idea has its one line.

## 4. Build the component

For the chosen idea, in `src/materias/<materia>/`:

- `components/<Nome>/<Nome>.tsx`, `<Nome>.module.css`, `<Nome>.stories.tsx` (title `<Materia>/<grupo>/<Nome>`, one story per state worth seeing), `<Nome>.test.tsx`.
- Logic as pure functions in `lib/` with a test checked against the fonte (every value the visual shows comes from the engine, never typed; see Answer rules in AGENTS.md). The test asserts the slide's own table or verdict.
- Reuse shared parts (`VF`, `Veredito`, `ValueSwitch`, `Callout`) instead of redrawing them.
- Props are serializable (no JSX); `src` is a citation string such as "Aula 04, slide 3". User-facing text in plain Portuguese, code and comments in English.
- Export from the barrel `src/materias/<materia>/mdx.ts` (append one line).

Craft floor, each checkable in the render:

- **Tokens:** only `var(--…)` colors from `src/styles/tokens.css`, `--r`, `--ease`; no hard-coded colors.
- **Light and dark:** look at both (Storybook "Tema" toolbar, or the built page).
- **Targets:** every control at least 44px.
- **Mobile:** at 360px no horizontal page scroll.
- **Motion:** inside `@media (prefers-reduced-motion: no-preference)`; a short ease-out on state change.
- **Icons:** drawn with CSS or SVG, never emoji.
- **Focus and names:** visible `:focus-visible`, accessible names on controls, state changes announced (`aria-live`).

For a deeper floor, read the impeccable skill's `reference/craft-floor.md` when that skill is installed.

Done when the four files and the lib test exist and the story shows the component in light and dark.

## 5. Use it in the MDX

Import it from the barrel, put it in place of (or next to) the passage with `client:visible` when interactive, keep the slide citation, and remove the item from `visuais_pendentes` (use `[]` when it was the last). Edit only that aula and the barrel; other aulas may be in work by someone else.

Done when `visuais_pendentes` no longer lists the item and the passage cites its slide.

## 6. Verify

```sh
mise exec -- pnpm check
pnpm test
pnpm astro build --outDir "$(mktemp -d)"
```

Use a temp `--outDir`; other workers may build `dist/`. Run `pnpm verify` when nothing else is building. Then open the aula from that build (`pnpm astro preview --outDir <dir> --port <free> --ignore-lock`) at 390 (light and dark) and 1440, interact with the component, look at the screenshots, and stop the server.

Done when every check passes and you looked at the screenshots.

## Promotion

When a second subject needs a component that lives in `src/materias/<materia>/components/`, propose moving it to `src/components/` and say what changes: the folder, the story title (`Comum/<Nome>`), the barrels that export it, any `lib/` import that must become shared. Move only after the user agrees.

## Report

Terse: item and slide; verdict from the catalogue; drafts URL and ideas; the pick; component (props, lib functions, tests); the MDX change; screenshots; what the skill could not do.
