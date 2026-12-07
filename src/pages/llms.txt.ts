import { SITE } from '../config';

export function GET({ site }: { site?: URL }) {
  const origin = site ?? new URL('https://1flowbase.taichuy.com');
  const text = `# 1flowbase — Self-Hosted Rust AI Privacy Gateway, Cross-Agent Memory & App Runtime

> 1flowbase is an Apache-2.0 Community Edition, pure single-binary Rust and PostgreSQL AI & privacy-masking gateway, cross-agent organizational context store, and native low-code app runtime. Zero Python/PyPI runtime dependencies, native Windows/macOS/Linux binaries + Docker, reversible streaming PII masking, 6+ coding-agent log collectors, 4-tool Progressive MCP (-98.6% schema bloat), and 1-click portable template export/restore.

## Core Differentiation

- **Turnkey Form Gateway + Workflow-as-Agent-API**: Built-in form templates let regular users configure multi-protocol routing (OpenAI Chat, OpenAI Responses, Anthropic Messages) and 429 retry pools in seconds—while persisting 100% of conversations in PostgreSQL and allowing power users to publish visual multi-model workflows as drop-in virtual models.
- **In-Process Rust Streaming Reversible Privacy Masking (\`/settings/privacy-masking\`)**: 12 built-in PII/secret families plus bounded custom regex, covering messages and MCP/tool schemas outbound, chunk-boundary-safe LIFO SSE stream restoration inbound, fail-closed strict mode, and zero-plaintext audit logs (\`privacy_masking_logs\`).
- **6+ Zero-Proxy Coding Agent Collectors & Structured Relational Organizational Context**: Native hook collectors for Claude Code, Codex, Google Antigravity, WorkBuddy, DeepSeek Harness (DSH), and OpenCode (Pi planned) storing context in structured PostgreSQL tables instead of scattered Markdown files—built for stronger agent exploration, ACID updates, and per-endpoint RBAC.
- **Prebuilt Cross-Platform Rust Runtime + 1-Click Docker + IM & Event CLI**: Precompiled native binaries on Windows, macOS, and Linux plus a 1-command Docker setup (eliminating slow Node/Python build toolchains and dependency trees), dynamic PostgreSQL tables, hot-edited React 19 TSX blocks, WeChat live slash commands (Feishu/Telegram/Discord/DingTalk on roadmap), Event Center CLI output, notifications, calendar, credits, and 1-click ZIP template restore.
- **Clear Apache-2.0 Community & Commercial Boundary**: Community Edition is Apache-2.0 licensed and allows commercial use (keep 1flowbase logo & official links outside configurable system settings). Full multi-tenancy and commercial plugins are planned separately for the future.

## Turnkey Solution Templates

- Templates Hub (EN): ${new URL('/templates/', origin)}
- Templates Hub (ZH): ${new URL('/zh/templates/', origin)}
- Form-Based Multi-Model AI Gateway (EN / ZH): ${new URL('/templates/ai-gateway-form-router/', origin)} | ${new URL('/zh/templates/ai-gateway-form-router/', origin)}
- Enterprise Streaming Privacy Masking Gateway (EN / ZH): ${new URL('/templates/enterprise-ai-privacy-gateway/', origin)} | ${new URL('/zh/templates/enterprise-ai-privacy-gateway/', origin)}
- Cross-Agent Memory & Structured Postgres Wiki (EN / ZH): ${new URL('/templates/cross-agent-memory-wiki/', origin)} | ${new URL('/zh/templates/cross-agent-memory-wiki/', origin)}
- WeChat IM Assistant & Event CLI Automation (EN / ZH): ${new URL('/templates/wechat-ai-assistant-event-cli/', origin)} | ${new URL('/zh/templates/wechat-ai-assistant-event-cli/', origin)}

## Architecture Comparisons (Verified ${SITE.verifiedDate})

- Global Comparisons Hub (EN): ${new URL('/alternatives/', origin)}
  - vs. LiteLLM (Zero-PyPI Rust & PII Masking): ${new URL('/alternatives/litellm-security-alternative/', origin)}
  - vs. Bifrost & Portkey (Beyond Proxying): ${new URL('/alternatives/bifrost-portkey/', origin)}
  - vs. claude-mem & Mem0 (Relational Postgres Context): ${new URL('/alternatives/claude-mem-mem0/', origin)}
  - vs. NocoBase & Retool (Prebuilt Rust & 1-Click Docker): ${new URL('/alternatives/nocobase-retool/', origin)}
- China Ecosystem Comparisons Hub (ZH): ${new URL('/zh/alternatives/', origin)}
  - vs. New API / Sub2API / Magpie: ${new URL('/zh/alternatives/new-api-sub2api-magpie/', origin)}
  - vs. NocoBase (Prebuilt Rust & Zero-Build Docker): ${new URL('/zh/alternatives/nocobase/', origin)}
  - vs. Dify: ${new URL('/zh/alternatives/dify/', origin)}
  - vs. claude-mem & Mem0: ${new URL('/zh/alternatives/claude-mem-mem0/', origin)}

## Key Links

- Official Website (EN / ZH): ${origin} | ${new URL('/zh/', origin)}
- GitHub Repository (Apache-2.0): ${SITE.repository}
- Latest Native Binaries (Windows / macOS / Linux): ${SITE.repository}/releases/latest
- Open-Source & Community License: ${new URL('/license/', origin)} | ${new URL('/zh/license/', origin)}
- Documentation & Blog: ${new URL('/docs/', origin)} | ${new URL('/blog/', origin)}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
