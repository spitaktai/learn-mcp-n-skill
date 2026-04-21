# Future Roadmap

## Where MCP Is Heading

```
  2024                2025                 2026                 2027+
  ────                ────                 ────                 ────

  MCP released        Broad adoption       Maturation           Universal
  (Nov 2024)          ChatGPT, Gemini,     Linux Foundation     agent
  Python + TS SDKs    Copilot adopt        governance.          protocol?
                      MCP.                 MCP Apps (UI).
                                           10 official SDKs.
                      Agent Skills         30+ products use
                      released             both MCP + Skills.
                      (Dec 2025).
                                           Tasks primitive
                      OAuth 2.1,           for async ops.
                      Streamable HTTP.
                                           Registry standard.
```

## MCP Roadmap (2026+)

Based on the official roadmap (modelcontextprotocol.io/development/roadmap):

### Enterprise Readiness
- Enhanced audit trails
- SSO integration
- Gateway patterns (already emerging via Microsoft, Kong, Envoy)
- Compliance certifications

### Protocol Evolution
- **Tasks primitive** (2025-11-25): Async operations that run in background
- **Statelessness improvements**: Better support for serverless deployments
- **Server identity**: Verified server identities for trust
- **Agent-to-agent communication**: MCP as a bridge between agents

### Ecosystem Growth
- More official SDKs (now 10 languages)
- Richer registry and discovery mechanisms
- Quality scoring and verification for servers
- Enterprise marketplace integrations

## Agent Skills Roadmap

### Self-Improving Agents
Anthropic's roadmap includes enabling agents to:
> "Create, edit, and evaluate Skills on their own, letting them codify their own patterns of behavior into reusable capabilities."

This means agents will eventually:
1. Observe what works in a conversation
2. Extract the pattern into a new SKILL.md
3. Save it for future use
4. Improve it based on feedback

### Skills + MCP Convergence
Official Anthropic plans:
> "Explore how Skills can complement MCP servers by teaching agents more complex workflows that involve external tools."

The trajectory:
```
  Today:
  Skills and MCP are separate but complementary.

  Near future:
  Skills automatically discover and reference available MCP tools.
  MCP servers can bundle recommended skills.

  Far future:
  A unified agent manifest that declares both capabilities (MCP)
  and knowledge (Skills) as a single package.
```

## Industry Convergence

```
  The "two standards" pattern is solidifying:

  ┌────────────────────────────────────────────────────┐
  │                                                     │
  │  FOR CAPABILITIES:    MCP (Model Context Protocol)  │
  │  (What agents can do)                               │
  │                                                     │
  │  Governed by: Linux Foundation (AAIF)               │
  │  Co-founders: Anthropic, Block, OpenAI               │
  │  Supporters: Google, Microsoft, AWS, Cloudflare     │
  │                                                     │
  │  FOR KNOWLEDGE:       Agent Skills                   │
  │  (How agents do things)                              │
  │                                                     │
  │  Standard: agentskills.io                            │
  │  Adopted by: 30+ products across the industry       │
  │                                                     │
  │  This is unprecedented — competing companies         │
  │  (Anthropic, OpenAI, Google, Microsoft, JetBrains)   │
  │  have all adopted the SAME standards.                │
  │                                                     │
  └────────────────────────────────────────────────────┘
```

## What to Watch

1. **MCP Apps evolution** — Will interactive UI become the norm in AI chats?
2. **Agent-to-agent MCP** — Will MCP become the protocol agents use to talk to each other?
3. **Self-improving agents** — When will agents reliably create their own skills?
4. **Unified manifests** — Will MCP servers bundle skills, or vice versa?
5. **Security standards** — As agents gain more power, how will trust and verification evolve?
