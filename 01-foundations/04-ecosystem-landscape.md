# Ecosystem Landscape — The Complete Map

## The MCP + Skills Universe

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                                                                          ║
║                     THE AGENTIC AI ECOSYSTEM (2026)                      ║
║                                                                          ║
║  ┌─────────────────────────────────────────────────────────────────┐     ║
║  │                      STANDARDS                                  │     ║
║  │                                                                 │     ║
║  │   MCP (Model Context Protocol)     Agent Skills                 │     ║
║  │   modelcontextprotocol.io          agentskills.io               │     ║
║  │   └─ Linux Foundation / AAIF       └─ Open standard             │     ║
║  │   └─ Protocol for tool access      └─ Format for instructions   │     ║
║  │                                                                 │     ║
║  └─────────────────────────────────────────────────────────────────┘     ║
║                              │                                           ║
║              ┌───────────────┼───────────────┐                           ║
║              v               v               v                           ║
║  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐                  ║
║  │  AI CLIENTS   │  │  MCP SDKS    │  │  REGISTRIES  │                  ║
║  │  (Hosts)      │  │              │  │              │                  ║
║  │               │  │  TypeScript  │  │  Glama.ai    │                  ║
║  │  Claude       │  │  Python     │  │  (21k+ MCP)  │                  ║
║  │  ChatGPT      │  │  Kotlin*    │  │              │                  ║
║  │  Copilot      │  │  Java       │  │  Smithery    │                  ║
║  │  Cursor       │  │  C#/.NET    │  │  (MCP)       │                  ║
║  │  Gemini       │  │  Go         │  │              │                  ║
║  │  Windsurf     │  │  Rust       │  │  mcp.run     │                  ║
║  │  Cline        │  │  Swift      │  │  (Wasm MCP)  │                  ║
║  │  VS Code      │  │  PHP        │  │              │                  ║
║  │  Goose        │  │  Ruby       │  │  SkillsMP    │                  ║
║  │  Zed          │  │             │  │  (Skills)    │                  ║
║  └───────────────┘  └──────────────┘  └──────────────┘                  ║
║                              │                                           ║
║              ┌───────────────┼───────────────┐                           ║
║              v               v               v                           ║
║  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐                  ║
║  │  GATEWAYS &   │  │  AGENT       │  │  TOOLING     │                  ║
║  │  PROXIES      │  │  FRAMEWORKS  │  │              │                  ║
║  │               │  │              │  │  MCP         │                  ║
║  │  Microsoft    │  │  LangChain   │  │  Inspector   │                  ║
║  │  MCP Gateway  │  │  CrewAI      │  │              │                  ║
║  │               │  │  AutoGen     │  │  MCPJam      │                  ║
║  │  AWS MCP      │  │  Semantic    │  │  Inspector   │                  ║
║  │  Proxy        │  │  Kernel      │  │              │                  ║
║  │               │  │  AutoGPT     │  │  skills-ref  │                  ║
║  │  Kong AI      │  │  MetaGPT     │  │  validate    │                  ║
║  │  Gateway      │  │  Goose       │  │              │                  ║
║  │               │  │  OpenHands   │  │  Cisco AI    │                  ║
║  │  Envoy AI     │  │  Letta       │  │  Defense     │                  ║
║  │  Gateway      │  │              │  │  Scanner     │                  ║
║  └───────────────┘  └──────────────┘  └──────────────┘                  ║
║                                                                          ║
╚═══════════════════════════════════════════════════════════════════════════╝

  * Kotlin SDK is official, maintained with JetBrains — Kotlin Multiplatform
