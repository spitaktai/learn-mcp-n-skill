# OAuth 2.1 Authentication in MCP

## Why OAuth?

MCP mandates OAuth 2.1 with PKCE for remote (Streamable HTTP) transports. This is the same standard used by GitHub, Google, and Microsoft for API authentication.

## The Flow

```
  ┌──────────┐     ┌──────────────┐     ┌──────────────┐
  │ AI Client│     │ MCP Server   │     │ Auth Server  │
  │ (Host)   │     │ (Resource)   │     │ (IdP)        │
  └────┬─────┘     └──────┬───────┘     └──────┬───────┘
       │                   │                     │
       │  1. POST /mcp     │                     │
       │  ─────────────>   │                     │
       │                   │                     │
       │  2. 401 + WWW-   │                     │
       │  Authenticate     │                     │
       │  <─────────────   │                     │
       │                   │                     │
       │  3. GET /.well-known/oauth-authorization-server  │
       │  ──────────────────────────────────────────────> │
       │                                                  │
       │  4. Authorization server metadata                 │
       │  <────────────────────────────────────────────── │
       │                                                  │
       │  5. Redirect user to auth endpoint               │
       │  ──────────────────────────────────────────────> │
       │                                                  │
       │  6. User logs in, authorizes                     │
       │  <────────────────────────────────────────────── │
       │                                                  │
       │  7. Exchange auth code for access token          │
       │  ──────────────────────────────────────────────> │
       │                                                  │
       │  8. Access token + refresh token                 │
       │  <────────────────────────────────────────────── │
       │                                                  │
       │  9. POST /mcp                                    │
       │  Authorization: Bearer <token>                   │
       │  ─────────────>   │                     │
       │                   │                     │
       │  10. Success!     │                     │
       │  <─────────────   │                     │
       │                   │                     │
```

## Key Concepts

| Concept | Description |
|---------|-------------|
| **PKCE** | Proof Key for Code Exchange. Prevents auth code interception. |
| **Protected Resource Metadata** | Server advertises its auth requirements at `/.well-known/oauth-protected-resource` |
| **Dynamic Client Registration** | Clients register themselves automatically with the auth server |
| **Bearer Token** | The access token sent in the `Authorization` header |
| **Refresh Token** | Used to get a new access token when the current one expires |

## Simpler Authentication Options

For development or internal tools, simpler auth is common:

```json
{
  "mcpServers": {
    "internal-api": {
      "url": "https://mcp.internal.company.com/api",
      "headers": {
        "Authorization": "Bearer my-api-key",
        "X-Team": "engineering"
      }
    }
  }
}
```

## Security Best Practices

1. **Always use HTTPS** for remote MCP servers
2. **Validate origin headers** on all requests (DNS-rebinding defense)
3. **Rotate tokens** regularly
4. **Scope tokens narrowly** — only grant access to needed tools
5. **Log all tool invocations** for audit
6. **Rate limit** per user/client
