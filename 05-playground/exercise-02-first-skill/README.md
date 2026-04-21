# Exercise 2: Create Your First Skill

**Time:** 20 minutes
**Level:** Beginner

## Goal

Create a custom "Daily Standup" skill that guides an AI agent through generating a standup report by checking git history and open tasks.

## Steps

### Step 1: Create the Skill Directory (2 min)

```bash
# For Claude Code (project-level)
mkdir -p .claude/skills/daily-standup

# Or for personal use
mkdir -p ~/.claude/skills/daily-standup
```

### Step 2: Write the SKILL.md (10 min)

Create `.claude/skills/daily-standup/SKILL.md` with:

1. **Frontmatter** — Include these fields:
   - `name`: daily-standup
   - `description`: What this skill does (be specific for auto-matching!)
   - `when_to_use`: Trigger phrases like "standup", "what did I do yesterday"
   - `allowed-tools`: Let it run `git log` and `git diff` without approval

2. **Body** — Write instructions for the agent to:
   - Check `git log --since="yesterday" --author="$(git config user.name)"` for recent commits
   - Check `git diff --stat` for current work in progress
   - Check for any TODO comments in recently changed files
   - Format output as:
     ```
     ## Yesterday
     - [list of completed work based on commits]

     ## Today
     - [list of in-progress work based on diff]

     ## Blockers
     - [any issues found, or "None"]
     ```

### Step 3: Test Direct Invocation (3 min)

In Claude Code, type:
```
/daily-standup
```

Verify the skill loads and the agent follows your instructions.

### Step 4: Test Auto-Invocation (5 min)

Try natural language prompts that should trigger your skill:
- "Give me a standup update"
- "What did I work on yesterday?"
- "Prepare my daily report"

Verify the agent automatically discovers and uses your skill.

## Success Criteria

- [ ] Skill appears in `/` autocomplete menu
- [ ] `/daily-standup` loads and produces a formatted report
- [ ] Natural language requests auto-invoke the skill
- [ ] Git commands run without permission prompts (via allowed-tools)

## Bonus Challenges

1. Add shell injection to automatically include the branch name:
   ```markdown
   Current branch: !`git branch --show-current`
   ```

2. Create a second skill `weekly-report` that summarizes the whole week

3. Add `disable-model-invocation: true` and observe that auto-invocation stops

4. Try installing the same skill in a different AI client (Cursor, Copilot)

## Template

If you need a starting point:

```yaml
---
name: daily-standup
description: YOUR DESCRIPTION HERE
when_to_use: YOUR TRIGGER PHRASES HERE
allowed-tools:
  - Bash(git *)
---

## Instructions

YOUR STEP-BY-STEP INSTRUCTIONS HERE
```
