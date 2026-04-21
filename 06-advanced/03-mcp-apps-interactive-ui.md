# MCP Apps — Interactive UI in AI Conversations

## Overview

MCP Apps (launched January 2026) are the first official MCP extension. They allow MCP servers to return **interactive HTML/JS UI** that renders directly inside AI chat windows.

## How It Works

```
  1. Server declares UI capability in tool definition:
     tool.meta.ui.resourceUri = "bundle://my-dashboard"

  2. When the tool is called, the server returns:
     - Normal tool result (text/data)
     - UI bundle (HTML + JS)

  3. The client renders the UI in a sandboxed iframe:
     ┌────────────────────────────────────────┐
     │  AI: Here's your dashboard:             │
     │  ┌──────────────────────────────────┐  │
     │  │  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  │  │
     │  │  ┃  Interactive Dashboard     ┃  │  │
     │  │  ┃                            ┃  │  │
     │  │  ┃  [Chart] [Filter] [Export] ┃  │  │
     │  │  ┃                            ┃  │  │
     │  │  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  │  │
     │  └──────────────────────────────────┘  │
     └────────────────────────────────────────┘
```

## What You Can Build

- Interactive dashboards with charts
- Data tables with sorting and filtering
- Forms with validation
- Maps and geospatial visualizations
- Calendar/scheduler interfaces
- Checkout and payment flows
- Games and interactive demos

## Security Model

- Sandboxed iframes (no access to parent page)
- Restricted permissions (no camera, microphone, geolocation)
- Pre-declared UI templates (no arbitrary HTML injection)
- Content Security Policy enforced
- Server must declare UI capability upfront in tool definition

## Launch Partners

Amplitude, Asana, Box, Canva, Clay, Figma, Hex, monday.com, Slack, Salesforce

## Client Support

| Client | Status |
|--------|--------|
| Claude (web + desktop) | Supported |
| ChatGPT | Supported |
| VS Code | Supported |
| Goose | Supported |
| JetBrains | Exploring |
