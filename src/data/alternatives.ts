import type { Locale } from '../config';

export interface AlternativeComparison {
  slug: string;
  lang: Locale;
  pairedSlug?: string;
  competitorName: string;
  competitorCategory: string;
  badge: string;
  title: string;
  metaTitle: string;
  description: string;
  subtitle: string;
  whenCompetitorWins: string[];
  whenOneFlowWins: string[];
  matrixHeaders: [string, string, string];
  matrixRows: [dimension: string, competitor: string, oneflow: string][];
  solutionTitle: string;
  solutionSummary: string;
  solutionSteps: [title: string, body: string][];
  recommendedTemplates: [label: string, href: string][];
  starHook: string;
  faqs: [question: string, answer: string][];
}

export const alternativesHubCopy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    eyebrow: string;
    title: string;
    subtitle: string;
  }
> = {
  zh: {
    metaTitle: '开源 AI 网关、记忆与低代码选型对比 | 1flowbase',
    description:
      '客观对比 1flowbase 与 New API、Sub2API、Magpie、NocoBase、Dify、claude-mem 与 Mem0：基于 2026-12 真实架构核对，附完整迁移与协同解决方案。',
    eyebrow: '客观选型对照 · 中文生态实测',
    title: '1flowbase 竞品对比与迁移指南',
    subtitle:
      '基于 2026 年 12 月各开源项目真实架构实测，说清每个工具最擅长的边界，以及 1flowbase 在“业务 + 记忆 + AI 分发”一体化上的真实破局点。',
  },
  en: {
    metaTitle: '1flowbase Alternatives & Ecosystem Comparisons | 1flowbase',
    description:
      'Honest architectural comparisons of 1flowbase against LiteLLM, Bifrost, Portkey, claude-mem, Mem0, NocoBase, and Retool—updated for late 2026 with concrete migration solutions.',
    eyebrow: 'HONEST ARCHITECTURE COMPARISONS',
    title: 'How 1flowbase Compares Across the AI Stack',
    subtitle:
      'Verified against December 2026 repositories and docs—transparent boundaries on when to pick each tool, when to pair them, and when 1flowbase replaces fragmented glue code.',
  },
};

