# Demo: MCP Server in Python

A simple "Calculator" MCP server using the FastMCP high-level API.

## What This Server Does

```
┌──────────────────────────────────────────────────────┐
│  Calculator MCP Server                                │
│                                                       │
│  TOOLS:                                               │
│  • calculate(expression) — Evaluate a math expression │
│  • convert_units(value, from, to) — Unit conversion   │
│                                                       │
│  RESOURCES:                                           │
│  • calc://history — Get calculation history           │
│                                                       │
│  PROMPTS:                                             │
│  • explain_math — Explain a math concept              │
└──────────────────────────────────────────────────────┘
```

## Setup

```bash
cd 04-demos/mcp-server-python
pip install -e .
# or: pip install mcp
```

## Run with MCP Inspector

```bash
mcp dev server.py
# Opens the Inspector automatically
```

## Install in Claude Desktop

```bash
mcp install server.py
```

## Connect to Claude Code

```bash
claude mcp add calculator -- python /absolute/path/to/04-demos/mcp-server-python/server.py
```
