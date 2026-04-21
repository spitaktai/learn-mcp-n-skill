# Exercise 1: Build Your First MCP Server

**Time:** 30 minutes
**Level:** Beginner
**Language:** Choose TypeScript or Python

## Goal

Build a "Bookmark Manager" MCP server that:
- Saves bookmarks (URL + title + tags)
- Searches bookmarks by tag or keyword
- Lists all bookmarks as a resource

## Steps

### Step 1: Set Up the Project (5 min)

**TypeScript:**
```bash
mkdir my-bookmarks-server && cd my-bookmarks-server
npm init -y
npm install @modelcontextprotocol/sdk
npm install -D typescript @types/node
npx tsc --init
```

**Python:**
```bash
mkdir my-bookmarks-server && cd my-bookmarks-server
pip install mcp
touch server.py
```

### Step 2: Implement the Server (15 min)

Create these tools and resources:

| Component | Type | Purpose |
|-----------|------|---------|
| `add_bookmark` | Tool | Save a new bookmark (url, title, tags[]) |
| `search_bookmarks` | Tool | Search by tag or keyword |
| `delete_bookmark` | Tool | Remove a bookmark by URL |
| `bookmarks://all` | Resource | List all bookmarks as JSON |

**Hints:**
- Store bookmarks in an in-memory array/map
- For search, check both title and tags
- Return results as formatted text

### Step 3: Test with MCP Inspector (5 min)

```bash
# TypeScript
npx @modelcontextprotocol/inspector node dist/index.js

# Python
mcp dev server.py
```

Open the Inspector UI and verify:
- [ ] `tools/list` shows your 3 tools
- [ ] `add_bookmark` creates a bookmark successfully
- [ ] `search_bookmarks` finds bookmarks by keyword
- [ ] `resources/read` returns all bookmarks

### Step 4: Connect to an AI Client (5 min)

**Claude Code:**
```bash
claude mcp add bookmarks -- node /path/to/dist/index.js
# or
claude mcp add bookmarks -- python /path/to/server.py
```

Then try asking:
- "Save a bookmark for https://modelcontextprotocol.io with tag 'mcp'"
- "What bookmarks do I have about MCP?"
- "Show me all my bookmarks"

## Success Criteria

- [ ] Server starts without errors
- [ ] All 3 tools appear in Inspector
- [ ] Resource returns valid JSON
- [ ] An AI client can use your tools

## Bonus Challenges

1. Add a `bookmarks://{tag}` resource that returns bookmarks filtered by tag
2. Add a `suggest_tags` prompt that suggests tags for a given URL
3. Persist bookmarks to a JSON file (survive server restart)

## Solution

If you get stuck, refer to the TypeScript and Python demos in `04-demos/`.
