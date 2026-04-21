# Skills Across Platforms

## The Agent Skills Open Standard

The Agent Skills standard (https://agentskills.io) ensures that skills work across 30+ AI products. The core format is the same everywhere: a `SKILL.md` file with YAML frontmatter.

## Platform Comparison

```
┌───────────────────────────────────────────────────────────────────────┐
│                SKILLS ACROSS PLATFORMS                                 │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  CLAUDE CODE (Anthropic)                                       │  │
│  │  Most feature-rich implementation                              │  │
│  │                                                                │  │
│  │  Skill paths:                                                  │  │
│  │  • ~/.claude/skills/<name>/SKILL.md  (personal)                │  │
│  │  • .claude/skills/<name>/SKILL.md    (project)                 │  │
│  │                                                                │  │
│  │  Unique features:                                              │  │
│  │  • context: fork (subagent isolation)                          │  │
│  │  • hooks (lifecycle callbacks)                                 │  │
│  │  • paths (glob-based auto-activation)                          │  │
│  │  • Shell injection (!`command`)                                │  │
│  │  • model/effort overrides                                     │  │
│  │  • Live change detection                                      │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  GITHUB COPILOT                                                │  │
│  │  Adopted Agent Skills standard (Dec 2025)                      │  │
│  │                                                                │  │
│  │  Skill paths:                                                  │  │
│  │  • .github/skills/<name>/SKILL.md    (project)                 │  │
│  │  • .claude/skills/<name>/SKILL.md    (also supported)          │  │
│  │  • .agents/skills/<name>/SKILL.md    (also supported)          │  │
│  │  • ~/.copilot/skills/<name>/SKILL.md (personal)                │  │
│  │                                                                │  │
│  │  Key features:                                                 │  │
│  │  • Skills + Skillsets (up to 5 API endpoints)                  │  │
│  │  • Full SKILL.md format support                                │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  OPENAI CODEX                                                  │  │
│  │  Adopted SKILL.md format                                       │  │
│  │                                                                │  │
│  │  Skill paths:                                                  │  │
│  │  • .codex/skills/<name>/SKILL.md     (project)                 │  │
│  │                                                                │  │
│  │  Features: Standard SKILL.md support                           │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  CURSOR                                                        │  │
│  │  Supports Agent Skills + own rules format                      │  │
│  │                                                                │  │
│  │  Skills:  .claude/skills/<name>/SKILL.md (standard)            │  │
│  │  Rules:   .cursor/rules/*.mdc (always-loaded, Cursor-specific) │  │
│  │                                                                │  │
│  │  Cursor Rules are NOT the same as skills:                      │  │
│  │  • Rules are always loaded (like CLAUDE.md)                    │  │
│  │  • Skills are loaded on demand (progressive disclosure)        │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  VS CODE                                                       │  │
│  │  Via Copilot integration                                       │  │
│  │                                                                │  │
│  │  Skill paths:                                                  │  │
│  │  • .github/skills/<name>/SKILL.md                              │  │
│  │  • .vscode/skills/<name>/SKILL.md                              │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  GOOGLE GEMINI                                                 │  │
│  │                                                                │  │
│  │  Gemini CLI: Supports SKILL.md via extensions                  │  │
│  │  Chrome Gemini: "Gemini Skills" (Apr 2026) — different concept │  │
│  │    • Built-in to Chrome sidebar                                │  │
│  │    • Invoked via / in prompt                                   │  │
│  │    • Skills Library at chrome://skills/browse                  │  │
│  │    • Not the same as Agent Skills standard                     │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  OTHER ADOPTERS                                                │  │
│  │                                                                │  │
│  │  JetBrains Junie, Goose (Block), AWS Kiro, Roo Code,          │  │
│  │  OpenHands, Letta, Databricks Genie Code, Snowflake Cortex,   │  │
│  │  Spring AI, Mistral Vibe, Factory, LangChain, and more.       │  │
│  └────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────┘
```

## Related But Different Concepts

### OpenAI Custom GPTs

```
  Custom GPTs ≠ Agent Skills

  Custom GPT:                          Agent Skill:
  • Full AI persona                    • Modular instruction set
  • Has its own system prompt          • Injected into existing agent
  • Has its own knowledge base         • Uses project context
  • Has Actions (API calls)            • Primarily instructions (indirect side
                                         effects via shell injection, allowed-tools)
  • One GPT at a time                  • Many skills simultaneously
  • Created in ChatGPT UI             • Created as markdown files
  • Platform-locked (OpenAI only)      • Cross-platform (30+ products)
```

### Microsoft Semantic Kernel Plugins

```
  Semantic Kernel Plugins ≠ Agent Skills

  SK Plugin:                           Agent Skill:
  • Code-defined functions             • Markdown instructions
  • Annotated methods                  • YAML frontmatter
  • Compiled/runtime code              • Plain text
  • Executed by the kernel             • Injected into LLM context
  • Languages: C#, Python, Java        • Language-agnostic
  • AI selects which function to call  • AI follows written instructions
```

### LangChain's Approach

LangChain has adopted the Agent Skills standard:

```
  LangChain combines both:

  skills/                              ← Agent Skills (SKILL.md)
  ├── code-review/SKILL.md
  └── deploy/SKILL.md

  tools/                               ← LangChain Tools (code)
  ├── search.py
  └── database.py

  The agent:
  1. Scans skills/ directory at startup
  2. Reads only metadata (progressive disclosure)
  3. Loads full SKILL.md when relevant
  4. Uses LangChain tools for execution
```

## Writing Portable Skills

To maximize cross-platform compatibility:

```
  DO:
  ✓ Use standard frontmatter fields (name, description, when_to_use)
  ✓ Write clear markdown instructions
  ✓ Keep instructions generic (not platform-specific)
  ✓ Use argument-hint for slash command arguments

  DON'T:
  ✗ Rely on Claude Code-specific features (context: fork, hooks)
    unless you only target Claude Code
  ✗ Use shell injection (!`command`) for other platforms
  ✗ Assume specific tool availability
  ✗ Hard-code platform paths
```

## What's Next?

Continue to [03-best-practices.md](03-best-practices.md) for skill development best practices.
