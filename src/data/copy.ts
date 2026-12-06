import type { Locale } from '../config';

export const homeCopy = {
  en: {
    badge: 'Open source · Self-hosted · Observable',
    heroTitle: '1flowbase',
    heroSubTitle: 'Conversation is the moat. The native foundation for AI apps.',
    heroDescription:
      'Compose models, tools, and workflows into reusable AI capabilities, then publish them through one observable, OpenAI- and Claude-compatible runtime.',
    heroUseCases: [
      'Add vision capabilities to LLM text models, such as DeepSeek V4 and GLM 5.2',
      'Daily review, path optimization, and cost control based on AI chat logs.',
      'MCP Gateway: convert any HTTP to MCP, integrate third-party MCPs to publish exclusive MCP',
    ],
    primaryCta: 'Explore on GitHub',
    secondaryCta: 'Read the guides',
    worksWith: 'Works with the tools you already use',
    capabilities: ['AI Gateway', 'Virtual Model', 'MCP Gateway', 'Protocol Translation'],
    visualLabel: 'workflow / fusion-reviewer',
    visualStatus: 'published',
    useCasesEyebrow: 'Compose, publish, observe',
    useCasesTitle: 'Build a better virtual model from the models you already trust.',
    useCasesDescription:
      '1flowbase sits between agent clients and model providers. The client still calls one familiar model name while your workflow decides what happens behind it.',
    useCases: [
      {
        number: '01',
        title: 'Compose text models into multimodal capability',
        body: 'Use DeepSeek V4 for reasoning, GLM 5.2 for synthesis, and visual tools for perception, then publish the whole workflow as one model.',
        flow: 'DeepSeek V4 + GLM 5.2 + vision tools → multimodal model',
      },
      {
        number: '02',
        title: 'Run a multi-model review panel',
        body: 'Fan out to several reviewers, preserve every branch, and synthesize one stronger answer behind a single model endpoint.',
        flow: 'parallel reviewers → synthesis → final answer',
      },
      {
        number: '03',
        title: 'Debug cost, latency, and failures',
        body: 'Inspect model calls, tool callbacks, tokens, duration, and errors as one connected execution trace instead of scattered logs.',
        flow: 'request → trace → evidence → improvement',
      },
    ],
    architectureEyebrow: 'A small surface, a powerful runtime',
    architectureTitle: 'Your agents see a normal model. You see the whole system.',
    architectureDescription:
      'Publish once and keep existing client integrations unchanged. 1flowbase handles orchestration, protocol compatibility, and observability behind the endpoint.',
    architectureSteps: [
      ['01', 'Agent client', 'Claude Code, Codex, OpenCode, SDKs'],
      ['02', 'Virtual model API', 'OpenAI- and Claude-compatible endpoints'],
      ['03', 'Workflow runtime', 'Models, branches, tools, and synthesis'],
      ['04', 'Execution evidence', 'Traces, tokens, latency, cost, failures'],
    ],
    featuresEyebrow: 'Control without lock-in',
    featuresTitle: 'Designed for local agents and real production debugging.',
    features: [
      ['Protocol compatible', 'Use the clients and SDKs you already have. Publish workflows through familiar OpenAI and Claude APIs.'],
      ['Provider flexible', 'Mix OpenAI-compatible providers, Claude-compatible models, vision models, and private endpoints in one workflow.'],
      ['Visual workflow editor', 'Make branching, tools, and synthesis explicit. Reuse a workflow instead of rebuilding orchestration in every client.'],
      ['Trace every call', 'Connect the final answer to every model invocation, tool callback, token count, duration, and error.'],
      ['Self-hosted by default', 'Keep model credentials and execution data under your control with a one-command Docker deployment.'],
      ['Open extension surface', 'Build workflow nodes, model providers, tools, and frontstage experiences on an open-source base.'],
    ],
    observeEyebrow: 'Evidence, not guesswork',
    observeTitle: 'See why an answer was slow, expensive, or wrong.',
    observeDescription:
      'A final answer is only the last line of a workflow. 1flowbase keeps the path that produced it visible, so you can compare branches, inspect tool results, and improve the system with evidence.',
    observePoints: ['Model and tool call timeline', 'Token, latency, and failure attribution', 'Inputs and outputs connected to workflow nodes'],
    installEyebrow: 'Run it on your own machine',
    installTitle: 'From zero to a workflow endpoint with one command.',
    installDescription: 'Deploy the full stack with Docker, open the visual editor, and publish your first virtual model.',
    copyLabel: 'Linux / macOS',
    faqEyebrow: 'Frequently asked',
    faqTitle: 'What developers usually want to know.',
    faqs: [
      ['Is 1flowbase another LLM proxy?', 'No. A proxy mainly selects or forwards to a model. 1flowbase composes models and tools into a workflow, publishes that workflow as a virtual model, and preserves the complete execution trace.'],
      ['Do I need to change Claude Code or Codex?', 'Usually no. If a client supports a custom OpenAI- or Claude-compatible endpoint, it can call a published 1flowbase workflow through the same model API shape it already understands.'],
      ['Can I use local or private model providers?', 'Yes. 1flowbase is designed for self-hosted deployments and provider-compatible endpoints, so credentials and traffic can remain in infrastructure you control.'],
      ['How is this different from coding an agent graph?', 'Agent frameworks help you write orchestration in code. 1flowbase gives that orchestration a visual editor, a reusable runtime, protocol publishing, and connected observability for local agent clients.'],
    ],
    finalTitle: 'Make every conversation compound into your AI application moat.',
    finalDescription: 'Start with the multimodal composition, adapt the workflow, and publish it as your own model endpoint.',
  },
  zh: {
    badge: '开源 · 自托管 · 全链路可观测',
    heroTitle: '1flowbase',
    heroSubTitle: '对话即是壁垒，AI 应用原生底座',
    heroDescription:
      '把模型、工具与工作流组合成可复用的 AI 能力，通过一个兼容 OpenAI 与 Claude、全链路可观测的运行时持续发布。',
    heroUseCases: [
      'LLM 文本模型增加看图能力，如 DeepSeek V4、GLM 5.2',
      '基于 AI 聊天记录进行每日复盘，路径优化，成本控制。',
      'MCP 网关，将任意 HTTP 转为 MCP，将第三方 MCP 整合发布专属 MCP',
    ],
    primaryCta: '前往 GitHub',
    secondaryCta: '阅读教程',
    worksWith: '兼容你已经在使用的工具',
    capabilities: ['AI 网关', '虚拟模型', 'MCP 网关', '协议转换'],
    visualLabel: '工作流 / fusion-reviewer',
    visualStatus: '已发布',
    useCasesEyebrow: '编排、发布、观测',
    useCasesTitle: '用你信任的模型，组合出更强的虚拟模型。',
    useCasesDescription:
      '1flowbase 位于本地 Agent 客户端与模型供应商之间。客户端仍然只调用一个熟悉的模型名，而真正的多模型编排发生在背后的工作流里。',
    useCases: [
      {
        number: '01',
        title: '用文本模型组合出多模态能力',
        body: '让 DeepSeek V4 负责推理、GLM 5.2 负责综合，再接入视觉工具负责感知，把整个工作流发布成一个模型。',
        flow: 'DeepSeek V4 + GLM 5.2 + 视觉工具 → 多模态模型',
      },
      {
        number: '02',
        title: '运行多模型评审面板',
        body: '并行调用多个评审模型，保留每个分支，再由综合模型生成更可靠的最终答案，对外仍是一个模型端点。',
        flow: '并行评审 → 综合判断 → 最终回答',
      },
      {
        number: '03',
        title: '定位成本、延迟与失败原因',
        body: '把模型调用、工具回调、Token、耗时与错误串成一次完整执行轨迹，而不是分散在互不关联的日志里。',
        flow: '请求 → 轨迹 → 证据 → 改进',
      },
    ],
    architectureEyebrow: '极简调用面，完整工作流运行时',
    architectureTitle: 'Agent 看到普通模型，你看到完整系统。',
    architectureDescription:
      '工作流发布后无需重写现有客户端集成。1flowbase 在端点背后处理编排、协议兼容与可观测性。',
    architectureSteps: [
      ['01', 'Agent 客户端', 'Claude Code、Codex、OpenCode、SDK'],
      ['02', '虚拟模型 API', '兼容 OpenAI 与 Claude 的标准端点'],
      ['03', '工作流运行时', '模型、分支、工具调用与结果综合'],
      ['04', '执行证据', '轨迹、Token、延迟、成本与失败'],
    ],
    featuresEyebrow: '掌控编排，不被供应商锁定',
    featuresTitle: '为本地 Agent 与真实生产调试而设计。',
    features: [
      ['兼容主流协议', '继续使用已有客户端与 SDK，通过熟悉的 OpenAI 和 Claude API 调用工作流。'],
      ['自由组合供应商', '在同一工作流里组合 OpenAI 兼容供应商、Claude 模型、视觉模型和私有端点。'],
      ['可视化工作流编辑器', '显式表达分支、工具与结果综合，一次构建后供多个客户端复用。'],
      ['追踪每次调用', '把最终答案连接到每个模型调用、工具回调、Token、耗时与错误。'],
      ['默认支持自托管', '使用一键 Docker 部署，让模型凭据与执行数据保留在自己的基础设施中。'],
      ['开放扩展能力', '基于开源底座构建工作流节点、模型供应商、工具与业务前台。'],
    ],
    observeEyebrow: '用证据代替猜测',
    observeTitle: '看清一次回答为什么慢、贵或者出错。',
    observeDescription:
      '最终答案只是工作流的最后一行。1flowbase 保留产生它的完整路径，让你比较分支结果、检查工具返回，并基于真实证据改进系统。',
    observePoints: ['模型与工具调用时间线', 'Token、延迟与失败归因', '输入输出与工作流节点直接关联'],
    installEyebrow: '运行在你自己的机器上',
    installTitle: '一条命令，启动完整工作流端点。',
    installDescription: '通过 Docker 部署完整服务，打开可视化编辑器并发布第一个虚拟模型。',
    copyLabel: 'Linux / macOS',
    faqEyebrow: '常见问题',
    faqTitle: '开发者通常最关心这些问题。',
    faqs: [
      ['1flowbase 是另一个 LLM 代理吗？', '不是。普通代理主要负责模型选择或请求转发；1flowbase 把多个模型和工具组合成工作流，再把整个工作流发布为虚拟模型，并保留完整执行轨迹。'],
      ['需要修改 Claude Code 或 Codex 吗？', '通常不需要。只要客户端支持自定义 OpenAI 或 Claude 兼容端点，就能通过熟悉的模型 API 调用已经发布的 1flowbase 工作流。'],
      ['可以接入本地或私有模型供应商吗？', '可以。1flowbase 面向自托管与兼容协议设计，模型凭据和调用流量可以保留在你掌控的基础设施中。'],
      ['它和直接编写 Agent Graph 有什么区别？', 'Agent 框架帮助你用代码实现编排；1flowbase 在此基础上提供可视化编辑、可复用运行时、协议发布以及面向本地 Agent 客户端的全链路观测。'],
    ],
    finalTitle: '让每一次对话，都沉淀为 AI 应用的壁垒。',
    finalDescription: '从多模态组合样例开始，调整工作流，并发布成属于你的模型端点。',
  },
} satisfies Record<Locale, Record<string, unknown>>;

