# MCP Proxy, Gateway & Authentication

## Why Use a Proxy/Gateway?

```
  WITHOUT a proxy:

  Client A ──────> MCP Server 1 (no auth, no logging)
  Client B ──────> MCP Server 2 (different auth)
  Client C ──────> MCP Server 3 (no rate limiting)

  Problems: No centralized auth, no observability,
            no access control, no rate limiting.


  WITH a proxy/gateway:

  Client A ─┐                    ┌──> MCP Server 1
  Client B ─┼──> MCP Gateway ────┼──> MCP Server 2
  Client C ─┘    │               └──> MCP Server 3
                 │
                 ├─ Authentication (OAuth 2.1)
                 ├─ Authorization (per-tool ACL)
                 ├─ Rate limiting
                 ├─ Audit logging
                 ├─ Load balancing
                 └─ Observability (metrics, traces)
```

## Gateway Implementations

```
┌────────────────────┬───────────────────────────────────────────────┐
│ Product            │ Description                                   │
├────────────────────┼───────────────────────────────────────────────┤
│ Microsoft          │ Kubernetes reverse proxy for MCP servers.     │
│ MCP Gateway        │ Session-aware routing. Open source.           │
│                    │ github.com/microsoft/mcp-gateway               │
├────────────────────┼───────────────────────────────────────────────┤
│ AWS MCP Proxy      │ Client-side proxy for AWS-hosted servers.     │
│                    │ SigV4 authentication. GA Oct 2025.            │
├────────────────────┼───────────────────────────────────────────────┤
│ Amazon API Gateway │ MCP proxy support added Dec 2025.             │
│                    │ Standard AWS API Gateway features.            │
├────────────────────┼───────────────────────────────────────────────┤
│ Kong AI Gateway    │ MCP Proxy plugin (v3.12, Oct 2025).           │
│                    │ OAuth 2.1, Prometheus metrics.                │
├────────────────────┼───────────────────────────────────────────────┤
│ Envoy AI Gateway   │ First-class MCP support.                      │
│                    │ Universal gateway for AI workloads.           │
├────────────────────┼───────────────────────────────────────────────┤
│ Glama.ai           │ Managed gateway. Proxies 2,200+ connectors.  │
│                    │ Call logging, per-tool ACL, managed OAuth.    │
├────────────────────┼───────────────────────────────────────────────┤
│ Gravitee           │ MCP Proxy for unified governance.             │
├────────────────────┼───────────────────────────────────────────────┤
│ mcp-auth-proxy     │ Lightweight OAuth 2.1 proxy.                  │
│                    │ github.com/sigbit/mcp-auth-proxy               │
└────────────────────┴───────────────────────────────────────────────┘
```

## OAuth 2.1 Authentication Flow

MCP mandates OAuth 2.1 with PKCE for Streamable HTTP (since spec `2025-03-26`):

```
  User/Client                MCP Gateway              Auth Server
      │                          │                         │
      │  1. Connect to server    │                         │
      │  ─────────────────>      │                         │
      │                          │                         │
      │  2. 401 Unauthorized     │                         │
      │  <─────────────────      │                         │
      │  WWW-Authenticate:       │                         │
      │  Bearer resource_id=...  │                         │
      │                          │                         │
      │  3. Discover auth server                           │
      │  ─────────────────────────────────────────>        │
      │  GET /.well-known/oauth-authorization-server       │
      │                                                    │
      │  4. Authorization URL                              │
      │  <─────────────────────────────────────────        │
      │                                                    │
      │  5. User logs in + authorizes                      │
      │  ─────────────────────────────────────────>        │
      │                                                    │
      │  6. Auth code returned                             │
      │  <─────────────────────────────────────────        │
      │                                                    │
      │  7. Exchange code for token                        │
      │  ─────────────────────────────────────────>        │
      │                                                    │
      │  8. Access token + refresh token                   │
      │  <─────────────────────────────────────────        │
      │                                                    │
      │  9. Use token with MCP server                      │
      │  ─────────────────>      │                         │
      │  Authorization: Bearer   │                         │
      │  <token>                 │                         │
      │                          │                         │
```

## Access Control Patterns

```
  Per-Tool Access Control:

  ┌──────────────────────────────────────────────────────┐
  │  Gateway Configuration                                │
  │                                                       │
  │  User: alice@company.com                              │
  │  ┌─────────────────────────────────────────────┐     │
  │  │  Allowed:                                   │     │
  │  │  ✓ github.list_issues                       │     │
  │  │  ✓ github.create_comment                    │     │
  │  │  ✗ github.delete_repo        (DENIED)       │     │
  │  │  ✗ kubernetes.deploy_prod    (DENIED)       │     │
  │  └─────────────────────────────────────────────┘     │
  │                                                       │
  │  User: admin@company.com                              │
  │  ┌─────────────────────────────────────────────┐     │
  │  │  Allowed:                                   │     │
  │  │  ✓ github.*                 (ALL)           │     │
  │  │  ✓ kubernetes.*             (ALL)           │     │
  │  └─────────────────────────────────────────────┘     │
  └──────────────────────────────────────────────────────┘
```

## What's Next?

Continue to [06-mcp-apps-ui.md](06-mcp-apps-ui.md) to learn about MCP Apps and interactive UI.
