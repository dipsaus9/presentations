# Talk process

Every talk goes through the same steps. Each step writes one file, and the next step takes that file as input. Folder layout: [0001](decisions/0001-repository-layout.md).

## 1. Interview

- Who: the assistant in a dipo chat, with the maintainer answering.
- Input: the maintainer's idea for the talk.
- Writes: `talks/<slug>/research/interview.md`, from [interview template](templates/interview.md).
- Done: every round is answered or marked as open by the maintainer, and the assistant has filed one story for the researcher role.

## 2. Research

- Who: the researcher role.
- Input: the interview file and the research story.
- Writes: `talks/<slug>/research/*.md` from [research-note](templates/research-note.md), and `knowledge/<topic>.md` from [knowledge-topic](templates/knowledge-topic.md) for facts shared with other talks. Every note lists its sources.
- Done: every main point from the interview is covered, every claim has a source with link, title and day read, and the open questions for planning are listed.

## 3. Planning

- Who: the maintainer with the assistant, in a planning session.
- Input: the interview and the research notes.
- Writes: `talks/<slug>/planning.md`, from [planning template](templates/planning.md).
- Done: the metadata is filled, every slide has all its fields, and the maintainer has approved the plan.

## 4. Slides

- Who: the developer role, in stories built from the plan.
- Input: `planning.md` and `assets/`.
- Writes: the slides source in `talks/<slug>/`.
- Done: the deck runs locally and matches the plan, including click steps and speaker notes. Talks are never hosted.

## 5. PDF export (optional)

- Who: the developer role, only when the interview asked for a PDF.
- Input: the finished deck.
- Writes: a PDF of the deck in `talks/<slug>/`.
- Done: the PDF opens and shows every slide.
