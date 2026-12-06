---
title: "一套开源网关管齐 Claude Code、OpenClaw 与 Codex：三级轨迹、Token 账单与渐进式 MCP 实战"
description: "告别散落在多端 Agent 里的密钥与黑盒账单。用单体 Rust + PostgreSQL 的 1flowbase 统一接入 Claude Code、OpenClaw 与 Codex，自动留存三级轨迹、拆解 Token 成本并用 4 元工具渐进式 MCP 削减 98.6% 工具上下文。"
publishedAt: 2026-12-06
lang: zh
slug: claude-code-openclaw-codex-ai-gateway-logs-mcp
topic: observability
tags:
  - Claude Code
  - OpenClaw
  - Codex
  - 渐进式 MCP
  - Token 成本
---

现在很多重度开发者每天同时开着不止一个 Agent：用 **Claude Code** 做多文件重构，用 **Codex** 跑定向研发任务，再配一个 **OpenClaw** 或消息指令做 7×24 小时本地自动化，背后同时接了 Anthropic、OpenAI、DeepSeek、GLM、Gemini 甚至本地 Ollama。

如果每个客户端各自直连上游模型，很快就会踩中 4 个高频坑：

1. **密钥四处散落，遇到 429 直接中断**：一个账号触发限流，跑了 15 分钟的长循环任务瞬间报错报废。
2. **Token 账单完全黑盒**：Prompt Cache 失效、工具循环反复重试、单条命令输出过长悄悄吃掉大半预算，但日志散落在各台机器的本地文件里，根本没法复盘。
3. **高性价比纯文本模型看不了图**：想在 Claude Code 里用 DeepSeek 或 GLM 省钱，一遇到 UI 截图排查就卡壳。
4. **MCP 工具一多就撑爆上下文**：每多挂几个 MCP Server，每次对话轮次都要重复塞进几十上百个工具定义，既烧钱又容易选错工具。

**1flowbase**（Apache-2.0 开源，单体 Rust + PostgreSQL 18）把这 4 件事收进了同一套自托管底座里。

## 第一步：一行命令拉起私有 Rust 网关

在开发机或团队服务器上运行官方一键脚本（内置 PostgreSQL 18）：

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/shell/docker-deploy.sh | sh
```

```powershell
# Windows PowerShell
irm https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/powershell/docker-deploy.ps1 | iex
```

进入控制台后，把各家上游模型密钥集中托管，并可在「主实例 · 聚合视图」里为同一个模型挂多个来源分组，开启**重试轮询（Retry Round-Robin）**：一旦某个上游返回 `429`，自动顺延切换到下一组，不再打断 Agent 任务。

## 第二步：把 Claude Code、OpenClaw、Codex 指向同一端点

1flowbase 原生互转 **Anthropic Messages**、**OpenAI Responses** 与 **OpenAI Chat Completions** 三大协议，客户端无需改代码，只换环境变量即可接入：

```bash
# Claude Code（Anthropic Messages 协议）
export ANTHROPIC_BASE_URL="http://localhost:<端口>/v1"
export ANTHROPIC_AUTH_TOKEN="<1flowbase 工作区密钥>"

# Codex / OpenClaw / OpenAI 兼容客户端
export OPENAI_BASE_URL="http://localhost:<端口>/v1"
export OPENAI_API_KEY="<1flowbase 工作区密钥>"
```

在同一个虚拟模型名背后，你可以随时无感切换底层策略：

- 日常编码走**直连 + 429 自动顺延重试**；
- 需要省钱又看图时，挂上**智能路由工作流**，让纯文本推理模型遇到图片自动调用视觉分支工具；
- 核心代码评审或标书核验时，切到 **Fusion 并行评审工作流**，多模型交叉核验后汇总返回。

## 第三步：在 PostgreSQL 里看清三级轨迹与 Token BOM

经过网关的每次调用都会按三级明细自动落库：

- **一级（摘要）**：模型、输入/输出/缓存 Token、耗时、费用与状态
- **二级（完整消息流）**：系统提示词、推理过程、助手输出与全部工具回调
- **三级（底层执行轨迹）**：原始载荷与**输入 / 模型 / 工具三段耗时甘特条**

如果你之前已经在本地跑了大量没有经过网关的会话，也可以直接使用内置的 **采集 CLI（Agent-Logs）**（支持 Claude Code、Codex、DeepSeek Harness、OpenCode），无需改动本机代理就能把历史对话无侵入归档进同一张 PostgreSQL 表里——既能做 **Token BOM 成本拆解** 和定时每日研发日报，也能一键导出到 **Langfuse** 做系统评测。

## 第四步：用 4 元工具渐进式 MCP 接管系统，不再爆上下文

当你想让 Claude Code、OpenClaw 或 Codex 自己去查历史日志、建业务物理表、发工作流甚至改 React TSX 界面时，传统 MCP 会把 287 个系统接口 Schema 一次性塞进系统提示词。

1flowbase 用 **4 个渐进式元工具** 取代全量注入：

1. `mcp_list({ path: "/" })`：像浏览目录一样查看能力分组（`/ai_chat_logs`、`/build_api`、`/frontstage_ui`、`/settings`）
2. `mcp_get({ tool_id: "..." })`：只拉取当前要用的那 1 个接口参数定义
3. `mcp_call({ tool_id: "...", arguments: { ... } })`：严格继承当前用户的接口级 RBAC 权限执行
4. `mcp_result({ call_id: "...", page: 1, page_size: 20 })`：大日志或长列表自动游标分页读取

初始工具定义条目从 **287 个压缩到 4 个（减少 98.6%）**，显著降低每轮 Agent 循环的无效 Token 消耗并保护 Prompt Cache 命中率。

## 下一步实战推荐

- 继续阅读对应配置教程：[大模型智能路由](/zh/docs/smart-routing/)、[Claude Code Token BOM 成本复盘](/zh/docs/token-bom/)、[让 GLM 在 Claude Code 里看图](/zh/docs/glm-vision/)。
- 访问 [GitHub 仓库 taichuy/1flowbase](https://github.com/taichuy/1flowbase) 查看完整源码、下载各平台原生包，欢迎点一个 Star 支持项目持续演进。
