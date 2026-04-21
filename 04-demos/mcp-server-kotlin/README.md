# Demo: MCP Server in Kotlin

A "Todo List" MCP server using the official Kotlin MCP SDK.

## What This Server Does

```
┌──────────────────────────────────────────────────────┐
│  Todo MCP Server (Kotlin)                             │
│                                                       │
│  TOOLS:                                               │
│  • add_todo(title, priority) — Create a todo item     │
│  • complete_todo(id) — Mark a todo as complete         │
│  • list_todos() — List all todos                       │
│                                                       │
│  RESOURCES:                                           │
│  • todo://all — Get all todos as JSON                  │
└──────────────────────────────────────────────────────┘
```

## Prerequisites

- JDK 17+
- Gradle 8+

## Setup

```bash
cd 04-demos/mcp-server-kotlin
./gradlew build
```

## Run

```bash
./gradlew run
```

## Connect to Claude Code

```bash
claude mcp add todos -- java -jar /absolute/path/to/build/libs/mcp-todo-server.jar
```
