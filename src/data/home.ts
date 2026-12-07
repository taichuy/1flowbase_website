export interface ComparisonRow {
  tool: string;
  category: string;
  positioning: string;
  sameLabel: string;
  sameText: string;
  plusLabel: string;
  plusPoints: string[];
}

export interface LocaleHomeCopy {
  title: string;
  h1LinkTitle: string;
  heroDescription: string;
  badge: string;
  headlineDark: string;
  headlineAccent: string;
  subtitle: string;
  leadBold: string;
  leadBody: string;
  heroCards: [string, string, string][];
  primary: string;
  secondary: string;
  versionNote: string;
  agentStripTitle: string;
  sections: {
    gateway: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    privacy: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    memory: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    guiMcp: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    apps: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    headers: [string, string, string];
    rows: ComparisonRow[];
    sourceNote: string;
    moreLabel: string;
    moreHref: string;
  };
  hub: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: [string, string, string, string][];
  };
  install: {
    eyebrow: string;
    title: string;
    text: string;
    note: string;
    link: string;
    reviewScript: string;
    copy: string;
    copied: string;
    copyError: string;
  };
  faqEyebrow: string;
  faqTitle: string;
  faqs: [string, string][];
  closing: {
    title: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export const homeCopy: Record<'zh' | 'en', LocaleHomeCopy> = {
  zh: {
    title: '1flowbase — Rust 开源 AI 网关、隐私脱敏与应用开发底座',
    h1LinkTitle: '1flowbase — Rust 开源 AI 网关与应用开发底座',
    heroDescription:
      '1flowbase 是基于 Rust 与 PostgreSQL 的开源自托管 AI 网关与应用开发底座（Apache-2.0）。支持跨平台原生单文件运行与 Docker 一键私有化部署，集成多协议智能路由、流式可逆隐私脱敏、多端 Agent 会话归档、渐进式 MCP、接口级 RBAC 权限与原生 React 业务开发。',
    badge: 'Apache-2.0 开源 · Rust + PostgreSQL · 跨平台原生运行 & Docker 一键部署',
    headlineDark: '1flowbase ',
    headlineAccent: '开源 AI 网关与业务应用底座',
    subtitle: '把多模型路由、流式隐私脱敏、多端 Agent 会话归档与低代码应用开发，收进一个轻量原生程序。',
    leadBold: '支持多平台原生直接运行，也支持一行命令 Docker 一键部署：',
    leadBody:
      '兼容 OpenAI 与 Anthropic 协议，请求出网自动脱敏敏感信息，对话全量存入 PostgreSQL，并可直接建表编写原生 React 业务页面。',
    heroCards: [
      ['工作流构建专属 MaaS', '智能路由 · Fusion 并行 · 429 轮询', '#gateway'],
      ['流式可逆隐私脱敏', '12 类内置规则 · 双向还原 · 零明文审计', '#privacy'],
      ['多端 Agent 记忆库', '6 款采集器 · PostgreSQL 结构化归档', '#capabilities'],
      ['GUI = MCP = 原生底座', '4 工具渐进式调用 · RBAC · React TSX', '#mcp-engine'],
    ],
    primary: '本地安装',
    secondary: '私有化 Docker 部署',
    versionNote: 'Apache-2.0 协议免费商用 · 支持 Windows / macOS / Linux 原生单文件直接运行与 Docker 部署',
    agentStripTitle: '兼容主流编程 Agent、消息入口与大模型协议',
    sections: {
      gateway: {
        eyebrow: '工作流构建专属 MAAS 模型端口',
        title: '用工作流定制并发布你的专属模型接口（MaaS）',
        desc: '基础分发通过表单直连模板开箱即用；进阶场景可在画布中把智能路由、多模型 Fusion 并行评审与外部工具串联，发布为标准 OpenAI / Anthropic 兼容模型端口供所有客户端调用。',
        cards: [
          ['表单直连与工作流 MaaS', '轻量场景填表即可转发；复杂研发或业务任务可将整条工作流封装成单一模型端点。'],
          ['多模型并行与分支挂工具', '支持主模型按需路由子模型或并行汇总交叉校验，兼容纯文本模型挂载视觉看图等分支工具。'],
          ['429 重试轮询与全量入库', '多渠道密钥聚合池自动跳过限流节点，经过 MaaS 端口的每次调用与耗时自动写入 PostgreSQL。'],
        ],
        link: ['查看 AI 聚合路由与 MaaS 工作流方案', '/templates/ai-gateway-form-router/'],
      },
      privacy: {
        eyebrow: '隐私脱敏插件 · 进程内实时过滤',
        title: '你的密钥与敏感信息，上游厂商一个也看不到',
        desc: '启用隐私脱敏插件后，请求离开网关前会在进程内自动将私钥、API Key、连接串与自定义业务词替换为确定性占位符；上游 SSE 流式返回时再实时还原回客户端，审计日志零明文保存。',
        cards: [
          ['12 类内置规则 + 自定义正则', '开箱识别 PEM/SSH 私钥、主流云/AI API Key、JWT 令牌及 URL 密码段，支持白名单与在线正则试测。'],
          ['按 Agent-Flow 主体绑定与双向还原', '可针对 codex、Claude Code 等不同主体单独绑定生效范围，按需开启“输出双向还原”或“仅占位符入库”。'],
          ['零明文脱敏日志与全链路可追溯', '脱敏日志仅留存命中规则、占位符计数与恢复策略，原始敏感明文绝不落入数据库审计表。'],
        ],
        link: ['查看流式可逆隐私脱敏架构文档', '/docs/privacy-masking/'],
      },
      memory: {
        eyebrow: '多端会话归档 · PostgreSQL 结构化记忆',
        title: '采集 6 款编程 Agent 本地记录，沉淀结构化数据库记忆',
        desc: '解决 Claude Code 默认 30 天清理本地记录、多工具会话散落割裂的问题。通过无侵入采集包将各端历史对话同步写入 PostgreSQL 物理表，支持 SQL / MCP 精准检索、权限隔离与团队日报自动生成。',
        cards: [
          ['6 款主流 Agent 官方采集', '支持 Claude Code、Codex、Google Antigravity、WorkBuddy、DeepSeek Harness 与 OpenCode。'],
          ['关系型数据表承载上下文', '用结构化 PostgreSQL 数据表替代零散 Markdown 文件堆砌，兼顾查询精度、事务一致性与角色权限。'],
          ['三级轨迹与 Langfuse 互通', '完整保留会话摘要、消息流与输入/模型/工具耗时甘特条，支持一键同步至 Langfuse 评测。'],
        ],
        link: ['查看跨 Agent 会话归档与知识库方案', '/templates/cross-agent-memory-wiki/'],
      },
      guiMcp: {
        eyebrow: 'GUI = MCP = 统一系统接口 · 细粒度 RBAC',
        title: '双端共用同一套受控 API，4 个工具按需调用全站能力',
        desc: '网关配置、工作流、数据表与前端页面底层共享同一套 REST API 与接口级 RBAC 权限开关。人在网页操作 GUI，Agent 通过 4 个渐进式 MCP 元工具（mcp_list / get / call / result）按需接管全站 287 个接口，减少 98.6% 初始上下文开销。',
        cards: [
          ['GUI 与 MCP 同权操作', '网页上能完成的建表、编排与页面开发，编程 Agent 均可通过标准接口直接代劳交付。'],
          ['渐进式发现防爆上下文', '仅暴露浏览目录、读取定义、调用执行与游标分页 4 个基础工具，避免一次性塞入上百个 Schema。'],
          ['接口级 RBAC 与配额账本', '权限精确到每张表与每个接口的 GET / POST / PATCH / DELETE，内置实时额度预留与扣费流水。'],
        ],
        link: ['阅读渐进式 MCP 与多端统一接入指南', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: 'Rust 跨平台原生 · Docker 一键部署',
        title: '原生单文件与 Docker 一键部署，在线构建并打包业务系统',
        desc: '后端预编译为单个 Rust 原生程序，Windows、macOS、Linux 免配环境解压即跑，服务端也可用一行 Docker 命令一键拉起（内置 PostgreSQL 18）。在线建表自动生成 CRUD API，原生 React TSX 页面修改实时生效免重启，整套系统可打包为 `.zip` 模板复用。',
        cards: [
          ['多平台原生 & Docker 一键部署', '告别繁琐运行环境配置与漫长源码编译：本地单文件直接运行，服务器一条 Docker 命令完整就绪。'],
          ['动态建表 + React TSX 热更', '支持普通表、树状表与文件表建模，前端直接使用 React 19 + Ant Design 源码在线定制复杂界面。'],
          ['微信接入与模板一键还原', '支持微信斜杠指令与事件中心命令行自动化；搭好的定制系统可连表带页面打包，跨环境一键恢复。'],
        ],
        link: ['浏览可一键还原的应用模板库', '/templates/'],
      },
    },
    comparison: {
      eyebrow: '开源生态定位对比',
      title: '与同类开源项目的能力边界与优势对比',
      subtitle: '1flowbase 将多协议 AI 网关、跨端会话记忆与业务应用底座整合在单个 Rust 程序中。以下列出各细分领域代表项目的定位，以及 1flowbase 的对齐能力与增量优势。',
      headers: ['对比项目 / 所属领域', '领域定位与核心能力', '1flowbase 对齐能力与核心优势'],
      rows: [
        {
          tool: 'Magpie',
          category: '本地 AI 路由网关客户端',
          positioning: '运行在个人桌面的轻量本地路由网关，支持多模型智能路由、OpenAI / Claude 协议转换与多账号快速切换。',
          sameLabel: '✓ 同样支持',
          sameText: 'Windows / macOS / Linux 本地原生直接运行、多模型智能路由、三协议互转与密钥轮询。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '内置<strong>接口级 RBAC 权限控制</strong>与成员配额账本，可从个人本地平滑升级为团队共享网关',
            '内置 <strong>Rust 流式可逆隐私脱敏</strong>与 <strong>PostgreSQL 全量会话留存</strong>，并可直接扩展业务表与前端页面',
          ],
        },
        {
          tool: 'New API / Sub2API',
          category: 'API 聚合分发与订阅号池',
          positioning: '服务端模型 API Key 聚合中转面板（New API）与多订阅账号并发池化网关（Sub2API），侧重渠道分发与计费结算。',
          sameLabel: '✓ 同样支持',
          sameText: '零工作流表单式模型分发、多账号池化轮询与 429 限流自动重试（亦可将 Sub2API 作为上游渠道接入）。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '提供<strong>完整对话三级落库</strong>与出网<strong>敏感信息流式脱敏</strong>，不止于无状态请求转发',
            '支持将多模型编排工作流发布为标准模型接口，且采用更友好的 <strong>Apache-2.0 开源协议</strong>（非 AGPL）',
          ],
        },
        {
          tool: 'NocoBase',
          category: '数据模型驱动开源低代码平台',
          positioning: '基于 Node.js 的开源无代码/低代码开发平台，擅长关系型数据建模、插件化扩展与企业管理后台搭建。',
          sameLabel: '✓ 同样支持',
          sameText: 'PostgreSQL 动态物理表建模、自动开放标准 OpenAPI 增删改查接口与页面区块化组装。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '<strong>Rust 预编译多平台原生包 + Docker 一键部署</strong>，免配置 Node 环境与漫长源码依赖编译，内存占用极低',
            '原生内置<strong>多协议 AI 网关、流式隐私脱敏、6 端会话归档与 4 工具渐进式 MCP</strong>，无需跨系统拼凑',
          ],
        },
        {
          tool: 'Supabase',
          category: '开源 PostgreSQL BaaS 后端平台',
          positioning: '面向通用 Web/移动开发的开源 BaaS，基于 PostgreSQL 提供自动 REST/GraphQL API、Auth、Storage 与 Realtime 能力。',
          sameLabel: '✓ 同样支持',
          sameText: '原生 PostgreSQL 关系型数据建模、自动生成标准 OpenAPI CRUD 接口、内置鉴权与文件存储能力。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '自托管告别 <strong>7~10 个 Docker 容器（4~8GB 空载内存）</strong>与单项目部署限制，<strong>单二进制 Rust + PostgreSQL</strong> 即可轻量运行',
            '原生内置<strong>多协议 AI 网关、流式可逆隐私脱敏、6 端 Agent 记忆、渐进式 MCP 与原生 React TSX 前端</strong>，无需再拼凑 LiteLLM + Langfuse + 管理后台',
          ],
        },
        {
          tool: 'Dify',
          category: 'LLM 工作流与 RAG 应用平台',
          positioning: '基于 Python + Docker 的可视化大模型工作流编排、文档向量检索（RAG）与对话型 AI 应用开发平台。',
          sameLabel: '✓ 同样支持',
          sameText: '可视化大模型工作流编排、条件分支、代码节点、工具调用与知识库问答发布。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '突破单一对话窗口限制：支持创建真实 <strong>PostgreSQL 业务数据表</strong>与在线热更新<strong>原生 React TSX 界面</strong>',
            '单文件免 Python 依赖部署，搭建好的完整业务系统可一键导出为 <strong>.zip 应用模板</strong>跨环境还原',
          ],
        },
        {
          tool: 'claude-mem / Mem0',
          category: 'Agent 跨会话记忆组件',
          positioning: '面向个人开发者的本地会话压缩插件（claude-mem）与面向开发集成的记忆检索 SDK（Mem0）。',
          sameLabel: '✓ 同样支持',
          sameText: '跨会话历史上下文留存、精准检索与 MCP 记忆工具暴露。',
          plusLabel: '+ 1flowbase 优势',
          plusPoints: [
            '提供 <strong>6 款主流编程 Agent 采集包</strong>，统一归档进 <strong>PostgreSQL 结构化关系表</strong>而非零散本地文件',
            '天然具备<strong>接口级权限隔离</strong>与 SQL 探索能力，可直接基于会话数据构建团队 Wiki 与工程日报应用',
          ],
        },
      ],
      sourceNote: '基于各项目公开 GitHub 仓库与官方文档整理（2026 年 12 月）。',
      moreLabel: '查看各项目详细功能对比与迁移指南',
      moreHref: '/alternatives/',
    },
    hub: {
      eyebrow: '场景模板与选型指南',
      title: '按具体场景快速上手',
      subtitle: '提供预置的数据表结构、路由配置与一键导入模板步骤。',
      cards: [
        [
          'AI 网关模板',
          '表单式多模型聚合路由与全量会话留存',
          '免工作流配置三协议互转、多 Key 轮询与 429 自动重试。',
          '/templates/ai-gateway-form-router/',
        ],
        [
          '隐私合规网关',
          '企业大模型流式可逆隐私脱敏实战',
          '请求出网自动打码敏感词与密钥，SSE 流式返回实时还原。',
          '/templates/enterprise-ai-privacy-gateway/',
        ],
        [
          '多端 Agent 记忆',
          '采集 6 款编程 Agent 对话构建 PostgreSQL 知识库',
          '告别 30 天清日志，统一归档会话并自动生成团队 Wiki 与日报。',
          '/templates/cross-agent-memory-wiki/',
        ],
        [
          '消息与事件自动化',
          '微信斜杠指令直连私有知识库与后端事件钩子',
          '在聊天窗口查资料、跑工作流与运维巡检命令。',
          '/templates/wechat-ai-assistant-event-cli/',
        ],
        [
          '网关选型对比',
          '1flowbase 对比 Magpie、New API 与 Sub2API',
          '对比本地运行、接口权限管控、会话入库、隐私脱敏与开源协议。',
          '/alternatives/new-api-sub2api-magpie/',
        ],
        [
          '低代码选型对比',
          '1flowbase 对比 NocoBase：Rust 原生与免编译一键部署优势',
          '对比安装部署门槛、内存占用、动态物理表、React TSX 热更新与模板复用。',
          '/alternatives/nocobase/',
        ],
      ],
    },
    install: {
      eyebrow: '快速部署',
      title: '多平台原生单文件即跑，或一行 Docker 命令一键部署',
      text: '桌面端可直接点击页首下载对应平台的预编译原生包（免配环境）；服务端推荐复制下方命令，一键拉起包含 PostgreSQL 18 的完整 Docker 环境：',
      note: '所有 API 密钥、脱敏策略、会话记录与业务表 100% 保存在你自己的本地设备或私有服务器中。',
      link: '浏览产品文档与模板库',
      reviewScript: '查看部署脚本源码',
      copy: '复制命令',
      copied: '已复制到剪贴板',
      copyError: '请手动选中复制',
    },
    faqEyebrow: '常见问题',
    faqTitle: '常见问题解答',
    faqs: [
      [
        '只想搭一个轻量 AI 网关在本地或团队内使用，需要配置复杂工作流吗？',
        '不需要。下载原生单文件或启动 Docker 后，使用内置的表单式网关模板填好 API Key 即可直接转发，支持 OpenAI / Anthropic 协议互转与 429 自动重试；可视化工作流仅在需要多模型串联编排时按需开启。',
      ],
      [
        '流式隐私脱敏如何做到既保护敏感数据，又不影响大模型回答的可读性？',
        '请求发出前，Rust 网关会将命中的手机号、邮箱、密钥及自定义敏感词替换为确定性占位符（覆盖正文与 MCP 工具参数）；模型 SSE 流式返回时在内存里实时拼合还原，而审计日志仅落盘脱敏后的内容。',
      ],
      [
        '为什么选择用 PostgreSQL 关系表而不是本地 Markdown 文件来存 Agent 记忆？',
        '零散文件在多端工具同步与多人协作时难以做精确检索和权限控制。将会话记录与知识结构化存入 PostgreSQL 表后，模型可通过 SQL 与渐进式 MCP 高效查询，并直接复用事务与接口级 RBAC 权限。',
      ],
      [
        '开源协议是怎么规定的？支持商业使用吗？',
        '1flowbase 社区版采用 Apache-2.0 协议开源，支持个人与商业场景免费自托管使用（除系统设置允许配置的品牌项外，请保留官方标识与链接）。面向大型组织的多租户管理等能力将在后续商业版中提供。',
      ],
    ],
    closing: {
      title: '一个轻量 Rust 程序，跑通 AI 网关、团队记忆与业务应用',
      sub: 'Apache-2.0 开源 · Rust + PostgreSQL · Windows / macOS / Linux 原生运行 & Docker',
      ctaPrimary: '查看部署命令',
      ctaSecondary: '前往 GitHub 点 Star',
    },
  },
  en: {
    title: '1flowbase — Open-Source Rust AI Gateway, Privacy Masking & App Runtime',
    h1LinkTitle: '1flowbase — Open-Source Rust AI Gateway & App Runtime',
    heroDescription:
      '1flowbase is an Apache-2.0 single-binary Rust and PostgreSQL AI gateway, streaming PII redaction proxy, cross-agent session store, and low-code app runtime. Run prebuilt native binaries on Windows, macOS, and Linux, or deploy in one click with Docker.',
    badge: 'Apache-2.0 Open Source · Rust + PostgreSQL · Native Binaries & 1-Click Docker',
    headlineDark: '1flowbase',
    headlineAccent: 'Open-Source AI Gateway & App Runtime',
    subtitle: 'Multi-model routing, streaming PII redaction, coding agent session logs, and low-code internal apps in one lightweight Rust binary.',
    leadBold: 'Run prebuilt native binaries locally or deploy with one Docker command: ',
    leadBody:
      'translate OpenAI and Anthropic protocols, mask sensitive data before outbound API calls, store full chats in PostgreSQL, and build live React TSX interfaces.',
    heroCards: [
      ['Workflow-as-MaaS', 'Smart Routing · Fusion · 429 Failover Pools', '#gateway'],
      ['Privacy Masking Plugin', '12 Built-in Rules · SSE Restore · Zero Logs', '#privacy'],
      ['Cross-Agent Memory', '6 Agent Collectors · Structured Postgres Store', '#capabilities'],
      ['GUI = MCP = App Runtime', '4 Progressive Tools · RBAC · React TSX', '#mcp-engine'],
    ],
    primary: 'Local install',
    secondary: 'Self-hosted Docker',
    versionNote: 'Apache-2.0 open source (commercial use permitted) · Native Windows, macOS & Linux binaries or Docker',
    agentStripTitle: 'COMPATIBLE WITH MODERN CODING AGENTS, IM CHANNELS & LLM PROTOCOLS',
    sections: {
      gateway: {
        eyebrow: 'WORKFLOW-AS-MAAS ENDPOINTS',
        title: 'Publish Visual Workflows as Custom MaaS Model Endpoints',
        desc: 'Route OpenAI and Anthropic protocols cleanly using the built-in form router, or publish multi-model Smart Routing and Fusion workflows behind a single standard model endpoint with automatic 429 pool failover.',
        cards: [
          ['Form Routing & Workflow MaaS', 'Start with zero-workflow form routing, then expose multi-model flows as standard OpenAI/Anthropic endpoints.'],
          ['Parallel Fusion & Sub-Model Tools', 'Orchestrate specialized sub-models or parallel reviewers while keeping client configuration down to one endpoint.'],
          ['429 Failover Pools & Full Traces', 'Automatically skip rate-limited keys in provider pools while storing every run and latency metric in PostgreSQL.'],
        ],
        link: ['Explore the AI Gateway Form Router template', '/templates/ai-gateway-form-router/'],
      },
      privacy: {
        eyebrow: 'PRIVACY MASKING PLUGIN · IN-PROCESS FILTER',
        title: 'Your Secrets Never Reach Upstream Model Providers',
        desc: 'With the Privacy Masking plugin active, 1flowbase replaces private keys, API tokens, database passwords, and custom terms with deterministic placeholders before outbound delivery, then restores them live mid-SSE stream with zero plaintext logged.',
        cards: [
          ['12 Built-in Rules + Custom Regex', 'Detects PEM/SSH keys, OpenAI/Anthropic/Cloud keys, JWTs, and DB password URIs, complete with allowlists and regex tester.'],
          ['Per-Subject Binding & Bidirectional Restore', 'Bind masking policies to specific Agent-Flow subjects like codex or Claude Code and toggle live SSE restore vs. masked storage.'],
          ['Zero-Plaintext Audit Trail', 'Redaction logs capture timestamps, matched rules, and hit counts without storing sensitive values in PostgreSQL.'],
        ],
        link: ['Read the Streaming Privacy Masking guide', '/docs/privacy-masking/'],
      },
      memory: {
        eyebrow: 'CROSS-AGENT LOGS · POSTGRESQL CONTEXT',
        title: 'Sync 6 Coding Agents into Structured PostgreSQL Memory',
        desc: 'Stop losing Claude Code transcripts after 30 days or scattering sessions across laptops. Official collectors sync local agent histories into relational PostgreSQL tables for exact SQL/MCP retrieval, access control, and Langfuse export.',
        cards: [
          ['6 Official Local Collectors', 'Native sync packages for Claude Code, Codex, Google Antigravity, WorkBuddy, DeepSeek Harness (DSH), and OpenCode.'],
          ['Structured Tables Over Loose Files', 'Store trajectories and distilled team knowledge in PostgreSQL tables instead of unindexed local Markdown folders.'],
          ['3-Tier Traces & Langfuse Sync', 'Inspect session digests, message streams, and Input / Model / Tool timing bars—or export traces straight to Langfuse.'],
        ],
        link: ['Explore the Cross-Agent Memory & Wiki template', '/templates/cross-agent-memory-wiki/'],
      },
      guiMcp: {
        eyebrow: 'GUI = MCP = UNIFIED API · ENDPOINT RBAC',
        title: 'One Governed API Shared by Browser UI and 4 Progressive MCP Tools',
        desc: 'Gateway routing, workflows, PostgreSQL tables, and React TSX pages all sit on one unified REST API and RBAC layer. Humans click in the GUI while agents operate all 287 endpoints on demand through 4 Progressive MCP meta-tools (-98.6% schema overhead).',
        cards: [
          ['Full GUI & Agent Parity', 'Every action available in the web console—from creating tables to editing React pages—is directly operable by coding agents via MCP.'],
          ['4 Meta-Tools, Zero Context Bloat', 'Exposes only mcp_list, mcp_get, mcp_call, and paginated mcp_result instead of dumping hundreds of tool schemas into prompts.'],
          ['Per-Endpoint RBAC & Spend Quotas', 'Toggle GET / POST / PATCH / DELETE permissions per table and route, backed by real-time credit reservations and ledgers.'],
        ],
        link: ['Read the Progressive MCP & Unified Gateway guide', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: 'CROSS-PLATFORM NATIVE RUST · 1-CLICK DOCKER',
        title: 'Prebuilt Native Binaries & 1-Click Docker—Build and Package Live React Apps',
        desc: 'Shipped as precompiled Rust binaries for Windows, macOS, and Linux alongside a 1-command Docker setup (with PostgreSQL 18 bundled)—no Node/Python build toolchains required. Create PostgreSQL tables with instant CRUD APIs, hot-edit React 19 TSX screens without restarts, and export entire apps as `.zip` templates.',
        cards: [
          ['Native Binaries & 1-Click Docker', 'Zero runtime dependencies or slow source builds: run the standalone executable locally or launch the full Docker stack in one command.'],
          ['Live Postgres Tables + React TSX', 'Model standard, tree, or file tables with automatic OpenAPI routes and customize frontends in React + Ant Design.'],
          ['Chat Triggers & 1-Click Templates', 'Trigger workflows and CLI checks from WeChat, and package tables, flows, and UI blocks into restorable zip templates.'],
        ],
        link: ['Browse turnkey App Templates', '/templates/'],
      },
    },
    comparison: {
      eyebrow: 'ECOSYSTEM COMPARISON',
      title: 'How 1flowbase Compares Across Open-Source Categories',
      subtitle: '1flowbase combines an AI gateway, cross-agent session store, and low-code app runtime in one Rust binary. Here is how each category leader defines its domain—and what 1flowbase matches plus adds.',
      headers: ['Project / Category', 'Domain Focus & Core Capabilities', '1flowbase Parity & Key Advantages'],
      rows: [
        {
          tool: 'Magpie',
          category: 'Local Desktop AI Router',
          positioning: 'Lightweight desktop routing client for individual developers with smart routing, OpenAI/Claude protocol translation, and multi-account switching.',
          sameLabel: '✓ Matched',
          sameText: 'Prebuilt native execution on Windows / macOS / Linux, smart model routing, 3-protocol translation, and key rotation.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            'Adds <strong>per-endpoint RBAC permissions</strong> and team spend quotas—scaling smoothly from solo laptop use to a shared team gateway',
            'Built-in <strong>reversible streaming PII redaction</strong>, <strong>PostgreSQL full-session archiving</strong>, and custom React app building',
          ],
        },
        {
          tool: 'LiteLLM / Bifrost',
          category: 'Multi-LLM Proxy Gateways',
          positioning: 'API proxy gateways focused on multi-provider forwarding, fallbacks, rate limits, and token budgets (Python SDK in LiteLLM; Go proxy in Bifrost).',
          sameLabel: '✓ Matched',
          sameText: 'Multi-provider protocol translation, round-robin key pools, and automatic 429 retry failover.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            '<strong>Single-binary Rust</strong> with zero Python/PyPI supply-chain dependencies and built-in <strong>in-process streaming PII masking</strong>',
            'Persists <strong>3-tier conversation traces in PostgreSQL</strong>, publishes multi-model workflows as endpoints, and exposes <strong>4-tool Progressive MCP</strong>',
          ],
        },
        {
          tool: 'NocoBase',
          category: 'Data-Model Open-Source Low-Code',
          positioning: 'Node.js no-code/low-code platform built around relational data modeling, plugins, and enterprise admin backoffice blocks.',
          sameLabel: '✓ Matched',
          sameText: 'Dynamic PostgreSQL table modeling, instant REST/OpenAPI CRUD endpoints, and modular UI page blocks.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            '<strong>Prebuilt Rust binaries + 1-click Docker deploy</strong>—zero Node/Yarn build steps, no giant <code>node_modules</code> trees, and minimal RAM footprint',
            'Natively integrates an <strong>AI gateway, streaming PII masking, 6 coding agent collectors, and Progressive MCP</strong> in the same runtime',
          ],
        },
        {
          tool: 'Supabase',
          category: 'Open-Source PostgreSQL BaaS',
          positioning: 'General-purpose Postgres BaaS providing auto-generated REST/GraphQL APIs, GoTrue Auth, Storage, Edge Functions, and Realtime.',
          sameLabel: '✓ Matched',
          sameText: 'Real PostgreSQL relational tables, instant OpenAPI 3.1 CRUD endpoints, built-in authentication, and file storage.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            'Replaces self-hosted <strong>7–10 Docker container stacks (4–8 GB idle RAM)</strong> and single-project Studio limits with one lightweight <strong>single-binary Rust + PostgreSQL</strong> runtime',
            'Ships with a built-in <strong>multi-protocol AI gateway, streaming PII redaction, 6-agent memory, Progressive MCP &amp; live React TSX UI</strong>—no stitching LiteLLM, Langfuse, and a separate admin frontend',
          ],
        },
        {
          tool: 'Dify',
          category: 'Visual LLM Workflow & RAG Studio',
          positioning: 'Python + Docker studio for visual prompt orchestration, vector RAG pipelines, and conversational AI web apps.',
          sameLabel: '✓ Matched',
          sameText: 'Visual multi-LLM workflow orchestration, conditional branching, code nodes, tool calling, and API publishing.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            'Goes beyond chat widgets: build real <strong>PostgreSQL business tables</strong> and live-editable <strong>native React 19 TSX dashboards</strong>',
            'Zero-Python deployment with <strong>1-click .zip template export & restore</strong> for complete custom applications',
          ],
        },
        {
          tool: 'claude-mem / Mem0',
          category: 'Cross-Session Agent Memory',
          positioning: 'Local coding session compression plugin (claude-mem) and embeddable developer memory SDK (Mem0).',
          sameLabel: '✓ Matched',
          sameText: 'Cross-session context retention, semantic/keyword lookup, and MCP memory access.',
          plusLabel: '+ 1flowbase Advantage',
          plusPoints: [
            'Ships <strong>6 official coding agent collectors</strong> syncing directly into <strong>structured PostgreSQL tables</strong> instead of loose local files',
            'Enforces <strong>endpoint-level RBAC</strong> with direct SQL exploration, powering shared team wikis and automated daily digests',
          ],
        },
      ],
      sourceNote: 'Compiled from public GitHub repositories and official documentation (Dec 2026).',
      moreLabel: 'View detailed side-by-side comparisons & migration guides',
      moreHref: '/alternatives/',
    },
    hub: {
      eyebrow: 'TEMPLATES & COMPARISON GUIDES',
      title: 'Jump Straight to Your Use Case',
      subtitle: 'Concrete PostgreSQL schemas, routing configs, and 1-click template setups.',
      cards: [
        [
          'Gateway Template',
          'Form-Based Multi-Model Router with Full Chat Logs',
          'Zero-workflow OpenAI & Anthropic translation with 429 retry pools.',
          '/templates/ai-gateway-form-router/',
        ],
        [
          'Privacy Gateway',
          'Streaming Reversible PII Redaction for Enterprise LLMs',
          'Mask PII, API keys, and custom terms outbound; restore live over SSE.',
          '/templates/enterprise-ai-privacy-gateway/',
        ],
        [
          'Agent Memory',
          'Sync 6 Coding Agents into a PostgreSQL Team Wiki',
          'Keep Claude Code & Codex history past 30 days and automate daily digests.',
          '/templates/cross-agent-memory-wiki/',
        ],
        [
          'Chat & Event Hooks',
          'Slash-Command AI Assistant & Zero-Restart Event Hooks',
          'Query private tables from chat and trigger backend workflows or CLI checks.',
          '/templates/wechat-ai-assistant-event-cli/',
        ],
        [
          'Gateway Comparison',
          '1flowbase vs. LiteLLM: Single-Binary Rust & PII Masking',
          'Compare runtime dependencies, memory footprint, redaction, and traces.',
          '/alternatives/litellm-security-alternative/',
        ],
        [
          'Low-Code Comparison',
          '1flowbase vs. NocoBase & Retool: Prebuilt Rust & 1-Click Docker',
          'Compare zero-build setup, memory footprint, live React TSX blocks, and zip templates.',
          '/alternatives/nocobase-retool/',
        ],
      ],
    },
    install: {
      eyebrow: 'QUICK DEPLOY',
      title: 'Run Prebuilt Native Binaries or Launch in One Docker Command',
      text: 'Download the standalone binary above for zero-dependency desktop use, or run the command below to launch 1flowbase with PostgreSQL 18 bundled in Docker:',
      note: '100% of your API keys, redaction rules, session logs, and PostgreSQL tables remain on your own machine or private server.',
      link: 'Browse docs & templates',
      reviewScript: 'Inspect deploy script',
      copy: 'Copy',
      copied: 'Copied',
      copyError: 'Select manually to copy',
    },
    faqEyebrow: 'FAQ',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      [
        'Do I need to build visual workflows if I just want a simple AI gateway?',
        'No. Download the standalone binary or start Docker, fill in your API keys in the built-in form template, and start routing across OpenAI and Anthropic protocols with 429 failover immediately. Visual workflows are optional for multi-model orchestration.',
      ],
      [
        'How does Streaming Privacy Masking protect secrets without breaking responses?',
        'Before outbound calls, the in-process Rust filter replaces emails, phone numbers, API keys, and custom terms with deterministic placeholders across prompts and MCP/tool arguments. As SSE chunks stream back, placeholders are restored in memory while audit logs store zero plaintext.',
      ],
      [
        'Why store coding agent context in PostgreSQL tables instead of Markdown files?',
        'Loose Markdown files become hard to query and govern across multiple tools and teammates. Relational PostgreSQL tables give models exact SQL and Progressive MCP lookups, atomic updates, and role-based access control.',
      ],
      [
        'What is the open-source license, and is commercial self-hosting allowed?',
        '1flowbase Community Edition is licensed under Apache-2.0 and free for personal and commercial self-hosted use (please retain official branding outside configurable system settings). Enterprise multi-tenancy is planned as a future commercial tier.',
      ],
    ],
    closing: {
      title: 'One Lightweight Rust Binary for Your AI Gateway, Memory & Internal Apps',
      sub: 'Apache-2.0 Open Source · Rust + PostgreSQL · Native Windows, macOS & Linux Binaries or Docker',
      ctaPrimary: 'Quick Deploy',
      ctaSecondary: 'Star on GitHub',
    },
  },
};
