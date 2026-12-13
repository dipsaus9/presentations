# presentations

A pnpm monorepo for conference talks. Requires the Node version in `.nvmrc` and the pnpm version in `package.json`.

## Layout

- `packages/`: shared code. [`packages/slidev-theme`](packages/slidev-theme/README.md) is the Slidev theme every talk uses.
- `talks/<kebab-slug>/`: one workspace package per talk: `research/`, `planning.md`, slides source, `assets/`.
- `knowledge/<topic>.md`: research shared between talks; talks link to it instead of copying.
- `docs/decisions/`: decision records, starting with [0001](docs/decisions/0001-repository-layout.md).
- `docs/style/`: the style guide and the audience profiles a talk names.

## Talk lifecycle

Each step is described in [docs/process.md](docs/process.md), with templates in `docs/templates/`.

1. Interview session.
2. Research written down in `talks/<slug>/research/` (or `knowledge/`).
3. Planning session, written to `planning.md`.
4. Slides.
5. Run locally, with an optional PDF export. Talks are never hosted.

## Formatting and checks

- `pnpm format`: rewrites the Markdown and config files to Prettier formatting.
<<<<<<< c8c29e3544eb322968f3896342e30acd7870b308
- `pnpm theme:preview`: starts the theme preview deck, which shows every layout in both modes.
- `pnpm verify`: runs the Prettier check, then markdownlint, and exits non-zero at the first failure. `backlog/` and `.dipo/` are not covered.
=======
- `pnpm typecheck`: runs strict TypeScript (`tsconfig.json`, extending `tsconfig.base.json`) over `tests/`.
- `pnpm test`: runs Vitest, including `tests/style-profiles.test.ts`, which checks that every audience profile holds its required fields and never loosens the base limits of the style guide.
- `pnpm verify`: runs the Prettier check, markdownlint, typecheck and tests in that order, and exits non-zero at the first failure. `backlog/` and `.dipo/` are not covered.
>>>>>>> cba9c1a49071a307b597eccc1ad7e53900c235f3
