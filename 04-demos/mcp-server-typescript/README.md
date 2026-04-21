# Demo: MCP Server in TypeScript

A simple "Notes" MCP server that exposes tools, resources, and prompts.

## What This Server Does

```
┌──────────────────────────────────────────────────────┐
│  Notes MCP Server                                     │
│                                                       │
│  TOOLS:                                               │
│  • add_note(title, content) — Create a new note       │
│  • search_notes(query) — Search notes by keyword      │
│                                                       │
│  RESOURCES:                                           │
│  • notes://list — Get all notes as JSON               │
│  • notes://{id} — Get a specific note                 │
│                                                       │
│  PROMPTS:                                             │
│  • summarize_notes — Prompt to summarize all notes    │
└──────────────────────────────────────────────────────┘
```

## Setup

```bash
cd 04-demos/mcp-server-typescript
npm install
npm run build
```

## Run with MCP Inspector

```bash
npx @modelcontextprotocol/inspector node dist/index.js
# Open http://localhost:6274
```

## Connect to Claude Desktop

Add to your Claude Desktop config:

```json
{
  "mcpServers": {
    "notes": {
      "command": "node",
      "args": ["/absolute/path/to/04-demos/mcp-server-typescript/dist/index.js"]
    }
  }
}
```

## Connect to Claude Code

```bash
claude mcp add notes -- node /absolute/path/to/04-demos/mcp-server-typescript/dist/index.js
```
