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
  heroChips: [string, string][];
  primary: string;
  secondary: string;
  versionNote: string;
  agentStripTitle: string;
  modelStripTitle: string;
  sections: {
    memory: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    superagent: {
      eyebrow: string;
      title: string;
      desc: string;
      cards: [string, string][];
      link: [string, string];
    };
    mcpChat: {
      eyebrow: string;
      title: string;
      desc: string;
      link: [string, string];
    };
    apps: {
      eyebrow: string;
      title: string;
      desc: string;
      tabs: [string, string, string];
      link: [string, string];
    };
    governance: {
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
    rows: [string, string, string, string][];
    sourceNote: string;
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
    title: '1flowbase — Rust 开源自托管 AI 网关、渐进式 MCP 与应用底座',
    h1LinkTitle: '1flowbase — Rust 开源自托管 AI 网关与 MCP 应用底座',
    heroDescription:
      '1flowbase 是基于 Rust 与 PostgreSQL 的开源单二进制 AI 网关、4 元工具渐进式 MCP 引擎与应用运行时（Apache-2.0）。零 Python 运行时依赖，统一纳管 Claude Code、OpenClaw、Codex 与团队多模型路由、三级轨迹留存与 React TSX 业务系统。',
    badge: 'Apache-2.0 开源 · 单体 Rust + PostgreSQL · 零 Python 依赖',
    headlineDark: '1flowbase ',
    headlineAccent: 'Rust AI 网关与 MCP 应用底座',
    subtitle: '把多模型网关、Agent 三级轨迹、渐进式 MCP 与可交互业务系统合进一个开源单二进制运行时。',
    leadBold: '专为 Claude Code、OpenClaw、Codex 开发者与企业私有化交付打造：',
    leadBody:
      '一条 Docker 命令即可自托管，支持 OpenAI / Anthropic 三协议互转、PostgreSQL 完整会话归档、4 元工具渐进式 MCP（削减 98.6% 初始工具定义）、热发布工作流与原生 React TSX 自定义页面。',
    heroChips: [
      ['AI Gateway', '三协议互转 · 智能路由 · 429 重试轮询'],
      ['应用运行时', 'PostgreSQL 动态表 · 热工作流 · React TSX'],
      ['GUI 与渐进式 MCP', '4 元工具不爆上下文 · 接口级 RBAC'],
    ],
    primary: '前往 GitHub · Star',
    secondary: '一行 Docker 部署',
    versionNote: 'Apache-2.0 免费商用 · 私有化零数据外泄 · 支持 Docker 与 Windows / macOS / Linux 原生运行',
    agentStripTitle: '无缝接入主流研发 AGENT 与通讯入口',
    modelStripTitle: '兼容主流大模型协议与内网私有推理端点',
    sections: {
      memory: {
        eyebrow: '三级会话轨迹与真实评测闭环',
        title: '自动留存网关调用与本地 Agent 完整运行轨迹',
        desc: '经过网关的每次请求都按三级明细写入 PostgreSQL；本地 Claude Code、Codex、DSH 与 OpenCode 也可通过无侵入采集 CLI 同步归档，直接用于 Token 成本拆解、Badcase 复盘与 Langfuse 评测。',
        cards: [
          ['三级轨迹全链路回放', '从会话摘要、完整消息流到底层请求载荷与输入/模型/工具耗时甘特条，排障有据可查。'],
          ['端侧 CLI 无侵入归档', '无需改动开发机代理配置，一键把多台机器上的研发 Agent 历史对话汇聚进私有库。'],
          ['开放查询 API 与日报自动化', '所有会话轨迹表默认开放标准接口，可直接交由定时工作流生成 Token BOM 与每日工程报告。'],
        ],
        link: ['阅读 Claude Code Agent Token BOM 与轨迹复盘指南', '/docs/token-bom/'],
      },
      superagent: {
        eyebrow: '热发布工作流 · 事件中心 · 业务集成',
        title: '无需重启服务的热发布工作流与事件驱动后端',
        desc: 'React TSX 区块负责业务界面，工作流则在不重启服务的前提下动态发布同步/异步 REST API，支持请求前后事件钩子、JS/SQL 确定性节点、老系统封装与微信指令唤醒。',
        cards: [
          ['请求前/响应后事件钩子', '业务记录入库或文件上传完成后瞬间触发下游解析流程，告别脆弱的定时轮询脚本。'],
          ['热发布自定义 REST API', '可视化串联 SQL、JS、条件分支与多模型节点，即时生效，无需重新编译后端。'],
          ['微信斜杠指令直连工作流', '接入日常高频通讯工具，发送一条自定义 /指令 即可驱动后台工作流并将结果写入数据表。'],
        ],
        link: ['查看私有化网关与运行时完整功能规格', '/features/'],
      },
      mcpChat: {
        eyebrow: '渐进式 MCP 引擎 · 人机同源协同',
        title: '用 4 个元工具接管 287 个系统接口，告别 MCP 上下文爆炸',
        desc: '传统 MCP 把上百个接口 Schema 一次性塞进系统提示词，既烧 Token 又拖垮工具选择准确率。1flowbase 只向 Agent 暴露 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具，初始工具定义条目直降 98.6%，大返回值自动游标分页。',
        link: ['阅读 Claude Code / OpenClaw / Codex 统一网关与渐进式 MCP 实战', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: '超越纯聊天框 · 从日志长出业务系统',
        title: '在同一个数据库与运行时上，几天交付生产级业务页面',
        desc: '动态创建 PostgreSQL 物理表即自动生成 OpenAPI 3.1 接口，配合热工作流与原生 React 19 + Ant Design TSX 区块，既适合团队内部工具，也适合 FDE 客户内网驻场交付。',
        tabs: ['GitHub 官方日榜（导出海报）', '标书规则审校与逐页解析', '研发交付日报 · Daily Reports'],
        link: ['了解 FDE 前线部署工程师内网交付架构', '/forward-deployed-engineering/'],
      },
      governance: {
        eyebrow: '内网安全合规 · 多空间与接口级治理',
        title: '精细到单个 REST 接口的人机同源 RBAC 与额度账本',
        desc: '满足企业与多部门内网安全边界：多工作空间严格隔离，角色开关精确到每一个 GET / POST / PATCH / DELETE 接口，人类操作界面与 MCP Agent 共享同一套鉴权与实时扣费流水。',
        cards: [
          ['接口级 RBAC 权限开关', '按动态物理表、扩展路由与系统设置逐项授权，最小权限原则开箱即用。'],
          ['人机同源安全护栏', 'Agent 通过渐进式 MCP 执行任何操作均继承操作员角色边界，杜绝越权改表或删库。'],
          ['实时额度预留与审计流水', '内置运行中配额冻结、按次自动结算、充值与退款账本，清晰分摊部门模型成本。'],
        ],
        link: ['浏览五大生产级落地场景与演进路径', '/use-cases/'],
      },
    },
    comparison: {
      eyebrow: '生态选型对照',
      title: '1flowbase 与常见开源 AI 工具的能力边界对比',
      subtitle: '客观列出各项目最擅长的核心定位，帮你判断独立替代还是上下游组合使用。',
      headers: ['产品名称', '核心定位与优势', '1flowbase 的差异化能力与协同方式'],
      rows: [
        [
          'LiteLLM',
          'Python 多模型 API 代理网关',
          '上游模型覆盖广、Python 生态成熟，专注 API 转发、预算与限流。',
          '采用单体 Rust 编译（零 Python 运行时依赖链，规避 PyPI 供应链风险），并在网关之上内置 PostgreSQL 三级轨迹、4 元工具 MCP 与 React 业务层。',
        ],
        [
          'Dify',
          'LLM 工作流与 RAG 应用编排平台',
          '可视化 Prompt 编排、知识库 RAG 管道与对话型应用模板非常成熟。',
          '不止做对话型应用，内置 PostgreSQL 动态物理表、原生 React TSX 自定义界面与渐进式 MCP，适合交付多人协作的完整业务系统。',
        ],
        [
          'Langfuse',
          'LLM 可观测性与评测分析平台',
          '专注链路追踪（Tracing）、Prompt 版本管理与在线评测指标。',
          '支持将 1flowbase 留存的三级轨迹一键导出至 Langfuse 深度评测；同时可直接在 1flowbase 内基于会话与业务表搭建运行应用。',
        ],
        [
          'NocoBase',
          '数据模型驱动的开源低代码平台',
          '关系型建模与标准化企业表单、传统管理后台搭建完备。',
          '单体 Rust 原生架构，内建多协议 AI Gateway、三级 Agent 轨迹入库、事件钩子与渐进式 MCP，面向 AI 原生业务协同。',
        ],
        [
          'Magpie',
          'AI 自动路由与多账号反代网关',
          '模型网关层的自动路由与多账号反代体验轻快（不含数据库与界面层）。',
          '可作为上游模型源接入；由 1flowbase 承接接口级 RBAC、三级轨迹入库、工作流与自定义业务页面交付。',
        ],
        [
          'DSH (DeepSeek Harness)',
          '个人可扩展 Agent 工作台',
          '面向个人开发者高度灵活，适合自由组合插件打造本地单人工作台。',
          '补齐多人工作空间、接口级权限与私有化底座，并可通过采集 CLI 集中归档团队多端 DSH 运行轨迹。',
        ],
      ],
      sourceNote:
        '数据来源：各项目公开 GitHub 仓库及官方文档核对（核对日期：2026-12-06）。1flowbase 基于 Apache-2.0 协议开源免费（0 许可费），自托管仅需自有服务器与上游模型调用费。',
    },
    hub: {
      eyebrow: '热门实战与深度指南',
      title: '按你的真实痛点直接上手',
      subtitle: '从 LiteLLM Rust 替代、Claude Code / OpenClaw 统一接入，到多模型智能路由与内网 FDE 交付，全部配齐可复现步骤。',
      cards: [
        [
          '高意图选型',
          'Rust 单二进制替代 LiteLLM：更轻、更可控的开源 AI 与 MCP 网关',
          '对比 Python 代理与单体 Rust 运行时在供应链安全、内存开销、三级日志与 MCP 治理上的差异，附迁移与部署步骤。',
          '/blog/rust-litellm-alternative-ai-mcp-gateway/',
        ],
        [
          'Agent 实战',
          '一套自托管网关管齐 Claude Code、OpenClaw 与 Codex',
          '用单一端点打通三协议模型、归档全部三级会话与 Token 账单，并用 4 元工具渐进式 MCP 省掉 98.6% 工具上下文。',
          '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
        ],
        [
          '路由教程',
          '单接口多模型：大模型智能路由与工具循环实战',
          '让客户端只连一个模型名，后台自动按任务分发给不同专长模型执行工具循环并留存完整链路日志。',
          '/docs/smart-routing/',
        ],
        [
          '视觉扩展',
          '让 GLM / DeepSeek 等纯文本模型在 Claude Code 里看图',
          '通过工作流把推理模型与视觉工具组合成单一虚拟模型，不改客户端代码即刻获得多模态能力。',
          '/docs/glm-vision/',
        ],
        [
          '多模型评审',
          'Fusion 并行工作流：把多模型评审团封装成一个可观测虚拟模型',
          '并行分发给多个模型交叉核验、汇总输出，全链路耗时与分支结果一目了然。',
          '/docs/fusion-workflow/',
        ],
        [
          '内网交付',
          'FDE 前线部署工程师平台：数天交付客户内网 AI 业务系统',
          '结合动态物理表、老系统 API 二次封装、原生 React TSX 页面与接口级 RBAC，告别一次性外包胶水代码。',
          '/forward-deployed-engineering/',
        ],
      ],
    },
    install: {
      eyebrow: '极速自托管',
      title: '一行命令在本地或服务器启动 1flowbase',
      text: '运行下方官方 Docker 脚本，几分钟内拉起完整服务（内置 PostgreSQL 18）；API 密钥、三级轨迹与业务数据 100% 留在你的机器上。',
      note: '要求：Docker 与 Docker Compose；也可以通过首屏下载 macOS / Linux / Windows 原生单二进制包连接已有 PostgreSQL。',
      link: '查阅完整文档目录',
      reviewScript: '审阅官方部署脚本源码',
      copy: '复制命令',
      copied: '已复制到剪贴板',
      copyError: '请手动选中复制',
    },
    faqEyebrow: '常见问题',
    faqTitle: '部署、选型与开源许可常见问题',
    faqs: [
      [
        '1flowbase 和普通的 LLM 代理（如 LiteLLM / One API）最大的区别是什么？',
        '普通代理只负责转发模型请求；1flowbase 是单二进制 Rust 编写的一体化运行时——除了三协议 AI 网关、智能路由与重试轮询，还把完整三级会话存入 PostgreSQL，并提供动态物理表、热发布工作流、原生 React TSX 页面与 4 元工具渐进式 MCP。',
      ],
      [
        '为什么选择 Rust 单二进制架构而不是 Python？',
        '单体 Rust 编译产物启动快、内存占用低、无需维护庞大的 Python 运行时依赖树，天然降低第三方包供应链风险，也更适合政企隔离内网与长期稳定运行。',
      ],
      [
        'Claude Code、OpenClaw 和 Codex 可以直接接入吗？',
        '可以。只需将客户端的 ANTHROPIC_BASE_URL 或 OPENAI_BASE_URL 指向 1flowbase 发布的模型端点即可无感知接入，同时支持通过采集 CLI 将本地历史会话归档进 PostgreSQL 并导出至 Langfuse。',
      ],
      [
        '4 元工具渐进式 MCP 如何避免上百个接口撑爆上下文？',
        '1flowbase 不把全部接口 Schema 一次性塞入系统提示词，而是只注册 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具（相比默认 287 个接口全量注入减少 98.6% 初始工具定义），按需发现、精准拉取并对大返回值游标分页。',
      ],
      [
        '开源免费吗？允许商业交付与二次开发吗？',
        '完全免费。1flowbase 基于宽松的 Apache-2.0 协议开源（0 软件许可费，不限用户数与工作空间），允许企业自用、商业驻场交付与二次开发。',
      ],
      [
        '当前版本还有哪些正在完善的能力边界？',
        '开箱即用的行业应用模板库，以及零源码上下文自动构建超复杂多页前端的能力仍在持续演进中（核对日期：2026-12-06）。构建复杂定制页面时，推荐将 Claude Code 或 Codex 通过渐进式 MCP 连入实例协同开发。',
      ],
    ],
    closing: {
      title: '把模型路由、Agent 日志与业务应用收进一套开源 Rust 底座',
      sub: 'Apache-2.0 开源免费 · 单体 Rust + PostgreSQL 18 · 支持 Docker、Linux、macOS 与 Windows。',
      ctaPrimary: '一行命令部署',
      ctaSecondary: '前往 GitHub 点 Star',
    },
  },
  en: {
    title: '1flowbase — Self-Hosted Rust AI & MCP Gateway + App Runtime',
    h1LinkTitle: '1flowbase — Self-Hosted Rust AI Gateway and Progressive MCP Runtime',
    heroDescription:
      '1flowbase is an Apache-2.0, single-binary Rust and PostgreSQL AI Gateway, Progressive MCP engine, and app runtime. Unify OpenAI & Anthropic protocols for Claude Code, OpenClaw, and Codex with 3-tier traces, dynamic tables, and React TSX UIs.',
    badge: 'Apache-2.0 Open Source · Single Rust Binary + PostgreSQL',
    headlineDark: '1flowbase',
    headlineAccent: 'Rust AI Gateway & MCP Runtime',
    subtitle: 'Self-hosted, single-binary alternative to Python LLM proxies and brittle AI glue code.',
    leadBold: 'Built for Claude Code, OpenClaw, Codex, and production engineering teams: ',
    leadBody:
      'translate OpenAI and Anthropic protocols, store 3-tier traces in PostgreSQL, cut MCP tool bloat by 98.6% with 4 progressive meta-tools, and ship live React TSX apps behind endpoint-level RBAC.',
    heroChips: [
      ['AI Gateway', '3-Protocol Routing · Fusion · 429 Failover'],
      ['App Runtime', 'Live Postgres Tables · Hot Flows · React TSX'],
      ['GUI & Progressive MCP', '4 Meta-Tools (-98.6% Schemas) · Endpoint RBAC'],
    ],
    primary: 'Star on GitHub',
    secondary: '1-Line Docker Deploy',
    versionNote: 'Apache-2.0 ($0 license) · Zero Python runtime dependencies · Docker, Linux, macOS & Windows',
    agentStripTitle: 'WORKS WITH CODING AGENTS, LOCAL RUNNERS & IM CHANNELS',
    modelStripTitle: 'UNIFIES FRONTIER APIs & PRIVATE MODEL ENDPOINTS',
    sections: {
      memory: {
        eyebrow: '3-TIER TRAJECTORY MEMORY & PRODUCTION EVALS',
        title: 'Store Every Gateway Call and Local Agent Session in PostgreSQL',
        desc: 'Every call through the gateway is recorded across three inspection tiers in PostgreSQL, while zero-proxy CLI collectors sync local Claude Code, Codex, DSH, and OpenCode sessions for Token BOM audits and Langfuse evals.',
        cards: [
          ['3-tier trajectory replay', 'Inspect session digests, full message streams, raw payloads, and Input / Model / Tool latency Gantt bars in one console.'],
          ['Zero-proxy CLI collectors', 'Archive coding agent histories from developer machines straight into your own database without breaking local proxy setups.'],
          ['SQL-ready memory & APIs', 'Query conversation tables over standard REST or SQL to track token spend drivers and generate automated daily engineering digests.'],
        ],
        link: ['Read the Claude Code Token BOM & trace audit guide', '/docs/token-bom/'],
      },
      superagent: {
        eyebrow: 'HOT WORKFLOWS · EVENT HOOKS · IM CHANNELS',
        title: 'Publish Zero-Restart Backend APIs and Event-Driven Workflows',
        desc: 'Extend backend logic without recompiling or restarting the server: compose SQL, JavaScript, loops, and multi-model branches, wrap legacy HTTP APIs, intercept pre/post API hooks, or trigger runs via slash commands.',
        cards: [
          ['Pre and post API event hooks', 'Fire parsing, validation, or audit pipelines the millisecond a record or file lands—no brittle cron polling loops.'],
          ['Zero-downtime REST extensions', 'Define custom input/output schemas visually and publish production REST endpoints immediately.'],
          ['Messaging slash commands', 'Trigger governed backend workflows directly from chat channels and persist structured outputs to PostgreSQL.'],
        ],
        link: ['Inspect all gateway and runtime specifications', '/features/'],
      },
      mcpChat: {
        eyebrow: 'PROGRESSIVE MCP ENGINE · HUMAN-AGENT PARITY',
        title: '4 Meta-Tools Replace 287 Endpoint Schemas (-98.6% Context Bloat)',
        desc: 'Stuffing hundreds of MCP tool schemas into every prompt burns tokens and degrades tool selection. 1flowbase exposes just four meta-tools—mcp_list, mcp_get, mcp_call, and cursor-paginated mcp_result—so Agents discover APIs on demand under the exact same RBAC as human users.',
        link: ['Read the Claude Code, OpenClaw & Codex unified gateway guide', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: 'BEYOND CHATBOXES · LIVE BUSINESS APPS',
        title: 'Turn Stored AI Data into Real Multi-User Apps in Days',
        desc: 'Spin up physical PostgreSQL tables with instant OpenAPI 3.1 CRUD, attach hot workflows, and build native React 19 + Ant Design TSX screens—ideal for internal ops tools and Forward-Deployed Engineering (FDE) delivery.',
        tabs: ['GitHub Trending (Poster Export)', 'Bid Document Compliance Audit', 'Automated Engineering Reports'],
        link: ['Explore the Forward-Deployed Engineering (FDE) delivery architecture', '/forward-deployed-engineering/'],
      },
      governance: {
        eyebrow: 'ON-PREM SECURITY · MULTI-USER GOVERNANCE & RBAC',
        title: 'Per-Endpoint RBAC and Credit Ledgers Shared by Humans and Agents',
        desc: 'Run behind your own firewall with multi-workspace isolation, server-vaulted API keys, and granular GET / POST / PATCH / DELETE switches enforced identically across the web UI and Progressive MCP.',
        cards: [
          ['Per-endpoint RBAC toggles', 'Control read and write permissions down to individual PostgreSQL tables, custom APIs, and admin routes.'],
          ['Unified human & Agent guardrails', 'MCP Agents inherit the calling operator’s role bounds, preventing unauthorized schema changes or record deletes.'],
          ['Credit reservation & audit ledger', 'Track in-flight holds, per-call deductions, and workspace spend limits natively in PostgreSQL.'],
        ],
        link: ['Browse five production deployment use cases', '/use-cases/'],
      },
    },
    comparison: {
      eyebrow: 'ECOSYSTEM COMPARISON',
      title: 'How 1flowbase Compares with LiteLLM, Dify, Langfuse & More',
      subtitle: 'Clear architectural boundaries so you know when to replace a tool and when to pair them.',
      headers: ['Project', 'Primary Focus & Strengths', '1flowbase Distinction & Synergy'],
      rows: [
        [
          'LiteLLM',
          'Python multi-LLM API proxy',
          'Wide provider coverage and mature Python proxy ecosystem for forwarding and budgets.',
          'Single compiled Rust binary with zero Python runtime dependency tree, plus built-in PostgreSQL 3-tier traces, 4-tool Progressive MCP, dynamic tables, and React TSX UIs.',
        ],
        [
          'Dify',
          'Visual LLM workflow & RAG studio',
          'Strong visual prompt flows, RAG pipelines, and chat-centric app templates.',
          'Extends past chat templates with physical PostgreSQL business tables, editable native React TSX pages, and Progressive MCP for multi-user operational software.',
        ],
        [
          'Langfuse',
          'LLM observability & eval platform',
          'Purpose-built tracing, prompt versioning, and LLM-as-a-Judge evaluation pipelines.',
          'Export 1flowbase 3-tier traces straight into Langfuse for deep evals, while running live gateways, workflows, and business apps inside 1flowbase.',
        ],
        [
          'NocoBase',
          'Data-model low-code platform',
          'Mature relational modeling and standardized admin CRUD panels.',
          'Compiled natively in Rust with an integrated 3-protocol AI Gateway, Agent trace store, event hooks, and Progressive MCP.',
        ],
        [
          'Magpie',
          'AI auto-router & multi-account proxy',
          'Lightweight routing and multi-account reverse proxy without database or UI layers.',
          'Can sit upstream as a provider while 1flowbase handles endpoint RBAC, trace persistence, workflows, and custom React apps.',
        ],
        [
          'DSH (DeepSeek Harness)',
          'Personal Agent workbench',
          'Highly flexible local plugin workbench for solo developers.',
          'Adds multi-user workspaces, endpoint RBAC, and CLI collectors to centralize team DSH runs in one shared instance.',
        ],
      ],
      sourceNote:
        'Verified against public GitHub repositories and official docs on 2026-12-06. 1flowbase is free ($0 software license) under Apache-2.0.',
    },
    hub: {
      eyebrow: 'PRACTICAL GUIDES & COMPARISONS',
      title: 'Start with the Problem You Are Solving Today',
      subtitle: 'Step-by-step architecture guides, tool comparisons, and copy-paste deployment playbooks.',
      cards: [
        [
          'Comparison',
          'Single-Binary Rust Alternative to LiteLLM with Built-In MCP',
          'Why teams move from Python proxy dependency trees to a compiled Rust gateway with PostgreSQL traces and 4-tool Progressive MCP.',
          '/blog/rust-litellm-alternative-ai-mcp-gateway/',
        ],
        [
          'Agent Ops',
          'One Self-Hosted Gateway for Claude Code, OpenClaw & Codex',
          'Point local coding agents at one private endpoint for 3-protocol routing, 3-tier PostgreSQL logs, token budgets, and Progressive MCP.',
          '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
        ],
        [
          'Routing Guide',
          'Configure Smart LLM Routing Behind One Virtual Model',
          'Keep one stable model ID in your client while delegating sub-tasks to specialized tool-loop branch models.',
          '/docs/smart-routing/',
        ],
        [
          'Multimodal',
          'Give Text Models Like GLM & DeepSeek Vision Inside Claude Code',
          'Compose a text reasoning model with vision tools in a workflow and expose the result as a single Claude-compatible endpoint.',
          '/docs/glm-vision/',
        ],
        [
          'Workflows',
          'Build Multi-Model Fusion Review Panels as Observable Virtual Models',
          'Fan out to parallel models, synthesize one answer, and inspect every branch latency and token count.',
          '/docs/fusion-workflow/',
        ],
        [
          'Field Delivery',
          'Forward-Deployed Engineering (FDE) Inside Private Client VPCs',
          'Replace bespoke consulting glue code with live Postgres tables, legacy API wrappers, React TSX blocks, and endpoint RBAC.',
          '/forward-deployed-engineering/',
        ],
      ],
    },
    install: {
      eyebrow: 'SELF-HOST IN MINUTES',
      title: 'Deploy 1flowbase Locally or Inside Your VPC in One Command',
      text: 'Run the official Docker script to launch the complete stack with PostgreSQL 18. API keys, 3-tier traces, and business tables stay 100% private.',
      note: 'Requires Docker & Docker Compose, or download the native Rust binary for macOS, Linux, or Windows from the hero picker.',
      link: 'Browse documentation',
      reviewScript: 'Inspect deploy script',
      copy: 'Copy',
      copied: 'Copied',
      copyError: 'Select manually to copy',
    },
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Architecture, Licensing, and Self-Hosting FAQ',
    faqs: [
      [
        'How is 1flowbase different from a standard LLM proxy like LiteLLM?',
        'A proxy mainly forwards API requests. 1flowbase is a single-binary Rust runtime that pairs a 3-protocol AI Gateway with 3-tier PostgreSQL trajectory storage, hot-published workflows, dynamic business tables, React TSX UIs, and 4-tool Progressive MCP.',
      ],
      [
        'Why Rust instead of a Python gateway?',
        'A compiled Rust binary starts fast, uses a fraction of the memory, and avoids sprawling runtime package trees—making air-gapped VPC deployments and supply-chain audits dramatically simpler.',
      ],
      [
        'Can Claude Code, OpenClaw, and Codex connect without code changes?',
        'Yes. Point ANTHROPIC_BASE_URL or OPENAI_BASE_URL to your published 1flowbase endpoint to get unified routing, retry pools, and automatic 3-tier PostgreSQL logging immediately.',
      ],
      [
        'How does Progressive MCP prevent context window bloat?',
        'Instead of injecting hundreds of endpoint schemas into every prompt, 1flowbase registers only four meta-tools—mcp_list, mcp_get, mcp_call, and cursor-paginated mcp_result—cutting initial tool definitions by 98.6% (4 vs 287 endpoints).',
      ],
      [
        'Is 1flowbase free for commercial and enterprise self-hosting?',
        'Yes. 1flowbase is 100% open-source under the permissive Apache-2.0 license ($0 software fee, no seat or workspace limits) for commercial, internal, and client-site deployments.',
      ],
      [
        'What capabilities are still in progress?',
        'Turnkey industry templates and zero-source-context generation for complex multi-page frontends remain in active development (verified 2026-12-06). For complex UIs today, connect Claude Code or Codex over Progressive MCP to co-build inside your workspace.',
      ],
    ],
    closing: {
      title: 'Own Your AI Gateway, Agent Traces, and App Stack in One Rust Binary',
      sub: 'Apache-2.0 Open Source ($0) · Rust + PostgreSQL 18 · Docker, Linux, macOS & Windows.',
      ctaPrimary: '1-Line Docker Deploy',
      ctaSecondary: 'Star on GitHub',
    },
  },
};
