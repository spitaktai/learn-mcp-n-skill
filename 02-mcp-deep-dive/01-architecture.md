# MCP Architecture & Protocol Deep Dive

## The Three-Tier Architecture

```
╔══════════════════════════════════════════════════════════════════════╗
║                          MCP HOST                                    ║
║   (Claude Desktop, Cursor, ChatGPT, VS Code, etc.)                  ║
║                                                                      ║
║   ┌────────────────────────────────────────────────────────────┐    ║
║   │                        LLM ENGINE                          │    ║
║   │              (Processes prompts, calls tools)               │    ║
║   └──────────┬───────────────┬──────────────────┬──────────────┘    ║
║              │               │                  │                    ║
║   ┌──────────▼─────┐ ┌──────▼────────┐ ┌──────▼─────────┐         ║
║   │   MCP Client   │ │  MCP Client   │ │  MCP Client    │         ║
║   │   (1:1 with    │ │  (1:1 with    │ │  (1:1 with     │         ║
║   │    Server A)   │ │   Server B)   │ │   Server C)    │         ║
║   └──────────┬─────┘ └──────┬────────┘ └──────┬─────────┘         ║
╚══════════════╪═══════════════╪══════════════════╪════════════════════╝
               │               │                  │
          Transport        Transport          Transport
         (stdio/HTTP)     (stdio/HTTP)       (stdio/HTTP)
               │               │                  │
        ┌──────▼─────┐ ┌──────▼────────┐ ┌──────▼─────────┐
        │  MCP Server │ │  MCP Server   │ │  MCP Server    │
        │  A (GitHub) │ │  B (Database) │ │  C (Slack)     │
        └──────┬─────┘ └──────┬────────┘ └──────┬─────────┘
               │               │                  │
        ┌──────▼─────┐ ┌──────▼────────┐ ┌──────▼─────────┐
        │  GitHub    │ │  PostgreSQL   │ │  Slack API     │
        │  API       │ │              │ │                │
        └────────────┘ └──────────────┘ └────────────────┘
```

## Connection Lifecycle

```
  Client                              Server
    │                                    │
    │  ──── initialize ────────────>     │  Phase 1: INITIALIZE
    │       {protocolVersion,            │
    │        clientCapabilities}         │
    │                                    │
    │  <─── initialize result ────       │  Server responds with
    │       {protocolVersion,            │  its capabilities
    │        serverCapabilities}         │
    │                                    │
    │  ──── initialized ──────────>      │  Phase 2: CONFIRM
    │       (notification)               │  Connection is ready
    │                                    │
    │  ═══════════════════════════       │  Phase 3: OPERATION
    │       Normal message exchange      │  Tools, Resources, etc.
    │  ═══════════════════════════       │
    │                                    │
    │  ──── shutdown ─────────────>      │  Phase 4: SHUTDOWN
    │                                    │  Clean disconnect
    │  <─── shutdown result ──────       │
    │                                    │
```

## Capability Negotiation

During initialization, clients and servers declare what they support:

```json
// Client capabilities (what the host can do)
{
  "capabilities": {
    "roots": { "listChanged": true },
    "sampling": {},
    "elicitation": {}
  }
}

// Server capabilities (what the server offers)
{
  "capabilities": {
    "tools": { "listChanged": true },
    "resources": { "subscribe": true, "listChanged": true },
    "prompts": { "listChanged": true }
  }
}
```

Only negotiate features you actually implement. Unknown capabilities are ignored.

## Tools — Callable Functions

Tools are the most commonly used primitive. The LLM decides when to call them.

```
  How tool calling works:

  User: "What are the open issues in our repo?"
    │
    ▼
  ┌──────────────────────────────────────────────────┐
  │  LLM sees available tools:                        │
  │                                                   │
  │  tools/list response:                             │
  │  ┌─────────────────────────────────────────┐     │
  │  │ name: "list_issues"                     │     │
  │  │ description: "List GitHub issues"       │     │
  │  │ inputSchema: {                          │     │
  │  │   type: "object",                       │     │
  │  │   properties: {                         │     │
  │  │     repo: { type: "string" },           │     │
  │  │     state: { enum: ["open","closed"] }  │     │
  │  │   }                                     │     │
  │  │ }                                       │     │
  │  └─────────────────────────────────────────┘     │
  │                                                   │
  │  LLM decides: "I should call list_issues"         │
  └──────────────────────────┬───────────────────────┘
                             │
                             ▼
  ┌──────────────────────────────────────────────────┐
  │  Client sends tools/call:                         │
  │  {                                                │
  │    "name": "list_issues",                         │
  │    "arguments": {                                 │
  │      "repo": "myorg/myrepo",                      │
  │      "state": "open"                              │
  │    }                                              │
  │  }                                                │
  └──────────────────────────┬───────────────────────┘
                             │
                             ▼
  ┌──────────────────────────────────────────────────┐
  │  Server executes, returns result:                 │
  │  {                                                │
  │    "content": [                                   │
  │      { "type": "text",                            │
  │        "text": "Found 3 open issues:\n1. ..." }   │
  │    ]                                              │
  │  }                                                │
  └──────────────────────────────────────────────────┘
```

