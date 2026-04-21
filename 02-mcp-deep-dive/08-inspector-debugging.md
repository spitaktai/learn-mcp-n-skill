# MCP Inspector & Debugging

## MCP Inspector

The official interactive developer tool for testing and debugging MCP servers.

**Repo:** `github.com/modelcontextprotocol/inspector`

```
┌─────────────────────────────────────────────────────────────────┐
│                      MCP INSPECTOR                               │
│                                                                  │
│  ┌──────────────────────┐     ┌──────────────────────────────┐  │
│  │  Web UI (React)      │     │  MCP Proxy (Node.js)         │  │
│  │  (MCPI)              │────>│  (MCPP)                      │  │
│  │                      │     │                              │  │
│  │  • Discover tools    │     │  Acts as protocol bridge     │  │
│  │  • Execute tools     │     │  Connects to your server     │  │
│  │  • Read resources    │     │  via stdio, SSE, or HTTP     │  │
│  │  • Test prompts      │     │                              │  │
│  │  • View live logs    │     │                              │  │
│  └──────────────────────┘     └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Quick Start

```bash
# Run without installing (connects to your server)
npx @modelcontextprotocol/inspector

# Then open http://localhost:6274 in your browser

# Connect to a specific server
npx @modelcontextprotocol/inspector node my-server.js

# Connect to a remote server
npx @modelcontextprotocol/inspector --url https://mcp.example.com/api
```

### What You Can Do

1. **Discover** — See all tools, resources, and prompts the server exposes
2. **Execute** — Call tools with custom arguments and see results
3. **Monitor** — Watch real-time JSON-RPC message exchange
4. **Validate** — Check protocol compliance
5. **Debug** — Inspect errors, malformed messages, capability mismatches

## Debugging Tips

```
  Common issues and how to diagnose them:

  ┌────────────────────────────┬─────────────────────────────────┐
  │  Symptom                   │  Check                          │
  ├────────────────────────────┼─────────────────────────────────┤
  │  Server not connecting     │  Is the command path correct?   │
  │                            │  Check env vars (PATH, tokens)  │
  │                            │  Run server manually first      │
  ├────────────────────────────┼─────────────────────────────────┤
  │  Tools not appearing       │  Does tools/list return them?   │
  │                            │  Check capability negotiation   │
  │                            │  Verify tool registration code  │
  ├────────────────────────────┼─────────────────────────────────┤
  │  Tool call fails           │  Check input schema validation  │
  │                            │  Look at server stderr logs     │
  │                            │  Test with Inspector first      │
  ├────────────────────────────┼─────────────────────────────────┤
  │  Auth errors (remote)      │  Verify OAuth config            │
  │                            │  Check token expiry             │
  │                            │  Test with curl first           │
  └────────────────────────────┴─────────────────────────────────┘
```

### Using Claude Code for Debugging

```bash
# Check which MCP servers are configured
claude mcp list

# Check server status
claude mcp status

# View server logs
# Server stderr is captured and available in Claude Code
```

## MCPJam Inspector (Enhanced)

**Repo:** `github.com/MCPJam/inspector`

Enhanced version with:
- Team-based testing
- Historical tracking of tool calls
- CI/CD integration support
- MCP Apps testing

## What's Next?

You've completed the MCP deep dive. Continue to:
- [../03-skills-deep-dive/01-anatomy-of-a-skill.md](../03-skills-deep-dive/01-anatomy-of-a-skill.md) for the Skills deep dive
- [../04-demos/](../04-demos/) to start building
