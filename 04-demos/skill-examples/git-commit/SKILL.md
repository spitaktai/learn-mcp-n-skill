---
name: git-commit
description: >
  Create a well-structured git commit with a conventional commit message.
  Analyzes staged changes, drafts an appropriate commit message, and commits.
disable-model-invocation: true
argument-hint: "[optional message override]"
allowed-tools:
  - Bash(git *)
---

## Git Commit Procedure

### Step 1: Check What's Staged

Run `git status` and `git diff --cached` to understand what will be committed.

If nothing is staged, check `git diff` for unstaged changes and ask the user
what they want to commit.

### Step 2: Analyze the Changes

Categorize the change as one of:
- `feat`: A new feature
- `fix`: A bug fix
- `refactor`: Code restructuring without behavior change
- `docs`: Documentation changes
- `test`: Adding or modifying tests
- `chore`: Build, CI, or tooling changes
- `perf`: Performance improvement
- `style`: Formatting, whitespace (no logic change)

### Step 3: Draft the Commit Message

Format:
```
<type>(<scope>): <short description>

<body - explain WHY, not WHAT>

<footer - breaking changes, issue references>
```

Rules:
- Subject line under 72 characters
- Use imperative mood ("add" not "added", "fix" not "fixed")
- Body explains motivation and context, not a line-by-line diff
- Reference issues if applicable: `Closes #123`

### Step 4: Commit

If the user provided `$ARGUMENTS`, use that as the commit message.
Otherwise, present the drafted message and ask for confirmation before committing.

### Security Check

Before committing, verify:
- No `.env` files are staged
- No files matching `*credentials*`, `*secret*`, `*.pem`, `*.key` are staged
- No files over 10MB are staged (likely binary/accidental)

If any are found, WARN the user and ask for confirmation.
