/**
 * Demo MCP Server: Todo List (Kotlin)
 *
 * Demonstrates building an MCP server in Kotlin using the official SDK.
 * Exposes tools for managing a simple todo list.
 *
 * Run with: ./gradlew run
 */
package com.example.mcp

import io.modelcontextprotocol.kotlin.sdk.server.McpServer
import io.modelcontextprotocol.kotlin.sdk.server.ServerOptions
import io.modelcontextprotocol.kotlin.sdk.server.StdioServerTransport
import io.modelcontextprotocol.kotlin.sdk.TextContent
import io.modelcontextprotocol.kotlin.sdk.ToolResult
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.encodeToString

@Serializable
data class Todo(
    val id: Int,
    val title: String,
    val priority: String = "medium",
    val completed: Boolean = false,
    val createdAt: String = java.time.Instant.now().toString()
)

// In-memory storage
val todos = mutableListOf<Todo>()
var nextId = 1

fun main() {
    val server = McpServer(
        ServerOptions(
            name = "todo-server",
            version = "1.0.0"
        )
    )

    // TOOL: add_todo
    server.addTool(
        name = "add_todo",
        description = "Create a new todo item",
        inputSchema = mapOf(
            "type" to "object",
            "properties" to mapOf(
                "title" to mapOf(
                    "type" to "string",
                    "description" to "The todo item title"
                ),
                "priority" to mapOf(
                    "type" to "string",
                    "enum" to listOf("low", "medium", "high"),
                    "description" to "Priority level"
                )
            ),
            "required" to listOf("title")
        )
    ) { arguments ->
        val title = arguments["title"] as String
        val priority = (arguments["priority"] as? String) ?: "medium"

        val todo = Todo(
            id = nextId++,
            title = title,
            priority = priority
        )
        todos.add(todo)

        ToolResult(listOf(TextContent("Created todo #${todo.id}: $title (priority: $priority)")))
    }

    // TOOL: complete_todo
    server.addTool(
        name = "complete_todo",
        description = "Mark a todo item as completed",
        inputSchema = mapOf(
            "type" to "object",
            "properties" to mapOf(
                "id" to mapOf(
                    "type" to "integer",
                    "description" to "The todo item ID"
                )
            ),
            "required" to listOf("id")
        )
    ) { arguments ->
        val id = (arguments["id"] as Number).toInt()
        val index = todos.indexOfFirst { it.id == id }

        if (index >= 0) {
            todos[index] = todos[index].copy(completed = true)
            ToolResult(listOf(TextContent("Todo #$id marked as completed")))
        } else {
            ToolResult(listOf(TextContent("Todo #$id not found")))
        }
    }

    // TOOL: list_todos
    server.addTool(
        name = "list_todos",
        description = "List all todo items",
        inputSchema = mapOf("type" to "object", "properties" to emptyMap<String, Any>())
    ) { _ ->
        if (todos.isEmpty()) {
            ToolResult(listOf(TextContent("No todos yet. Use add_todo to create one.")))
        } else {
            val list = todos.joinToString("\n") { todo ->
                val status = if (todo.completed) "[x]" else "[ ]"
                val priorityIcon = when (todo.priority) {
                    "high" -> "!!!"
                    "medium" -> "!!"
                    else -> "!"
                }
                "$status #${todo.id} $priorityIcon ${todo.title}"
            }
            ToolResult(listOf(TextContent("Todos:\n$list")))
        }
    }

    // Connect via stdio
    val transport = StdioServerTransport()
    server.connect(transport)

    System.err.println("Todo MCP server running on stdio")

    // Keep the server running
    Thread.currentThread().join()
}
