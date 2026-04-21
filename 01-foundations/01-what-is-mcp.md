# What is the Model Context Protocol (MCP)?

## The Problem

Before MCP, every AI application needed custom integrations for every external tool or data source. If you had 5 AI apps and 10 tools, you needed 50 separate integrations (the N x M problem):

```
  AI Apps                     Tools/Data
  ┌──────────┐         ┌──────────────────┐
  │ Claude   │─────────│ GitHub           │
  │ Desktop  │──┐  ┌───│ Slack            │
  └──────────┘  │  │   │ Database         │
  ┌──────────┐  │  │   │ Filesystem       │
  │ Cursor   │──┼──┼───│ Jira             │
  │          │──┘  │   └──────────────────┘
  └──────────┘     │
  ┌──────────┐     │      50 custom
  │ ChatGPT  │─────┘      integrations!
  └──────────┘
```

## The Solution: "USB-C for AI"

MCP provides a single standardized protocol. Build one server, and it works with every compliant client:

```
  AI Apps (Hosts)          MCP Protocol        MCP Servers
  ┌──────────┐                                ┌──────────────┐
  │ Claude   │─┐                           ┌──│ GitHub       │
  └──────────┘ │         ┌──────────┐      │  └──────────────┘
  ┌──────────┐ ├─────────│   MCP    │──────┤  ┌──────────────┐
  │ Cursor   │─┤         │ Protocol │      ├──│ Slack        │
  └──────────┘ │         └──────────┘      │  └──────────────┘
  ┌──────────┐ │                           │  ┌──────────────┐
  │ ChatGPT  │─┘                           └──│ Database     │
  └──────────┘                                └──────────────┘

                    One protocol to rule them all.
                    N + M integrations instead of N x M.
```

## Who Created It?

**Anthropic** released MCP as an open-source protocol in **November 2024** (spec version `2024-11-05`). It launched with:
- SDKs for Python and TypeScript
- Initial support in Claude Desktop
- An open specification under the MIT license

In **December 2025**, Anthropic donated MCP to the **Agentic AI Foundation (AAIF)** under the **Linux Foundation**, co-founded by Anthropic, Block (Square), and OpenAI, with support from Google, Microsoft, AWS, Cloudflare, and Bloomberg.

## Core Concepts at a Glance

| Concept | What it is | Analogy |
|---------|-----------|---------|
| **Host** | The AI application (Claude, Cursor, ChatGPT) | Your computer |
| **Client** | A connector inside the host (1 per server) | A USB port |
| **Server** | A program exposing tools/data via MCP | A USB device |
| **Tool** | A callable function (e.g., `search_db`) | A button on the device |
| **Resource** | Data/content the server exposes for reading | A file on the device |
| **Prompt** | A reusable prompt template | A preset on the device |
| **Transport** | How client and server communicate | The USB cable |

## The Protocol Stack

```
┌─────────────────────────────────────────────────┐
│                   AI HOST                        │
│  (Claude Desktop, Cursor, ChatGPT, VS Code)     │
│                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │ Client 1 │  │ Client 2 │  │ Client 3 │      │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘      │
└───────┼──────────────┼──────────────┼────────────┘
        │              │              │
    Transport      Transport      Transport
   (stdio/HTTP)   (stdio/HTTP)   (stdio/HTTP)
        │              │              │
   ┌────┴─────┐  ┌────┴─────┐  ┌────┴─────┐
   │ Server A │  │ Server B │  │ Server C │
   │ (GitHub) │  │ (Slack)  │  │ (DB)     │
   └──────────┘  └──────────┘  └──────────┘
```

Key architectural points:
- **One host** manages **multiple clients**
- Each **client** connects to exactly **one server** (1:1 relationship)
- Communication uses **JSON-RPC 2.0** messages
- **Capability negotiation** happens during initialization

## Protocol Message Format

All MCP communication uses JSON-RPC 2.0:

```json
// Client -> Server: Request
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "search_database",
    "arguments": { "query": "SELECT * FROM users LIMIT 5" }
  }
}

// Server -> Client: Response
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      { "type": "text", "text": "Found 5 users..." }
    ]
  }
}
```

## Protocol Primitives (What Servers Can Expose)

### Server-Side Primitives

```
┌─────────────────────────────────────────────────────────┐
│                    MCP SERVER                            │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   TOOLS     │  │  RESOURCES  │  │   PROMPTS   │    │
│  │             │  │             │  │             │    │
│  │ Functions   │  │ Data the    │  │ Reusable    │    │
│  │ the LLM    │  │ server      │  │ prompt      │    │
│  │ can call    │  │ exposes for │  │ templates   │    │
│  │             │  │ reading     │  │ with vars   │    │
│  │ e.g.:      │  │             │  │             │    │
│  │ search_db  │  │ e.g.:      │  │ e.g.:      │    │
│  │ send_email │  │ file://...  │  │ summarize   │    │
│  │ create_pr  │  │ db://table  │  │ code_review │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
└─────────────────────────────────────────────────────────┘
```

### Client-Side Primitives

| Primitive | Direction | Purpose |
|-----------|-----------|---------|
| **Sampling** | Server -> Client | Server asks the host's LLM to generate a completion |
| **Roots** | Server -> Client | Server requests which directories it may access (client responds with root URIs) |
| **Elicitation** | Server -> Client | Server requests user input mid-task (forms, URLs) |

## Spec Version Timeline

| Version | Date | Key Changes |
|---------|------|-------------|
| `2024-11-05` | Nov 2024 | Initial release. stdio + HTTP+SSE. Tools, Resources, Prompts. |
| `2025-03-26` | Mar 2025 | Streamable HTTP replaces SSE (deprecated). OAuth 2.1. JSON-RPC batching added. Tool annotations. OpenAI adopts MCP. |
| `2025-06-18` | Jun 2025 | JSON-RPC batching removed. Elicitation. Structured tool outputs. Resource Indicators (RFC 8707). |
| `2025-11-25` | Nov 2025 | Tasks primitive. Statelessness. Server identity. Registry spec. |

> **Note:** HTTP+SSE was deprecated in `2025-03-26` when Streamable HTTP replaced it,
> not in `2025-06-18` as sometimes reported. JSON-RPC batching was added in `2025-03-26`
> and then removed in `2025-06-18` — the only feature reversed in the spec's history.
> *Ref: [MCP 2025-03-26 Changelog](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2025-03-26/changelog.mdx),
> [MCP 2025-06-18 Changelog](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2025-06-18/changelog.mdx)*

## Key Stats (as of early 2026)

- **97+ million** monthly SDK downloads
- **10,000+** active MCP servers
- **21,000+** servers indexed on Glama.ai
- **30+** AI clients with first-class MCP support
- Governed by **Linux Foundation** (Agentic AI Foundation)

## What's Next?

Continue to [02-what-are-skills.md](02-what-are-skills.md) to learn about the other half of the equation: Agent Skills.
