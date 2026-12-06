# agentic

Portable, harness-agnostic steering files (agent skills) written in the open [Agent Skills](https://agentskills.io) format.

## Install

```bash
npx skills add giovannibaratta/agentic --list            # see what's inside
npx skills add giovannibaratta/agentic --all -g -y        # install all skills, globally
npx skills add giovannibaratta/agentic@<skill> -a cursor  # one skill, one agent
```

- `-g` installs into the vendor-neutral `~/.agents/skills`. Run without `-g` from a project root to install project-scope instead.
- Default install symlinks the source repo; pass `--copy` if your harness does not follow symlinks.
- Update with `npx skills update`, remove with `npx skills remove <skill>`.
- Pin a release by appending the tag to the source: `npx skills add giovannibaratta/agentic@vX.Y.Z --all -g -y`.

## Layout

```
.agents/skills/<name>/SKILL.md   one folder per skill (Agent Skills spec format)
install.sh                       wrapper around `npx skills add … --all -g -y`
AGENTS.md                        authoring rules for contributors
```

## Authoring

Each skill is a folder with a `SKILL.md` containing `name` + `description` frontmatter and a concise Markdown body; deep reference material goes in `references/`, helpers in `scripts/`, both loaded on demand. Full rules in [AGENTS.md](AGENTS.md).
