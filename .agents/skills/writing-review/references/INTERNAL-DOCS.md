# Internal documentation — ADRs, design docs, runbooks, postmortems

Audience: your own team, now and in six months. Readability target: Flesch-Kincaid grade ≤ 12 — technical terms are fine, filler is not (see `READABILITY.md`, `SLOP-PATTERNS.md`).

## ADR (architecture decision record)

Always compare the options: include a **Considered options** list with pros/cons per option and the chosen one (MADR-style). Use the lean Nygard shape — Title · Context · Decision · Consequences — only when there is genuinely a single viable option.

Always include: **Date** and **Supersedes** (link the record this replaces). Context states the forces that forced the choice; Consequences covers the negative ones too — "this makes X harder" is a consequence.

## Runbook

Symptom → Diagnosis (commands to run, what output means) → Fix → Verify. Written so someone at 3am can follow it without context. Number steps; each step has one command and one expected result.

## Postmortem

Timeline (times, facts) → Root cause → Impact → Action items. Blameless, concrete, no "we will be more careful."

## Rules for all internal docs

- BLUF: the decision/conclusion/finding goes first, evidence after.
- Logical narrative: context → options/trade-offs → decision. A reader can follow the rationale without you in the room.
- Self-contained: understandable without jumping between files; link only for depth or canonical truth.
- State assumptions explicitly; if you can't verify something, say so in the doc rather than proceeding silently.
- Every sentence earns its place — no recap paragraphs, no "as mentioned above."
