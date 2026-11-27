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
    title: '企业 AI 应用底座 - 开源私有化网关、MCP 与 FDE 交付 | 1flowbase',
    h1LinkTitle: '1flowbase 开源私有化企业 AI 应用底座',
    heroDescription:
      '1flowbase 是基于 Rust 与 PostgreSQL 的开源企业 AI 应用底座，提供私有化 AI 网关、动态物理数据表、热发布工作流、原生 React TSX 自定义页面、渐进式 MCP 与接口级 RBAC 权限治理，服务企业 AI 落地与 FDE 现场交付。',
    badge: '开源私有化 · Rust + PostgreSQL · Apache-2.0',
    headlineDark: '企业 AI ',
    headlineAccent: '应用底座',
    subtitle: '专为企业 AI 生产落地与 FDE（前线部署工程师）打造的开源私有化企业 AI 应用底座。',
    leadBold: '1flowbase 作为基于 Rust 与 PostgreSQL 的开源企业 AI 应用底座，一体化集成多模型 AI 网关、动态物理表、热发布工作流与原生 React 页面。',
    leadBody:
      '输入一行 Docker 部署命令或接入一个模型端点，即可获得全链路轨迹留存、4 元工具渐进式 MCP 与接口级 RBAC 护栏，解决企业 AI 原型难以在内网转化为生产系统的断层问题。',
    heroChips: [
      ['AI Gateway', '多模型智能路由 · 全量轨迹留存'],
      ['企业化转化底座', '动态物理表 · 热工作流 · React'],
      ['GUI 与渐进式 MCP', '人机同源协同 · 接口级 RBAC'],
    ],
    primary: '本地安装',
    secondary: '私有化 Docker 部署',
    versionNote: 'Apache-2.0 开源免费（$0 许可费） · 单体 Rust 编译 · 支持 Windows / macOS / Linux 与内网 Docker',
    agentStripTitle: '无缝接入一线研发 AGENT 与企业交互渠道',
    modelStripTitle: '兼容主流大模型协议与私有化推理端点',
    sections: {
      memory: {
        eyebrow: '全链路轨迹留存与真实评测闭环',
        title: '企业 AI 应用底座自动留存三级会话与 Agent 轨迹',
        desc: '经过网关的每次模型调用自动按三级轨迹写入 PostgreSQL；本地 Claude Code、Codex、DSH 与 OpenCode 也可通过轻量采集 CLI 无侵入归档，直接支撑 Badcase 复盘与 Langfuse 评测。',
        cards: [
          ['三级轨迹全链路回放', '从会话摘要、完整消息流到底层请求载荷与输入/模型/工具耗时甘特条，现场排障清晰可查。'],
          ['端侧 CLI 无侵入归档', '无需改动现有开发机代理设置，一键把多终端研发 Agent 历史对话同步汇聚至私有数据库。'],
          ['轨迹数据开放查询 API', '所有聊天记录表默认开放标准接口，可交由定时工作流进行 Token 成本归因与研发交付日报生成。'],
        ],
        link: ['阅读 Agent Token 成本归因与轨迹复盘指南', '/docs/token-bom/'],
      },
      superagent: {
        eyebrow: '热发布工作流 · 事件中心 · 业务集成',
        title: '无需重启服务的热发布工作流与事件驱动后端',
        desc: 'React TSX 区块负责前端界面扩展，工作流则在不重启后端的前提下动态发布同步或异步业务 API，支持请求前后事件钩子、JS/SQL 确定性节点与微信指令唤醒。',
        cards: [
          ['请求前/响应后事件钩子', '业务记录入库或标书文件上传完成瞬间自动触发下游解析工作流，告别脆弱的定时轮询脚本。'],
          ['热发布自定义业务 API', '无需停机重新编译，可视化串联 SQL、JS、条件分支与多模型节点，即时发布生产级 REST 接口。'],
          ['微信斜杠指令直连工作流', '接入日常高频使用的企业通讯入口，发送一条自定义 /指令 即可驱动后台工作流并返回精简结论。'],
        ],
        link: ['查看私有化 AI 网关与应用运行时完整功能', '/features/'],
      },
      mcpChat: {
        eyebrow: '渐进式 MCP 引擎 · 人机同源协同',
        title: '4 元工具渐进式 MCP 接管数百个企业系统接口',
        desc: '传统 MCP 将上百个接口 Schema 一次性塞入系统提示词，既消耗 Token 又降低推理准确率。1flowbase 仅注册 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具，相比默认 287 个系统接口全量注入减少 98.6% 初始工具定义条目。',
        link: ['学习大模型智能路由与工具挂载实操教程', '/docs/smart-routing/'],
      },
      apps: {
        eyebrow: 'FDE 现场交付与自定义页面沉淀',
        title: '在企业 AI 应用底座上快速长出生产级业务系统',
        desc: '告别每次驻场都从零手搓胶水代码的外包陷阱：PostgreSQL 动态物理表自动开放 OpenAPI 3.1 接口，配合热工作流与原生 React TSX 自定义页面，在数天内完成可复用的企业业务交付。',
        tabs: ['GitHub 官方日榜（导出海报）', '标书规则审校与逐页解析', '研发交付日报 · Daily Reports'],
        link: ['查看 FDE 前线部署工程师企业现场交付架构', '/forward-deployed-engineering/'],
      },
      governance: {
        eyebrow: '企业内网合规 · 多空间与接口级治理',
        title: '精细到单个 API 的人机同源 RBAC 与额度账本',
        desc: '满足政企与多部门内网安全验收：多工作空间严格隔离上下文，角色权限开关精确到每一个 GET/POST/PATCH/DELETE 接口，人类用户与 MCP Agent 共享同一套鉴权边界与实时扣费流水。',
        cards: [
          ['接口级 RBAC 权限开关', '按动态物理表、扩展路由与后台设置逐项勾选接口权限，最小权限原则开箱即用。'],
          ['人机同源安全护栏', 'Agent 通过渐进式 MCP 执行任何操作均继承当前操作员角色边界，杜绝越权改表或删库。'],
          ['实时额度预留与审计流水', '内置运行中配额冻结、按次自动结算、充值与退款账本，支撑部门成本分摊与商业化运营。'],
        ],
        link: ['浏览从统一模型入口到业务系统的企业 AI 落地场景', '/use-cases/'],
      },
    },
    comparison: {
      eyebrow: '生态选型对照',
      title: '企业 AI 应用底座与常见开源产品的事实对比',
      subtitle: '明确界定各工具的核心能力边界，便于企业架构师与 FDE 团队独立选型或上下游组合接入。',
      headers: ['产品名称', '核心定位与优势', '1flowbase 的差异化能力与协同方式'],
      rows: [
        [
          'Dify',
          'LLM 工作流与 RAG 应用编排平台',
          '可视化 Prompt 编排、知识库 RAG 管道与对话型应用模板成熟。',
          '除多协议网关与工作流外，内置 PostgreSQL 动态物理业务表、原生 React TSX 自定义页面与渐进式 MCP，适合交付多人共用的完整企业业务系统。',
        ],
        [
          'NocoBase',
          '数据模型驱动的开源低代码平台',
          '关系型数据建模与标准化企业表单、传统管理后台搭建完备。',
          '采用单体 Rust 原生架构，内置多模式 AI Gateway、三级会话轨迹入库、事件中心与渐进式 MCP，打通 Agent 与业务数据协同。',
        ],
        [
          'LiteLLM',
          '通用多模型 API 代理网关',
          '上游模型协议适配广泛、Python 生态成熟，专注 API 统一转发与限流。',
          '在多协议 AI 网关之上融合 PostgreSQL 物理业务表、热发布工作流与 React 界面，省去跨多套系统拼装鉴权的维护成本。',
        ],
        [
          'Langfuse',
          'LLM 可观测性与评测分析平台',
          '专注 LLM 链路追踪（Tracing）、Prompt 管理与评测指标分析。',
          '支持将 1flowbase 留存的三级聊天轨迹一键导入 Langfuse 评测；同时可在 1flowbase 内基于会话与业务表直接构建运行应用。',
        ],
        [
          'Magpie',
          'AI 自动路由与多账号反代网关',
          '模型网关层的自动路由与多账号反代体验轻快（不含数据库与前端页面层）。',
          '可作为 1flowbase 的上游模型源接入；由 1flowbase 承接企业接口级 RBAC、聊天资产入库与自定义业务页面交付。',
        ],
        [
          'DSH (DeepSeek Harness)',
          '个人可扩展 Agent 工作台',
          '面向个人开发者高度灵活，适合自由组合插件打造本地单人工作台。',
          '提供多人组织架构、接口级权限与私有化企业 AI 应用底座，并可通过采集 CLI 集中归档团队多端 DSH 运行轨迹。',
        ],
      ],
      sourceNote:
        '数据来源：各项目公开 GitHub 仓库及官方文档功能核对（核对日期：2026-11-26）。价格说明：1flowbase 基于 Apache-2.0 协议开源免费（$0 软件许可费），私有化部署仅需自有服务器与上游模型调用费。',
    },
    hub: {
      eyebrow: '平台导航与实战路径',
      title: '按场景与功能深入探索企业 AI 应用底座',
      subtitle: '从 FDE 现场交付方案、核心运行时规格到可一步步复现的工作流教程，快速定位你需要的技术文档。',
      cards: [
        [
          '方案主落地页',
          '进入 FDE 前线部署工程师平台专题页',
          '了解前线部署工程师如何利用单二进制私有化底座跨越“AI 试点炼狱”，在客户内网快速交付可复用的生产系统。',
          '/forward-deployed-engineering/',
        ],
        [
          '核心模块规格',
          '核对企业 AI 应用底座六大核心模块规格',
          '查看三协议 AI Gateway、工作流虚拟模型、PostgreSQL 会话与业务表、渐进式 MCP 及 React TSX 区块的技术细节。',
          '/features/',
        ],
        [
          '场景匹配',
          '对照四大企业 AI 落地场景与实施路径',
          '按统一模型入口、多模型协作审查、真实轨迹评测闭环与人机同源业务应用梳理团队落地方案。',
          '/use-cases/',
        ],
        [
          '路由教程',
          '配置单接口多模型的大模型智能路由工作流',
          '让 Claude Code、Codex 与业务 SDK 只连一个模型端点，由后台自动按任务调用挂载的子模型工具并记录完整日志。',
          '/docs/smart-routing/',
        ],
        [
          '多模型编排',
          '构建并行评审汇聚的 Fusion 多模型协同工作流',
          '将多个推理与审查模型组合封装成单一虚拟模型接口对外发布，兼顾输出可靠性与全链路耗时可观测。',
          '/docs/fusion-workflow/',
        ],
        [
          '工程实践博客',
          '阅读自托管网关评估与 Agent 应用工程博客',
          '获取小团队网关选型清单、虚拟模型架构解析、运行日志转复盘应用及真实版本演进记录。',
          '/blog/',
        ],
      ],
    },
    install: {
      eyebrow: '私有化极速交付',
      title: '一行命令私有化部署企业 AI 应用底座',
      text: '输入下方单行 Docker 部署脚本，几分钟内在自有服务器或客户内网拉起完整服务；API 密钥、三级轨迹与业务物理表 100% 留在受控环境。',
      note: '系统要求：Docker 与 Docker Compose（内置 PostgreSQL 18 容器），或直接下载顶部 Windows / macOS / Linux（x64、ARM64）原生包连接自有 PostgreSQL。',
      link: '查阅完整安装与文档目录',
      reviewScript: '审阅官方部署脚本源码',
      copy: '复制',
      copied: '已复制',
      copyError: '请手动选中复制',
    },
    faqEyebrow: '常见问题解答',
    faqTitle: '企业 AI 应用底座选型、规格与限制常见问题',
    faqs: [
      [
        '什么是企业 AI 应用底座（常称大模型中台或 AI 应用平台）？',
        '企业 AI 应用底座是连接上游大模型与企业真实业务系统的私有化软件基础设施。1flowbase 将多协议 AI 网关、PostgreSQL 动态数据表、热发布工作流、原生 React TSX 页面、渐进式 MCP 与接口级 RBAC 集成在单一 Rust 运行时中，避免团队零散拼装多套工具。',
      ],
      [
        '1flowbase 开源免费吗？商用许可与运行环境要求是什么？',
        '是的，1flowbase 采用 Apache-2.0 协议完全开源免费（软件许可费为 $0），允许个人与企业商业部署修改。系统支持 Linux、macOS 与 Windows（x64 / ARM64）原生安装包及一键 Docker 部署，持久化层使用 PostgreSQL 18（核对日期：2026-11-26）。',
      ],
      [
        '为什么 1flowbase 适合 FDE（前线部署工程师）做客户现场交付？',
        '因为 FDE 需要在数天内深入客户隔离内网，基于真实业务表交付带界面与严苛权限的生产系统。1flowbase 单命令即可在内网启动，建物理表即出 CRUD API，不重启服务即可热发布工作流并用 TSX 渲染定制页面，大幅减少一次性胶水代码。',
      ],
      [
        '相比自行拼装 LiteLLM + 低代码平台 + 自研权限系统有什么优势？',
        '自行拼装往往产生跨系统账号割裂、审计日志分散与高昂的升级维护成本。1flowbase 原生实现“人机同源 API”，人类操作的 React 界面与 Agent 调用的渐进式 MCP 严格共用同一套接口级 RBAC 开关与 PostgreSQL 事务底座。',
      ],
      [
        '为什么渐进式 MCP 接入数百个企业接口也不会撑爆模型上下文？',
        '1flowbase 不会把全部接口定义一次性塞进系统提示词，而是仅注册 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具（相比默认 287 个系统接口全量注入减少 98.6% 初始定义条目），支持按目录发现与大返回值游标分页。',
      ],
      [
        '1flowbase 当前有哪些已知适用边界与持续完善中的能力？',
        '当前开箱应用模板库与完全脱离项目源码上下文构建超复杂前端页面的能力仍在持续迭代中（核对日期：2026-11-26）。现阶段交付复杂定制业务页面时，建议将 Claude Code 或 Codex 通过渐进式 MCP 连接至 1flowbase 实例协同开发。',
      ],
    ],
    closing: {
      title: '私有化掌控上下文，筑牢你的企业 AI 应用底座',
      sub: 'Apache-2.0 开源免费（$0） · Rust + PostgreSQL 构建 · 支持内网 Docker 与 Windows / macOS / Linux 原生交付。',
      ctaPrimary: '立即私有化部署',
      ctaSecondary: '前往 GitHub 仓库',
    },
  },
  en: {
    title: 'Enterprise AI Platform: Self-Hosted Gateway | 1flowbase',
    h1LinkTitle: '1flowbase Self-Hosted Open-Source Enterprise AI Platform',
    heroDescription:
      '1flowbase is an open-source, self-hosted Enterprise AI Platform in Rust and PostgreSQL unifying AI Gateway routing, dynamic tables, hot workflows, React TSX UIs, Progressive MCP, and endpoint RBAC for enterprise teams and FDEs.',
    badge: 'Open Source · Rust + PostgreSQL · Apache-2.0',
    headlineDark: 'Enterprise AI',
    headlineAccent: 'Platform',
    subtitle: '1flowbase is an open-source, self-hosted Enterprise AI Platform built for last-mile AI delivery and Forward-Deployed Engineers (FDEs).',
    leadBold: 'This Enterprise AI Platform runs as one Rust and PostgreSQL runtime unifying an AI Gateway, live tables, hot workflows, and React TSX UIs. ',
    leadBody:
      'Run one Docker command or connect one endpoint to get 3-tier traces, 4-tool Progressive MCP, and endpoint RBAC—closing the demo-to-production gap on your Enterprise AI Platform.',
    heroChips: [
      ['AI Gateway', 'Smart Routing & Fusion · 3-Tier Traces'],
      ['App Runtime', 'Dynamic Postgres · Hot Flows · React'],
      ['GUI & Progressive MCP', 'Human-Agent Parity · Endpoint RBAC'],
    ],
    primary: 'Local install',
    secondary: 'Self-hosted Docker',
    versionNote: 'Apache-2.0 Open Source ($0) · Single Rust Enterprise AI Platform · Linux, macOS, Windows & Docker',
    agentStripTitle: 'WORKS WITH FIELD CODING AGENTS & ENTERPRISE CHANNELS',
    modelStripTitle: 'SUPPORTED LLM PROTOCOLS & PRIVATE ENDPOINTS',
    sections: {
      memory: {
        eyebrow: '3-TIER TRAJECTORY MEMORY & PRODUCTION EVALS',
        title: 'An Enterprise AI Platform with 3-Tier Trajectory Storage',
        desc: 'Production delivery on an Enterprise AI Platform requires verifiable evidence. Every gateway call logs 3 detail tiers in PostgreSQL, while CLI collectors sync Claude Code, Codex, DSH, and OpenCode runs for Langfuse evals.',
        cards: [
          ['3-tier trajectory replay', 'Inspect session digests, message streams, payloads, and latency bars inside one Enterprise AI Platform console.'],
          ['Zero-proxy CLI collectors', 'Sync local coding agent histories from workstations straight into your self-hosted Enterprise AI Platform database.'],
          ['API-ready memory tables', 'Query conversation tables on the Enterprise AI Platform for Token BOM attribution and daily engineering digests.'],
        ],
        link: ['Read the Agent Token BOM and trajectory review guide', '/docs/token-bom/'],
      },
      superagent: {
        eyebrow: 'HOT WORKFLOWS · EVENT HOOKS · IM CHANNELS',
        title: 'Hot-Published Backend Workflows on One Enterprise AI Platform',
        desc: 'A production Enterprise AI Platform adapts to business logic without restarts. React TSX blocks extend the UI while workflows publish sync or async REST APIs, pre/post hooks, JS/SQL nodes, and WeChat commands.',
        cards: [
          ['Pre and post API event hooks', 'Trigger parsing or audit flows on the Enterprise AI Platform the instant records land in PostgreSQL.'],
          ['Zero-downtime REST APIs', 'Compose SQL, JavaScript, loops, and multi-model branches into live endpoints on your Enterprise AI Platform.'],
          ['Messaging slash commands', 'Invoke governed Enterprise AI Platform workflows from messaging channels and persist structured table outputs.'],
        ],
        link: ['Inspect all Self-Hosted AI Gateway and Runtime capabilities', '/features/'],
      },
      mcpChat: {
        eyebrow: 'PROGRESSIVE MCP ENGINE · HUMAN-AGENT PARITY',
        title: 'Progressive MCP Exposes Enterprise APIs Without Context Bloat',
        desc: 'Dumping hundreds of schemas wastes tokens. Our Enterprise AI Platform registers just 4 Progressive MCP meta-tools—mcp_list, mcp_get, mcp_call, and paginated mcp_result—replacing 287 full schemas (-98.6% initial definitions, verified 2026-11-26) across the Enterprise AI Platform.',
        link: ['Follow the Smart LLM Routing and tool mounting tutorial', '/docs/smart-routing/'],
      },
      apps: {
        eyebrow: 'FDE DELIVERY & CUSTOM REACT TSX PAGES',
        title: 'Ship Real Business Systems on One Enterprise AI Platform',
        desc: 'Skip consulting glue code: create PostgreSQL tables with instant OpenAPI 3.1 CRUD, wire compliance flows, and render custom React TSX pages on one unified Enterprise AI Platform.',
        tabs: ['GitHub Trending (Poster Export)', 'Bid Document Compliance Audit', 'Automated Engineering Reports'],
        link: ['Explore the Forward-Deployed Engineer (FDE) AI delivery architecture', '/forward-deployed-engineering/'],
      },
      governance: {
        eyebrow: 'ON-PREM SECURITY · MULTI-USER GOVERNANCE & RBAC',
        title: 'Endpoint RBAC and Credit Quotas on Your Enterprise AI Platform',
        desc: 'Operate a governed Enterprise AI Platform behind your firewall: workspace isolation, vaulted API keys, and per-endpoint REST switches apply equally to GUI users and MCP Agents.',
        cards: [
          ['Per-endpoint RBAC toggles', 'Toggle GET, POST, PATCH, and DELETE access per table and route across the Enterprise AI Platform.'],
          ['Unified human & Agent guardrails', 'MCP Agents inherit operator role bounds on the Enterprise AI Platform, blocking unauthorized mutations.'],
          ['Credit reservation & audit ledger', 'Enforce in-flight holds, per-call deductions, and spend caps built into the Enterprise AI Platform.'],
        ],
        link: ['Browse Enterprise AI Use Cases from unified ingress to governed apps', '/use-cases/'],
      },
    },
    comparison: {
      eyebrow: 'ECOSYSTEM COMPARISON',
      title: 'How Our Enterprise AI Platform Compares Across Open-Source Tools',
      subtitle: 'Factual boundaries so architects and FDEs can evaluate an end-to-end Enterprise AI Platform or pair upstream tools.',
      headers: ['Product', 'Primary Focus & Strengths', '1flowbase Enterprise AI Platform Distinction & Synergy'],
      rows: [
        [
          'Dify',
          'LLM workflow & RAG studio',
          'Visual prompt flows, RAG pipelines, and chat app templates.',
          'Extends beyond chat flows into a full Enterprise AI Platform with PostgreSQL business tables, React TSX pages, and Progressive MCP.',
        ],
        [
          'NocoBase',
          'Data-model low-code builder',
          'Relational modeling and standardized CRUD admin forms.',
          'Compiled in Rust as an AI-native Enterprise AI Platform uniting AI Gateway routing, 3-tier Agent traces, Event hooks, and MCP.',
        ],
        [
          'LiteLLM',
          'Multi-LLM API proxy',
          'Broad upstream model protocol forwarding and Python budgets.',
          'Pairs a multi-protocol AI Gateway with PostgreSQL tables, hot workflows, and React UIs in one Enterprise AI Platform binary.',
        ],
        [
          'Langfuse',
          'LLM observability & evals',
          'Dedicated LLM tracing, prompt versions, and eval datasets.',
          'Exports 3-tier traces to Langfuse while running live workflows and multi-user apps on the 1flowbase Enterprise AI Platform.',
        ],
        [
          'Magpie',
          'AI auto-router & proxy',
          'Lightweight model auto-routing without database or UI layers.',
          'Connects upstream while the 1flowbase Enterprise AI Platform governs endpoint RBAC, trace storage, and TSX app delivery.',
        ],
        [
          'DSH (DeepSeek Harness)',
          'Personal Agent workbench',
          'Flexible local plugin workbench for solo developers.',
          'Adds workspace governance, endpoint RBAC, and CLI collectors to centralize team runs on a shared Enterprise AI Platform.',
        ],
      ],
      sourceNote:
        'Source: Public GitHub repos and official docs verified 2026-11-26. Pricing: 1flowbase Enterprise AI Platform is free ($0) under Apache-2.0.',
    },
    hub: {
      eyebrow: 'PLATFORM DIRECTORY & GUIDES',
      title: 'Explore Enterprise AI Platform Modules, FDE Solutions, and Guides',
      subtitle: 'Jump to architectural specs, FDE blueprints, and practical tutorials across the Enterprise AI Platform.',
      cards: [
        [
          'Pillar Solution',
          'Forward Deployed Engineer Platform for On-Premises AI Delivery',
          'See how FDEs escape pilot purgatory and ship governed systems inside client VPCs on our Enterprise AI Platform.',
          '/forward-deployed-engineering/',
        ],
        [
          'Core Capabilities',
          'Review Enterprise AI Platform Modules, Gateway & React TSX Blocks',
          'Examine 3-protocol translation, virtual models, PostgreSQL tables, Progressive MCP, and runtime specs.',
          '/features/',
        ],
        [
          'Use Cases',
          'Match Production Enterprise AI Use Cases to Your Team Workflow',
          'Walk through shared ingress, Fusion verification, trajectory evals, and governed apps on the Enterprise AI Platform.',
          '/use-cases/',
        ],
        [
          'Routing Guide',
          'Configure Smart LLM Routing Behind One Unified Model Endpoint',
          'Point Claude Code and SDKs at one virtual model while routing sub-tasks on the Enterprise AI Platform.',
          '/docs/smart-routing/',
        ],
        [
          'Workflow Guide',
          'Build Multi-Model Fusion Workflows as Observable Virtual Models',
          'Fan out tasks across parallel models, synthesize answers, and inspect node traces on the Enterprise AI Platform.',
          '/docs/fusion-workflow/',
        ],
        [
          'Engineering Blog',
          'Read Practical Guides on Self-Hosted AI Gateways and Agent Ops',
          'Explore gateway checklists, virtual model patterns, and engineering lessons from building an Enterprise AI Platform.',
          '/blog/',
        ],
      ],
    },
    install: {
      eyebrow: 'SELF-HOSTED DEPLOYMENT',
      title: 'Deploy the Enterprise AI Platform in One Command',
      text: 'Run the official Docker script to launch the Enterprise AI Platform inside your server or VPC. Keys, 3-tier logs, and PostgreSQL tables stay 100% private.',
      note: 'Specs: Docker Compose (with PostgreSQL 18) or native binaries for Windows, macOS, and Linux (x64 & ARM64). Free Apache-2.0 ($0) Enterprise AI Platform.',
      link: 'Browse full documentation directory',
      reviewScript: 'Inspect official install script',
      copy: 'Copy',
      copied: 'Copied',
      copyError: 'Select manually to copy',
    },
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Enterprise AI Platform Specs, Pricing, and Architecture FAQ',
    faqs: [
      [
        'What is an Enterprise AI Platform (AI middleware or LLM app foundation)?',
        'An Enterprise AI Platform is self-hosted software infrastructure connecting models to corporate data, workflows, UIs, and RBAC. 1flowbase unifies AI Gateway routing, PostgreSQL tables, hot workflows, React TSX pages, and Progressive MCP in Rust.',
      ],
      [
        'Is the 1flowbase Enterprise AI Platform free for commercial and on-premises use?',
        'Yes, the 1flowbase Enterprise AI Platform is 100% free under Apache-2.0 ($0 software fee, verified 2026-11-26) for commercial and internal deployments across Docker, Linux, macOS, and Windows with PostgreSQL 18.',
      ],
      [
        'Why do Forward-Deployed Engineers (FDEs) use this Enterprise AI Platform?',
        'FDEs use this Enterprise AI Platform to eliminate custom glue code inside private client VPCs, gaining instant OpenAPI CRUD, zero-restart workflows, React TSX UIs, and auditable RBAC in one binary.',
      ],
      [
        'How does one Enterprise AI Platform beat stitching LiteLLM, low-code, and custom auth?',
        'A unified Enterprise AI Platform prevents auth drift and split logs because human React UIs and MCP Agents share identical OpenAPI contracts and per-endpoint RBAC switches.',
      ],
      [
        'How does Progressive MCP avoid context overflow on the Enterprise AI Platform?',
        'On our Enterprise AI Platform, Progressive MCP registers only 4 meta-tools—mcp_list, mcp_get, mcp_call, and paginated mcp_result—replacing 287 full schemas (-98.6% initial definitions, verified 2026-11-26).',
      ],
      [
        'What are the current limitations of the 1flowbase Enterprise AI Platform?',
        'Turnkey industry templates and zero-source-context generation for complex apps remain in progress (verified 2026-11-26); pair Claude Code or Codex with the Enterprise AI Platform via Progressive MCP for complex builds.',
      ],
    ],
    closing: {
      title: 'Own Your Context on a Self-Hosted Enterprise AI Platform',
      sub: 'Apache-2.0 Open Source ($0) · Rust + PostgreSQL 18 · Docker, Linux, macOS & Windows.',
      ctaPrimary: 'Deploy self-hosted',
      ctaSecondary: 'View on GitHub',
    },
  },
};
