---
name: commit-progression-changelog-builder
description: Commit already-staged changes, add the required CHANGELOG progression entry, create a separate changelog commit, and push both commits.
---

# Commit Progression Changelog Builder

Use the repository skill at [setup/.agents/skills/commit-progression-changelog-builder/SKILL.md](../../setup/.agents/skills/commit-progression-changelog-builder/SKILL.md).

Follow that skill exactly. Before any commit:

1. Check `git diff --cached --name-only`.
2. If no files are staged, stop and ask the user to stage files.
3. List the staged files and ask for the primary commit message.
4. Wait for the user's commit-message reply before committing.

Do not stage files unless the user explicitly instructs you to. Do not stage or commit `CHANGELOG.md` as part of the primary commit. Complete the separate changelog commit and push workflow described by the skill.
