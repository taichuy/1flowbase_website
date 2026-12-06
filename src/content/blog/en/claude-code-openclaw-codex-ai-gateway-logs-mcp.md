---
title: "One Gateway for Claude Code, OpenClaw & Codex: Logs & MCP"
description: "Stop scattering API keys across Claude Code, OpenClaw, and Codex. Route all three through one self-hosted Rust gateway with 3-tier PostgreSQL logs, Token BOM spend tracking, and 4-tool Progressive MCP."
publishedAt: 2026-12-06
lang: en
slug: claude-code-openclaw-codex-ai-gateway-logs-mcp
topic: observability
tags:
  - Claude Code
  - OpenClaw
  - Codex
  - Progressive MCP
  - Token Cost
---

Developers rarely run just one AI agent anymore. On a typical day you might use **Claude Code** for multi-file refactors, **Codex** for targeted coding tasks, and **OpenClaw** or messaging workflows for always-on local automation—each pointed at different providers (Anthropic, OpenAI, DeepSeek, GLM, Gemini, or local Ollama).

Without a shared local or team gateway, four problems pile up fast:

1. **Fragmented keys & brittle 429 failures**: One rate-limited provider key interrupts a long agent loop mid-task.
2. **Zero visibility into real Token BOM**: Prompt cache misses, repeated tool retries, and bloated tool outputs silently multiply spend—yet logs are scattered across ephemeral CLI history files.
3. **Text-only models stuck without vision or multi-model verification**: Switching Claude Code to a fast text model like DeepSeek or GLM breaks image inspection unless you stitch a multimodal workflow behind the endpoint.
4. **MCP context bloat**: Connecting multiple MCP servers dumps dozens or hundreds of tool schemas into every single turn, burning context before the agent even reads your code.

**1flowbase** solves all four from one Apache-2.0 **Rust + PostgreSQL 18** instance you own.

## Step 1: Launch One Shared Rust Gateway

Start 1flowbase locally or on your team server with one command (Docker Compose bundles PostgreSQL 18 automatically):

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/shell/docker-deploy.sh | sh
```

```powershell
# Windows PowerShell
irm https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/powershell/docker-deploy.ps1 | iex
```

Inside the console, add your upstream provider keys once and pool multiple accounts or backup providers under a **Main Instance Aggregation View** with **Retry Round-Robin** so `429` rate limits fail over automatically instead of crashing your agent session.

## Step 2: Point Claude Code, OpenClaw & Codex at One Endpoint

Because 1flowbase translates natively between **Anthropic Messages**, **OpenAI Responses**, and **OpenAI Chat Completions**, your existing clients need zero code patches:

```bash
# Claude Code (Anthropic Messages protocol)
export ANTHROPIC_BASE_URL="http://localhost:<port>/v1"
export ANTHROPIC_AUTH_TOKEN="<1flowbase-workspace-key>"

# Codex / OpenClaw / OpenAI-compatible SDKs (Responses or Chat Completions)
export OPENAI_BASE_URL="http://localhost:<port>/v1"
export OPENAI_API_KEY="<1flowbase-workspace-key>"
```

Behind that single model ID, you can attach:

- **Direct routing with 429 retry pools** for fast everyday coding
- **Smart Routing workflows** that hand visual or research sub-tasks off to specialist models (for example, giving text-only GLM or DeepSeek models vision inside Claude Code)
- **Fusion parallel review workflows** that fan high-stakes diffs out to multiple models and synthesize one verified answer

## Step 3: Inspect 3-Tier Traces & Token BOM in PostgreSQL

Every request routed through 1flowbase is written automatically to PostgreSQL across three tiers:

- **Tier 1 (Digest)**: session cost, token breakdown, latency, and status
- **Tier 2 (Message stream)**: full system prompts, reasoning traces, assistant replies, and tool call sequences
- **Tier 3 (Execution trace)**: raw node payloads plus **Input / Model / Tool latency Gantt bars**

Already have local sessions from machines that did not route through the gateway? Use the built-in **Agent-Logs Collector CLI** packages (available for Claude Code, Codex, DeepSeek Harness, and OpenCode) to sync historical trajectories into the same PostgreSQL database without changing your local proxy settings. From there you can audit your **Token Bill of Materials (Token BOM)**, schedule automated daily engineering reports, or export selected runs straight to **Langfuse** for evaluation.

## Step 4: Connect 4-Tool Progressive MCP Without Blowing Up Context

When you want Claude Code, OpenClaw, or Codex to query your stored chat logs, manage PostgreSQL business tables, trigger workflows, or edit React TSX operational pages, do not inject 287 raw tool definitions into the system prompt.

1flowbase exposes its entire OpenAPI surface through **four Progressive MCP meta-tools**:

1. `mcp_list({ path: "/" })` — inspect grouped directories (`/ai_chat_logs`, `/build_api`, `/frontstage_ui`, `/settings`)
2. `mcp_get({ tool_id: "..." })` — fetch the exact parameter schema only for the chosen endpoint
3. `mcp_call({ tool_id: "...", arguments: { ... } })` — run the action strictly inside your operator's per-endpoint RBAC bounds
4. `mcp_result({ call_id: "...", page: 1, page_size: 20 })` — read large log or query payloads via cursor pagination

That cuts upfront tool definitions from **287 schemas down to 4 meta-tools (-98.6%)**, preserving prompt cache stability and cutting wasted input tokens on every agentic loop turn.

## Next Steps

- Inspect the full workflow tutorials: [Smart LLM Routing](/docs/smart-routing/), [Agent Token BOM](/docs/token-bom/), and [Add Vision to Text Models in Claude Code](/docs/glm-vision/).
- Explore the source code, download native binaries, or follow releases on [GitHub (`taichuy/1flowbase`)](https://github.com/taichuy/1flowbase).
