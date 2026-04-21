# MCP Clients — Who Supports MCP?

## Adoption Map

```
╔══════════════════════════════════════════════════════════════════════╗
║                     MCP CLIENT ADOPTION (2026)                       ║
║                                                                      ║
║  TIER 1: First-class, production MCP support                         ║
║  ─────────────────────────────────────────────                       ║
║  ┌──────────────┬─────────────────────────────────────────────┐     ║
║  │ Claude       │ Desktop app + Claude Code CLI               │     ║
║  │ (Anthropic)  │ First MCP client (Nov 2024). Full support.  │     ║
║  ├──────────────┼─────────────────────────────────────────────┤     ║
║  │ ChatGPT      │ Desktop + web app. MCP adopted Mar 2025.    │     ║
║  │ (OpenAI)     │ Remote MCP, "App Directory" (Dec 2025).     │     ║
║  ├──────────────┼─────────────────────────────────────────────┤     ║
║  │ Copilot      │ Agent Mode with MCP. VS Code integration.   │     ║
║  │ (GitHub/MS)  │ Copilot Extensions + Agent Skills.          │     ║
║  ├──────────────┼─────────────────────────────────────────────┤     ║
║  │ Gemini       │ MCP adopted early 2025. Gemini CLI          │     ║
║  │ (Google)     │ supports MCP server installation.           │     ║
║  ├──────────────┼─────────────────────────────────────────────┤     ║
║  │ Cursor       │ Local + remote MCP servers.                 │     ║
║  │              │ OAuth/PAT auth. Very popular with devs.     │     ║
║  ├──────────────┼─────────────────────────────────────────────┤     ║
║  │ VS Code      │ Via Copilot integration. MCP in settings.   │     ║
║  │ (Microsoft)  │ Full tool support.                          │     ║
║  └──────────────┴─────────────────────────────────────────────┘     ║
║                                                                      ║
║  TIER 2: Good MCP support, growing ecosystem                         ║
║  ────────────────────────────────────────────                        ║
║  ┌──────────────┬─────────────────────────────────────────────┐     ║
║  │ Windsurf     │ Local + remote MCP. OAuth/PAT auth.         │     ║
║  │ Cline        │ Full MCP + agentic plan/act modes.          │     ║
║  │ Goose        │ Native MCP. Built by Block (Square).        │     ║
║  │ Zed          │ MCP support in editor.                      │     ║
║  │ Continue.dev │ Open-source AI coding assistant.            │     ║
║  │ Replit       │ MCP support for cloud coding.               │     ║
║  │ JetBrains    │ Exploring MCP Apps support (Feb 2026).      │     ║
║  └──────────────┴─────────────────────────────────────────────┘     ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

## How to Configure MCP in Each Client

### Claude Desktop

```json
// ~/Library/Application Support/Claude/claude_desktop_config.json (macOS)
// %APPDATA%/Claude/claude_desktop_config.json (Windows)
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/Users/me/docs"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_TOKEN": "ghp_xxx" }
    }
  }
}
```

### Claude Code (CLI)

```bash
# Add a server globally
claude mcp add github -s user -- npx -y @modelcontextprotocol/server-github

# Add a server to current project
claude mcp add github -s project -- npx -y @modelcontextprotocol/server-github

# Add a remote server
claude mcp add remote-api --url https://mcp.example.com/api

# List configured servers
claude mcp list

# Remove a server
claude mcp remove github
```

### Cursor

```json
// .cursor/mcp.json (project-level)
// ~/.cursor/mcp.json (global)
{
  "mcpServers": {
    "my-server": {
      "command": "node",
      "args": ["./my-server/index.js"],
      "env": { "API_KEY": "xxx" }
    }
  }
}
```

### VS Code (Copilot)

```json
// .vscode/mcp.json
{
  "servers": {
    "my-server": {
      "type": "stdio",
      "command": "node",
      "args": ["server.js"]
    }
  }
}
```

### ChatGPT

ChatGPT supports MCP through its "Apps" feature:
- Remote MCP servers via URL configuration
- "App Directory" for discovering published MCP integrations
- OAuth-based authentication for third-party servers

## MCP Apps Support (Interactive UI)

```
  Clients that support MCP Apps (interactive UI in chat):

  ┌──────────────────────────────────────────────────┐
  │  MCP Apps render interactive UI components        │
  │  (buttons, forms, charts, maps) inside the chat   │
  │                                                   │
  │  Supported:                                        │
  │  ✓ Claude (web + desktop)     Launched Jan 2026   │
  │  ✓ ChatGPT                    Supported           │
  │  ✓ VS Code                    Supported           │
  │  ✓ Goose                      Supported           │
  │  ~ JetBrains                  Exploring           │
  │                                                   │
  │  Not yet:                                          │
  │  ✗ Cursor                     Not announced       │
  │  ✗ Windsurf                   Not announced       │
  └──────────────────────────────────────────────────┘
```

## What's Next?

Continue to [05-proxy-and-gateway.md](05-proxy-and-gateway.md) for proxy patterns and authentication.
