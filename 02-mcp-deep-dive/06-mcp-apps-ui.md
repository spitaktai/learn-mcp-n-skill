# MCP Apps & Interactive UI

## What Are MCP Apps?

MCP Apps (launched January 2026) are the first official MCP extension. They enable MCP servers to render **interactive UI components directly inside AI chat windows**.

```
  BEFORE MCP Apps:
  ┌──────────────────────────────────────┐
  │  User: Show me our sales dashboard   │
  │                                      │
  │  AI: Here's a text summary:          │
  │  Q1: $1.2M  Q2: $1.5M               │
  │  Q3: $1.8M  Q4: $2.1M               │
  │  Total: $6.6M                        │
  │                                      │
  │  (Just text. No interactivity.)      │
  └──────────────────────────────────────┘

  AFTER MCP Apps:
  ┌──────────────────────────────────────┐
  │  User: Show me our sales dashboard   │
  │                                      │
  │  AI: Here's your interactive dash:   │
  │  ┌────────────────────────────────┐  │
  │  │  ╔══════════════════════════╗  │  │
  │  │  ║  📊 Sales Dashboard      ║  │  │
  │  │  ║                          ║  │  │
  │  │  ║  [Interactive Chart]     ║  │  │
  │  │  ║  [Filter: Q1 Q2 Q3 Q4]  ║  │  │
  │  │  ║  [Export CSV] [Share]    ║  │  │
  │  │  ╚══════════════════════════╝  │  │
  │  └────────────────────────────────┘  │
  │  (Real UI! Buttons, charts, forms.)  │
  └──────────────────────────────────────┘
```

## How MCP Apps Work

```
  MCP Server                    AI Client
      │                            │
      │  Tool definition includes: │
      │  _meta.ui.resourceUri      │
      │  ──────────────────>       │
      │                            │
      │  When tool is called:      │
      │                            │
      │  Returns result with:      │
      │  - Data (normal tool output)│
      │  - UI bundle (HTML/JS)     │
      │  <──────────────────       │
      │                            │
      │         Client renders     │
      │         UI in sandboxed    │
      │         iframe             │
      │                            │
      │         ┌──────────────┐   │
      │         │  Sandboxed   │   │
      │         │  iframe      │   │
      │         │              │   │
      │         │  HTML + JS   │   │
      │         │  from server │   │
      │         └──────────────┘   │
      │                            │
```

## UI Component Types

MCP Apps can render:
- Buttons, sliders, toggles
- Forms with validation
- Data tables with sorting/filtering
- Charts and graphs
- Maps and geospatial data
- Calendars and date pickers
- Checkout flows
- Real-time data displays
- Even games

## Security Model

```
  ┌─────────────────────────────────────────────────────┐
  │  MCP Apps Security                                   │
  │                                                      │
  │  ✓ Sandboxed iframes (no access to parent page)     │
  │  ✓ Restricted permissions (no camera, microphone)    │
  │  ✓ Pre-declared templates (no arbitrary HTML)        │
  │  ✓ No dynamic code injection                         │
  │  ✓ Content Security Policy enforced                  │
  │  ✓ Server must declare UI capability upfront         │
  └─────────────────────────────────────────────────────┘
```

## Launch Partners (Jan 2026)

Companies that launched MCP Apps at release:
Amplitude, Asana, Box, Canva, Clay, Figma, Hex, monday.com, Slack, Salesforce

## What's Next?

Continue to [07-registry-discovery.md](07-registry-discovery.md) for MCP server registries.