export const pageCopy = {
  en: {
    features: {
      metaTitle: 'Self-Hosted Rust AI Gateway, Postgres & MCP Specs | 1flowbase',
      eyebrow: 'CAPABILITIES & ARCHITECTURE',
      title: 'Self-Hosted Rust AI Gateway & Application Runtime',
      description:
        'Unify 3 LLM API protocols, compose zero-restart workflows, spin up PostgreSQL 18 tables, render editable React TSX screens, and expose 287+ APIs through 4 Progressive MCP meta-tools.',
    },
    useCases: {
      metaTitle: 'Production AI Gateway, Agent Logs & MCP Use Cases | 1flowbase',
      eyebrow: 'PRODUCTION SCENARIOS',
      title: 'Production Use Cases',
      description:
        'Five ways engineering teams deploy 1flowbase: unified Claude Code / OpenClaw ingress, multi-model Fusion verification, PostgreSQL trajectory evals, FDE VPC delivery, and Agent-ready React apps.',
    },
  },
  zh: {
    features: {
      metaTitle: 'Rust 自托管 AI 网关与运行时规格 - Postgres、MCP 与 TSX | 1flowbase',
      eyebrow: '核心模块与运行时规格',
      title: 'Rust 自托管 AI 网关与应用运行时',
      description:
        '1flowbase 在单体 Rust 与 PostgreSQL 运行时中集成三协议模型互转、热发布工作流、动态物理表、原生 React TSX 页面与 4 元工具渐进式 MCP。',
    },
    useCases: {
      metaTitle: 'AI 网关、Agent 日志与 MCP 生产落地场景 | 1flowbase',
      eyebrow: '典型生产路径',
      title: '生产落地场景',
      description:
        '对照五大高频场景：统一多模型网关入口、多模型交叉审查、PostgreSQL 三级轨迹评测、FDE 内网极速交付与人机同源业务应用。',
    },
  },
} as const;

