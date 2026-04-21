# Skill Development Best Practices

## 1. Writing Effective Descriptions

The description is the most important field — it determines whether the agent auto-invokes your skill.

```
  BAD description:
  "Helps with deployment"
  → Too vague. Won't match most deployment requests.

  GOOD description:
  "Deploy the current branch to staging or production environments.
   Includes pre-deploy validation, test execution, smoke testing,
   and team notification via Slack."
  → Specific, keyword-rich, describes the full workflow.
```

**Rules:**
- Front-load the key use case in the first sentence
- Include specific keywords that match user requests
- `description` alone: max 1,024 chars per Agent Skills spec ([agentskills.io/specification](https://agentskills.io/specification))
- In Claude Code: combined `description` + `when_to_use` is truncated at 1,536 chars
- Write for matching, not for humans — the agent reads this

## 2. Structuring the Body

```markdown
## Overview
One paragraph explaining what this skill does and when to use it.

## Prerequisites
- What must be true before running
- Required tools, access, environment

## Steps
1. First step with clear action
2. Second step...
3. Each step should be independently understandable

## Guardrails
- NEVER do X
- ALWAYS check Y before Z
- If condition, STOP and ask the user

## Output Format
Describe what the output should look like.
Use a template if applicable.

## Examples
### Good Example
[show expected behavior]

### Edge Case
[show how to handle unusual situations]
```

## 3. Size Guidelines

```
  ┌────────────────────────────────────────────────────┐
  │  Skill Size Guidelines                              │
  │                                                     │
  │  SKILL.md body: Keep under 500 lines                │
  │                                                     │
  │  Why? Longer skills:                                │
  │  • Consume more context window                      │
  │  • May confuse the agent with too many instructions │
  │  • Are harder to maintain                           │
  │                                                     │
  │  If your skill needs more:                          │
  │  • Move detailed reference to separate files        │
  │  • Reference them: "See template.md for format"     │
  │  • Keep file references one level deep              │
  └────────────────────────────────────────────────────┘
```

## 4. Standing Instructions vs One-Time Steps

Write **standing instructions** (what to always do) rather than one-time steps (what to do right now):

```
  BAD (one-time):
  "Run npm install to set up the project"
  → After the first run, this instruction is noise.

  GOOD (standing):
  "Before deploying, always verify that all dependencies
   are installed and up to date."
  → Applies every time the skill is invoked.
```

## 5. Testing Skills

```
  Test both invocation paths:

  1. DIRECT INVOCATION
     Type: /your-skill-name
     Verify: Skill loads, agent follows instructions correctly

  2. AUTOMATIC INVOCATION
     Type a natural language request that should match
     Verify: Agent discovers and invokes your skill
     Test multiple phrasings:
     - "deploy to staging"
     - "push to stage"
     - "ship the current branch"
     → All should trigger a deploy skill

  3. NEGATIVE TESTING
     Type something that should NOT trigger your skill
     Verify: Agent does NOT invoke it
```

## 6. Using `disable-model-invocation` Wisely

```yaml
# For skills with side effects (sends messages, deploys, deletes)
disable-model-invocation: true   # User must explicitly type /deploy

# For information/guidance skills (reviews, explanations)
disable-model-invocation: false  # Agent can auto-invoke (default)
```

## 7. Using `allowed-tools` Carefully

```yaml
# Grants tool access WITHOUT per-use approval
allowed-tools:
  - Bash(git *)           # All git commands
  - Bash(npm run *)       # All npm scripts
  - Read                  # File reading

# Be specific! Don't grant:
# - Bash(*)               # Too broad — allows anything
# - Bash(rm *)            # Dangerous
```

## 8. Enabling Extended Thinking

Include the word "ultrathink" in your skill body to trigger Claude's extended thinking mode:

```markdown
## Analysis Approach

Use ultrathink mode to deeply analyze the codebase before making changes.
Consider all edge cases and potential regressions.
```

## 9. Composing Skills

Skills can reference other skills:

```markdown
## Workflow

1. First, run the /lint skill to check code quality
2. Then, run the /test skill to verify all tests pass
3. Finally, proceed with the deployment steps below
```

## Summary Checklist

```
  Before shipping a skill, verify:

  □ Description is specific and keyword-rich
  □ Body is under 500 lines
  □ Instructions are standing (reusable), not one-time
  □ Guardrails cover dangerous edge cases
  □ Examples show expected behavior
  □ Side-effect skills use disable-model-invocation: true
  □ allowed-tools are as narrow as possible
  □ Tested via direct invocation (/name)
  □ Tested via automatic invocation (natural language)
  □ Tested negative cases (shouldn't trigger when irrelevant)
```

## What's Next?

Continue to [04-security.md](04-security.md) for security considerations.
