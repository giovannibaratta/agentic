# Readability — grading text complexity

## The scale

Use **Flesch-Kincaid Grade Level** as the primary metric: it grades text on the US school-grade scale (grade 8 = readable by an average 8th grader) from sentence length and syllables per word. It is the standard choice for technical documentation.

Companion metrics when useful:

- **Flesch Reading Ease** (0–100): 60–70 is plain English an 8th–9th grader follows. Good for public-facing text.
- **Gunning Fog** (grade level, counts "complex" words): keep under 12 for business/internal comms.
- **SMOG** (grade level, calibrated for 100% comprehension): use for high-stakes text (safety, legal), target ~grade 8.

Measure with the skill's bundled zero-dependency script (Node >= 18, nothing to install):

```bash
node scripts/readability.mjs path/to/doc.md
cat doc.md | node scripts/readability.mjs
```

It prints Flesch Reading Ease, Flesch-Kincaid Grade, and word/sentence counts, and strips fenced code blocks itself. Syllable counting is a heuristic, so treat the grade as ±1. Compute on prose only — exclude tables and raw URLs if you want them out of the score.

**Comments and docstrings: no numeric target.** Identifiers, API names, and domain terms count as "complex words" and inflate the score. Judge them with the checklist in `CODE-COMMENTS.md` instead of the script.

## Targets per artifact type

| Artifact | Flesch-Kincaid grade | Notes |
|---|---|---|
| External docs (README, public docs, release notes) | ≤ 8 (Reading Ease ≥ 60) | Unknown, possibly non-native readers. |
| Internal docs (ADR, design docs, runbooks, postmortems) | ≤ 12 | Technical audience; don't dumb down content. |
| Code comments / docstrings | short sentences, plain words | No numeric target; aim for one idea per sentence. |

Caveat: identifiers, API names, and domain terms count as "complex words" and inflate the score. That is expected in internal docs and comments — compensate with shorter sentences, not with simpler content.

## How to lower the grade without losing accuracy

- One idea per sentence; split tangled sentences.
- Shorter words where a plain one exists ("utilize" → "use").
- Active voice with a human subject: "the team shipped it" beats "it was shipped".
- Concrete specifics beat abstractions: "cut deploy time from 40 to 4 minutes" beats "improved efficiency".
- Front-load the point of a paragraph when the setup adds nothing.
- Cut filler (see `SLOP-PATTERNS.md`) — it usually carries the longest sentences.
- Prefer short paragraphs and a predictable heading hierarchy over walls of text.
