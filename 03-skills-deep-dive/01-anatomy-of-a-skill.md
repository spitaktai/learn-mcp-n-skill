# Anatomy of a Skill

## File Structure

A skill is a directory containing a `SKILL.md` file plus optional supporting files:

```
my-skill/
├── SKILL.md              # Main instructions (required)
├── template.md           # Template for the agent to fill in
├── examples/
│   ├── good-output.md    # Example of expected output
│   └── bad-output.md     # Example of what NOT to do
├── scripts/
│   ├── validate.sh       # Script the agent can execute
│   └── setup.sh          # Environment setup script
└── data/
    └── config.json       # Reference data
```

## SKILL.md Anatomy — Complete Breakdown

```
┌─────────────────────────────────────────────────────────────────┐
│  SKILL.md                                                        │
│                                                                  │
│  ┌────────────── FRONTMATTER (YAML) ──────────────────────┐    │
│  │  ---                                                    │    │
│  │  name: deploy-staging                                   │    │
│  │  description: Deploy current branch to staging          │    │
│  │  when_to_use: When user asks to deploy or ship          │    │
│  │  argument-hint: "[branch-name]"                         │    │
│  │  disable-model-invocation: true                         │    │
│  │  allowed-tools:                                         │    │
│  │    - Bash(git *)                                        │    │
│  │    - Bash(npm run *)                                    │    │
│  │  model: opus                                            │    │
│  │  effort: max                                            │    │
│  │  ---                                                    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌────────────── BODY (Markdown) ─────────────────────────┐    │
│  │                                                         │    │
│  │  ## Overview                                            │    │
│  │  Deploy the current branch to the staging environment.  │    │
│  │                                                         │    │
│  │  ## Steps                                               │    │
│  │  1. Verify branch is up to date                         │    │
│  │  2. Run tests: `npm test`                               │    │
│  │  3. Build: `npm run build:staging`                      │    │
│  │  4. Deploy: `npm run deploy:staging`                    │    │
│  │  5. Run smoke tests                                     │    │
│  │  6. Report results                                      │    │
│  │                                                         │    │
│  │  ## Guardrails                                          │    │
│  │  - NEVER deploy during freeze windows                   │    │
│  │  - ALWAYS run tests before deploying                    │    │
│  │  - If tests fail, STOP and report                       │    │
│  │                                                         │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

## Frontmatter Fields Reference

### Identity Fields

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Slash command name. Lowercase, hyphens, max 64 chars. |
| `description` | string | What the skill does. Max 1,024 chars per Agent Skills spec. In Claude Code, combined `description` + `when_to_use` is capped at 1,536 chars. Critical for auto-invocation matching. |
| `when_to_use` | string | Additional trigger phrases. Appended to description for matching. |
| `argument-hint` | string | Autocomplete hint shown after slash command. e.g., `[issue-number]` |

### Invocation Control

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `disable-model-invocation` | boolean | false | If true, only the user can invoke via `/name`. Agent cannot auto-invoke. |
| `user-invocable` | boolean | true | If false, hidden from `/` menu. Only the agent can invoke. |

### Execution Settings

| Field | Type | Description |
|-------|------|-------------|
| `allowed-tools` | list | **Grants** permission for listed tools without per-use approval. Does **not** restrict other tools — all tools remain callable. To block tools, use permission deny rules instead. ([Ref](https://code.claude.com/docs/en/skills)) |
| `model` | string | Override the model (e.g., `opus`, `sonnet`, `haiku`). |
| `effort` | string | Override effort level: `low`, `medium`, `high`, `xhigh`, `max`. |
| `context` | string | Set to `fork` to run in a subagent (isolated context). |
| `agent` | string | Subagent type: `Explore`, `Plan`, `general-purpose`, or custom. |
| `shell` | string | `bash` (default) or `powershell`. |
| `hooks` | object | Lifecycle hooks scoped to this skill. |
| `paths` | list | Glob patterns limiting when the skill auto-activates. |

## Dynamic Features

### String Substitutions

```markdown
---
name: review-pr
argument-hint: "[pr-number]"
---

Review PR #$ARGUMENTS for the following:

Arguments as array: $ARGUMENTS[0] is the first arg
Positional: $1, $2, $3
Session ID: ${CLAUDE_SESSION_ID}
Skill directory: ${CLAUDE_SKILL_DIR}
```

### Shell Injection

Run a command before the skill loads — output replaces the placeholder:

```markdown
---
name: review-recent
---

Here are the recent changes to review:

!`git log --oneline -10`

Review these commits for:
1. Breaking changes
2. Missing tests
3. Security issues
```

The `` !`git log --oneline -10` `` runs at invocation time, and the output is injected into the skill body before the agent sees it.

### File References

Reference supporting files from the skill directory:

```markdown
---
name: api-design
---

Follow the API design guidelines in this skill's directory:
- See `template.md` for the response format
- See `examples/rest-api.md` for a complete example
- Run `scripts/validate.sh` to check compliance
```

## Loading Behavior

```
  How skills are discovered and loaded:

  Session Start
       │
       ▼
  ┌─────────────────────────────────┐
  │  Scan skill directories:        │
  │  1. ~/.claude/skills/           │
  │  2. .claude/skills/             │
  │  3. Plugin skills/              │
  │                                 │
  │  Load ONLY frontmatter          │
  │  (~100 tokens per skill)        │
  └────────────────┬────────────────┘
                   │
                   ▼
  ┌─────────────────────────────────┐
  │  Description budget:            │
  │  1% of context window           │
  │  (fallback: 8,000 chars)        │
  │                                 │
  │  If too many skills, descriptions│
  │  get truncated to fit budget    │
  └────────────────┬────────────────┘
                   │
       User types /deploy or asks about deploying
                   │
                   ▼
  ┌─────────────────────────────────┐
  │  Full SKILL.md body loads       │
  │  into context.                  │
  │                                 │
  │  Shell injections execute.       │
  │  String substitutions apply.     │
  │  File references resolve.        │
  │                                 │
  │  Skill stays in context for      │
  │  the rest of the session         │
  │  (subject to compaction).        │
  └────────────────┬────────────────┘
                   │
       When context fills up (auto-compaction)
                   │
                   ▼
  ┌─────────────────────────────────┐
  │  After compaction:               │
  │  • First 5,000 tokens of each   │
  │    skill are retained            │
  │  • All skills share a combined   │
  │    25,000-token budget           │
  │  • Budget fills from most        │
  │    recently invoked skill first  │
  │  • Older skills may be dropped   │
  │    entirely if many were invoked │
  └─────────────────────────────────┘
```

> **Compaction detail:** When the conversation is summarized to free context,
> Claude Code re-attaches the most recent invocation of each skill after the
> summary, keeping the first 5,000 tokens of each. If a skill seems to stop
> influencing behavior, re-invoke it after compaction to restore full content.
> *Ref: [Claude Code Skills Docs](https://code.claude.com/docs/en/skills)*

## What's Next?

Continue to [02-skills-across-platforms.md](02-skills-across-platforms.md) to see how skills work across different AI platforms.
