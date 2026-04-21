# Demo: Custom Agent Skills

Three example skills demonstrating different patterns.

## Skills Included

```
skill-examples/
├── code-review/SKILL.md      # Auto-invoked skill (agent decides when)
├── git-commit/SKILL.md       # User-invoked skill (slash command)
└── api-design/SKILL.md       # Skill with templates and references
```

## How to Install

### In Claude Code (project-level)
```bash
# Copy to your project's .claude/skills/ directory
cp -r code-review /your/project/.claude/skills/
cp -r git-commit /your/project/.claude/skills/
cp -r api-design /your/project/.claude/skills/
```

### In Claude Code (personal)
```bash
cp -r code-review ~/.claude/skills/
cp -r git-commit ~/.claude/skills/
cp -r api-design ~/.claude/skills/
```

### In GitHub Copilot
```bash
cp -r code-review /your/project/.github/skills/
```

## Testing

1. **code-review**: Ask "Can you review my recent changes?" — should auto-invoke
2. **git-commit**: Type `/git-commit` — should create a well-structured commit
3. **api-design**: Type `/api-design` — should guide you through API design