```

## MCP SDK Landscape by Language

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        MCP SDKs by Language                              │
│                                                                          │
│  OFFICIAL (github.com/modelcontextprotocol/*)                            │
│  ──────────────────────────────────────────                              │
│                                                                          │
│  ┌────────────┬───────────────────────┬──────────────────────┬────────┐  │
│  │ Language   │ Repository            │ Maintained with      │ Tier   │  │
│  ├────────────┼───────────────────────┼──────────────────────┼────────┤  │
│  │ TypeScript │ typescript-sdk        │ Anthropic            │ Tier 1 │  │
│  │ Python     │ python-sdk            │ Anthropic            │ Tier 1 │  │
│  │ C# / .NET  │ csharp-sdk            │ Microsoft            │ Tier 1 │  │
│  │ Go         │ go-sdk                │ Google               │ Tier 1 │  │
│  │ Java       │ java-sdk              │ Spring AI (VMware)   │ Tier 2 │  │
│  │ Rust       │ rust-sdk              │ Community            │ Tier 2 │  │
│  │ Swift      │ swift-sdk             │ Loopwork             │ Tier 3 │  │
│  │ Ruby       │ ruby-sdk              │ Community            │ Tier 3 │  │
│  │ PHP        │ php-sdk               │ PHP Foundation       │ Tier 3 │  │
│  │ Kotlin     │ kotlin-sdk            │ JetBrains            │ TBD    │  │
│  └────────────┴───────────────────────┴──────────────────────┴────────┘  │
│                                                                          │
│  Tiers per SEP-1730 (Feb 2026). Tier 1 = 100% conformance, fastest      │
│  support. Tier 3 = experimental. See modelcontextprotocol.io/community/  │
│  sdk-tiers for details.                                                  │
│                                                                          │
│  NOTABLE COMMUNITY SDKs (historical — official SDKs now exist)           │
│  ─────────────────────────────────────────────────────────────           │
│                                                                          │
│  ┌────────────┬──────────────────────────┬───────────────────────┐      │
│  │ Language   │ Project                  │ Notes                 │      │
│  ├────────────┼──────────────────────────┼───────────────────────┤      │
│  │ Go         │ mark3labs/mcp-go         │ Predates official     │      │
│  │            │                          │ Go SDK (now Tier 1)   │      │
│  │ Rust       │ rust-mcp-sdk (crate)     │ Predates official     │      │
│  │            │                          │ Rust SDK (now Tier 2) │      │
│  │ Ruby       │ rubyllm-mcp             │ RubyLLM integration   │      │
│  │            │                          │ (official now Tier 3) │      │
│  │ Ruby       │ maquina-app/rails-mcp   │ Rails-specific        │      │
│  └────────────┴──────────────────────────┴───────────────────────┘      │
│                                                                          │
│  Note: All languages above now have official SDKs under                  │
│  github.com/modelcontextprotocol/. Community SDKs may still              │
│  offer framework-specific features (e.g., Rails integration).            │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## MCP Client Adoption Timeline

```
  2024                    2025                         2026
  Nov                     Mar    Jun    Sep    Dec     Jan    Apr
   │                       │      │      │      │      │      │
   ▼                       ▼      ▼      ▼      ▼      ▼      ▼
   Claude Desktop          ChatGPT SSE           Linux  MCP Apps
   Claude Code             adopts  depre-  Full   Found- (Interactive
   (first MCP client)      MCP    cated + ChatGPT ation  UI in chat)
                                  Stream- desktop
                                  able
                                  HTTP
   │                       │              │      │
   ├── Cursor              ├── Gemini     ├── VS Code (Copilot MCP)
   ├── Windsurf            ├── Copilot    ├── JetBrains
   ├── Cline               ├── Zed        ├── Replit
   └── Continue.dev        └── Goose      └── 97M+ monthly SDK downloads
```

## Skills Adoption Timeline

```
  2024                    2025                         2026
  Nov                     Oct    Dec                   Jan    Apr
   │                       │      │                     │      │
   ▼                       ▼      ▼                     ▼      ▼
   MCP launches            Claude  Agent Skills         Gemini  30+
   (no skills yet)         Code    open standard        Skills  products
                           skills  released             in      adopted
                           feature                      Chrome
                           │       │
                           │       ├── GitHub Copilot adopts
                           │       ├── OpenAI Codex adopts
                           │       ├── Cursor adopts
                           │       ├── VS Code adopts
                           │       └── LangChain adopts
                           │
                           └── Claude Code internal only at this point
```

## MCP Server Categories — Popular Examples

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      POPULAR MCP SERVERS                                 │
│                                                                          │
│  DEVELOPER TOOLS          PRODUCTIVITY           DATA & SEARCH           │
│  ─────────────────        ──────────────         ──────────────          │
│  ◆ GitHub                 ◆ Slack                ◆ PostgreSQL            │
│  ◆ GitLab                 ◆ Google Drive         ◆ MongoDB               │
│  ◆ Docker                 ◆ Notion               ◆ Brave Search          │
│  ◆ Kubernetes             ◆ Jira                 ◆ BigQuery              │
│  ◆ Vercel                 ◆ Confluence           ◆ Elasticsearch         │
│  ◆ npm                    ◆ Asana                ◆ Redis                 │
│                           ◆ monday.com                                   │
│  CLOUD INFRA              ◆ Linear               CREATIVE                │
│  ─────────────────                               ──────────────          │
│  ◆ AWS                    COMMUNICATION          ◆ Figma                 │
│  ◆ Azure                  ──────────────         ◆ Canva                 │
│  ◆ GCP                    ◆ Email                ◆ Box                   │
│  ◆ Cloudflare             ◆ Twilio                                       │
│  ◆ Terraform              ◆ Discord              FINANCE                 │
│                                                  ──────────────          │
│  FILESYSTEM               ANALYTICS              ◆ Stripe                │
│  ─────────────────        ──────────────         ◆ Salesforce            │
│  ◆ Local filesystem       ◆ Amplitude                                    │
│  ◆ S3                     ◆ Hex                  WEB BROWSING            │
│  ◆ Google Cloud Storage   ◆ Grafana              ──────────────          │
│                           ◆ Semrush              ◆ Puppeteer             │
│                                                  ◆ Playwright            │
│                                                  ◆ Fetch                 │
└─────────────────────────────────────────────────────────────────────────┘
```

