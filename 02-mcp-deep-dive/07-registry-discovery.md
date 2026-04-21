# MCP Registry & Server Discovery

## The Discovery Problem

With 10,000+ MCP servers, finding the right one is a challenge. Several registries have emerged:

```
┌──────────────────────────────────────────────────────────────────┐
│                    MCP SERVER REGISTRIES                          │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Glama.ai                                                  │  │
│  │  https://glama.ai/mcp/servers                              │  │
│  │                                                            │  │
│  │  • 21,000+ servers indexed                                 │  │
│  │  • Superset of official MCP Registry                       │  │
│  │  • Maintainer-verified, quality-scored                     │  │
│  │  • Managed execution (hosts and runs servers for you)      │  │
│  │  • Proxies 2,200+ connectors via gateway                  │  │
│  │  • Per-tool access control, call logging, managed OAuth    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Smithery                                                  │  │
│  │  https://smithery.ai                                       │  │
│  │                                                            │  │
│  │  • Marketplace for discovering MCP servers                 │  │
│  │  • CLI: smithery mcp publish / smithery mcp install        │  │
│  │  • Connects agents to thousands of skills and servers      │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  mcp.run                                                   │  │
│  │  https://mcp.run                                           │  │
│  │                                                            │  │
│  │  • WebAssembly-based MCP "servlets"                        │  │
│  │  • Portable across any OS, processor, browser              │  │
│  │  • "App store" for AI tools                                │  │
│  │  • Plans for serverless remote execution                   │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Awesome MCP Servers (Community)                           │  │
│  │  https://github.com/wong2/awesome-mcp-servers              │  │
│  │                                                            │  │
│  │  • Community-curated list on GitHub                        │  │
│  │  • Categorized by type                                     │  │
│  │  • The de facto "awesome list" for MCP                     │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Official MCP Registry (spec 2025-11-25)                   │  │
│  │                                                            │  │
│  │  • Community-driven registry specification                 │  │
│  │  • Part of the MCP protocol itself                         │  │
│  │  • Standardized discovery mechanism                        │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## What's Next?

Continue to [08-inspector-debugging.md](08-inspector-debugging.md) for debugging tools.