export const zhAlternatives: AlternativeComparison[] = [
  {
    slug: 'new-api-sub2api-magpie',
    lang: 'zh',
    competitorName: 'New API / Sub2API / Magpie',
    competitorCategory: '模型聚合分发与订阅反代网关',
    badge: '中文高热网关选型对照',
    title: '1flowbase 对比 New API、Sub2API 与 Magpie：同样开箱分发，多出全量日志、隐私脱敏与业务底座',
    metaTitle: '1flowbase 对比 New API、Sub2API 与 Magpie | 1flowbase',
    description:
      '对比 1flowbase 与 New API（AGPL-3.0）、Sub2API、Magpie：从表单上手门槛、全量聊天留存、工作流即 Agent 接口、Rust 流式隐私脱敏到业务系统扩展，附完整接入方案。',
    subtitle:
      '聚合分发只是 AI 时代的起点。如果你既想要填表即用的路由体验，又想把聊天记录沉淀成资产、加上隐私脱敏并长出专属业务系统，这份对比能帮你 3 分钟做决定。',
    whenCompetitorWins: [
      '你的核心需求是搭建面向外部卖卡、兑换码与商业充值结算的中转站 → **New API** 商业化运营面板非常成熟。',
      '你主要希望把多个海外官方 Plus / Pro 网页订阅拼车转成 API 分摊费用 → **Sub2API** 专注订阅池化与并发调度。',
      '你只是自己一个人在电脑上用，想要一个自带智能路由与协议转换的本地桌面客户端，不需要服务端多人权限与共享数据库 → **Magpie** 非常轻快顺手。',
    ],
    whenOneFlowWins: [
      '你想保留**全部经过网关的聊天记录与工具调用轨迹**，沉淀进自己的 PostgreSQL 用于复盘、提炼知识库与成本归因。',
      '你需要**内置表单网关模板零门槛上手**，同时在需要时随时把多模型工作流发布成一个标准 Agent 接口（无需重写客户端）。',
      '你或企业需要**出网自动敏感词脱敏 + SSE 流式无感还原**，让内部知识库安全调用外部前沿模型。',
      '你希望在 Apache-2.0（非 AGPL 传染）单二进制 Rust 底座上，继续长出 Wiki、日报、CRM 与微信直连应用。',
    ],
    matrixHeaders: ['对比维度', 'New API / Sub2API / Magpie', '1flowbase（Rust 单二进制底座）'],
    matrixRows: [
      ['本地运行与智能路由', 'Magpie 支持个人桌面本地智能路由与协议转换；New API / Sub2API 为服务端中转计费面板', '同样支持 Windows/macOS/Linux 本地预编译单文件运行、Docker 一键部署、智能路由与三协议转换'],
      ['多人权限与配额管控', 'Magpie 为单机客户端，无服务端多人接口级权限控制；New API 侧重外部商用令牌计费', '内置组织角色、精确到单个接口的 RBAC 开关与成员/空间实时额度账本，支持平滑升级团队共享'],
      ['全量聊天记录存储', 'New API / Sub2API 偏状态转发与账单统计，默认不沉淀完整对话内容', '所有经过网关的完整对话、推理与工具回调自动三级落库 PostgreSQL'],
      ['流式可逆隐私脱敏', '无内置进程级可逆流式脱敏机制', '网关进程内自动替换敏感词与工具参数，流式返回时实时还原，审计不留明文'],
      ['多端 Agent 日志采集', '仅处理经过当前网关/客户端的实时请求', '额外提供 6 款本地采集器（Claude Code、Codex、Antigravity、WorkBuddy、DSH、OpenCode）'],
      ['开源协议与业务扩展', 'New API 为 AGPL-3.0；三者均不含业务数据表与自定义前端页面运行时', 'Apache-2.0 开源 + 动态 PostgreSQL 物理表 + 原生 React TSX 页面 + 模板打包恢复'],
    ],
    solutionTitle: '1flowbase 替代或上下游协同方案',
    solutionSummary:
      '你不必非黑即白地二选一：既可以直接用 1flowbase 内置表单模板替代普通中转网关，也可以把现有 New API / Sub2API 作为 1flowbase 的一个上游供应商源接入，由 1flowbase 统一承接全量聊天存库、隐私脱敏、记忆提炼与团队权限治理。',
    solutionSteps: [
      ['路径 A：直接替换（零工作流门槛）', '下载 1flowbase 原生包或一行 Docker 启动 → 在「模型供应商」填入官方或中转 Key → 主实例开启「重试轮询」→ 启用 `gateway-demo` 表单模板即可对外分发。'],
      ['路径 B：上游协同（保留 Sub2API / New API 渠道池）', '将 Sub2API / New API 地址配成 1flowbase 的 OpenAI/Anthropic 兼容上游实例，所有团队客户端改连 1flowbase，即刻获得三级轨迹留存、`/settings/privacy-masking` 隐私脱敏与微信/Wiki 扩展。'],
    ],
    recommendedTemplates: [
      ['查看开箱即用 AI 聚合路由网关模板 →', '/zh/templates/ai-gateway-form-router/'],
      ['查看企业 AI 流式隐私脱敏网关方案 →', '/zh/templates/enterprise-ai-privacy-gateway/'],
    ],
    starHook: '既要像 New API / Magpie 一样开箱简单，又要全量存日志、隐私脱敏和工作流 Agent 接口？先去 GitHub 点个 Star！',
    faqs: [
      ['把现有 New API 或 Sub2API 接到 1flowbase 上游会很慢吗？', '1flowbase 后端采用 Rust Axum 异步流式转发，自身转发开销在毫秒级，不会明显拖慢首字响应，还能叠加 429 自动容灾与日志落库。'],
      ['1flowbase 支持把国内大模型（DeepSeek / GLM / Qwen）转给 Claude Code 用吗？', '支持。内置三协议互转与工作流扩展，不仅能无缝转换 Anthropic Messages 协议，还能通过工作流给纯文本模型叠加视觉看图能力。'],
    ],
  },
  {
    slug: 'nocobase',
    lang: 'zh',
    competitorName: 'NocoBase',
    competitorCategory: '数据模型驱动开源低代码平台',
    badge: 'Rust 原生与免编译一键部署',
    title: '1flowbase 对比 NocoBase：Rust 跨平台原生与 Docker 免编译一键部署的 AI 应用底座',
    metaTitle: '1flowbase 对比 NocoBase：Rust 原生与一键部署开源低代码 | 1flowbase',
    description:
      '对比 1flowbase 与 NocoBase：预编译跨平台 Rust 原生包与 Docker 免编译一键部署，告别繁琐 Node 环境配置与高内存占用，并原生内置 AI 网关、结构化记忆与流式隐私脱敏。',
    subtitle:
      '我们高度认可 NocoBase 的数据模型与区块思想——而 1flowbase 针对 AI 时代与本地私有化痛点，用 Rust 重构了一套“业务 + 记忆 + AI 分发”原生一体的应用底座。',
    whenCompetitorWins: [
      '你需要搭建极其成熟复杂的传统 ERP/OA 表单系统，且团队已熟悉 Node.js 插件体系并有专职 Linux Docker 运维 → **NocoBase** 传统企业表单插件积淀非常深厚。',
    ],
    whenOneFlowWins: [
      '你需要在 **Windows / macOS / Linux 原生直接点击运行**，不想在 Windows 上配 Node 环境或开 Docker Desktop + WSL2 吃掉 2~4GB 内存。',
      '你的应用天然围绕 AI 展开：需要**内置三协议 AI 网关、流式隐私脱敏、6 大 Agent 日志采集与结构化记忆**，而不是把低代码和 AI 网关拆成两套系统维护。',
      '你想用**原生 React 19 + Ant Design TSX 区块**实时修改页面不重启，同时配合 4 元工具渐进式 MCP 让 Claude Code / Codex 直接帮你稳定搭建和维护界面。',
      '你需要把非标项目一键打包为**可导出模板（`/settings/backups`）**，在另一台电脑或客户现场秒级还原。',
    ],
    matrixHeaders: ['对比维度', 'NocoBase', '1flowbase'],
    matrixRows: [
      ['后端语言与运行形态', 'Node.js / TypeScript 微内核，Windows 私有化通常依赖 Docker Desktop (WSL2) 或手动配环境', '纯 Rust 单二进制编译：Windows / macOS / Linux 原生直跑（也提供 Docker）'],
      ['Windows 本地资源占用', 'Docker Desktop + WSL2 + Node 运行时常占 1.5~4GB 内存且跨盘挂载 I/O 损耗明显', '原生 Rust 进程轻量化运行，无虚拟化层与庞大 node_modules 依赖链'],
      ['AI 网关与隐私脱敏', '定位低代码业务底座，不含独立多协议 AI 网关与流式可逆 PII 脱敏内核', '原生一体：三协议表单路由 + 工作流虚拟模型 + Rust 流式可逆隐私脱敏'],
      ['跨 Agent 记忆与组织上下文', '偏业务表驱动，不含多端编码 Agent 日志采集器', '内置 6 大 Agent 采集器，把对话与业务表统一沉淀在 PostgreSQL 结构化上下文中'],
      ['页面定制自由度', '丰富的可视化配置区块 + 插件扩展', '动态建表自动出 OpenAPI CRUD + 在线编写原生 React TSX 区块实时生效不重启'],
      ['模板复用与 IM 入口', '支持备份/插件扩展', '内置微信直连（飞书/TG/Discord/钉钉规划中）、事件命令行输出与模板一键还原'],
    ],
    solutionTitle: '用 1flowbase 搭建你的原生低代码 AI 应用解决方案',
    solutionSummary:
      '如果你在 Windows 办公机、边缘主机或客户内网部署低代码平台时被 Docker 内存和环境配置劝退，1flowbase 提供“下载单包 → 动态建表 → React TSX 热改 → 一键导出模板”的极简交付闭环。',
    solutionSteps: [
      ['1. 原生单文件或 Docker 一键启动（免源码编译）', '本地可下载预编译的 Windows / macOS / Linux 原生单文件直接运行；服务端用一行官方 Docker 命令自动拉起完整服务与 PostgreSQL 18。'],
      ['2. 动态建表 + React TSX 实时修改不重启', '在主数据源创建普通表、树状表或文件关联表即刻开放 OpenAPI 3.1 CRUD；开启 UI 模式在线编写/调整 React TSX 区块，或直接连入 Claude Code / Codex 经 4 元工具渐进式 MCP 协同搭建。'],
      ['3. 一键导出模板包跨环境还原', '在 `/settings/backups` 将建好的表结构、工作流、区块与插件声明导出为 `.zip` 模板，复制到新环境即可一键还原复用。'],
    ],
    recommendedTemplates: [
      ['查看全部可导出场景模板库 →', '/zh/templates/'],
      ['查看 FDE 企业内网现场交付方案 →', '/zh/forward-deployed-engineering/'],
    ],
    starHook: '想要一套兼具 Rust 跨平台原生运行与 Docker 免编译一键部署、且自带 AI 网关与记忆库的低代码底座？点 Star 支持！',
    faqs: [
      ['1flowbase 的低代码区块和 NocoBase 一样稳定吗？', '1flowbase 将数据模型（PostgreSQL 物理表）、后端热工作流与前端 React TSX 区块彻底解耦，修改界面和工作流都无需重启后端服务，配合接口级 RBAC 保障人机协同修改稳定可控。'],
      ['社区版可以给客户交付私有化低代码系统吗？', '可以。社区版基于 Apache-2.0 协议允许商用与私有化交付（除系统设置可配置项外请保留 1flowbase Logo 与官方链接）；多租户等高级商业套餐将在后续推出。'],
    ],
  },
  {
    slug: 'dify',
    lang: 'zh',
    competitorName: 'Dify',
    competitorCategory: '可视化 LLM 工作流与 RAG 编排平台',
    badge: '超越聊天框与纯 RAG',
    title: '1flowbase 对比 Dify：当你需要的不止是聊天机器人，而是完整业务应用系统',
    metaTitle: '1flowbase 对比 Dify：超越聊天框构建业务应用 | 1flowbase',
    description:
      '对比 1flowbase 与 Dify：Dify 擅长可视化 Prompt 与 RAG 对话应用；1flowbase 在 Rust 单二进制底座上补齐动态 PostgreSQL 物理表、原生 React TSX 自定义界面、流式隐私脱敏与跨 Agent 记忆。',
    subtitle:
      '很多团队用 Dify 快速做出第一个 AI 对话 Demo，但一到真实业务落地就卡在“没有业务台账、没法定制页面、多端 Agent 日志没法入库、不敢传敏感词”。这正是 1flowbase 的切入点。',
    whenCompetitorWins: [
      '你的核心需求是快速搭建面向内部或公开的文档向量 RAG 问答机器人与可视化 Prompt 实验场 → **Dify** 生态成熟度与社区教程量级行业领先。',
    ],
    whenOneFlowWins: [
      '你的用户需要的不是一个聊天框，而是**带筛选、审批、看板、日历、通知和积分的多人业务系统**（物理表 + 原生 React 页面）。',
      '你想把日常使用的 **Claude Code / OpenClaw / Codex / Antigravity / OpenCode** 全部收进同一套网关和关系型组织记忆库。',
      '你需要**单二进制 Rust 原生轻部署**（告别 Python + 多容器沉重栈）以及**进程内流式可逆隐私脱敏**。',
    ],
    matrixHeaders: ['对比维度', 'Dify', '1flowbase'],
    matrixRows: [
      ['核心应用形态', '聊天助手、Agent 对话、文本生成与工作流 API（前端形态相对固定）', '动态 PostgreSQL 业务表 + 在线热改 React 19 TSX 完整业务前台 + 对话与微信入口'],
      ['知识库与上下文架构', '主打文档切片与向量库 RAG 检索', '主张关系型数据库结构化存放上下文与对话轨迹，兼顾模型自主探索精度与事务/RBAC 管控'],
      ['技术栈与部署轻量度', 'Python + Next.js + 多中间件 Docker Compose 栈', '单二进制 Rust 编译，支持 Windows / macOS / Linux 原生直跑与一键 Docker'],
      ['AI 网关与隐私脱敏', '模型接入服务于自身编排，非独立多协议网关与流式可逆脱敏代理', '原生三协议网关（表单分发 + 工作流虚拟模型）+ Rust 流式可逆隐私脱敏内核'],
      ['MCP 与研发 Agent 协同', '支持 MCP 集成调用外部工具', '独创 4 元工具渐进式 MCP（削减 98.6% 定义）+ 6 大编码 Agent 日志无侵入采集'],
    ],
    solutionTitle: '从“聊天 Demo”进化为“完整业务系统”的 1flowbase 方案',
    solutionSummary:
      '你甚至可以保留现有 Dify 的 RAG 流水线作为外部 HTTP 工具节点接入 1flowbase 工作流，同时把动态业务表、隐私脱敏护盾、微信指令入口和原生 React 业务界面交由 1flowbase 统一承载。',
    solutionSteps: [
      ['1. 先用业务表承接真实流转数据', '在主数据源建好你的业务物理表（如线索表、标书文件表、Wiki 树状表），即刻拥有标准 OpenAPI 3.1 增删改查接口。'],
      ['2. 挂载事件中心钩子与脱敏工作流', '数据入库或文件上传瞬间由事件中心自动触发工作流解析、经 `/settings/privacy-masking` 脱敏后调用大模型核验并回写状态。'],
      ['3. 用原生 React TSX 与微信交付给真实业务人员', '在线编辑直观的台账/审校工作台，并同步开放微信斜杠指令与通知提醒，让业务团队真正每天用起来。'],
    ],
    recommendedTemplates: [
      ['查看 6 大 Agent 记忆与 Wiki 知识库方案 →', '/zh/templates/cross-agent-memory-wiki/'],
      ['查看微信直连与事件命令行方案 →', '/zh/templates/wechat-ai-assistant-event-cli/'],
    ],
    starHook: '想跨过“只会聊天”的瓶颈，用一套轻量 Rust 底座长出带数据表、隐私脱敏和自定义界面的真实 AI 应用？点 Star 收藏！',
    faqs: [
      ['1flowbase 可以替代 Dify 的工作流编排吗？', '对于串联大模型、条件分支、循环、SQL、JS 脚本、HTTP 封装和事件钩子的生产业务流，1flowbase 热发布工作流可以零重启运行，并能直接封装为标准虚拟模型或自定义 REST API。'],
      ['如果团队已经有 Dify 知识库，能共存吗？', '可以。在 1flowbase 工作流中通过 HTTP 节点或 MCP 即可封装调用 Dify API，同时把隐私脱敏和业务台账留在 1flowbase 侧治理。'],
    ],
  },
  {
    slug: 'claude-mem-mem0',
    lang: 'zh',
    pairedSlug: 'claude-mem-mem0',
    competitorName: 'claude-mem / Mem0',
    competitorCategory: '跨会话 Agent 记忆与上下文层',
    badge: '关系型结构化上下文深度对比',
    title: '1flowbase 对比 claude-mem 与 Mem0：为什么团队组织上下文更适合用 PostgreSQL 关系型存储？',
    metaTitle: '1flowbase 对比 claude-mem 与 Mem0：关系型组织记忆 | 1flowbase',
    description:
      '深度对比 1flowbase、claude-mem 与 Mem0：探讨“关系型 PostgreSQL 结构化组织上下文” vs “本地文件/向量记忆”在跨 Agent 复利、权限隔离与业务应用生长上的差异。',
    subtitle:
      '跨会话记忆是 AI 时代个人与企业的复利护城河。但当你的目标不只是“单机记住上次聊了什么”，而是构建多人可协同、带权限、能直接长出应用的组织上下文时，存储架构决定了天花板。',
    whenCompetitorWins: [
      '你只需要在个人本机零配置快速压缩 Claude Code 会话并在下次注入摘要 → **claude-mem** 轻量插件体验极佳。',
      '你正在开发纯代码 SDK 驱动的 Agent 产品，只需要外挂一个托管记忆 API → **Mem0** 的开发者 SDK 与云服务开箱即用。',
    ],
    whenOneFlowWins: [
      '你想把 **Claude Code、Codex、Google Antigravity、WorkBuddy、DSH、OpenCode** 全部汇进同一套私有 **PostgreSQL 关系型数据库**，按规律结构化存放而非散落文件。',
      '你需要**团队级接口权限（RBAC）**与多工作空间隔离，确保不同角色与 Agent 只访问被授权的记忆和知识库。',
      '你希望记忆层与 **AI 聚合分发网关、流式隐私脱敏、业务台账和微信入口** 合而为一，真正形成“业务 + 记忆 + AI 分发”的完整系统。',
    ],
    matrixHeaders: ['对比维度', 'claude-mem / Mem0', '1flowbase'],
    matrixRows: [
      ['核心存储哲学', '本地 SQLite/Chroma 摘要注入（claude-mem）或向量+图谱记忆层（Mem0）', 'PostgreSQL 关系型结构化存放：随着模型探索能力变强，规律存表比散落文件更精准可控'],
      ['采集覆盖范围', '聚焦客户端插件或 SDK 写入', '网关全量对话自动入库 + 6 大主流编码/办公 Agent 无侵入 Hook 采集'],
      ['权限与多端治理', 'claude-mem 偏单机本地；Mem0 侧重独立 MCP 鉴权服务', '人机同源接口级 RBAC + 渐进式 4 元工具 MCP + 实时额度与隐私脱敏'],
      ['从记忆长出业务应用', '不含低代码数据表与自定义前端界面层', '直接在记忆与轨迹表之上构建 Wiki、每日研发日报、审校台与微信指令助手'],
    ],
    solutionTitle: '用 1flowbase 构建可复利的组织上下文解决方案',
    solutionSummary:
      '先通过 6 大采集器与统一网关把每一轮对话按三级结构写入 PostgreSQL，再通过定时工作流与官方 `wiki` 模板将零散对话提炼为有目录、有标签、有证据链的结构化知识表，最后经 4 元工具渐进式 MCP 安全反哺给所有 Agent。',
    solutionSteps: [
      ['1. 统一采集网关流量与 6 大端侧 Agent 日志', '不改习惯，同时留存经过网关的 API 对话和本机 Claude Code / Codex / Antigravity / WorkBuddy / DSH / OpenCode 会话。'],
      ['2. 在 PostgreSQL 中规律建表沉淀组织上下文', '导入 `wiki` 树状知识表与自定义决策/日报表，让关键架构结论、客户偏好与排障经验都有明确字段、状态与证据回溯 ID。'],
      ['3. 通过 4 元工具渐进式 MCP 跨 Agent 探索复用', '任何新开会话的 Agent 按需调用 `mcp_list / get / call / result` 探索最新组织记忆，既不爆上下文，又严格遵循角色 RBAC 边界。'],
    ],
    recommendedTemplates: [
      ['查看 6 大 Agent 记忆与 Wiki 知识库完整方案 →', '/zh/templates/cross-agent-memory-wiki/'],
      ['查看企业知识库流式隐私脱敏方案 →', '/zh/templates/enterprise-ai-privacy-gateway/'],
    ],
    starHook: '认同“关系型结构化存储 + 模型自主探索”才是 AI 时代组织记忆的长期护城河？来 GitHub 点 Star 支持！',
    faqs: [
      ['关系型数据库存知识库，模型会不会找不到非精确匹配的内容？', '1flowbase 的三级日志与知识表同时提供关键词筛选、结构化目录树、标签索引与统计聚合接口；随着新一代模型自主多步检索与工具调用能力越来越强，清晰的表格结构反而让模型找得更准、幻觉更低。'],
      ['个人开发者一个人用 PostgreSQL 关系型记忆会不会太重？', '不会。1flowbase 提供单二进制原生包与一键 Docker 部署，个人开发者同样可以在几分钟内拥有属于自己的永久跨 Agent 记忆库与私人 Wiki。'],
    ],
  },
];