## Resources — Readable Data

Resources expose data that can be loaded into the LLM's context:

```
  resources/list response:

  ┌─────────────────────────────────────────────────┐
  │  uri: "file:///project/src/main.ts"              │
  │  name: "Main application file"                   │
  │  mimeType: "text/typescript"                     │
  │                                                  │
  │  uri: "db://users/schema"                        │
  │  name: "Users table schema"                      │
  │  mimeType: "application/json"                    │
  │                                                  │
  │  uri: "https://api.example.com/v1/config"        │
  │  name: "API configuration"                       │
  │  mimeType: "application/json"                    │
  └─────────────────────────────────────────────────┘

  Resources can also support subscriptions:
  Client subscribes → Server pushes updates when data changes
```

## Prompts — Reusable Templates

```
  prompts/list response:

  ┌─────────────────────────────────────────────────┐
  │  name: "code_review"                             │
  │  description: "Review code for quality"          │
  │  arguments: [                                    │
  │    { name: "language", required: true },          │
  │    { name: "focus", required: false }             │
  │  ]                                               │
  └─────────────────────────────────────────────────┘

  prompts/get { name: "code_review", arguments: { language: "python" } }

  Returns:
  ┌─────────────────────────────────────────────────┐
  │  messages: [                                     │
  │    { role: "user",                               │
  │      content: {                                  │
  │        type: "text",                             │
  │        text: "Review this Python code for..."    │
  │      }                                           │
  │    }                                             │
  │  ]                                               │
  └─────────────────────────────────────────────────┘
```

## Sampling — Server Requests LLM Completions

```
  Unique to MCP: the server can ask the HOST's LLM for completions.
  This keeps the server model-independent.

  Server                     Client (Host)
    │                            │
    │  sampling/createMessage    │
    │  ──────────────────>       │
    │  "Summarize this data"     │
    │                            │  Host routes to its LLM
    │                            │  (could be Claude, GPT, etc.)
    │  <──────────────────       │
    │  "The data shows..."       │
    │                            │
```

## Elicitation — Server Requests User Input

Added in spec `2025-06-18`:

```
  Server                     Client (Host)              User
    │                            │                         │
    │  elicitation/create        │                         │
    │  ──────────────────>       │                         │
    │  {                         │  Show form to user      │
    │    schema: {               │  ──────────────────>    │
    │      type: "object",       │                         │
    │      properties: {         │                         │
    │        confirm: {          │  User fills in form     │
    │          type: "boolean",  │  <──────────────────    │
    │          title: "Deploy?"  │                         │
    │        }                   │                         │
    │      }                     │                         │
    │    }                       │                         │
    │  }                         │                         │
    │                            │                         │
    │  <──────────────────       │                         │
    │  { confirm: true }         │                         │
    │                            │                         │
```

## Message Types (JSON-RPC 2.0)

```
  Three message types:

  ┌─────────────────────────────────────────────────────────┐
  │  REQUEST (expects a response)                            │
  │  {                                                       │
  │    "jsonrpc": "2.0",                                     │
  │    "id": 1,              ← unique ID                     │
  │    "method": "tools/call",                               │
  │    "params": { ... }                                     │
  │  }                                                       │
  ├─────────────────────────────────────────────────────────┤
  │  RESPONSE (answers a request)                            │
  │  {                                                       │
  │    "jsonrpc": "2.0",                                     │
  │    "id": 1,              ← matches the request ID        │
  │    "result": { ... }     ← OR "error": { ... }          │
  │  }                                                       │
  ├─────────────────────────────────────────────────────────┤
  │  NOTIFICATION (fire-and-forget, no response expected)    │
  │  {                                                       │
  │    "jsonrpc": "2.0",                                     │
  │    "method": "notifications/progress",                   │
  │    "params": { ... }     ← no "id" field                 │
  │  }                                                       │
  └─────────────────────────────────────────────────────────┘
```

## Key Methods Reference

| Method | Direction | Purpose |
|--------|-----------|---------|
| `initialize` | Client → Server | Start connection, negotiate capabilities |
| `initialized` | Client → Server | Confirm initialization (notification) |
| `tools/list` | Client → Server | Discover available tools |
| `tools/call` | Client → Server | Execute a tool |
| `resources/list` | Client → Server | Discover available resources |
| `resources/read` | Client → Server | Read a resource |
| `resources/subscribe` | Client → Server | Subscribe to resource changes |
| `prompts/list` | Client → Server | Discover available prompts |
| `prompts/get` | Client → Server | Get a prompt template |
| `sampling/createMessage` | Server → Client | Request LLM completion |
| `elicitation/create` | Server → Client | Request user input |
| `notifications/progress` | Either | Report progress on long operations |
| `ping` | Either | Keepalive check |

## What's Next?

Continue to [02-transports.md](02-transports.md) to learn about the transport mechanisms that carry these messages.
