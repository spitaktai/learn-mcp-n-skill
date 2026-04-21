# MCP SDKs by Language

## Official SDK Map

All official SDKs live under `github.com/modelcontextprotocol/`:

```
┌────────────────────────────────────────────────────────────────────┐
│                      OFFICIAL MCP SDKs                              │
│                                                                     │
│  Language     │ Repo              │ Co-maintained with   │ Package  │
│  ─────────────┼───────────────────┼──────────────────────┼──────────│
│  TypeScript   │ typescript-sdk    │ Anthropic            │ npm      │
│  Python       │ python-sdk       │ Anthropic            │ PyPI     │
│  Kotlin       │ kotlin-sdk       │ JetBrains            │ Maven    │
│  Java         │ java-sdk         │ Spring AI / VMware   │ Maven    │
│  C# / .NET    │ csharp-sdk       │ Microsoft            │ NuGet    │
│  Go           │ go-sdk           │ Google               │ go mod   │
│  Rust         │ rust-sdk         │ Community            │ crates   │
│  Swift        │ swift-sdk        │ Loopwork             │ SPM      │
│  PHP          │ php-sdk          │ PHP Foundation        │ Packagist│
│  Ruby         │ ruby-sdk         │ Community            │ RubyGems │
│  ─────────────┴───────────────────┴──────────────────────┴──────────│
│                                                                     │
│  Note: Each SDK supports both client AND server implementations     │
└────────────────────────────────────────────────────────────────────┘
```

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
- Supports stdio, SSE, and WebSocket transports
- Part of the "Kotlin AI Stack" alongside JetBrains' Koog framework
- Interoperable with Java (runs on JVM)

### Gradle Dependency

```kotlin
// build.gradle.kts
dependencies {
    implementation("io.modelcontextprotocol:kotlin-sdk:0.4.0")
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
- Deep integration with **Spring Boot 4** and **Spring AI 2.0**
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

### Community Alternative
- **mark3labs/mcp-go** — Popular community SDK before the official one

---

## Rust

**Repo:** `github.com/modelcontextprotocol/rust-sdk`
**Crate:** `mcp-sdk` (crates.io)

### Community Alternative
- **rust-mcp-sdk** — Full 2025-11-25 spec support with procedural macros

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

### Community Alternatives
- `rubyllm-mcp` — RubyLLM integration
- `maquina-app/rails-mcp-server` — Rails integration

---

## Choosing an SDK

```
┌─────────────────────────────────────────────────────────────────────┐
│  "Which SDK should I use?"                                           │
│                                                                      │
│  Want the most mature, most examples?       → TypeScript or Python   │
│  Building a Spring Boot app?                → Java SDK               │
│  Kotlin Multiplatform or Android?           → Kotlin SDK             │
│  .NET ecosystem / Azure deployment?         → C# SDK                 │
│  Cloud-native Go microservice?              → Go SDK                 │
│  Systems programming / high performance?    → Rust SDK               │
│  Apple platforms (macOS/iOS)?               → Swift SDK              │
│  Laravel / Symfony / WordPress?             → PHP SDK                │
│  Rails application?                         → Ruby SDK               │
│                                                                      │
│  For learning: Start with TypeScript or Python (most docs/examples)  │
└─────────────────────────────────────────────────────────────────────┘
```

## What's Next?

Continue to [04-mcp-clients.md](04-mcp-clients.md) to see which AI applications support MCP.
