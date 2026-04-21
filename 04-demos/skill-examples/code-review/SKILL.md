---
name: code-review
description: >
  Perform a thorough code review of changed files. Checks for security
  vulnerabilities, performance issues, error handling, test coverage,
  and adherence to project coding standards.
when_to_use: >
  When the user asks for a code review, PR review, feedback on changes,
  or wants to check code quality before committing.
allowed-tools:
  - Bash(git diff *)
  - Bash(git log *)
  - Read
  - Grep
  - Glob
---

## Code Review Procedure

### Step 1: Understand the Changes
Run `git diff` to see what changed. If the user specified files or a PR, focus on those.

### Step 2: Review Checklist

For each changed file, check:

**Security**
- No hardcoded secrets, API keys, or passwords
- No SQL injection vulnerabilities (use parameterized queries)
- No XSS vectors (escape user input in HTML contexts)
- No path traversal (validate file paths)
- Proper authentication/authorization checks

**Performance**
- No N+1 query patterns
- No unnecessary allocations in loops
- Proper use of caching where applicable
- No blocking calls in async contexts

**Error Handling**
- All error paths handled (no silent failures)
- Meaningful error messages
- Proper cleanup in error cases (close connections, release resources)

**Code Quality**
- Functions are focused (single responsibility)
- Names are clear and descriptive
- No dead code or commented-out code
- DRY: no unnecessary duplication

**Tests**
- Changed code paths have test coverage
- Edge cases are tested
- Tests are not flaky or order-dependent

### Step 3: Provide Feedback

Organize findings into three categories:

**Critical** — Must fix before merge
- Security vulnerabilities
- Data loss risks
- Breaking changes without migration

**Suggestion** — Would improve the code
- Performance improvements
- Better naming
- Simplification opportunities

**Praise** — Things done well
- Good patterns worth calling out
- Clever solutions
- Well-written tests
