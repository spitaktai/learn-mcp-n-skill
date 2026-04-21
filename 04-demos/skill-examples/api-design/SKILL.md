---
name: api-design
description: >
  Guide the design of a REST API endpoint following best practices.
  Produces an OpenAPI spec snippet, implementation scaffold, and
  test cases.
when_to_use: >
  When the user wants to design a new API endpoint, create a REST API,
  or needs help with API structure and conventions.
argument-hint: "[resource-name]"
---

## API Design Guide

### Step 1: Gather Requirements

Ask the user (if not already clear):
1. What resource/entity does this API manage?
2. What operations are needed? (CRUD? Custom actions?)
3. Who are the consumers? (Frontend, mobile, third-party?)
4. Authentication requirements?

### Step 2: Design the Endpoints

Follow REST conventions:

| Operation | Method | Path | Status |
|-----------|--------|------|--------|
| List | GET | /api/v1/{resources} | 200 |
| Create | POST | /api/v1/{resources} | 201 |
| Get one | GET | /api/v1/{resources}/{id} | 200 |
| Update | PUT | /api/v1/{resources}/{id} | 200 |
| Partial update | PATCH | /api/v1/{resources}/{id} | 200 |
| Delete | DELETE | /api/v1/{resources}/{id} | 204 |

### Step 3: Define the Schema

For the resource `$ARGUMENTS` (or ask the user), produce:

1. **Request body** schema (for POST/PUT)
2. **Response body** schema
3. **Query parameters** for list endpoint (pagination, filtering, sorting)
4. **Error responses** (400, 401, 403, 404, 409, 422)

### Step 4: Generate OpenAPI Snippet

Produce a YAML snippet following OpenAPI 3.1 spec format that the user
can paste into their API documentation.

### Step 5: Suggest Implementation

Based on the project's language/framework, provide a scaffold for:
- Route/controller definition
- Request validation
- Database query
- Response serialization

### Step 6: Suggest Test Cases

Provide test cases covering:
- Happy path (CRUD operations work)
- Validation errors (missing required fields, wrong types)
- Authorization (unauthenticated, wrong role)
- Edge cases (empty list, duplicate creation, not found)

### Guidelines

- Use plural nouns for resource names (users, not user)
- Use kebab-case for multi-word paths (line-items, not lineItems)
- Always version the API (/api/v1/)
- Use ISO 8601 for dates
- Use cursor-based pagination for large datasets
- Include rate limiting headers
