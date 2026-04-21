# MCP SDKs by Language

## Official SDK Map

All official SDKs live under `github.com/modelcontextprotocol/`:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         OFFICIAL MCP SDKs                                 │
│                                                                           │
│  Language     │ Repo           │ Co-maintained with  │ Package  │ Tier   │
│  ─────────────┼────────────────┼─────────────────────┼──────────┼────────│
│  TypeScript   │ typescript-sdk │ Anthropic           │ npm      │ Tier 1 │
│  Python       │ python-sdk     │ Anthropic           │ PyPI     │ Tier 1 │
│  C# / .NET    │ csharp-sdk     │ Microsoft           │ NuGet    │ Tier 1 │
│  Go           │ go-sdk         │ Google              │ go mod   │ Tier 1 │
│  Java         │ java-sdk       │ Spring AI / VMware  │ Maven    │ Tier 2 │
│  Rust         │ rust-sdk       │ Community           │ crates   │ Tier 2 │
│  Swift        │ swift-sdk      │ Loopwork            │ SPM      │ Tier 3 │
│  Ruby         │ ruby-sdk       │ Community           │ RubyGems │ Tier 3 │
│  PHP          │ php-sdk        │ PHP Foundation      │ Packagist│ Tier 3 │
│  Kotlin       │ kotlin-sdk     │ JetBrains           │ Maven    │ TBD    │
│  ─────────────┴────────────────┴─────────────────────┴──────────┴────────│
│                                                                           │
│  Note: Each SDK supports both client AND server implementations           │
└──────────────────────────────────────────────────────────────────────────┘
```

### SDK Tier Definitions

> Tiers were introduced via [SEP-1730](https://modelcontextprotocol.io/seps/1730-sdks-tiering-system)
> (published Feb 23, 2026). Conformance tests available since Jan 23, 2026.
>
> | | Tier 1 (Fully Supported) | Tier 2 (Commitment to Full) | Tier 3 (Experimental) |
> |---|---|---|---|
> | **Conformance** | 100% pass rate | 80% pass rate | No minimum |
> | **New features** | Before spec release | Within 6 months | No commitment |
> | **Critical bugs** | Within 7 days | Within 2 weeks | No commitment |
> | **Docs** | Comprehensive + examples | Basic coverage | No minimum |
>
> **Choose wisely:** Tier 1 SDKs (TypeScript, Python, C#, Go) have the most
> examples, fastest updates, and guaranteed support. Tier 3 SDKs are
> experimental with no timeline commitments.
>
> *Ref: [SDK Tiers](https://modelcontextprotocol.io/community/sdk-tiers),
> [SEP-1730](https://modelcontextprotocol.io/seps/1730-sdks-tiering-system)*

---

## TypeScript

**Repo:** `github.com/modelcontextprotocol/typescript-sdk`
**Packages:** `@modelcontextprotocol/sdk` (npm)
**Runtimes:** Node.js, Bun, Deno

### Minimal Server Example

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "hello-world",
  version: "1.0.0",
});

// Register a tool
server.tool("greet", { name: { type: "string" } }, async ({ name }) => ({
  content: [{ type: "text", text: `Hello, ${name}!` }],
}));

// Connect via stdio
const transport = new StdioServerTransport();
await server.connect(transport);
```

### Key Features
- Split packages for server and client
- Built-in support for stdio and Streamable HTTP
- Auth helpers for OAuth 2.1
- Zod schema validation support

---

## Python

**Repo:** `github.com/modelcontextprotocol/python-sdk`
**Package:** `mcp` (PyPI)
**Requires:** Python 3.10+

### Minimal Server Example

```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("hello-world")

@mcp.tool()
def greet(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}!"

@mcp.resource("config://app")
def get_config() -> str:
    """Get the application configuration."""
    return '{"debug": true, "version": "1.0"}'

if __name__ == "__main__":
    mcp.run()
```

### Key Features
- **FastMCP** high-level API (decorator-based, minimal boilerplate)
- Type hints drive input schema generation
- Async support throughout
- Built-in CLI: `mcp dev server.py` for Inspector, `mcp install server.py` for Claude Desktop

---

## Kotlin

**Repo:** `github.com/modelcontextprotocol/kotlin-sdk`
**Package:** `io.modelcontextprotocol:kotlin-sdk` (Maven Central)
**Maintained with:** JetBrains

### Minimal Server Example

```kotlin
import io.modelcontextprotocol.kotlin.sdk.server.McpServer
import io.modelcontextprotocol.kotlin.sdk.server.ServerOptions
import io.modelcontextprotocol.kotlin.sdk.server.StdioServerTransport

fun main() {
    val server = McpServer(
        ServerOptions(
            name = "hello-world",
            version = "1.0.0"
        )
    )

    server.addTool(
        name = "greet",
        description = "Greet someone by name",
        inputSchema = mapOf("name" to mapOf("type" to "string"))
    ) { arguments ->
        val name = arguments["name"] as String
        ToolResult(listOf(TextContent("Hello, $name!")))
    }

    val transport = StdioServerTransport()
    server.connect(transport)
}
```

### Key Features
- **Kotlin Multiplatform:** targets JVM, Native, JS, and Wasm
- Coroutines-based async
- Supports stdio and Streamable HTTP (official MCP transports), plus SSE (legacy) and WebSocket (non-standard custom transport)
- Part of the "Kotlin AI Stack" alongside JetBrains' Koog framework
- Interoperable with Java (runs on JVM)
- **SDK Tier: TBD** — the only official SDK not yet assigned a tier (pre-1.0)

> **Note:** WebSocket is **not** an official MCP transport — the spec defines only stdio
> and Streamable HTTP. The Kotlin SDK includes WebSocket as a custom convenience transport.
> *Ref: [MCP Transports Spec](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)*