export const enAlternatives: AlternativeComparison[] = [
  {
    slug: 'litellm-security-alternative',
    lang: 'en',
    competitorName: 'LiteLLM',
    competitorCategory: 'Multi-LLM AI Gateway (Rust Core + Python SDK)',
    badge: 'Zero-PyPI Supply-Chain Security',
    title: '1flowbase vs. LiteLLM: Pure Single-Binary Rust AI Gateway with Streaming PII Masking',
    metaTitle: '1flowbase vs LiteLLM: Zero-PyPI Rust AI Gateway | 1flowbase',
    description:
      'Compare 1flowbase against LiteLLM in late 2026: pure single-binary Rust with zero PyPI runtime tree, built-in reversible streaming PII masking, 6+ coding-agent log collectors, and 4-tool Progressive MCP.',
    subtitle:
      'Even after adding a Rust core, Python-centered gateway stacks carry sprawling package trees and stop at forwarding. 1flowbase delivers a pure compiled Rust binary that unifies gateway routing, reversible privacy masking, agent memory, and governed apps.',
    whenCompetitorWins: [
      'You specifically need LiteLLM’s Python SDK embedded inside Python codebases or require day-one bindings across 100+ niche enterprise cloud provider flavors.',
    ],
    whenOneFlowWins: [
      'You treat your AI gateway as **Tier-0 credential infrastructure** and want a **pure single-binary Rust runtime with zero Python/PyPI dependency tree** on the server.',
      'You need **built-in reversible streaming PII redaction** (`/settings/privacy-masking`) without deploying separate Presidio Python microservices.',
      'You want to **capture 6+ local coding agents** (Claude Code, OpenClaw, Codex, Antigravity, WorkBuddy, DSH, OpenCode) into structured PostgreSQL memory.',
      'You want **4-tool Progressive MCP (-98.6% schema bloat)** and live React TSX operational apps in the same self-hosted binary.',
    ],
    matrixHeaders: ['Dimension', 'LiteLLM', '1flowbase'],
    matrixRows: [
      ['Runtime & Supply Chain', 'Rust core paired with Python SDK & PyPI runtime ecosystem', '100% pure single-binary Rust server (native Linux/macOS/Windows binaries + Docker), zero PyPI runtime'],
      ['Built-In Reversible PII Masking', 'Requires integrating external guardrails (e.g., separate Presidio services)', 'In-process Rust kernel: 12 built-in PII families + custom regex + chunk-safe LIFO SSE restoration'],
      ['Gateway Simplicity + Workflows', 'Config/UI proxy routing, budgets & fallbacks', 'Built-in form gateway templates for instant routing + visual workflows published as Agent APIs'],
      ['Cross-Agent Session Memory', 'Gateway logging / callback integrations', 'Full 3-tier PostgreSQL traces + 6+ zero-proxy coding agent log collectors + structured Wiki memory'],
      ['MCP Context Efficiency', 'MCP gateway tool exposure', '4 Progressive MCP meta-tools (`mcp_list/get/call/result`) cutting 287 schemas by 98.6%'],
      ['Internal App Runtime', 'Proxy & admin dashboard only', 'Dynamic PostgreSQL CRUD tables, hot workflows, Event Center CLI output & React 19 TSX apps'],
    ],
    solutionTitle: 'How to Migrate or Run 1flowbase as Your Security-First Gateway',
    solutionSummary:
      'Switch Claude Code, OpenClaw, Codex, and internal SDKs in minutes without rewriting client code—just point `OPENAI_BASE_URL` or `ANTHROPIC_BASE_URL` to your single-binary 1flowbase instance.',
    solutionSteps: [
      ['1. Deploy one pure Rust binary or 1-line Docker stack', 'Zero Python virtualenvs or PyPI lockfiles on your production host—launch natively on Linux/macOS/Windows or via official Docker Compose with PostgreSQL 18.'],
      ['2. Import the form gateway template & enable Privacy Masking', 'Add your upstream provider keys with 429 Retry Round-Robin, then toggle `@taichuy/privacy-masking` at `/settings/privacy-masking` so outbound traffic redacts PII and secrets automatically.'],
      ['3. Point coding agents & SDKs at 1flowbase', 'Repoint `ANTHROPIC_BASE_URL` / `OPENAI_BASE_URL` and optionally attach native log collectors to archive every session into PostgreSQL.'],
    ],
    recommendedTemplates: [
      ['Explore the Turnkey Form-Based AI Gateway Template →', '/templates/ai-gateway-form-router/'],
      ['Explore the Streaming Privacy Masking Gateway Solution →', '/templates/enterprise-ai-privacy-gateway/'],
    ],
    starHook: 'Looking for a zero-PyPI, single-binary Rust AI gateway with built-in streaming PII masking and Progressive MCP? Star 1flowbase on GitHub!',
    faqs: [
      ['Does 1flowbase support both OpenAI Responses API and Anthropic Messages?', 'Yes. 1flowbase natively translates across OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages inside the Rust server.'],
      ['Is the Community Edition allowed for commercial production use?', 'Yes. 1flowbase Community Edition is Apache-2.0 licensed and permits commercial self-hosting (please keep the 1flowbase logo and links outside configurable system settings).'],
    ],
  },
  {
    slug: 'bifrost-portkey',
    lang: 'en',
    competitorName: 'Bifrost / Portkey',
    competitorCategory: 'High-Speed LLM & Enterprise Proxy Gateways',
    badge: 'Beyond Stateless Proxying',
    title: '1flowbase vs. Bifrost & Portkey: Beyond LLM Proxying to Persistent Agent Memory & Live Apps',
    metaTitle: '1flowbase vs Bifrost & Portkey AI Gateways | 1flowbase',
    description:
      'Compare 1flowbase with Bifrost (Go) and Portkey: why teams move from pure request forwarding to an integrated Rust runtime with full Postgres chat retention, workflow Agent APIs, privacy masking, and governed apps.',
    subtitle:
      'Bifrost and Portkey excel at ultra-fast model forwarding, semantic caching, and routing policies. 1flowbase starts where stateless proxies stop—turning retained conversations into structured memory and live applications.',
    whenCompetitorWins: [
      'You run extreme multi-thousand-RPS stateless inference traffic and only want a pure proxy hop with microsecond overhead and semantic caching → **Bifrost** (Apache-2.0 Go) or **Portkey** shine.',
    ],
    whenOneFlowWins: [
      'You want **full conversation and tool-call retention in PostgreSQL** so every interaction compounds into searchable organizational context.',
      'You want to **publish multi-model visual workflows directly as Agent APIs** (e.g., planner + worker tool loops, parallel Fusion verification) behind familiar model names.',
      'You want **6+ zero-proxy coding agent collectors**, **in-process streaming reversible PII redaction**, and **governed React TSX internal apps** without stitching 4 separate tools.',
    ],
    matrixHeaders: ['Dimension', 'Bifrost / Portkey', '1flowbase'],
    matrixRows: [
      ['Core Architectural Focus', 'High-throughput model & MCP proxy, failover, caching, guardrails', 'Unified Rust runtime: AI & privacy gateway + cross-agent Postgres memory + business apps'],
      ['Conversation Data Ownership', 'Primarily forwarding metrics & telemetry logs', 'Full 3-tier conversation & tool-trace storage in your own PostgreSQL database'],
      ['Workflow-as-Virtual-Model', 'Policy-based conditional routing & fallbacks', 'Form routing templates PLUS full visual workflows published as standard OpenAI/Claude endpoints'],
      ['Coding Agent Collectors', 'Proxy-only visibility', 'Gateway logs PLUS 6+ native client hook collectors (Claude Code, Codex, Antigravity, WorkBuddy, DSH, OpenCode)'],
      ['Low-Code Apps & Templates', 'Gateway dashboard only', 'Dynamic PostgreSQL CRUD tables, React 19 TSX screens, Event Center CLI & 1-click templates'],
    ],
    solutionTitle: 'Using 1flowbase Solo or Upstream/Downstream with Proxy Gateways',
    solutionSummary:
      'Run 1flowbase directly as your team gateway—or plug an existing high-speed proxy endpoint into 1flowbase as an upstream provider instance whenever you want structured Postgres memory, workflow Agent APIs, and custom React workspaces on top.',
    solutionSteps: [
      ['1. Stand up 1flowbase with native binary or Docker', 'Deploy one Rust binary with PostgreSQL 18; use the built-in form gateway template to mirror existing model IDs immediately.'],
      ['2. Layer on Privacy Masking & Workflow Virtual Models', 'Protect sensitive outbound calls via `/settings/privacy-masking` and wrap multi-model review or tool loops as drop-in virtual models.'],
      ['3. Grow live internal tools directly on retained traces', 'Create physical PostgreSQL tables for Wikis, eval reviews, or daily reports and expose them safely via React TSX and 4-tool Progressive MCP.'],
    ],
    recommendedTemplates: [
      ['Explore Turnkey Form-Based AI Gateway Template →', '/templates/ai-gateway-form-router/'],
      ['Explore Cross-Agent Memory & Structured Postgres Wiki →', '/templates/cross-agent-memory-wiki/'],
    ],
    starHook: 'Ready to move beyond stateless proxying into persistent agent context and governed apps in one Rust binary? Star 1flowbase on GitHub!',
    faqs: [
      ['Can 1flowbase handle 429 rate-limit failover like Portkey or Bifrost?', 'Yes. Provider aggregation views support group-ordered round-robin and automatic 429 retry failover across multiple upstream accounts and providers.'],
      ['How does 1flowbase handle large MCP tool catalogs?', 'Instead of dumping hundreds of tool schemas into prompts, 1flowbase uses 4 Progressive MCP meta-tools (`mcp_list`, `mcp_get`, `mcp_call`, paginated `mcp_result`)—cutting initial definitions by 98.6%.'],
    ],
  },
  {
    slug: 'claude-mem-mem0',
    lang: 'en',
    pairedSlug: 'claude-mem-mem0',
    competitorName: 'claude-mem / Mem0',
    competitorCategory: 'Cross-Session Agent Memory & MCP Governance',
    badge: 'Relational Context vs. File / Vector Stores',
    title: '1flowbase vs. claude-mem & Mem0: Structured PostgreSQL Organizational Context & Team RBAC',
    metaTitle: '1flowbase vs claude-mem & Mem0: Postgres Context | 1flowbase',
    description:
      'Compare 1flowbase against claude-mem and Mem0: why structured relational PostgreSQL tables with 6+ agent collectors, endpoint RBAC, and built-in apps scale organizational context better than local files.',
    subtitle:
      'Cross-session memory is the compounding moat of the AI era. When you need team-wide governance, exact updates, and live operational apps on top of agent memory, relational PostgreSQL outperforms isolated local files.',
    whenCompetitorWins: [
      'You want a lightweight single-laptop plugin that compresses personal Claude Code transcripts automatically → **claude-mem** is super fast to adopt locally.',
      'You want a managed Python/JS memory SDK API to embed inside a custom SaaS agent → **Mem0** provides polished drop-in memory APIs.',
    ],
    whenOneFlowWins: [
      'You want **6+ coding agents** (Claude Code, Codex, Antigravity, WorkBuddy, DSH, OpenCode) captured into **structured relational PostgreSQL tables** rather than scattered Markdown files or single-user SQLite.',
      'You need **per-endpoint RBAC and workspace boundaries** shared identically across human UIs and MCP agents.',
      'You want **memory + AI/privacy gateway + live React apps** inside one unified single-binary Rust runtime.',
    ],
    matrixHeaders: ['Dimension', 'claude-mem / Mem0', '1flowbase'],
    matrixRows: [
      ['Storage Philosophy', 'Local SQLite/Chroma compression (claude-mem) or vector/graph memory SDK (Mem0)', 'Orderly relational PostgreSQL tables built for stronger agent exploration, SQL joins & ACID updates'],
      ['Multi-Agent Capture', 'Client plugin or application SDK writes', 'Gateway traffic persistence PLUS 6+ zero-proxy native client collectors'],
      ['Security & Governance', 'Single-user local store (claude-mem) / scoped MCP layer (Mem0)', 'Unified human + MCP Agent endpoint RBAC, credit ledger & streaming PII privacy masking'],
      ['Business Apps on Context', 'Memory layer only—bring your own database & frontend', 'Build Wikis, daily dev reports, CRMs & review queues directly atop the same PostgreSQL tables'],
    ],
    solutionTitle: 'Building Compounding Organizational Context on 1flowbase',
    solutionSummary:
      'Capture sessions across all six coding agents incrementally, structure durable facts into PostgreSQL Wiki and decision tables, and let any future agent explore authorized context via 4-tool Progressive MCP.',
    solutionSteps: [
      ['1. Activate official collectors for your team’s coding agents', 'Install Claude Code, Codex, Antigravity, WorkBuddy, DSH, or OpenCode collectors—native turn-end hooks sync incrementally with zero background polling.'],
      ['2. Structure knowledge in PostgreSQL tables instead of file piles', 'Restore the portable `wiki` template and add domain tables (architecture decisions, incidents, daily reports) with explicit columns, owners, and run-trace links.'],
      ['3. Expose authorized context via 4-tool Progressive MCP', 'Connect any agent to 1flowbase MCP so it discovers and paginates exact organizational records under per-endpoint RBAC without blowing up its context window.'],
    ],
    recommendedTemplates: [
      ['Explore Cross-Agent Memory & Structured Postgres Wiki →', '/templates/cross-agent-memory-wiki/'],
      ['Explore Enterprise AI Privacy Masking Gateway →', '/templates/enterprise-ai-privacy-gateway/'],
    ],
    starHook: 'Agree that orderly PostgreSQL relational context + agent exploration beats messy file dumps? Star 1flowbase on GitHub!',
    faqs: [
      ['Why choose relational PostgreSQL over flat Markdown files for AI memory?', 'As frontier models become dramatically stronger at exploring schemas and running structured queries, relational tables prevent contradictory duplicate notes while giving teams ACID updates and strict RBAC.'],
      ['Can solo developers also run this locally without heavy infrastructure?', 'Yes. Run the native single-binary Rust package on Windows, macOS, or Linux (or 1-line Docker) to build a permanent cross-agent personal knowledge base in minutes.'],
    ],
  },
  {
    slug: 'nocobase-retool',
    lang: 'en',
    competitorName: 'NocoBase / Retool',
    competitorCategory: 'Low-Code Platforms & Vibe-Coded App Governance',
    badge: 'Prebuilt Native Rust & 1-Click Docker',
    title: '1flowbase vs. NocoBase & Retool: Prebuilt Rust Runtime & 1-Click Docker for Governed AI Apps',
    metaTitle: '1flowbase vs NocoBase & Retool: Rust AI App Runtime | 1flowbase',
    description:
      'Compare 1flowbase with NocoBase and Retool: precompiled Windows/macOS/Linux Rust binaries plus 1-click Docker deployment with zero Node build steps, built-in AI & privacy gateway, and governed React TSX apps.',
    subtitle:
      'Retool governs vibe-coded apps in a commercial cloud; NocoBase models CRUD systems on Node/Docker. 1flowbase gives you an Apache-2.0 native Rust foundation unifying business apps, agent memory, and AI routing.',
    whenCompetitorWins: [
      'You want a managed commercial SaaS builder with deep legacy enterprise connectors and dedicated enterprise support today → **Retool** is the established market leader.',
      'You want a mature Node.js plugin ecosystem for traditional non-AI ERP/CRM forms on Linux Docker → **NocoBase** has an extensive traditional CRUD catalog.',
    ],
    whenOneFlowWins: [
      'You want **click-to-run native Rust binaries on Windows, macOS, and Linux**—avoiding Windows Docker Desktop / WSL2 memory bloat (2–4 GB RAM) and Node dependency trees.',
      'You are building **AI-native & vibe-coded internal apps** that need a built-in 3-protocol AI gateway, streaming PII masking, 6+ coding-agent memory, and **4-tool Progressive MCP** out of the box.',
      'You want **editable native React 19 + Ant Design TSX blocks** that update live with zero server restarts and **export/restore in 1 click** across environments.',
    ],
    matrixHeaders: ['Dimension', 'NocoBase / Retool', '1flowbase'],
    matrixRows: [
      ['Deployment & Footprint', 'Commercial cloud/heavy containers (Retool) or Node.js + Docker/WSL2 (NocoBase)', 'Pure Rust native binaries (Windows / macOS / Linux) + lightweight Docker Compose'],
      ['Built-In AI & Privacy Gateway', 'External LLM API connectors; no built-in 3-protocol router or streaming PII kernel', 'Native 3-protocol AI gateway + 429 failover + in-process Rust reversible PII masking'],
      ['Governing Vibe-Coded Apps', 'Retool adds commercial auth/logging; NocoBase adds AI governance on Node', 'Endpoint-granular GET/POST/PATCH/DELETE RBAC shared by React TSX UIs & Progressive MCP'],
      ['Cross-Agent Context & Logs', 'Not designed as a coding-agent trajectory archive', '6+ native agent collectors + structured PostgreSQL organizational memory'],
      ['Portability & Licensing', 'Per-seat commercial SaaS (Retool) / Open-core plugins (NocoBase)', 'Apache-2.0 Community Edition + 1-click portable ZIP template export/restore'],
    ],
    solutionTitle: 'Shipping Governed AI & Vibe-Coded Business Apps on 1flowbase',
    solutionSummary:
      'Instead of letting AI agents generate fragile, unauthenticated standalone scripts—or paying heavy container/seat overhead—give humans and coding agents one governed Rust + PostgreSQL runtime.',
    solutionSteps: [
      ['1. Start natively with zero Docker friction', 'Run the native Rust binary on Windows, macOS, or Linux (or Docker in your VPC) and create physical PostgreSQL tables with instant OpenAPI 3.1 CRUD.'],
      ['2. Co-build React TSX screens with Claude Code or Codex over Progressive MCP', 'Authorize your coding agent through 4 Progressive MCP meta-tools to scaffold tables, hot workflows, and editable React 19 TSX blocks under strict role RBAC.'],
      ['3. Export & replicate across teams or clients in 1 click', 'Package the finished workspace via `/settings/backups` into a portable template archive ready to restore anywhere.'],
    ],
    recommendedTemplates: [
      ['Browse All Turnkey Solution Templates →', '/templates/'],
      ['Explore Forward-Deployed Engineering (FDE) VPC Architecture →', '/forward-deployed-engineering/'],
    ],
    starHook: 'Want a lightweight Rust foundation with prebuilt native binaries and 1-click Docker for AI & internal apps? Star 1flowbase on GitHub!',
    faqs: [
      ['Do edits to workflows or React TSX blocks require restarting the server?', 'No. Both hot-published workflows and React TSX custom pages compile and activate live without server restarts.'],
      ['Can we still deploy with Docker in production VPCs?', 'Yes. Native binaries are ideal for Windows/macOS/Linux local and edge setups, while our official 1-line Docker script bundles PostgreSQL 18 for production servers.'],
    ],
  },
];

export const alternativesByLocale: Record<Locale, AlternativeComparison[]> = {
  zh: zhAlternatives,
  en: enAlternatives,
};
