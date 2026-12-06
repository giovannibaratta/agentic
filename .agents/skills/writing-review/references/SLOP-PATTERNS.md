# Slop patterns — the de-sloppify catalog

Apply to every artifact type. Each pattern: what it is, an example, the fix. Patterns are evidence, not vibes — when reviewing, quote the line and name the pattern.

## Banned words (cut outright)

delve, foster, leverage, utilize, facilitate, empower, streamline, robust, cutting-edge, paradigm shift, game changer, tapestry, realm, beacon, multifaceted, meticulous, intricate, paramount, transformative, elevate, embark, supercharge, harness, ever-evolving, seamlessly, game-changing, "this changes everything", "this is huge".

## Often-empty adverbs

just, literally, honestly, simply, actually, truly, fundamentally, importantly, crucially, inherently, inevitably, quietly, dependable, clearer, steady.

Cut them when they add nothing. Keep them when they carry real emphasis, uncertainty, or contrast.

## Often-empty phrases

it's worth noting, it's important to note, at the end of the day, when it comes to, at its core, in today's world, in the age of, the reality is, the truth is, in terms of, with regard to, in order to (use "to"), due to the fact that (use "because"), at this point in time (use "now"), going forward, in this article, let's dive in, "the real question is", "what really matters", "nothing on your end", "no action needed on your part".

## Structural patterns

- **Binary contrasts / negative parallelism** (the biggest AI tell): "It's not X, it's Y." / "Not only X, but also Y." / "The question isn't X, it's Y." → State Y directly: "The eval matters more than the model."
- **Negative listing**: "Not a X. Not a Y. A Z." / "Not X. Not Y. Just Z." → Just say Z.
- **Throat-clearing openers**: "Here's the thing," "Let me be clear," "I'll be honest," "The uncomfortable truth is." → Cut and state the point.
- **Sycophancy / false reassurance**: "Certainly!", "Great question!", "I'd be happy to help", "nothing to worry about." → Delete.
- **Faux-insight setups**: "The part most people skip," "What most people get wrong," "Here's what nobody tells you." → Make the claim stand on its own.
- **Colon reveals**: noun phrase + colon + lowercase dramatic reveal ("The best part: it learns.") → Plain sentence. Use colons for lists, labels, quotes only. Sentence case after a colon unless grammar/proper noun/code requires otherwise.
- **Importance puffery**: "stands as a testament", "marks a pivotal moment", "plays a vital role", "underscores its significance." → State the fact; let the reader judge.
- **Interpretive metadiscourse**: "That last part matters more than it sounds," "The key point is," "As you can see," "In other words." → Delete; add supporting facts instead.
- **Superficial analysis** — trailing "-ing" clauses: "highlighting the team's commitment..." → Replace with the concrete consequence.
- **Weasel attribution**: "experts agree", "studies show", "widely regarded as." → Name the source or cut the claim; never invent one.
- **Fake-strong verbs**: "serves as a centralized hub for" → "tracks X, Y, Z in one place." Prefer "is"/"has" when clearer.
- **Synonym cycling**: "the agent reviews... the assistant scores... the tool suggests..." → Repeat the clear word: "the agent reviews, scores, and suggests fixes for the draft."
- **Dramatic fragmentation**: "X. And Y. And Z." / "That's it. That's the whole thing." → Complete sentences.
- **Rhetorical setups**: "What if I told you...", "Think about it:", "Plot twist:", self-answered question pairs → Drop them.
- **Fake-profound kickers**: a final cute metaphor or mic-drop line → Delete it; end on the clearest concrete sentence or a plain next action. Do not rewrite it into a better metaphor.
- **Summary-recap endings**: "In conclusion," "Ultimately," a final paragraph restating the piece → End on the last concrete point, takeaway, or next action.
- **Before/after narration**: "Previously it did X, now it does Y." → State the current behavior only. Two exceptions: a **changelog** entry, where the new behavior is the entry; and a **risk-relevant change** (breaking change, migration, changed default) where a reader who doesn't know the old behavior will break — there, name the old behavior explicitly. Example: "Approvals now need one sign-off." vs. in a changelog: "Breaking: approvals now need one sign-off (previously two) — update your flows."
- **Robotic rhythm**: identical sentence shapes, stacked punchy fragments, uniform paragraph structure → Vary only where it helps the point.

## Formatting slop

- No emoji in headings or text.
- No decorative bold mid-sentence for emphasis.
- No bullet lists where two sentences of prose read better (and no headers over two-sentence sections).
- No horizontal rules (`---`) inside flowing prose; use paragraph breaks.
- Em dashes are not a rhythm crutch: none in short copy, at most 1–2 in longer drafts, only when they clearly beat commas/periods/parentheses. No clusters.
- Straight quotes and plain dashes.

## The portability test

If a sentence could move unchanged to another person, company, country, or product, it is filler. Cut it or replace it with a fact, number, mechanism, or judgment specific to this subject.
