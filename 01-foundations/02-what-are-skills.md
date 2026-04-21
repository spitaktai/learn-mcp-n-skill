# What Are Agent Skills?

## The Problem Skills Solve

MCP gives AI agents *access* to tools — but it doesn't teach them *how* to use those tools effectively. Consider this analogy:

```
  Giving someone a kitchen full of tools (MCP)
  ┌─────────────────────────────────────────────┐
  │  Knife  Oven  Blender  Mixer  Grill  Wok   │
  │                                             │
  │  "Here are your tools. Good luck!"          │
  └─────────────────────────────────────────────┘

  vs.

  Giving them a recipe book too (Skills)
  ┌─────────────────────────────────────────────┐
  │  Recipe: Thai Green Curry                    │
  │  1. Heat wok on high                         │
  │  2. Add paste, stir 2 min                    │
  │  3. Add coconut milk...                      │
  │                                             │
  │  "Here's HOW to use those tools."            │
  └─────────────────────────────────────────────┘
```

Skills are the **recipe book** — reusable, on-demand instructions that teach AI agents *procedures, domain knowledge, and workflows*.

## What Is a Skill?

A Skill is a **markdown file** (`SKILL.md`) containing:
1. **YAML frontmatter** — metadata (name, description, when to use)
2. **Markdown body** — instructions, procedures, examples, templates

```markdown
---
name: code-review
description: Performs a thorough code review following team standards
when_to_use: When the user asks for a review, PR feedback, or code quality check
---

## Instructions

Review the code changes following these steps:

1. Check for security vulnerabilities (OWASP top 10)
2. Verify error handling is comprehensive
3. Ensure tests cover the changed code paths
4. Check naming conventions match the project style
5. Look for performance issues (N+1 queries, unnecessary allocations)

## Output Format

Provide findings as:
- **Critical**: Must fix before merge
- **Suggestion**: Would improve the code
- **Praise**: Things done well
```

## Key Design Principle: Progressive Disclosure

Skills are designed to be cheap at rest and rich when active:

```
┌─────────────────────────────────────────────────────────┐
│                    AT REST (~100 tokens)                  │
│                                                          │
│  The agent sees ONLY the name + description:              │
│  "code-review: Performs a thorough code review            │
│   following team standards"                               │
│                                                          │
│  Cost: ~100 tokens per skill                              │
│  → You can have 100+ skills with minimal overhead         │
└─────────────────────────────────────┬───────────────────┘
                                      │ User types: /code-review
                                      │ or asks for a review
                                      v
┌─────────────────────────────────────────────────────────┐
│                    WHEN ACTIVATED (full content)          │
│                                                          │
│  The full SKILL.md body loads into context:               │
│  - Step-by-step instructions                              │
│  - Templates, examples, checklists                        │
│  - Reference files                                        │
│                                                          │
│  Cost: Only paid when actually needed                     │
└─────────────────────────────────────────────────────────┘
```

This contrasts with `CLAUDE.md` / `.cursorrules` which are **always loaded** into context.

## Where Skills Live

```
Priority (highest to lowest):

┌─────────────────────────────────────────────┐
│  ENTERPRISE (managed settings)               │  ← Org-wide policies
├─────────────────────────────────────────────┤
│  PERSONAL (~/.claude/skills/<name>/SKILL.md) │  ← Your personal skills
├─────────────────────────────────────────────┤
│  PROJECT (.claude/skills/<name>/SKILL.md)    │  ← Shared with team via git
├─────────────────────────────────────────────┤
│  PLUGIN (<plugin>/skills/<name>/SKILL.md)    │  ← From installed plugins
└─────────────────────────────────────────────┘
```

## Skills Are an Open Standard

Skills follow the **Agent Skills** open standard (https://agentskills.io), released by Anthropic in December 2025. This is not Claude-only — it has been adopted by **30+ AI products** including:

```
┌────────────────────────────────────────────────────────┐
│              AGENT SKILLS ADOPTERS (2026)                │
│                                                         │
│  Anthropic     │  Claude Code                           │
│  OpenAI        │  Codex                                 │
│  GitHub        │  Copilot Coding Agent                  │
│  Microsoft     │  VS Code, Copilot                      │
│  Google        │  Gemini CLI                             │
│  JetBrains     │  Junie                                  │
│  Cursor        │  Cursor AI                              │
│  Block         │  Goose                                  │
│  AWS           │  Kiro                                   │
│  Databricks    │  Genie Code                             │
│  Snowflake     │  Cortex Code                            │
│  LangChain     │  LangGraph agents                       │
│  ...and 20+ more                                        │
└────────────────────────────────────────────────────────┘
```

## How Skills Are Invoked

Two mechanisms:

### 1. Direct Invocation (User types a slash command)
```
User: /code-review
→ Skill loads immediately
→ Agent follows the skill instructions
```

### 2. Automatic Invocation (Agent decides based on context)
```
User: "Can you review my pull request?"
→ Agent reads skill descriptions
→ Matches "code-review" based on description/when_to_use
→ Loads and follows the skill
```

Skills with `disable-model-invocation: true` can only be invoked directly by the user.

## Skill File Anatomy — Complete Reference

```yaml
---
# Identity
name: deploy-staging           # Slash command name
description: >                 # What it does (max 1,024 per Agent Skills spec;
                               #   combined with when_to_use capped at 1,536 in Claude Code)
  Deploy the current branch to the staging environment
  with validation checks
when_to_use: >                 # Additional trigger phrases
  When the user asks to deploy, push to staging, or ship

# Invocation control
disable-model-invocation: true # Only user can invoke (good for side effects)
user-invocable: true           # Show in / menu (false = agent-only)
argument-hint: "[branch-name]" # Autocomplete hint

# Execution settings
allowed-tools:                 # Tools usable without approval
  - Bash(git *)
  - Bash(npm run *)
model: opus                    # Override model
effort: max                    # Override effort level
context: fork                  # Run in subagent (isolated context)
agent: general-purpose         # Subagent type
shell: bash                    # bash or powershell

# Scoping
paths:                         # Only activate for these paths
  - "src/deploy/**"
  - "infrastructure/**"
---

## Steps

1. Verify the branch is up to date with main
2. Run the test suite
3. Build the staging artifact
4. Deploy using `npm run deploy:staging`
5. Run smoke tests against staging URL
6. Report results
```

## Skills vs Other Configuration

| Feature | Skills (SKILL.md) | CLAUDE.md / .cursorrules | MCP Servers |
|---------|--------------------|--------------------------|-------------|
| Nature | On-demand instructions | Always-loaded instructions | Tool/data access |
| Context cost at rest | ~100 tokens per skill | Full content always loaded | ~2k-20k tokens per server (can reach 50k+ with many servers) |
| Invocation | Slash command or auto | Always active | LLM tool calling |
| Side effects | Indirect (shell injection on load; `allowed-tools` grants pre-approved tool access) | None | Yes (API calls, writes) |
| Portability | 30+ products | Platform-specific | 30+ clients |
| Standard | Agent Skills (agentskills.io) | Varies | MCP (modelcontextprotocol.io) |

## What's Next?

Continue to [03-mcp-vs-skills-mapping.md](03-mcp-vs-skills-mapping.md) to see a detailed comparison map of how MCP and Skills work together.