## Agent Frameworks and Their Relationship to MCP/Skills

```
┌──────────────────┬──────────────────────┬────────────┬──────────────┐
│ Framework        │ "Skills" Mechanism   │ MCP Support│ Language     │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ LangChain /      │ SKILL.md files       │ Yes (built │ Python, JS   │
│ LangGraph        │ in skills/ dir       │ -in)       │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ CrewAI           │ Role + Goal +        │ Yes (via   │ Python       │
│                  │ Backstory per agent  │ tools)     │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ Semantic Kernel  │ Code-defined plugins │ Yes (import│ C#, Python,  │
│                  │ with annotations     │ MCP as     │ Java         │
│                  │                      │ plugin)    │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ AutoGPT          │ Tool plugins         │ Partial    │ Python       │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ AutoGen          │ Multi-agent roles    │ Yes        │ Python, .NET │
│ (Microsoft)      │ + function defs      │            │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ MetaGPT          │ Software roles       │ Partial    │ Python       │
│                  │ (PM, Eng, QA)        │            │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ Goose (Block)    │ Native SKILL.md      │ Yes        │ Rust         │
│                  │ support              │ (native)   │              │
├──────────────────┼──────────────────────┼────────────┼──────────────┤
│ OpenHands        │ SKILL.md support     │ Yes        │ Python       │
└──────────────────┴──────────────────────┴────────────┴──────────────┘
```

## Protocol Evolution: How We Got Here

```
  The journey from chaos to standards:

  2023          2024            2025             2026
  ────          ────            ────             ────

  Every AI app   Anthropic       OpenAI, Google,  Linux Foundation
  has custom     releases MCP    Microsoft adopt  governs MCP.
  integrations.  (Nov 2024).     MCP. Agent       30+ products
  N x M problem. First standard  Skills released  use Skills.
                 for AI tools.   as open standard. Industry
                                                  convergence.

  ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
  │  CHAOS   │──>│  MCP 1.0 │──>│  MCP +   │──>│ UNIFIED  │
  │          │   │          │   │  SKILLS  │   │  STACK   │
  │ Custom   │   │ Standard │   │ Two open │   │ Both     │
  │ plugins, │   │ protocol │   │ standards│   │ standards│
  │ bespoke  │   │ for tool │   │ covering │   │ mature,  │
  │ APIs     │   │ access   │   │ access + │   │ governed │
  └──────────┘   └──────────┘   │ knowledge│   │ by LF    │
                                └──────────┘   └──────────┘
```

## Key URLs Reference Card

```
┌─────────────────────────────────────────────────────────────────────┐
│                        BOOKMARK THESE                                │
│                                                                      │
│  STANDARDS                                                           │
│  ● MCP Spec:      https://modelcontextprotocol.io/specification      │
│  ● MCP Docs:      https://modelcontextprotocol.io/docs               │
│  ● Skills Spec:   https://agentskills.io/specification               │
│  ● Skills Docs:   https://code.claude.com/docs/en/skills             │
│                                                                      │
│  CODE                                                                │
│  ● MCP GitHub:    https://github.com/modelcontextprotocol            │
│  ● Skills GitHub: https://github.com/agentskills/agentskills         │
│  ● Example Skills:https://github.com/anthropics/skills               │
│                                                                      │
│  DISCOVERY                                                           │
│  ● Glama (MCP):   https://glama.ai/mcp/servers                      │
│  ● Smithery (MCP):https://smithery.ai                                │
│  ● mcp.run (Wasm):https://mcp.run                                   │
│  ● SkillsMP:      https://skillsmp.com                               │
│  ● Awesome MCP:   https://github.com/wong2/awesome-mcp-servers       │
│  ● Awesome Skills:https://github.com/skillmatic-ai/awesome-agent-skills│
│                                                                      │
│  DEBUGGING                                                           │
│  ● MCP Inspector: https://github.com/modelcontextprotocol/inspector  │
│  ● MCPJam:        https://github.com/MCPJam/inspector                │
│                                                                      │
│  GOVERNANCE                                                          │
│  ● AAIF:          https://aaif.io                                    │
│  ● MCP Blog:      https://blog.modelcontextprotocol.io               │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## What's Next?

You now have the complete landscape. Choose your path:
- **Want to go deeper into MCP?** → [../02-mcp-deep-dive/01-architecture.md](../02-mcp-deep-dive/01-architecture.md)
- **Want to go deeper into Skills?** → [../03-skills-deep-dive/01-anatomy-of-a-skill.md](../03-skills-deep-dive/01-anatomy-of-a-skill.md)
- **Want to start building?** → [../04-demos/](../04-demos/)
