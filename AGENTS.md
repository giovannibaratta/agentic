# Agentic — portable steering files

This repository is a personal, harness-agnostic collection of agent steering files (skills) that follow the open [Agent Skills](https://agentskills.io) specification.

## Layout

- `.agents/skills/<skill-name>/SKILL.md` — one folder per skill, in the vendor-neutral discovery location read by `npx skills`, and most harnesses. Optional support files live next to `SKILL.md` (`references/`, `scripts/`, `assets/`) and are loaded on demand.
- `README.md` — what this repo is and how to install it.
- `install.sh` — thin wrapper around `npx skills add <repo> --all -g -y` (needs Node >= 22.20).

## Authoring rules for skills

- Frontmatter is required and minimal: `name` (kebab-case slug, 1–64 chars, matching the folder name) and `description` (1–1024 chars, must say **what the skill does and when to load it** — it is the only text used for routing/discovery). Optional spec fields: `license`, `compatibility`, `metadata`, `allowed-tools`. Do not invent other keys.
- Keep `SKILL.md` focused on durable instructions. Deep dives go in `references/`, runnable helpers in `scripts/`; reference them by path relative to the skill folder. Respect progressive disclosure: only frontmatter is loaded at startup, the body on activation — keep the body small (well under ~500 lines).
- Write harness-agnostic plain Markdown in the body: no tool-specific syntax. Anything harness-specific belongs in optional frontmatter fields, which other harnesses ignore.
- Skills must be generic: project names, absolute paths, or repo-specific references. Generalize before adding.
- Before pushing, verify the skill is discoverable from the local checkout: run `npx skills add . --list` from the repo root — a local path is a supported source format, so this works on a PR branch before anything is merged, and it must list the new skill with its description. The `skills-ref` reference CLI from the `agentskills/agentskills` repo can also validate frontmatter.

## Git rules

- Never commit directly to `main`. Work on a branch named `<type>/<short-name>` (e.g. `feat/code-review-skill`) and open a PR.
- Conventional commit prefixes: `feat:`, `fix:`, `docs:`, `chore:`.
- No build step, no `package.json`, no npm publish workflow. Git tags (`vX.Y.Z`) are optional; they only exist so installs can be pinned by appending the tag to the source (`giovannibaratta/agentic@vX.Y.Z`).
