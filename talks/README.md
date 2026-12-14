# talks

One workspace package per talk.

Naming rule: `talks/<kebab-slug>/`.

## Folder of one talk

- `research/`: interview notes and sources, as `research/*.md`. Link to `knowledge/<topic>.md` for facts shared with other talks.
- `research/private/`: raw source material that must not be public, such as chat history, unpublished drafts and run data. Git, Prettier and markdownlint ignore it, so it stays on the maintainer's machine and never reaches a dipo box. Committed research notes may cite it by path, but never copy private details into them.
- `planning.md`: the slide plan from the planning session.
- the slides source: the deck itself (the format depends on the slide framework, not yet chosen).
- `assets/`: images, video and audio.

## Process and template

- Steps from interview to slides: [docs/process.md](../docs/process.md).
- Template for `planning.md`: [docs/templates/planning.md](../docs/templates/planning.md).
- Template for `research/*.md`: [docs/templates/research-note.md](../docs/templates/research-note.md).