type FeaturePageCopy = {
  leadBody: string;
  sections: [title: string, body: string, bullets: string[], linkLabel: string, linkHref: string][];
  specsTitle: string;
  specsIntro: string;
  specsHeaders: [string, string, string];
  specsRows: [string, string, string][];
  specsSource: string;
  galleryTitle: string;
  galleryDescription: string;
  images: string[];
  imageAlts: string[];
  faqTitle: string;
  faqs: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  secondaryCta: string;
};

export const featuresCopy = {
  en: {
    leadBody:
      'Deploy one Apache-2.0 compiled Rust binary ($0 license fee, zero Python dependency tree) to run your AI gateway alongside PostgreSQL 18 tables, hot-reloaded workflows, React 19 UI blocks, and per-endpoint RBAC.',
    sections: [
      [
        'Multi-Protocol AI Gateway',
        'Translate seamlessly across three major LLM API formats with smart routing, parallel Fusion branches, and automatic 429 retry round-robin.',
        ['OpenAI Chat Completions', 'OpenAI Responses API', 'Anthropic Messages API'],
        'Configure Smart LLM Routing',
        '/docs/smart-routing/',
      ],
      [
        'Workflows & Virtual Models',
        'Compose reasoning, vision, SQL, and JavaScript nodes into visual graphs and publish them as one observable virtual model or zero-restart REST API.',
        ['Visual workflow composition', 'Zero-restart REST publishing', 'Parallel Fusion verification'],
        'Explore Fusion workflow guide',
        '/docs/fusion-workflow/',
      ],
      [
        '3-Tier PostgreSQL Conversation Store',
        'Persist every gateway request and synced local CLI agent run across session digests, full message streams, and node-level latency traces.',
        ['Complete 3-tier AI sessions', 'Local CLI agent collectors', 'Token BOM & Langfuse export'],
        'Inspect Token BOM cost guide',
        '/docs/token-bom/',
      ],
      [
        'Dynamic PostgreSQL Backend & RBAC',
        'Create standard CRUD, ordered-tree, and file-linked tables that expose instant OpenAPI 3.1 endpoints governed by per-endpoint RBAC.',
        ['Instant OpenAPI 3.1 CRUD', 'Pre and post API event hooks', 'User credit reservation ledger'],
        'See production use cases',
        '/use-cases/',
      ],
      [
        '4-Tool Progressive MCP Engine',
        'Replace stuffing 287 schemas into prompts with on-demand directory discovery and cursor-paginated execution for Claude Code, OpenClaw, and Codex.',
        ['mcp_list: directory discovery', 'mcp_get & mcp_call: typed execution', 'mcp_result: paginated output'],
        'Explore FDE delivery architecture',
        '/forward-deployed-engineering/',
      ],
      [
        'Native React TSX Custom Pages',
        'Toggle UI Design Mode to write editable React 19 and Ant Design TSX blocks bound directly to your workflows and PostgreSQL tables.',
        ['Editable React TSX source', 'Topbar & page-tree designer', 'Shared human & Agent permissions'],
        'Back to 1flowbase Home',
        '/',
      ],
    ],
    specsTitle: 'Runtime Technical Specifications',
    specsIntro:
      'Verified architectural parameters, supported protocols, licensing, and operational limits of the 1flowbase Rust runtime:',
    specsHeaders: ['Subsystem', 'Technical Specification', 'Engineering Value'],
    specsRows: [
      [
        'Ingress Protocols',
        'OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages translated natively inside the Rust server.',
        'Connect Claude Code, OpenClaw, Codex, OpenCode, and custom SDKs without rewriting client code.',
      ],
      [
        'Routing & Orchestration',
        'Smart tool-loop routing, parallel Fusion synthesis, 429 retry round-robin, plus embedded JS and SQL nodes.',
        'Hide complex multi-model verification graphs behind one stable virtual model name.',
      ],
      [
        'PostgreSQL 18 Persistence',
        '3-tier conversation trace store paired with dynamic general, ordered-tree, and file-linked business tables.',
        'Keep Agent trajectories and operational records in one ACID database you control.',
      ],
      [
        'Progressive MCP Surface',
        '4 meta-tools (mcp_list, mcp_get, mcp_call, mcp_result) replacing 287 upfront endpoint schemas (-98.6%).',
        'Eliminate context window bloat while enforcing identical RBAC across GUI and Agents.',
      ],
      [
        'License, OS & Footprint',
        'Apache-2.0 ($0 software fee); single Rust binary via Docker Compose or Linux, macOS, and Windows releases.',
        'Deploy inside air-gapped VPCs or developer machines with zero Python dependency trees or SaaS lock-in.',
      ],
    ],
    specsSource:
      'Verified against 1flowbase open-source Rust repository and docs on 2026-12-06. Software license cost: $0 (Apache-2.0).',
    galleryTitle: 'Real Console Screens from 1flowbase',
    galleryDescription:
      'Authentic screenshots from the open-source console showing visual workflow composition, API publishing, 3-tier execution logs, and token cost dashboards.',
    images: ['Workflow editor', 'API publishing', 'Detailed execution logs', 'Token dashboard'],
    imageAlts: [
      '1flowbase workflow editor showing Start, main LLM, parallel Fusion review branches, and Answer nodes',
      '1flowbase virtual model API publishing panel exposing OpenAI and Anthropic compatible endpoints',
      '1flowbase 3-tier execution log viewer displaying message streams, tool calls, latency Gantt bars, and node payloads',
      '1flowbase token consumption and cost attribution dashboard tracking model usage across workspaces',
    ],
    faqTitle: 'Gateway & Runtime FAQ',
    faqs: [
      [
        'How does 1flowbase differ from Python proxies like LiteLLM?',
        '1flowbase compiles into a single Rust binary without a sprawling Python runtime dependency tree, and bundles PostgreSQL 3-tier trace storage, hot workflows, React TSX pages, and 4-tool Progressive MCP in the same runtime.',
      ],
      [
        'Does 1flowbase allow commercial self-hosting?',
        'Yes. 1flowbase Community Edition is open-sourced under Apache-2.0 for personal, internal, and commercial self-hosting (outside configurable system settings, please retain the 1flowbase logo and links). Dedicated commercial packages such as multi-tenancy and commercial plugins are planned separately for the future.',
      ],
      [
        'Can Claude Code, OpenClaw, and Codex connect directly?',
        'Yes. Point ANTHROPIC_BASE_URL or OPENAI_BASE_URL to your published 1flowbase endpoint to get routing, failover, and 3-tier PostgreSQL logging with zero client patches.',
      ],
      [
        'Why bundle PostgreSQL business tables and Progressive MCP inside the gateway runtime?',
        'Unifying the gateway, database tables, RBAC, and Progressive MCP eliminates brittle glue scripts and auth drift across separate proxy, low-code, and admin services.',
      ],
      [
        'What are the current limitations?',
        'Turnkey industry templates and zero-source-context generation for complex multi-page apps are still in active development as of 2026-12-06; pair Claude Code or Codex over Progressive MCP for complex builds.',
      ],
    ],
    ctaTitle: 'Deploy 1flowbase in Minutes',
    ctaBody:
      'Apache-2.0 ($0 fee) single-binary Rust runtime for Linux, macOS, Windows, and Docker—keep every key, trace, and PostgreSQL table on your own servers.',
    cta: 'Star on GitHub',
    secondaryCta: 'Explore FDE Architecture',
  },
  zh: {
    leadBody:
      '通过单个 Apache-2.0 开源 Rust 二进制包（零 Python 运行时依赖，核对日期：2026-12-06），在自有环境一体化运行多协议 AI 网关、PostgreSQL 18 动态表、热工作流、React TSX 页面与接口级 RBAC。',
    sections: [
      [
        '多协议自托管 AI 网关',
        '统一接入云端、内网模型与已发布工作流，支持三大主流大模型协议互转、智能路由与 429 重试轮询。',
        ['OpenAI Chat Completions', 'OpenAI Responses 协议', 'Anthropic Messages 协议'],
        '阅读大模型智能路由教程',
        '/docs/smart-routing/',
      ],
      [
        '热发布工作流与虚拟模型',
        '在画布中编排多模型、JS/SQL 脚本、条件分支与外部 API，无需重启即可发布为标准虚拟模型或业务 REST 接口。',
        ['可视化工作流画布', '零停机热发布扩展接口', '多模型 Fusion 并行审查'],
        '查看 Fusion 多模型工作流指南',
        '/docs/fusion-workflow/',
      ],
      [
        'PostgreSQL 三级会话轨迹库',
        '经过网关的调用与本地 CLI 采集的 Claude Code / Codex 会话完整入库，覆盖摘要、消息流与节点耗时明细。',
        ['三级完整 AI 会话留存', '端侧 CLI 无侵入同步', '原生互通 Langfuse 评测'],
        '查看 Agent Token 成本归因指南',
        '/docs/token-bom/',
      ],
      [
        '动态物理表与接口级 RBAC',
        '在主数据源动态创建普通表、树状表与文件关联表并自动开放 OpenAPI 3.1 接口，配合事件钩子与接口级权限开关。',
        ['自动生成 OpenAPI CRUD', '请求前/响应后事件中心', '实时额度冻结与扣费流水'],
        '浏览五大生产落地场景',
        '/use-cases/',
      ],
      [
        '4 元工具渐进式 MCP 引擎',
        '通过 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具按需发现并调用 287+ 接口，不撑爆上下文窗口。',
        ['list：按目录树渐进发现', 'get & call：按需拉取与执行', 'result：大返回值游标分页'],
        '了解 FDE 现场交付架构',
        '/forward-deployed-engineering/',
      ],
      [
        '原生 React TSX 自定义页面',
        '开启 UI 设计模式添加顶部导航与页面树，用原生 React 19 + Ant Design TSX 区块直连工作流与后台物理表。',
        ['在线编辑 TSX 实时编译', '自定义多级导航与区块', '人机同源角色鉴权边界'],
        '返回 1flowbase 首页',
        '/',
      ],
    ],
    specsTitle: '运行时核心技术规格',
    specsIntro:
      '核对 1flowbase 单体 Rust 运行时在协议兼容、持久化存储、MCP 上下文压缩与开源许可方面的实测参数：',
    specsHeaders: ['核心子系统', '技术规格', '工程落地价值'],
    specsRows: [
      [
        '模型接入协议',
        '原生支持 OpenAI Chat Completions、OpenAI Responses 与 Anthropic Messages 三协议互转。',
        '无需修改 Claude Code、OpenClaw、Codex 或现有 SDK 即可统一切入网关。',
      ],
      [
        '编排与调度策略',
        '支持主子模型工具循环智能路由、多模型并行 Fusion 汇聚、429 重试轮询及内置 JS/SQL 节点。',
        '把复杂的多步审查与工具调用隐藏在单一虚拟模型端点之后。',
      ],
      [
        'PostgreSQL 18 存储',
        '内置三级 AI 会话轨迹表，支持在线创建普通表、树状表与文件关联物理表。',
        '轨迹资产与业务数据统一沉淀在自有事务型数据库中。',
      ],
      [
        '渐进式 MCP 引擎',
        '以 4 个元工具替代默认 287 个系统接口全量注入（初始工具定义减少 98.6%）。',
        '彻底解决企业多表多接口场景下的系统提示词膨胀问题。',
      ],
      [
        '开源协议与运行形态',
        'Apache-2.0（0 软件许可费）；单体 Rust 编译，提供 Docker 与 Linux / macOS / Windows 原生包。',
        '规避庞大的 Python 运行时依赖链，适合隔离内网与长期稳定运行。',
      ],
    ],
    specsSource:
      '数据来源：基于 1flowbase 开源仓库与官方文档实测核对（核对日期：2026-12-06）。许可费用：0（Apache-2.0）。',
    galleryTitle: '真实控制台运行界面',
    galleryDescription:
      '来自 1flowbase 开源控制台的真实界面截图：涵盖可视化工作流编辑器、虚拟模型 API 发布、三级执行轨迹日志与 Token 消耗看板。',
    images: ['工作流编辑器', 'API 发布配置', '详细执行日志', 'Token 消耗面板'],
    imageAlts: [
      '1flowbase 工作流编辑器界面，展示 Start、主 LLM、Fusion 并行分支与 Answer 节点编排',
      '1flowbase 虚拟模型与自定义 API 发布配置面板，支持 OpenAI 与 Anthropic 兼容协议输出',
      '1flowbase 三级执行轨迹日志面板，展示完整消息流、工具调用参数与节点耗时甘特条',
      '1flowbase 工作空间 Token 消耗统计与模型成本归因监控面板',
    ],
    faqTitle: '网关与运行时常见问题（FAQ）',
    faqs: [
      [
        '1flowbase 和 LiteLLM 这类代理最大的区别是什么？',
        'LiteLLM 侧重 Python 模型代理转发；1flowbase 是单体 Rust 编译的一体化运行时，在三协议网关之上原生融合 PostgreSQL 三级轨迹、动态业务表、热工作流、React TSX 页面与 4 元工具渐进式 MCP。',
      ],
      [
        '1flowbase 社区版允许商用私有化吗？',
        '允许。1flowbase 社区版基于 Apache-2.0 协议开源，可用于个人、企业内部与商业场景（除系统设置允许配置项外，请保留 1flowbase Logo 与官方链接）。多租户、企业商业插件与白标授权将作为未来商业化套餐单独推出。',
      ],
      [
        'Claude Code、OpenClaw 与 Codex 可以直接接入吗？',
        '可以直接接入，只需将客户端的 Anthropic 或 OpenAI 基础端点指向已发布的 1flowbase 虚拟模型地址，即可无感知获得路由与三级轨迹入库。',
      ],
      [
        '为什么要把动态数据表与渐进式 MCP 集成在同一运行时中？',
        '一体化架构消除了独立网关、低代码后台与自研鉴权服务之间的账号割裂和胶水脚本，确保人类操作界面与 MCP Agent 严格共享接口级 RBAC。',
      ],
      [
        '当前版本有哪些已知适用边界？',
        '开箱行业模板库与零源码上下文构建超复杂多页应用的能力仍在持续完善中（核对日期：2026-12-06）；构建复杂业务系统时推荐搭配 Claude Code 或 Codex 通过渐进式 MCP 协同开发。',
      ],
    ],
    ctaTitle: '立即自托管 1flowbase 运行时',
    ctaBody:
      'Apache-2.0 免费开源，支持 Linux、macOS、Windows 与 Docker，将密钥、轨迹与业务表 100% 留在自有环境。',
    cta: '前往 GitHub 点 Star',
    secondaryCta: '了解 FDE 交付架构',
  },
} satisfies Record<Locale, FeaturePageCopy>;

