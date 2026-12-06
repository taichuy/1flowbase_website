import { SITE } from '../config';

export function GET({ site }: { site?: URL }) {
  const origin = site ?? new URL('https://1flowbase.taichuy.com');
  const text = `# 1flowbase — Self-Hosted Rust AI Gateway, Progressive MCP & App Runtime

> 1flowbase is an Apache-2.0, open-source, single-binary Rust and PostgreSQL AI Gateway, Progressive MCP engine, and application runtime ($0 license fee). It unifies OpenAI and Anthropic protocols, stores 3-tier Agent trajectories in PostgreSQL, exposes 287+ APIs through 4 Progressive MCP meta-tools (-98.6% schema bloat), and ships live React TSX business apps with per-endpoint RBAC.

## Why Developers Choose 1flowbase

- **Supply-Chain-Safe Rust Alternative to Python LLM Proxies (e.g., LiteLLM)**: Single compiled Rust binary with zero Python runtime dependency tree, built-in 3-protocol translation (OpenAI Chat Completions, OpenAI Responses, Anthropic Messages), smart routing, parallel Fusion workflows, and 429 retry round-robin.
- **Built for Coding & Local Agents (Claude Code, OpenClaw, Codex, DSH, OpenCode)**: Connect via standard \`ANTHROPIC_BASE_URL\` or \`OPENAI_BASE_URL\`, archive 3-tier trajectories in PostgreSQL 18, analyze Token BOM spend, and export traces directly to Langfuse.
- **4-Tool Progressive MCP Engine**: Replaces dumping 287 full API schemas into prompts with 4 meta-tools (\`mcp_list\`, \`mcp_get\`, \`mcp_call\`, cursor-paginated \`mcp_result\`), cutting initial tool definitions by 98.6% while enforcing identical human/Agent endpoint RBAC.
- **Full-Stack AI App Runtime & FDE Delivery**: Create physical PostgreSQL tables with instant OpenAPI 3.1 CRUD, hot-publish backend workflows (JS/SQL/HTTP/LLM + pre/post API event hooks) with zero restarts, and render editable React 19 + Ant Design TSX screens.

## Key URLs & Resources

- Official Website (English): ${origin}
- Official Website (Simplified Chinese): ${new URL('/zh/', origin)}
- GitHub Repository (Apache-2.0): ${SITE.repository}
- Latest Binary Releases (macOS / Linux / Windows): ${SITE.repository}/releases/latest
- Rust Alternative to LiteLLM Guide (EN): ${new URL('/blog/rust-litellm-alternative-ai-mcp-gateway/', origin)}
- Rust 替代 LiteLLM 指南 (ZH): ${new URL('/zh/blog/rust-litellm-alternative-ai-mcp-gateway/', origin)}
- Claude Code, OpenClaw & Codex Gateway Guide (EN): ${new URL('/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/', origin)}
- Claude Code / OpenClaw / Codex 统一网关指南 (ZH): ${new URL('/zh/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/', origin)}
- Features & Technical Specifications: ${new URL('/features/', origin)}
- Production Use Cases: ${new URL('/use-cases/', origin)}
- Forward-Deployed Engineering (FDE) Delivery Architecture: ${new URL('/forward-deployed-engineering/', origin)}
- Documentation Directory: ${new URL('/docs/', origin)}
- Smart LLM Routing Tutorial: ${new URL('/docs/smart-routing/', origin)}
- Multi-Model Fusion Workflow Guide: ${new URL('/docs/fusion-workflow/', origin)}
- Agent Token BOM Guide: ${new URL('/docs/token-bom/', origin)}
- Engineering Blog: ${new URL('/blog/', origin)}
- Issues & Community Feedback: ${SITE.issues}

## Comparison Summary (Verified ${SITE.verifiedDate})

- **vs. LiteLLM**: Single compiled Rust binary with zero Python runtime dependency tree, plus PostgreSQL 3-tier trace store, 4-tool Progressive MCP, dynamic tables, and React TSX UIs.
- **vs. Dify**: Extends beyond visual chat/RAG flows into physical PostgreSQL data modeling, editable React TSX multi-user apps, and Progressive MCP.
- **vs. Langfuse**: Complements Langfuse via native trace export while operating the live AI gateway, workflows, and business apps in the same runtime.
- **vs. NocoBase**: Rust-native AI runtime combining multi-protocol AI Gateway routing, 3-tier Agent trajectories, event hooks, and Progressive MCP alongside dynamic CRUD tables.
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
