# Exercise 3: MCP + Skills Together

**Time:** 45 minutes
**Level:** Intermediate

## Goal

Build a complete "Project Health Check" system that combines:
- An **MCP server** that provides real tools (git stats, file analysis, dependency checks)
- A **Skill** that teaches the agent HOW to use those tools for a health check

This exercise demonstrates the power of combining MCP (capabilities) with Skills (knowledge).

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  When user asks: "How healthy is this project?"          │
│                                                          │
│  ┌────────────────────────────┐                         │
│  │  SKILL: project-health     │  Loads instructions:    │
│  │                            │  1. Run these tools      │
│  │  Teaches the agent the     │  2. In this order        │
│  │  health check procedure    │  3. Score each area      │
│  │  and scoring rubric        │  4. Format as report     │
│  └─────────────┬──────────────┘                         │
│                │ uses                                     │
│                v                                         │
│  ┌────────────────────────────┐                         │
│  │  MCP SERVER: project-tools │  Provides tools:        │
│  │                            │  • count_lines           │
│  │  Provides the actual       │  • check_dependencies    │
│  │  capabilities to analyze   │  • git_activity_stats    │
│  │  the project               │  • find_todos            │
│  └────────────────────────────┘                         │
└─────────────────────────────────────────────────────────┘
```

## Part 1: Build the MCP Server (20 min)

Create a project analysis MCP server (TypeScript or Python) with these tools:

### Tools to Implement

| Tool | Input | Output |
|------|-------|--------|
| `count_lines` | `directory`, `extensions[]` | Line counts by file type |
| `check_dependencies` | `path` (to package.json or requirements.txt) | List outdated/vulnerable deps |
| `git_activity_stats` | `days` (lookback period) | Commits per day, active authors |
| `find_todos` | `directory` | List of TODO/FIXME/HACK comments with file locations |

### Implementation Hints

- `count_lines`: Walk files, filter by extension, count newlines
- `check_dependencies`: Parse package.json/requirements.txt, check for known issues
- `git_activity_stats`: Run `git log --format` and aggregate
- `find_todos`: Grep for TODO, FIXME, HACK patterns

## Part 2: Create the Skill (10 min)

Create `.claude/skills/project-health/SKILL.md`:

```yaml
---
name: project-health
description: >
  Run a comprehensive health check on the current project.
  Analyzes code quality, dependency health, git activity,
  and technical debt markers.
when_to_use: >
  When the user asks about project health, code quality,
  technical debt, or wants a project overview.
---
```

In the body, write a procedure that:

1. Uses `count_lines` to assess project size
2. Uses `check_dependencies` to check for outdated packages
3. Uses `git_activity_stats` to check recent activity
4. Uses `find_todos` to count technical debt markers
5. Scores each area on a scale:
   ```
   Green  (healthy)     — No issues
   Yellow (attention)   — Minor issues
   Red    (critical)    — Needs immediate attention
   ```
6. Produces a formatted report:
   ```
   # Project Health Report

   | Area              | Score  | Details                  |
   |-------------------|--------|--------------------------|
   | Code Size         | Green  | 5,000 lines across 40 files |
   | Dependencies      | Yellow | 3 outdated packages      |
   | Git Activity      | Green  | 12 commits in last 7 days |
   | Technical Debt    | Red    | 47 TODO/FIXME comments   |

   ## Overall: YELLOW

   ## Recommendations
   1. Update outdated dependencies
   2. Address TODO comments in src/auth/...
   ```

## Part 3: Wire It Up (10 min)

1. Start your MCP server
2. Connect it to your AI client
3. Install the skill
4. Run it against a real project

## Part 4: Test (5 min)

Try these prompts:
- `/project-health`
- "How healthy is this codebase?"
- "Give me a project overview"
- "What's the technical debt situation?"

## Success Criteria

- [ ] MCP server starts and all 4 tools appear
- [ ] Skill auto-invokes when asking about project health
- [ ] The skill correctly orchestrates the MCP tools
- [ ] A formatted health report is produced
- [ ] The report includes actionable recommendations

## Key Takeaway

```
  MCP alone:  Agent has tools but no procedure.
              → Might check only some areas, in random order.

  Skill alone: Agent has a checklist but no tools.
               → Knows WHAT to check but CAN'T execute.

  Together:    Agent follows the skill's procedure,
               executing each step with MCP tools.
               → Comprehensive, consistent, actionable.
```

This is the fundamental pattern of modern agentic AI:
**Skills teach. MCP executes. Together they deliver.**