type UseCase = {
  index: string;
  title: string;
  problem: string;
  solution: string;
  flow: string[];
  guideLabel: string;
  guideHref: string;
};

export const useCasesCopy = {
  en: [
    {
      index: '01',
      title: 'Standardize Team Ingress for Coding Agents & Internal SDKs',
      problem:
        'Different tools—Claude Code, OpenClaw, Codex, and internal apps—require incompatible API protocols, separate keys, and bespoke retry logic, creating credential sprawl and blind spend.',
      solution:
        'Deploy one 1flowbase Rust gateway exposing OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages while logging 3-tier sessions in PostgreSQL.',
      flow: ['Claude Code, OpenClaw, Codex & SDKs', '1flowbase Rust AI Gateway', 'Smart Routing & 429 retry pool', '3-tier trajectories in PostgreSQL'],
      guideLabel: 'Read the Claude Code & OpenClaw unified gateway guide',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '02',
      title: 'Verify High-Stakes Outputs with Multi-Model Workflows',
      problem:
        'Critical workflows—bid compliance audits, legal checks, and architecture reviews—cannot trust a single unverified model pass, yet upstream clients expect one simple model call.',
      solution:
        'Compose a Fusion or Smart Routing workflow where specialist branch models inspect files, run tool loops, and synthesize a verified response behind one virtual model name.',
      flow: ['Client calls one virtual model', 'Primary LLM plans & delegates', 'Parallel or tool-enabled branch LLMs', 'Verified response streamed to client'],
      guideLabel: 'Build observable multi-model Fusion workflows',
      guideHref: '/docs/fusion-workflow/',
    },
    {
      index: '03',
      title: 'Close the Production Eval Loop from Real Trajectory Data',
      problem:
        'Debugging latency spikes, tool errors, and runaway token bills is guesswork when prompts and tool outputs live on developer laptops or ephemeral proxy logs.',
      solution:
        'Centralize gateway sessions and CLI agent logs in PostgreSQL so teams can inspect Token BOM drivers, export traces to Langfuse, and tune routing with evidence.',
      flow: ['Gateway & local CLI agent runs', 'PostgreSQL 3-tier trace tables', 'Token BOM & Langfuse analysis', 'Targeted prompt & route upgrades'],
      guideLabel: 'Audit Agent Token BOM and run-review checklists',
      guideHref: '/docs/token-bom/',
    },
    {
      index: '04',
      title: 'Accelerate On-Premises Forward-Deployed Engineering (FDE)',
      problem:
        'Field deployments stall in pilot purgatory when engineers must hand-code custom CRUD backends, polling scripts, and role checks inside isolated client VPCs.',
      solution:
        'Launch one Rust binary inside the client VPC: spin up physical PostgreSQL tables, hot-publish JS/SQL workflows, wrap legacy APIs, and render custom React TSX workspaces.',
      flow: ['One-command client VPC deploy', 'Dynamic PostgreSQL CRUD & hooks', 'Custom React TSX operational UI', 'Reusable delivery asset'],
      guideLabel: 'Explore Forward-Deployed Engineering (FDE) architecture',
      guideHref: '/forward-deployed-engineering/',
    },
    {
      index: '05',
      title: 'Deliver Governed Human-and-Agent Business Applications',
      problem:
        'Operational apps require humans and AI Agents to collaborate on live records without blowing up prompt context or granting over-privileged database access.',
      solution:
        'Pair native React TSX screens with the 4-tool Progressive MCP engine (mcp_list, mcp_get, mcp_call, mcp_result) under shared per-endpoint RBAC and credit ledgers.',
      flow: ['PostgreSQL tables & REST APIs', 'React TSX UI for human operators', '4-tool Progressive MCP for Agents', 'Shared endpoint RBAC & credit ledger'],
      guideLabel: 'Inspect all Rust gateway & runtime specs',
      guideHref: '/features/',
    },
  ],
  zh: [
    {
      index: '01',
      title: '建立多协议兼容的团队统一模型入口',
      problem:
        'Claude Code、OpenClaw、Codex 与内部业务 SDK 往往依赖不同协议和多把上游密钥，导致凭据散落、报错难追且成本失控。',
      solution:
        '通过单个 1flowbase Rust 网关同时暴露 OpenAI Chat Completions、OpenAI Responses 与 Anthropic Messages，并在 PostgreSQL 全量沉淀三级轨迹。',
      flow: ['Claude Code、OpenClaw、Codex 与 SDK', '1flowbase Rust AI 网关', '智能路由与 429 重试轮询', 'PostgreSQL 三级会话入库'],
      guideLabel: '阅读 Claude Code / OpenClaw 统一网关实战',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '02',
      title: '高严肃业务的多模型交叉审查与智能路由',
      problem:
        '标书红线核验、合同审查与代码评审难以容忍单模型幻觉，但上游应用又不希望维护复杂的多模型调用代码。',
      solution:
        '在工作流画布中编排主模型与专长子模型（或并行 Fusion 评审面板），封装为单一虚拟模型端点对外发布。',
      flow: ['客户端请求单一虚拟模型名', '主模型意图判断或并行分发', '专长分支模型执行工具与核验', '流式返回高可靠最终结果'],
      guideLabel: '查看 Fusion 多模型工作流实操指南',
      guideHref: '/docs/fusion-workflow/',
    },
    {
      index: '03',
      title: '基于真实三级轨迹构建评测与成本优化闭环',
      problem:
        '缺乏完整的工具入参、推理过程与节点耗时证据时，团队无从判断回答为何变慢、变贵或出错。',
      solution:
        '汇聚网关流量与端侧采集 CLI 同步的开发机会话至 PostgreSQL，做 Token BOM 成本拆解、导出至 Langfuse 评测并自动生成日报。',
      flow: ['日常网关与端侧 Agent 运行', 'PostgreSQL 完整三级轨迹表', 'Token 归因与 Langfuse 评测', '针对性升级提示词与路由策略'],
      guideLabel: '阅读 Agent Token 成本归因指南',
      guideHref: '/docs/token-bom/',
    },
    {
      index: '04',
      title: '赋能 FDE（前线部署工程师）客户内网极速交付',
      problem:
        '深入政企与大客户隔离内网交付时，从零手写 CRUD 接口、文件解析轮询与独立管理后台极易陷入试点停滞。',
      solution:
        '单二进制 Rust + PostgreSQL 一键拉起环境，动态建表即开放 API，不重启热发布工作流并用原生 TSX 实时渲染业务工作台。',
      flow: ['客户内网一键私有化部署', '动态物理表与事件钩子就绪', 'UI 模式编写 React TSX 页面', '沉淀可跨客户复用的交付资产'],
      guideLabel: '进入 FDE 前线部署交付方案页',
      guideHref: '/forward-deployed-engineering/',
    },
    {
      index: '05',
      title: '构建人机同源鉴权的多人业务应用系统',
      problem:
        '真实业务场景不仅需要聊天框，更需要人类员工与 MCP Agent 共用台账数据，同时严防上下文爆炸与越权修改。',
      solution:
        '组合动态 PostgreSQL 物理表、React TSX 前台与 4 元工具渐进式 MCP，让人与 Agent 严格受控于同一套接口级 RBAC 与额度账本。',
      flow: ['PostgreSQL 物理业务表与 API', '人类操作原生 React 业务页面', 'Agent 经渐进式 MCP 按需接管', '共享接口级 RBAC 与配额账本'],
      guideLabel: '核对 Rust 网关与运行时完整模块',
      guideHref: '/features/',
    },
  ],
} satisfies Record<Locale, UseCase[]>;

