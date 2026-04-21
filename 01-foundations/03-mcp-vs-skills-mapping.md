# MCP vs Skills — Comparison Mapping

## The Big Picture: Two Complementary Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                        AI AGENT                                  │
│                                                                  │
│   ┌───────────────────────────────────────────────────────┐     │
│   │                 SKILLS LAYER                           │     │
│   │            "The Agent's Playbook"                      │     │
│   │                                                        │     │
│   │  HOW to do things:                                     │     │
│   │  • Step-by-step procedures                             │     │
│   │  • Domain knowledge                                    │     │
│   │  • Templates & patterns                                │     │
│   │  • Workflow orchestration                               │     │
│   │  • Best practices & guardrails                         │     │
│   └───────────────────────────────────────────────────────┘     │
│                           │ teaches                              │
│                           │ the agent                            │
│                           │ how to use                           │
│                           v                                      │
│   ┌───────────────────────────────────────────────────────┐     │
│   │                  MCP LAYER                             │     │
│   │          "The Agent's Nervous System"                  │     │
│   │                                                        │     │
│   │  WHAT the agent can do:                                │     │
│   │  • Call external APIs (Tools)                          │     │
│   │  • Read external data (Resources)                      │     │
│   │  • Execute functions                                   │     │
│   │  • Access databases, files, services                   │     │
│   └───────────────────────────────────────────────────────┘     │
│                           │                                      │
│                           │ connects to                          │
│                           v                                      │
│   ┌───────────────────────────────────────────────────────┐     │
│   │              EXTERNAL WORLD                            │     │
│   │  GitHub  Slack  Database  APIs  Files  Cloud           │     │
│   └───────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

## Side-by-Side Comparison

```
         SKILLS                              MCP
  ┌──────────────────┐            ┌──────────────────────┐
  │                  │            │                      │
  │  Format:         │            │  Format:             │
  │  Markdown files  │            │  JSON-RPC protocol   │
  │  (SKILL.md)      │            │  (client ↔ server)   │
  │                  │            │                      │
  ├──────────────────┤            ├──────────────────────┤
  │                  │            │                      │
  │  Nature:         │            │  Nature:             │
  │  Instructions    │            │  Capabilities        │
  │  (declarative)   │            │  (executable)        │
  │                  │            │                      │
  ├──────────────────┤            ├──────────────────────┤
  │                  │            │                      │
  │  Runtime:        │            │  Runtime:            │
  │  Injected into   │            │  Separate process    │
  │  LLM context     │            │  (server binary)     │
  │                  │            │                      │
  ├──────────────────┤            ├──────────────────────┤
  │                  │            │                      │
  │  Side effects:   │            │  Side effects:       │
  │  Indirect (shell │            │  YES (API calls,     │
  │  injection on    │            │   file writes, etc.) │
  │  load; tool      │            │                      │
  │  grants via      │            │                      │
  │  allowed-tools)  │            │                      │
  │                  │            │                      │
  ├──────────────────┤            ├──────────────────────┤
  │                  │            │                      │
  │  Created by:     │            │  Created by:         │
  │  Anyone with a   │            │  Developers who      │
  │  text editor     │            │  write code          │
  │                  │            │                      │
  ├──────────────────┤            ├──────────────────────┤
  │                  │            │                      │
  │  Context cost:   │            │  Context cost:       │
  │  ~100 tokens     │            │  ~hundreds to        │
  │  at rest         │            │  thousands of tokens │
  │                  │            │  per tool definition  │
  │                  │            │                      │
  └──────────────────┘            └──────────────────────┘
```

## When to Use Which?

```
┌─────────────────────────────────────────────────────────────┐
│                                                              │
│  USE SKILLS WHEN...              USE MCP WHEN...            │
│                                                              │
│  ✓ Teaching procedures           ✓ Connecting to services    │
│  ✓ Defining workflows            ✓ Reading external data     │
│  ✓ Setting coding standards      ✓ Executing actions         │
│  ✓ Providing templates           ✓ Searching/querying        │
│  ✓ Domain knowledge              ✓ Writing/modifying data    │
│  ✓ Review checklists             ✓ Real-time information     │
│  ✓ Deployment procedures         ✓ Infrastructure control    │
│                                                              │
│  USE BOTH TOGETHER WHEN...                                   │
│                                                              │
│  ✓ MCP gives access to GitHub + Skill teaches PR workflow    │
│  ✓ MCP gives access to DB + Skill teaches migration safety   │
│  ✓ MCP gives access to Slack + Skill teaches comms protocol  │
│  ✓ MCP gives access to K8s + Skill teaches deploy procedure  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Concrete Example: "Deploy to Production"

### With MCP Only (tools, no guidance)
```
Agent has:
  - MCP tool: kubernetes.deploy(image, namespace)
  - MCP tool: github.create_tag(repo, tag)
  - MCP tool: slack.send_message(channel, text)

Problem: Agent MIGHT deploy without running tests,
         skip the staging step, forget to notify the team,
         or deploy during a freeze window.
```

### With Skills Only (guidance, no tools)
```
Agent has:
  - Skill: "Deploy Procedure" with full checklist

