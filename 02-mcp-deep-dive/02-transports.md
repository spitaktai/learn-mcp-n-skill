# MCP Transports — How Messages Travel

## Transport Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    MCP TRANSPORTS                                │
│                                                                  │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────────┐    │
│  │    stdio      │   │  Streamable  │   │  SSE (legacy)    │    │
│  │              │   │  HTTP        │   │                  │    │
│  │  Local only  │   │  Local or    │   │  DEPRECATED      │    │
│  │  Same machine│   │  Remote      │   │  since 2025-03   │    │
│  │              │   │              │   │                  │    │
│  │  No auth     │   │  OAuth 2.1   │   │  Replaced by     │    │
│  │  needed      │   │  support     │   │  Streamable HTTP │    │
│  │              │   │              │   │                  │    │
│  │  Simplest    │   │  Production  │   │  Avoid for new   │    │
│  │  to use      │   │  ready       │   │  projects        │    │
│  └──────────────┘   └──────────────┘   └──────────────────┘    │
│                                                                  │
│  Use stdio for:        Use Streamable HTTP for:                  │
│  • Local dev           • Remote servers                          │
│  • CLI tools           • Multi-user access                       │
│  • Single-user apps    • Production deployments                  │
│  • Testing             • Cloud-hosted servers                    │
│                        • Enterprise with auth                    │
└─────────────────────────────────────────────────────────────────┘
```

## stdio Transport

The simplest transport — uses standard input/output streams of a child process.

```
  Host Process
  ┌────────────────────────────────┐
  │  MCP Client                    │
  │  ┌──────────────────────┐     │
  │  │  stdin  ──────────>  │─────│──> Server Process stdin
  │  │  stdout <──────────  │<────│─── Server Process stdout
  │  └──────────────────────┘     │
  └────────────────────────────────┘

  Messages: One JSON-RPC message per line (newline-delimited)

  Client writes to server's stdin:
  {"jsonrpc":"2.0","id":1,"method":"tools/list"}\n

  Server writes to its stdout:
  {"jsonrpc":"2.0","id":1,"result":{"tools":[...]}}\n

  Server stderr is used for logging (not protocol messages).
```

### stdio Configuration Example (Claude Desktop)

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/docs"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### When to Use stdio
- Local development and testing
- CLI-based AI tools (Claude Code, Gemini CLI)
- Single-user desktop applications
- Maximum simplicity, zero network overhead

## Streamable HTTP Transport

The modern remote transport (replaced SSE in spec `2025-03-26`).

```
  Client                                          Server
    │                                                │
    │  POST /mcp                                     │
    │  Content-Type: application/json                 │
    │  Authorization: Bearer <token>                  │
    │  ──────────────────────────────────────────>    │
    │  {"jsonrpc":"2.0","id":1,"method":"tools/list"} │
    │                                                │
    │  Scenario A: Simple response                    │
    │  <──────────────────────────────────────────    │
    │  Content-Type: application/json                 │
    │  {"jsonrpc":"2.0","id":1,"result":{...}}        │
    │                                                │
    │  Scenario B: Streaming response (SSE)           │
    │  <──────────────────────────────────────────    │
    │  Content-Type: text/event-stream                │
    │  data: {"jsonrpc":"2.0","id":1,"result":{...}}  │
    │  data: {"jsonrpc":"2.0","method":"notif",...}    │
    │                                                │
    │  Server can also open a standalone SSE stream:  │
    │  GET /mcp                                       │
    │  ──────────────────────────────────────────>    │
    │  <──────────────────────────────────────────    │
    │  Content-Type: text/event-stream                │
    │  (server pushes notifications here)             │
    │                                                │
```

### Key Features of Streamable HTTP
- **Single endpoint** (`/mcp` by convention)
- **POST** for client→server messages
- Server can respond with **JSON** (simple) or **SSE stream** (for progress/streaming)
- **GET** opens a notification channel (server→client push)
- Works with standard HTTP infrastructure (proxies, load balancers, CDNs)
- **OAuth 2.1** headers work naturally

### Streamable HTTP Configuration Example

```json
{
  "mcpServers": {
    "remote-github": {
      "url": "https://mcp.example.com/github",
      "headers": {
        "Authorization": "Bearer ghp_xxxxxxxxxxxx"
      }
    }
  }
}
```

## Transport Comparison

```
┌───────────────┬──────────────────┬──────────────────┬──────────────────┐
│               │ stdio            │ Streamable HTTP  │ SSE (deprecated) │
├───────────────┼──────────────────┼──────────────────┼──────────────────┤
│ Network       │ Local only       │ Local or remote  │ Remote           │
│ Auth          │ OS process       │ OAuth 2.1, API   │ Custom           │
│               │ isolation        │ keys, Bearer     │                  │
│ Complexity    │ Minimal          │ Moderate         │ Moderate         │
│ Scalability   │ Single user      │ Multi-user       │ Multi-user       │
│ Streaming     │ Line-delimited   │ SSE within HTTP  │ SSE              │
│ Load balancer │ N/A              │ Yes              │ Tricky           │
│ Spec status   │ Stable           │ Stable           │ Deprecated       │
│ Best for      │ Dev, CLI, local  │ Production,      │ Legacy only      │
│               │                  │ enterprise       │                  │
└───────────────┴──────────────────┴──────────────────┴──────────────────┘
```

## Session Management

```
  Streamable HTTP uses session IDs for stateful connections:

  Client                                  Server
    │                                        │
    │  POST /mcp (initialize)                │
    │  ──────────────────────────────>       │
    │                                        │
    │  <──────────────────────────────       │
    │  Mcp-Session-Id: abc123                │
    │  (response includes session header)    │
    │                                        │
    │  POST /mcp (tools/list)                │
    │  Mcp-Session-Id: abc123                │
    │  ──────────────────────────────>       │
    │                                        │
    │  ...all subsequent requests include    │
    │  the session ID header...              │
    │                                        │
    │  DELETE /mcp                            │
    │  Mcp-Session-Id: abc123                │
    │  ──────────────────────────────>       │
    │  (terminates the session)              │
    │                                        │
```

## What's Next?

Continue to [03-sdks-by-language.md](03-sdks-by-language.md) to explore SDKs for building MCP servers in different programming languages.
