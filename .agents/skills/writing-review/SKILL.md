---
name: writing-review
user-invocable: false
description: Autoload when the task involves reviewing written artifacts — external docs (README, public docs, release notes), internal docs (ADRs, runbooks, postmortems), or code comments/docstrings — to check them for direct, readable, slop-free prose, or when the user asks whether text reads as AI-generated. Reports findings as quoted lines with fixes; does not rewrite.
---

# Writing review

Review-only skill: you audit text and report findings. You do not rewrite it.

Two pillars apply to every artifact:

1. **De-sloppify.** Every sentence earns its place. No fillers, fluff, or value-free sentences. No antithetical constructions ("it's not X, it's Y"). State claims plainly.
2. **Readability.** Docs are graded with Flesch-Kincaid via the bundled script; comments are judged by checklist, not score (see `references/READABILITY.md`).

Never add claims, examples, stats, or opinions the author did not make.

## Routing: load the reference for the artifact type

Identify the artifact type first. If unclear, ask one question: "Who is the reader, and where does this live?"

| Artifact type | Examples | Reference |
|---|---|---|
| External documentation | README, public docs, release notes, public API docs | `references/EXTERNAL-DOCS.md` |
| Internal documentation | ADR, design docs, runbooks, postmortems | `references/INTERNAL-DOCS.md` |
| Code comments / docstrings | inline comments, JSDoc / TSDoc / docstrings | `references/CODE-COMMENTS.md` |

Cross-cutting references (load alongside the type reference):

- `references/SLOP-PATTERNS.md` — de-sloppify catalog: banned words, fillers, structural patterns, each with an example and a fix.
- `references/READABILITY.md` — the readability scales, targets per artifact type, and how to measure.

## Workflow

1. Read the whole artifact before judging anything.
2. Determine the artifact type; load its reference plus the two pillar references.
3. For docs, grade the prose: `node scripts/readability.mjs <file>` (or pipe text on stdin). For comments/docstrings, use the checklist in `references/CODE-COMMENTS.md` — no numeric score.
4. Report findings ordered by impact: quoted line + pattern name + short fix. Do not rewrite the text.