export const useCasesExtraCopy = {
  en: {
    matrixTitle: 'Selection Matrix by Team Goal',
    matrixIntro:
      'Match your compliance boundary and engineering objective to the right 1flowbase modules:',
    matrixHeaders: ['Scenario', 'Target Team & Boundary', 'Core 1flowbase Modules'],
    matrixRows: [
      [
        '01. Shared Model Ingress',
        'Engineering squads standardizing Claude Code, OpenClaw, Codex, and SDK credentials.',
        '3-protocol Rust AI Gateway, 429 retry pools, and PostgreSQL 3-tier logs.',
      ],
      [
        '02. Multi-Model Verification',
        'Legal, procurement, and R&D teams auditing high-stakes documents or diffs.',
        'Smart tool-loop routing and parallel Fusion virtual model publishing.',
      ],
      [
        '03. Trajectory Eval Loop',
        'Platform leads controlling latency spikes, regressions, and token budgets.',
        'Zero-proxy CLI log collectors, Token BOM SQL tables, and Langfuse exports.',
      ],
      [
        '04. FDE VPC Delivery',
        'Forward-Deployed Engineers embedding AI inside air-gapped client firewalls.',
        'Single Rust binary, dynamic OpenAPI CRUD, legacy API wrappers, and hot JS/SQL flows.',
      ],
      [
        '05. Human-Agent Apps',
        'Business departments co-operating CRMs, wikis, and review queues with Agents.',
        'React 19 TSX custom pages, 4-tool Progressive MCP (-98.6% schemas), and endpoint RBAC.',
      ],
    ],
    matrixSource:
      'Verified against 1flowbase v0.6 runtime capabilities on 2026-12-06. License: Apache-2.0 ($0 software fee).',
    faqTitle: 'Deployment & Use Cases FAQ',
    faqs: [
      [
        'Which scenario should engineering teams start with first?',
        'Most teams start with Scenario 01: deploy the 3-protocol Rust AI Gateway in one Docker command so Claude Code, OpenClaw, and Codex immediately record 3-tier PostgreSQL trajectories, then expand into workflows and UIs.',
      ],
      [
        'Can all five scenarios run inside air-gapped or private VPCs?',
        'Yes. Everything runs 100% self-hosted via Docker or native Linux, macOS, and Windows binaries alongside PostgreSQL 18 and private vLLM or Ollama models.',
      ],
      [
        'How do Forward-Deployed Engineers deliver custom apps without glue code?',
        'Create physical PostgreSQL tables with instant OpenAPI 3.1 CRUD, wrap legacy APIs in hot workflows, and render React TSX pages in one shared runtime.',
      ],
      [
        'Can I use the Community Edition for commercial production deployments?',
        'Yes. 1flowbase Community Edition is licensed under Apache-2.0 and permits commercial production deployments (please retain the 1flowbase logo and official links outside configurable system settings). Full multi-tenancy and commercial licensing tiers are planned for future release.',
      ],
      [
        'What are the current product boundaries when building complex apps?',
        'Pre-built industry templates and zero-source-context generation for complex multi-page UIs remain in active development; pair Claude Code or Codex via Progressive MCP for complex builds today.',
      ],
    ],
    ctaTitle: 'Launch Your First Workflow on One Rust Runtime',
    ctaBody:
      'Apache-2.0 ($0) self-hosted stack—start with unified model routing and grow into governed React TSX apps without switching tools.',
    primaryCta: 'Explore FDE Delivery Architecture',
    secondaryCta: 'Back to 1flowbase Home',
  },
  zh: {
    matrixTitle: '五大落地场景选型对照矩阵',
    matrixIntro:
      '结合团队规模、内网合规边界与业务目标，快速匹配所需的核心模块：',
    matrixHeaders: ['落地场景', '适用团队与部署边界', '核心支撑模块'],
    matrixRows: [
      [
        '01. 统一多模型入口',
        '希望统一纳管 Claude Code、OpenClaw、Codex 与业务 SDK 密钥的研发团队。',
        '三协议自动互转网关、429 重试轮询池与 PostgreSQL 三级会话留存。',
      ],
      [
        '02. 多模型交叉核验',
        '面向标书审查、法务合规与代码评审等低容错高严肃业务部门。',
        '主子模型工具循环智能路由与并行 Fusion 虚拟模型接口封装。',
      ],
      [
        '03. 真实轨迹评测闭环',
        '需要治理回答延迟、错误率与部门 Token 账单的平台负责人。',
        '端侧 CLI 无侵入采集、Token BOM 成本分析表与一键导出 Langfuse。',
      ],
      [
        '04. FDE 客户内网交付',
        '深入政企、金融与大客户隔离 VPC 驻场交付的前线部署工程师。',
        '单二进制 Rust 部署、动态物理表 CRUD API、老系统封装与热发布工作流。',
      ],
      [
        '05. 人机同源业务应用',
        '需要人类员工与 AI Agent 共同维护台账、知识库与日报的业务团队。',
        '原生 React 19 TSX 页面、4 元工具渐进式 MCP（减少 98.6% 定义）与接口级 RBAC。',
      ],
    ],
    matrixSource:
      '数据来源：基于 1flowbase v0.6 开源运行时实测整理（核对日期：2026-12-06）。许可协议：Apache-2.0（0 许可费）。',
    faqTitle: '落地与部署常见问题（FAQ）',
    faqs: [
      [
        '团队初次引入时建议先从哪个场景切入？',
        '推荐从“统一多模型入口”切入，一行 Docker 命令拉起网关后无需改动现有客户端即可沉淀全量三级轨迹，再逐步扩展到工作流和自定义业务页面。',
      ],
      [
        '这五个场景是否全部支持离线或纯内网私有化运行？',
        '完全支持，全部模块打包在单体 Rust 运行时内，配合内网 PostgreSQL 18 与私有 vLLM / Ollama 端点即可实现数据 100% 不出域。',
      ],
      [
        'FDE 如何利用该底座加速非标现场交付？',
        '在线建物理表即出 OpenAPI 接口，用事件钩子替代轮询脚本，并在浏览器内实时编写 TSX 区块，省去数周手写胶水代码的时间。',
      ],
      [
        '商业化部署需要支付软件授权费吗？',
        '社区版基于 Apache-2.0 协议开源，允许商业自用与项目交付（除系统设置外请保留 1flowbase Logo 与链接）；多租户、商业插件与白标商业授权属于后续推出的商业化套餐。',
      ],
      [
        '构建复杂业务应用时当前有哪些已知边界？',
        '行业开箱模板库与脱离源码上下文构建大型复杂前端应用的能力仍在持续迭代中；现阶段推荐通过渐进式 MCP 连接 Claude Code 或 Codex 协同交付复杂应用。',
      ],
    ],
    ctaTitle: '在一套开源 Rust 底座上跑通你的第一个生产场景',
    ctaBody:
      'Apache-2.0 免费开源，从统一模型网关平滑演进至人机同源受控业务系统。',
    primaryCta: '了解 FDE 交付架构',
    secondaryCta: '返回 1flowbase 首页',
  },
} as const;
