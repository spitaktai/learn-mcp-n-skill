# Enterprise Patterns

## Production MCP Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                   ENTERPRISE MCP DEPLOYMENT                          │
│                                                                      │
│  ┌──────────┐     ┌──────────────┐     ┌──────────────────────┐    │
│  │ Employees │────>│  API Gateway │────>│  MCP Gateway         │    │
│  │ (AI Apps) │     │  (Kong/Envoy)│     │  (Microsoft/Custom)  │    │
│  └──────────┘     └──────────────┘     └──────────┬───────────┘    │
│                                                     │                │
│                          ┌──────────────────────────┼───────┐       │
│                          │                          │       │       │
│                   ┌──────▼──────┐  ┌────────▼──────┐ ┌────▼──────┐ │
│                   │ MCP Server  │  │ MCP Server    │ │ MCP Server│ │
│                   │ (GitHub)    │  │ (Database)    │ │ (Slack)   │ │
│                   │             │  │               │ │           │ │
│                   │ K8s Pod     │  │ K8s Pod       │ │ K8s Pod   │ │
│                   └─────────────┘  └───────────────┘ └───────────┘ │
│                                                                      │
│  Infrastructure:                                                     │
│  ├── Kubernetes for orchestration                                    │
│  ├── OAuth 2.1 for authentication                                    │
│  ├── Per-tool RBAC for authorization                                 │
│  ├── Prometheus + Grafana for monitoring                             │
│  ├── Audit logs for compliance                                       │
│  └── Rate limiting per user/team                                     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Key Enterprise Concerns

### 1. Authentication & Authorization
- OAuth 2.1 with PKCE (spec-mandated for Streamable HTTP)
- Protected Resource Metadata discovery
- Dynamic Client Registration
- Per-tool access control lists (user X can call tool Y but not tool Z)

### 2. Observability
- Structured logging of all tool calls
- Distributed tracing (OpenTelemetry)
- Metrics: latency, error rates, token usage
- Dashboards (Grafana, DataDog, etc.)

### 3. Compliance & Audit
- Full audit trail of every tool invocation
- Who called what, when, with what arguments
- Data residency considerations (where do MCP servers run?)
- PII handling in tool inputs/outputs

### 4. Multi-tenancy
- Session isolation between users
- Resource quotas per team
- Separate MCP server instances per environment (dev/staging/prod)

### 5. Skills Governance
- Enterprise-managed skills that override project skills
- Disable shell execution in skills (`disableSkillShellExecution`)
- Approved skill repositories
- Security scanning of contributed skills

## Deployment Options

| Option | Best For | Complexity |
|--------|----------|------------|
| Local stdio | Development, single user | Low |
| Docker + Streamable HTTP | Small teams | Medium |
| Kubernetes + Gateway | Enterprise | High |
| AWS Lambda / Serverless | Burst workloads | Medium |
| Azure Container Apps | .NET shops | Medium |
| Glama.ai managed | Quick start, no infra | Low |
