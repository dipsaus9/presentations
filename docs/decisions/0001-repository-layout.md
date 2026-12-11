# 0001 Repository layout

## Status

Accepted

## Context

The repository needs fixed places for talks, shared code and research, so every new presentation starts from the same setup. Some facts belong to a topic and are used by several talks.

## Decision

- A pnpm monorepo. The workspace globs are `packages/*` and `talks/*`.
- Shared code lives in `packages/`.
- Each talk is its own workspace package in `talks/<kebab-slug>/`, with `research/`, `planning.md`, the slides source and `assets/`.
- Research per talk lives in `talks/<slug>/research/*.md`. Facts that belong to a topic go in `knowledge/<topic>.md`; talks link to them instead of copying them.
- pnpm is pinned through `packageManager`, and the Node LTS line in `.nvmrc` and `engines.node`.
- The slide framework is not chosen here; a spike decides between Slidev and reveal.js. Talks are never hosted.

## Consequences

- A new talk is a new folder under `talks/` and needs no root change.
- Shared research has one home, so it is not duplicated between talks.
- The root stays free of framework config until the framework is chosen.
