# External documentation — README, public docs, release notes, public API docs

Audience: external readers you don't control — possibly non-native English speakers, possibly evaluating the project. Readability target: Flesch-Kincaid grade ≤ 8, Reading Ease ≥ 60 (see `READABILITY.md`). All slop rules apply in full (see `SLOP-PATTERNS.md`) — external text is where marketing fluff does the most damage.

## Structure

Lead with the point. A reader should know what this is and why it matters within the first two sentences.

1. **Title + one-liner**: what it is, in one plain sentence. No marketing-fluff openers ("Welcome to the future of X").
2. **Quickstart / usage** before any deep dive — the fastest path from zero to working.
3. **What it does** — short list of real capabilities, not benefits adjectives.
4. **Docs map**: link out to deeper docs (install, configuration, API reference) instead of stuffing everything into the README.

Release notes: date, then changes grouped by type (added / changed / fixed / removed), each line a concrete user-facing fact. No "exciting improvements".

## Rules

- Self-contained: the README stands alone; don't make readers jump through five links to learn the main point.
- Cross-reference deliberately — link for depth or canonical truth only.
- Concrete over abstract: names, numbers, commands, output. Show, don't tell.
- Headings form a predictable hierarchy; no heading over a two-sentence section.
- Every sentence passes the portability test: if it fits any product, it says nothing.
- No emoji, no decorative bold, no `---` rules inside prose.

## Example

Slop: "This powerful, cutting-edge tool revolutionizes the way you manage approvals, seamlessly streamlining your workflow."

Fixed: "Tracks approvals, due dates, and sign-offs in one place."
