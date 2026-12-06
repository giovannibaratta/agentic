# Code comments and docstrings

Comments explain **why**, never **what** — the code already shows what. Every comment must add information the code does not, unless the code itself is extremelly convoluted for technical reasons. If it doesn't, delete the comment. Prefer deleting a bad comment over fixing it.

## Inline comments

- Explain the non-obvious: the reason for a surprising choice, the constraint being worked around, the invariant that must hold, the edge case being handled.
- Never narrate: "// increment i" above `i++`, "// create user" above `createUser(...)`.
- No deliberation, no changelog, no commented-out code: "// old implementation" belongs in git history.
- One idea per comment; short sentences. No numeric readability target, but keep it plain — assume the reader is tired.

## Docstrings (public API documentation)

Document the contract of exported functions/classes/modules, in the language's convention (JSDoc / TSDoc / Python docstrings / KDoc, ...):

- One-line summary of what it does. If it is a core entrypoint of a complex system, add a second line with a high-level overview of the algorithm or approach if acceptable.
- Params: name, type if not obvious, constraints (e.g. "must be > 0").
- Returns: what and in what shape; error/throw conditions if not self documenting.
- One short usage example for non-obvious APIs.

Keep the summary to one sentence. Don't restate the function name ("This function creates a user" above `createUser`). Don't document internal/private helpers beyond a "why" note.

## Review checklist for comments

1. Does each comment add information the code doesn't show?
2. Is any comment narrating obvious code, tracking history, or deliberating?
3. Are docstrings about the contract (params/returns/throws/example), not the implementation?
4. Would removing the comment make the code harder to understand — if not, remove it?