Problem: Agent KNOWS the steps but CAN'T actually
         execute them — no access to K8s, GitHub, or Slack.
```

### With Both (the complete picture)
```
Agent has:
  - MCP tools: kubernetes, github, slack
  - Skill: "Deploy Procedure"

  Skill says:                        MCP does:
  1. Check for merge freeze      →   github.check_branch_protection()
  2. Run full test suite         →   Bash(npm test)
  3. Deploy to staging first     →   kubernetes.deploy(staging)
  4. Run smoke tests             →   Bash(npm run smoke-test)
  5. Wait for QA sign-off        →   Elicitation (ask user)
  6. Deploy to production        →   kubernetes.deploy(production)
  7. Create release tag          →   github.create_tag()
  8. Notify #releases channel    →   slack.send_message()
```

## Feature Comparison Matrix

| Dimension | Skills | MCP |
|-----------|--------|-----|
| **What it is** | Markdown instruction files | JSON-RPC protocol |
| **Standard** | Agent Skills (agentskills.io) | MCP (modelcontextprotocol.io) |
| **Governed by** | Open standard | Linux Foundation (AAIF) |
| **Released** | December 2025 | November 2024 |
| **Created by** | Anthropic (opened to community) | Anthropic (donated to LF) |
| **File format** | `SKILL.md` with YAML frontmatter | Server binaries + JSON config |
| **Programming required** | No (just markdown) | Yes (implement server in code) |
| **Context mechanism** | Injected into LLM prompt | Tool definitions + function calling |
| **Activation** | On-demand (slash command or auto) | Always available once connected |
| **Side effects** | Indirect (via shell injection and `allowed-tools`) | Yes (direct: API calls, file writes) |
| **Authentication** | N/A | OAuth 2.1, API keys, tokens |
| **Transport** | N/A (loaded from filesystem) | stdio, Streamable HTTP |
| **Adopters** | 30+ products | 30+ clients |
| **Registries** | SkillsMP, GitHub repos | Glama, Smithery, mcp.run |

## The Agentic AI Stack

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERFACE                         │
│              (Chat, IDE, CLI, Web App)                    │
├─────────────────────────────────────────────────────────┤
│                    AI HOST / CLIENT                       │
│         (Claude, ChatGPT, Copilot, Cursor)               │
├──────────────────────┬──────────────────────────────────┤
│                      │                                   │
│   SKILLS LAYER       │         MCP LAYER                 │
│   (Knowledge)        │         (Capabilities)            │
│                      │                                   │
│   SKILL.md files     │    ┌──────────┐ ┌──────────┐    │
│   loaded on demand   │    │ Server A │ │ Server B │    │
│                      │    └──────────┘ └──────────┘    │
│   - Procedures       │                                   │
│   - Templates        │    ┌──────────┐ ┌──────────┐    │
│   - Domain knowledge │    │ Server C │ │ Server D │    │
│   - Guardrails       │    └──────────┘ └──────────┘    │
│                      │                                   │
├──────────────────────┴──────────────────────────────────┤
│                  EXTERNAL WORLD                          │
│     APIs, Databases, Files, Cloud, SaaS products         │
└─────────────────────────────────────────────────────────┘
```

## Cross-Platform Mapping

How the Skills/MCP concepts map to different platforms:

```
┌──────────────┬─────────────────────┬─────────────────────┐
│  Platform    │  "Skills" Concept   │  "MCP" Concept      │
├──────────────┼─────────────────────┼─────────────────────┤
│ Claude Code  │ SKILL.md files      │ MCP servers          │
│              │ + CLAUDE.md         │                      │
├──────────────┼─────────────────────┼─────────────────────┤
│ OpenAI       │ Custom GPT prompts  │ Actions / MCP        │
│ ChatGPT      │ + emerging Skills   │                      │
├──────────────┼─────────────────────┼─────────────────────┤
│ GitHub       │ Copilot Agent       │ Copilot Extensions   │
│ Copilot      │ Skills (SKILL.md)   │ + MCP servers        │
├──────────────┼─────────────────────┼─────────────────────┤
│ Cursor       │ .cursor/rules/      │ MCP servers          │
│              │ + SKILL.md          │                      │
├──────────────┼─────────────────────┼─────────────────────┤
│ Google       │ Gemini Skills       │ Extensions + MCP     │
│ Gemini       │ (Chrome sidebar)    │                      │
├──────────────┼─────────────────────┼─────────────────────┤
│ Microsoft    │ Copilot Studio      │ Plugins + MCP        │
│ Copilot      │ Skills/Instructions │                      │
├──────────────┼─────────────────────┼─────────────────────┤
│ Semantic     │ N/A (code-defined   │ Plugins (annotated   │
│ Kernel       │ function metadata)  │ kernel functions)    │
├──────────────┼─────────────────────┼─────────────────────┤
│ LangChain    │ SKILL.md in         │ Tools + MCP          │
│              │ skills/ directory   │ integration          │
└──────────────┴─────────────────────┴─────────────────────┘
```

## What's Next?

Continue to [04-ecosystem-landscape.md](04-ecosystem-landscape.md) for a comprehensive visual map of the entire ecosystem.
