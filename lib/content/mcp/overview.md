# Flint MCP Guide

Build production Model Context Protocol (MCP) servers in pure Dart and expose your Flint Dart APIs, ORM models, and domain actions to **ChatGPT Connectors**, **Claude Connectors**, **Cursor**, and **Antigravity**.

- [pub.dev (`flint_mcp`)](https://pub.dev/packages/flint_mcp)
- [GitHub (`flint-dart/flint_mcp`)](https://github.com/flint-dart/flint_mcp)
- [Flint Dart Fullstack](/fullstack)

## On This Page

- [Overview](#overview)
- [Quick Start](#quickstart)
- [OAuth 2.1 & API Keys](#oauth)
- [Tools, Resources & OpenAPI](#tools)
- [Stdio & Local Agents](#stdio)

## Overview

`flint_mcp` (`v0.3.0`) brings first-class **MCP `2025-06-18`**, **OAuth 2.1 + PKCE**, and **OpenAPI 3.1 Custom GPT Actions** directly to any Flint Dart application:

- **Zero extra runtime or proxy**: Runs natively inside your existing Flint Dart server alongside REST and WebSocket routes.
- **Role-based scopes (`requiredScopes`)**: Enforce per-tool authorization (`eulogia:read`, `tasks:write`, `mail:send`, etc.) per signed-in user or API key.
- **Strict JSON Schema validation**: Define inputs cleanly with `McpSchema.object`, enums, integer bounds, and `cleanEmptyOptionalStrings: true`.
- **Auditing & hooks (`onToolCall`)**: Log every tool invocation, caller identity, latency, and error status centrally.

## Quick Start

Add `flint_mcp` to your `pubspec.yaml`:

```bash
dart pub add flint_mcp
```

Create your `McpServer`, register typed tools and resources, and mount it onto `Flint`:

```dart
import 'package:flint_dart/flint_dart.dart';
import 'package:flint_mcp/flint_mcp.dart';

void main() async {
  final app = Flint();

  final mcp = McpServer(
    name: 'my-flint-app',
    version: '1.0.0',
    cleanEmptyOptionalStrings: true,
    authenticator: McpAuth.apiKey(verifyApiKeyOrJwt),
    instructionsBuilder: (ctx) =>
        'Connected as ${ctx.principal?.name ?? 'User'}.',
  );

  mcp.tool(
    name: 'list_projects',
    description: 'List active projects from PostgreSQL.',
    readOnly: true,
    requiredScopes: const ['projects:read'],
    inputSchema: McpSchema.object({
      'status': McpSchema.string(enumValues: const ['planned', 'active', 'completed']),
    }),
    handler: (ctx, args) async {
      final rows = await Project().all();
      return McpToolResult.json({'count': rows.length, 'projects': rows});
    },
  );

  app.mountMcp(
    mcp,
    oauth: McpOAuthConfig(
      publicUrl: 'https://your-app.com',
      scopesSupported: const ['projects:read', 'tasks:write'],
    ),
  );

  await app.listen(port: 3000);
}
```

## OAuth 2.1 & API Keys

`app.mountMcp(...)` automatically wires all discovery and auth endpoints required by remote AI clients:

- `GET /.well-known/oauth-protected-resource` — Advertises resource URL and supported scopes
- `GET /.well-known/oauth-authorization-server` — Advertises PKCE (`S256`), `/oauth/authorize`, `/oauth/token`, and dynamic `/oauth/register`
- **SHA-256 API Keys (`McpApiKey.generate` / `McpApiKey.hash`)** — Issue user-scoped keys (`eul_live_...`) or authenticate via Bearer header, `x-api-key`, or path token `/mcp/:token`

## Tools, Resources & OpenAPI

Alongside `POST /mcp` (Streamable HTTP JSON-RPC 2.0), `flint_mcp` also exposes:

- **Static & Template Resources** (`mcp.resource(...)` & `mcp.resourceTemplate(...)`) so AI clients can browse live queues, feeds, or detail records by URI.
- **ChatGPT Custom GPT OpenAPI 3.1** (`GET /mcp/openapi.json` and `POST /mcp/actions/:toolName`), automatically generated from your `McpServer` tool definitions.

## Stdio & Local Agents

Run the exact same `McpServer` over stdin/stdout for local CLI or desktop clients (Claude Desktop, Cursor, Antigravity):

```dart
Future<void> main() async {
  final mcp = createMyMcpServer();
  await mcp.serveStdio(
    token: Platform.environment['MY_APP_MCP_KEY'],
  );
}
```