### Gradle Dependency

```kotlin
// build.gradle.kts
dependencies {
    implementation("io.modelcontextprotocol:kotlin-sdk:0.11.1")
}
```

---

## Java (Spring AI)

**Repo:** `github.com/modelcontextprotocol/java-sdk`
**Maintained with:** Spring AI team (VMware Tanzu)

### Minimal Server Example (Spring Boot)

```java
@SpringBootApplication
public class McpServerApplication {

    public static void main(String[] args) {
        SpringApplication.run(McpServerApplication.class, args);
    }

    @Bean
    public ToolCallback greetTool() {
        return FunctionToolCallback.builder("greet", (Map<String, Object> args) -> {
                String name = (String) args.get("name");
                return "Hello, " + name + "!";
            })
            .description("Greet someone by name")
            .inputType(Map.class)
            .build();
    }
}
```

### Key Features
- Deep integration with **Spring Boot** and **Spring AI**
- Spring Boot starters for both client and server
- Dependency injection, configuration management
- Auto-configuration via `spring-ai-mcp-server-spring-boot-starter`

### Maven Dependency

```xml
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-mcp-server-spring-boot-starter</artifactId>
</dependency>
```

---

## C# / .NET

**Repo:** `github.com/modelcontextprotocol/csharp-sdk`
**Package:** `ModelContextProtocol` (NuGet)
**Maintained with:** Microsoft

### Minimal Server Example

```csharp
using ModelContextProtocol;
using ModelContextProtocol.Server;

var builder = Host.CreateApplicationBuilder(args);
builder.Services.AddMcpServer()
    .WithStdioTransport()
    .WithTools();

var app = builder.Build();
await app.RunAsync();

[McpTool("greet", "Greet someone by name")]
public static string Greet([McpParameter("name")] string name)
{
    return $"Hello, {name}!";
}
```

### Key Features
- Three packages: `Core`, `ModelContextProtocol`, `AspNetCore`
- Full v1.0 released March 2026 (2025-11-25 spec)
- OAuth authorization, elicitation support
- ASP.NET Core integration for remote servers
- Deep Azure integration (Container Apps for remote hosting)

---

## Go

**Repo:** `github.com/modelcontextprotocol/go-sdk`
**Package:** `github.com/modelcontextprotocol/go-sdk/mcp`
**Maintained with:** Google

### Minimal Server Example

```go
package main

import (
    "context"
    "github.com/modelcontextprotocol/go-sdk/mcp"
    "github.com/modelcontextprotocol/go-sdk/server"
)

func main() {
    s := server.NewServer("hello-world", "1.0.0", nil)

    s.AddTool(mcp.Tool{
        Name:        "greet",
        Description: "Greet someone by name",
        InputSchema: mcp.ToolInputSchema{
            Type: "object",
            Properties: map[string]mcp.Property{
                "name": {Type: "string"},
            },
        },
    }, func(ctx context.Context, args map[string]any) (*mcp.CallToolResult, error) {
        name := args["name"].(string)
        return &mcp.CallToolResult{
            Content: []mcp.Content{{Type: "text", Text: "Hello, " + name + "!"}},
        }, nil
    })

    server.ServeStdio(s)
}
```

### Community Alternative (historical)
- **mark3labs/mcp-go** — Popular community SDK before the official Go SDK (now Tier 1)

---

## Rust

**Repo:** `github.com/modelcontextprotocol/rust-sdk`
**Crate:** `mcp-sdk` (crates.io)

### Community Alternative (historical)
- **rust-mcp-sdk** — Predates the official Rust SDK (now Tier 2). Full 2025-11-25 spec support with procedural macros

---

## Swift

**Repo:** `github.com/modelcontextprotocol/swift-sdk`
**Maintained with:** Loopwork
**Targets:** macOS, iOS

---

## PHP

**Repo:** `github.com/modelcontextprotocol/php-sdk`
**Package:** `mcp/sdk` (Packagist)
**Maintained with:** PHP Foundation + Symfony team

---

## Ruby

**Repo:** `github.com/modelcontextprotocol/ruby-sdk`
**Gem:** `mcp-ruby` (RubyGems)

### Community Alternatives (predate the official Tier 3 Ruby SDK)
- `rubyllm-mcp` — RubyLLM integration
- `maquina-app/rails-mcp-server` — Rails-specific integration

---

## Choosing an SDK

```
┌─────────────────────────────────────────────────────────────────────┐
│  "Which SDK should I use?"                                           │
│                                                                      │
│  TIER 1 (best supported, most examples, fastest bug fixes):          │
│  • TypeScript or Python  → Best for learning, most mature            │
│  • C# SDK                → .NET ecosystem / Azure deployment         │
│  • Go SDK                → Cloud-native microservices                │
│                                                                      │
│  TIER 2 (solid, working toward full support):                        │
│  • Java SDK              → Spring Boot apps                          │
│  • Rust SDK              → Systems programming / high performance    │
│                                                                      │
│  TIER 3 (experimental, no timeline commitments):                     │
│  • Swift SDK             → Apple platforms (macOS/iOS)               │
│  • PHP SDK               → Laravel / Symfony / WordPress             │
│  • Ruby SDK              → Rails applications                        │
│                                                                      │
│  TBD (not yet tiered):                                               │
│  • Kotlin SDK            → Kotlin Multiplatform / Android (pre-1.0)  │
│                                                                      │
│  For learning: Start with TypeScript or Python (Tier 1, most docs)   │
└─────────────────────────────────────────────────────────────────────┘
```

## What's Next?

Continue to [04-mcp-clients.md](04-mcp-clients.md) to see which AI applications support MCP.
