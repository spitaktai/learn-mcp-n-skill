/**
 * Demo MCP Server: Notes Manager
 *
 * This server demonstrates all three MCP primitives:
 * - Tools: add_note, search_notes
 * - Resources: notes://list, notes://{id}
 * - Prompts: summarize_notes
 *
 * Run with: node dist/index.js
 * Test with: npx @modelcontextprotocol/inspector node dist/index.js
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// --- In-memory note storage ---

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

const notes: Map<string, Note> = new Map();
let nextId = 1;

// --- Create the MCP server ---

const server = new McpServer({
  name: "notes-server",
  version: "1.0.0",
});

// --- TOOL: add_note ---
// Tools are functions the LLM can call to perform actions.

server.tool(
  "add_note",
  "Create a new note with a title and content",
  {
    title: { type: "string", description: "The note title" },
    content: { type: "string", description: "The note content" },
  },
  async ({ title, content }) => {
    const id = String(nextId++);
    const note: Note = {
      id,
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    notes.set(id, note);

    return {
      content: [
        {
          type: "text",
          text: `Note created with ID: ${id}\nTitle: ${title}`,
        },
      ],
    };
  }
);

// --- TOOL: search_notes ---

server.tool(
  "search_notes",
  "Search notes by keyword in title or content",
  {
    query: { type: "string", description: "Search query" },
  },
  async ({ query }) => {
    const results: Note[] = [];
    const lowerQuery = (query as string).toLowerCase();

    for (const note of notes.values()) {
      if (
        note.title.toLowerCase().includes(lowerQuery) ||
        note.content.toLowerCase().includes(lowerQuery)
      ) {
        results.push(note);
      }
    }

    return {
      content: [
        {
          type: "text",
          text:
            results.length > 0
              ? `Found ${results.length} note(s):\n${results
                  .map((n) => `- [${n.id}] ${n.title}: ${n.content}`)
                  .join("\n")}`
              : "No notes found matching your query.",
        },
      ],
    };
  }
);

// --- RESOURCE: notes://list ---
// Resources are data the server exposes for reading.

server.resource("notes-list", "notes://list", async (uri) => ({
  contents: [
    {
      uri: uri.href,
      mimeType: "application/json",
      text: JSON.stringify(Array.from(notes.values()), null, 2),
    },
  ],
}));

// --- RESOURCE: notes://{id} (template) ---

server.resource(
  "note-by-id",
  "notes://note/{id}",
  async (uri) => {
    const id = uri.pathname.split("/").pop();
    const note = id ? notes.get(id) : undefined;

    if (!note) {
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "text/plain",
            text: `Note not found: ${id}`,
          },
        ],
      };
    }

    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(note, null, 2),
        },
      ],
    };
  }
);

// --- PROMPT: summarize_notes ---
// Prompts are reusable prompt templates.

server.prompt(
  "summarize_notes",
  "Generate a summary of all saved notes",
  async () => {
    const allNotes = Array.from(notes.values());
    const notesList = allNotes
      .map((n) => `## ${n.title}\n${n.content}`)
      .join("\n\n");

    return {
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Please summarize the following notes:\n\n${
              notesList || "(No notes yet)"
            }`,
          },
        },
      ],
    };
  }
);

// --- Start the server ---

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Notes MCP server running on stdio");
}

main().catch(console.error);
