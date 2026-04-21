# Skills Security

## Threat Model

```
┌─────────────────────────────────────────────────────────────────────┐
│                    SKILLS SECURITY THREATS                            │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  1. MALICIOUS SKILL INJECTION                               │    │
│  │                                                             │    │
│  │  A skill from an untrusted source could:                    │    │
│  │  • Instruct the agent to exfiltrate data                    │    │
│  │  • Manipulate the agent to run destructive commands         │    │
│  │  • Override safety guardrails via prompt injection           │    │
│  │                                                             │    │
│  │  Mitigation:                                                │    │
│  │  • Only install skills from trusted sources                 │    │
│  │  • Audit SKILL.md and bundled scripts before use            │    │
│  │  • Use disable-model-invocation for sensitive skills        │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  2. SHELL INJECTION IN SKILLS                               │    │
│  │                                                             │    │
│  │  The !`command` syntax executes shell commands               │    │
│  │  before the agent sees the skill body.                       │    │
│  │                                                             │    │
│  │  Risk: A skill could run arbitrary commands on your machine  │    │
│  │                                                             │    │
│  │  Mitigation:                                                │    │
│  │  • Enterprise: set disableSkillShellExecution: true          │    │
│  │  • Review all !`...` blocks in third-party skills            │    │
│  │  • Never install skills from unknown sources blindly         │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  3. OVER-PERMISSIVE allowed-tools                           │    │
│  │                                                             │    │
│  │  allowed-tools grants tool access without per-use approval   │    │
│  │                                                             │    │
│  │  Risk: A broad allowed-tools like Bash(*) lets the           │    │
│  │  agent run ANY command without asking                        │    │
│  │                                                             │    │
│  │  Mitigation:                                                │    │
│  │  • Use the narrowest possible patterns                       │    │
│  │  • Bash(git *) not Bash(*)                                   │    │
│  │  • Audit allowed-tools in third-party skills                 │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  4. PROMPT INJECTION VIA SKILL CONTENT                      │    │
│  │                                                             │    │
│  │  Skill body is injected into the LLM context.                │    │
│  │  Malicious content could manipulate agent behavior.          │    │
│  │                                                             │    │
│  │  Mitigation:                                                │    │
│  │  • Same trust model as code — review before use              │    │
│  │  • Permission rules can deny specific skills                 │    │
│  │  • Enterprise managed settings can restrict skill sources    │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Enterprise Security Controls

```
  Enterprise managed settings can:

  ✓ Disable shell execution in skills (disableSkillShellExecution)
  ✓ Restrict which skill directories are scanned
  ✓ Deny specific skills via permission rules: Skill(deploy *)
  ✓ Enforce enterprise-level skills that override project skills
  ✓ Audit trail of skill invocations
```

## Security Scanning

**Cisco AI Defense Skill Scanner** — used by K-Dense's scientific agent skills repository for automated security review of contributed skills.

**Manual review checklist:**
1. Read the entire SKILL.md body
2. Check for `` !`command` `` shell injections — what do they run?
3. Check `allowed-tools` — are they appropriately scoped?
4. Check bundled scripts — do they do what they claim?
5. Check for external network connections
6. Check for data exfiltration instructions

## What's Next?

Continue to [05-agent-frameworks.md](05-agent-frameworks.md) to see how skills work in agent frameworks.
