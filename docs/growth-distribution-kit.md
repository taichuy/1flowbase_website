# 1flowbase 官网引流 → GitHub Star 外部发布执行包

当前统计口径见[官网文档发布与效果验证](https://github.com/taichuy/1flowbase_docs/blob/main/maintainers/publishing.md)。Umami 的 `github_repo_click` 记录主仓入口点击，`copy_docker_command` 记录复制操作。实际 Star 变化看 GitHub。以下为历史渠道草稿，使用前请按当前文档核对能力、版本和示例，避免沿用旧的性能数据。

---

## 一、1 晚即可铺完的高权重精准目录清单（复制 `ref=selfhost.directory` 的外链效应）

> 提交时 **Website URL 一律填官网 `https://1flowbase.taichuy.com/`**（不要只填 GitHub），**Source Code 填 `https://github.com/taichuy/1flowbase`**，这样可同步提升主域名权重与 Google 收录速度。

### 1. 开源替代 & 自托管目录（最高优先级）
- **AlternativeTo** (`https://alternativeto.net/`)：提交 1flowbase，并主动关联为 **LiteLLM、Dify、OpenRouter、Langfuse、NocoBase** 的开源替代品。
- **OpenAlternative** (`https://openalternative.co/submit`)：定位 *Open-source Rust alternative to LiteLLM & Portkey with built-in Progressive MCP*。
- **selfh.st / awesome-selfhosted** (`https://github.com/awesome-selfhosted/awesome-selfhosted`)：提 PR 提交至 AI / Self-Hosted Tools 分类。
- **Console.dev** (`https://console.dev/submit`)：面向开发者的精选周刊，主打“单体 Rust 二进制 + 4 元工具渐进式 MCP”。

### 2. MCP 生态目录（Google Trends 均分 8，极度精准）
- **Smithery.ai** (`https://smithery.ai/`)
- **Glama.ai MCP Directory** (`https://glama.ai/mcp/servers`)
- **PulseMCP** (`https://www.pulsemcp.com/`)
- **mcp.so** (`https://mcp.so/`)
- **awesome-mcp-servers** (`https://github.com/punkpeye/awesome-mcp-servers`)

### 3. 中文高转化开发者渠道
- **Linux.do（L 站）**：继续发挥优势，但以后发帖务必把完整配置/对比落地到官网并加 `?utm_source=linuxdo&utm_medium=post`。
- **V2EX（分享创造）**：附带 `?utm_source=v2ex&utm_medium=post`。
- **阮一峰《科技爱好者周刊》投稿** (`https://github.com/ruanyf/weekly/issues`)：主打「单体 Rust 开源 AI 网关 + 4 元工具渐进式 MCP」。
- **HelloGitHub** (`https://hellogithub.com/`)：开源项目推荐投稿。
- **掘金 / 知乎**：直接把官网两篇新中文博客同步发全文，文末附官网原文链接与 GitHub 仓库。

---

## 二、可直接复制的发布帖模板（已内嵌 UTM 参数）

### 模板 A：Show HN / Reddit (`r/selfhosted`, `r/LocalLLaMA`, `r/ClaudeAI`) — Rust Alternative to LiteLLM

**Title:**
`Show HN: 1flowbase – Single-binary Rust + PostgreSQL AI Gateway with 4-tool Progressive MCP (Apache-2.0)`

**Body:**
```text
Hi everyone,

After running into fragmented keys, opaque Claude Code / Codex / OpenClaw token spend, and MCP tool-schema bloat across our own workflows, we built 1flowbase — an Apache-2.0, single-binary Rust + PostgreSQL AI gateway and application runtime.

What makes it different from standard Python LLM proxies:
- Single compiled Rust binary (no sprawling Python runtime dependency tree; runs via 1-line Docker or native Linux/macOS/Windows binaries)
- Translates natively across Anthropic Messages, OpenAI Responses, and OpenAI Chat Completions with Smart Routing, parallel Fusion verification, and 429 retry round-robin
- Persists 3-tier execution traces (digests, full message streams, and Input/Model/Tool latency Gantt bars) in PostgreSQL 18, with CLI log collectors and Langfuse export
- 4-tool Progressive MCP (mcp_list, mcp_get, mcp_call, paginated mcp_result) that exposes 287+ system/business APIs without stuffing schemas into every prompt (-98.6% initial definitions)
- Dynamic PostgreSQL tables with instant OpenAPI 3.1 CRUD, hot-published workflows, and React TSX pages behind shared per-endpoint RBAC

Full architecture comparison (including honest boundaries where LiteLLM is still a better fit):
https://1flowbase.taichuy.com/blog/rust-litellm-alternative-ai-mcp-gateway/?utm_source=hn&utm_medium=post&utm_campaign=rust_gateway

Live site & docs: https://1flowbase.taichuy.com/?utm_source=hn&utm_medium=post&utm_campaign=rust_gateway
GitHub (Apache-2.0): https://github.com/taichuy/1flowbase

Would love technical feedback on the progressive MCP design and PostgreSQL trace schema!
```
*(发 Reddit 时将 `utm_source=hn` 改为 `utm_source=reddit_selfhosted` / `reddit_localllama` / `reddit_claudeai`)*

---

### 模板 B：L 站 / V2EX / 掘金 — Claude Code + OpenClaw + Codex 统一网关

**标题：**
`开源自托管：用一套单体 Rust 网关管齐 Claude Code、OpenClaw 和 Codex（三级日志 + Token 账单 + 4 元工具不爆上下文 MCP）`

**正文：**
```text
最近同时在用 Claude Code、Codex 和 OpenClaw，每次切模型、遇到 429 限流中断、或者挂几个 MCP 导致每轮上下文暴涨都很头疼。

我们用 Rust + PostgreSQL 18 做了个开源项目 1flowbase（Apache-2.0，零 Python 依赖，支持 Docker 一键跑也提供各平台单二进制包）：

1. 三协议自动互转：Anthropic Messages / OpenAI Responses / OpenAI Chat Completions 统一入口，支持多账号 429 重试轮询；还能把多模型工作流封装成一个虚拟模型（比如让 GLM / DeepSeek 在 Claude Code 里看图）。
2. 全量三级轨迹落库：经过网关的对话自动写入 PostgreSQL，外加无侵入采集 CLI 同步本地历史会话，直接看输入/模型/工具三段耗时甘特图、拆解 Token 账单，也支持一键导出 Langfuse。
3. 4 元工具渐进式 MCP：只暴露 mcp_list / mcp_get / mcp_call / mcp_result 四个元工具，相比 287 个接口全量注入减少 98.6% 初始工具定义，大结果自动游标分页，同时严格复用接口级 RBAC。
4. 网关之上还能长应用：建物理表自动出 CRUD API，不重启热发布工作流，还能写原生 React TSX 看板页。

完整配置步骤、架构对比与排坑清单整理在了官网文档：
- Claude Code / OpenClaw / Codex 统一接入指南：https://1flowbase.taichuy.com/zh/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/?utm_source=linuxdo&utm_medium=post&utm_campaign=agent_gateway
- 与 LiteLLM / Dify / Langfuse 客观对比：https://1flowbase.taichuy.com/zh/blog/rust-litellm-alternative-ai-mcp-gateway/?utm_source=linuxdo&utm_medium=post&utm_campaign=litellm_alt
- 开源仓库（觉得有用欢迎点个 Star）：https://github.com/taichuy/1flowbase
```
*(发 V2EX / 掘金 时将 `utm_source=linuxdo` 改为 `utm_source=v2ex` / `utm_source=juejin`)*

---

## 三、Google Search Console & Cloudflare 必做 2 项手动操作

1. **停用/重定向旧 `workers.dev` 子域**：在 Cloudflare Dashboard → Workers & Pages → `1flowbase-website` → Settings → Domains & Routes 中关闭 `workers.dev` Route（仅保留自定义域名 `1flowbase.taichuy.com`），避免 Google 继续抓取并分流权重到 `workers.dev`。
2. **用 DNS TXT 验证 Google Search Console**：由于静态资源开启了 `auto-trailing-slash`，`.html` 验证文件会 307 跳转，建议在 GSC 使用 `taichuy.com` 域属性（DNS TXT 验证），然后对 `https://1flowbase.taichuy.com/sitemap.xml` 重新提交，并手动请求索引首页及两篇新博客 URL。
