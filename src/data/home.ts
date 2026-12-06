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
  imStripTitle: string;
  modelStripTitle: string;
  sections: {
    memory: {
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
    title: '1flowbase — Rust 开源 AI 隐私网关、跨 Agent 记忆与应用底座',
    h1LinkTitle: '1flowbase — Rust 开源 AI 隐私网关、结构化组织记忆与应用底座',
    heroDescription:
      '1flowbase 是基于单二进制 Rust 与 PostgreSQL 的开源 AI 应用底座（Apache-2.0）。集开箱表单分发网关、流式可逆隐私脱敏、6 大 Agent 日志采集与关系型组织上下文、免 Docker 原生低代码与模板一键还原于一体。',
    badge: 'Apache-2.0 开源 · 单二进制 Rust + PostgreSQL · Windows/Mac/Linux 原生直跑',
    headlineDark: '1flowbase ',
    headlineAccent: '分发 AI · 沉淀记忆 · 生长应用',
    subtitle: '从零门槛 AI 隐私网关起步，自动采集多端 Agent 日志沉淀结构化记忆，免 Docker 长出专属业务系统。',
    leadBold: '专为 Claude Code、OpenClaw、Codex、Antigravity、OpenCode 开发者与企业 AI 落地团队打造：',
    leadBody:
      '内置表单模板像 New API/Magpie 一样快速分发并全量存日志，自带 Rust 流式可逆隐私脱敏保护知识库，支持微信直连、事件中心命令行输出与一键导出还原应用模板。',
    heroChips: [
      ['AI 与隐私网关', '表单直连分发 · 工作流即接口 · 流式可逆脱敏'],
      ['原生应用底座', 'Windows 免 Docker · 动态建表 · 一键还原模板'],
      ['记忆与渐进 MCP', '6 端日志入库 · 结构化上下文 · 4 元工具不爆窗'],
    ],
    primary: '本地安装',
    secondary: '私有化 Docker 部署',
    versionNote: 'Apache-2.0 社区版允许商用 · Windows / macOS / Linux 单包原生双击运行，同时支持 Docker 部署',
    agentStripTitle: '无缝采集与统一纳管主流编码 AGENT（持续扩展）',
    imStripTitle: '融入熟悉通讯入口（微信已点亮 · 更多渠道路线图）',
    modelStripTitle: '兼容主流大模型三协议与内网私有推理端点',
    sections: {
      memory: {
        eyebrow: '6 大 AGENT 日志采集 · 关系型结构化组织上下文',
        title: '把分散在各端工具里的对话，沉淀为可复利的 PostgreSQL 组织记忆',
        desc: 'Claude Code 默认 30 天清日志，Codex、Antigravity、WorkBuddy、DSH 与 OpenCode 的会话各自割裂。1flowbase 通过无侵入采集器把全端日志和网关对话统一写入关系型数据库结构化存放——随着模型探索能力越来越强，规律存表比散落 Markdown 文件更利于精准检索、权限隔离与长期复利。',
        cards: [
          ['6 大主流 Agent 无侵入采集', '已支持 Claude Code、Codex、Google Antigravity、WorkBuddy、DSH、OpenCode（Pi 规划中），无需改代理即归档历史会话。'],
          ['关系型数据库规律存放上下文', '放弃零散文件和黑盒向量堆砌，用 PostgreSQL 物理表承载知识库、记忆与业务关联，天然支持 SQL/MCP 探索与事务更新。'],
          ['三级轨迹回放与自动提炼', '完整留存会话摘要、消息流与输入/模型/工具耗时甘特图，可一键导出 Langfuse 或定时提炼团队 Wiki 与工作日报。'],
        ],
        link: ['查看跨 Agent 日志与结构化组织记忆完整解决方案', '/templates/cross-agent-memory-wiki/'],
      },
      privacy: {
        eyebrow: 'RUST 流式可逆隐私脱敏 · /settings/privacy-masking',
        title: '给企业知识库加上脱敏护盾：放心调用外部前沿大模型',
        desc: '企业知识库和代码仓库不敢接外部 AI，最大顾虑就是客户名、手机号、密钥和商业敏感词外泄。1flowbase 内置进程级 Rust 隐私脱敏内核：请求出网前自动打码，模型 SSE 流式返回时毫秒级无感还原，审计日志绝不落盘原始明文。',
        cards: [
          ['12 类内置规则 + 自定义敏感词', '覆盖邮箱、手机号、证件号、密钥 Token 与企业自定义正则，同时对提示词正文及 MCP/Tool 参数结构全量脱敏。'],
          ['SSE 跨分片 LIFO 流式无感还原', '基于工作空间级 HMAC 确定性占位符，即便大模型流式输出把占位符截断在两个数据包里，也能准确还原给用户。'],
          ['严格失败关闭与零明文审计', '支持“脱敏后永久不还原”严格模式与双主体路由链（工作流 + 模型实例），审计表仅存脱敏片段与命中元数据。'],
        ],
        link: ['查看企业 AI 流式隐私脱敏网关完整解决方案', '/templates/enterprise-ai-privacy-gateway/'],
      },
      superagent: {
        eyebrow: '微信直连 · 事件中心命令行输出 · 热发布工作流',
        title: '在熟悉聊天软件里直接调用私有 AI，用事件钩子与命令行驱动自动化',
        desc: '团队成员和客户不必学习新后台：通过已上线的微信通道（飞书、Telegram、Discord、钉钉规划占位）发送一条 /指令 即可检索结构化知识库或唤醒工作流；配合事件中心前后拦截钩子与命令行输出，无需重启后端即可完成真实运维与业务自动化。',
        cards: [
          ['微信已点亮 · 全渠道持续打通', '现已支持微信私聊与斜杠指令直连后台工作流与知识库，飞书、Telegram、Discord、钉钉插件持续扩展中。'],
          ['事件中心支持命令行输出', '在数据表写入、文件上传或指令触发的前后毫秒级拦截，直接编排工作流与命令行输出，告别脆弱的定时轮询脚本。'],
          ['内置通知、日程时间与积分账本', '底座自带通知推送、日历时间调度与用户积分额度体系，让业务流程、记忆库与 AI 分发真正连成一个生活与工作整体。'],
        ],
        link: ['查看微信直连与事件命令行自动化完整方案', '/templates/wechat-ai-assistant-event-cli/'],
      },
      mcpChat: {
        eyebrow: '渐进式 MCP 引擎 · 人机同源协同',
        title: '用 4 个元工具接管 287 个系统接口，彻底告别 MCP 上下文爆炸',
        desc: '把上百个业务接口 Schema 一次性塞进系统提示词，既烧 Token 又拖垮 Agent 工具选择准确率。1flowbase 只向 Agent 暴露 mcp_list、mcp_get、mcp_call、mcp_result 四个元工具，初始工具定义直降 98.6%，大返回值自动游标分页。',
        link: ['阅读 Claude Code / OpenClaw / Codex 统一网关与渐进式 MCP 实战', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: 'RUST 原生免 DOCKER 低代码 · 模板一键导出还原',
        title: '借鉴 NocoBase 区块理念，用 Rust 单包原生运行并一键导出业务模板',
        desc: '传统 Node/Docker 低代码在 Windows 本地往往吃掉数 GB 内存并受困 WSL2 卡顿。1flowbase 采用 Rust 原生编译，Windows/macOS/Linux 双击即跑；动态建表自动出 API，原生 React TSX 区块在线热改不重启，非标业务系统还可一键导出模板包在其他环境瞬间还原。',
        tabs: ['开箱即用 Wiki 知识库与日榜', '标书规则审校与逐页解析', '跨 Agent 每日研发日报'],
        link: ['进入 1flowbase 应用模板与企业解决方案库', '/templates/'],
      },
      governance: {
        eyebrow: '安全可控治理 · 接口级 RBAC 与额度账本',
        title: '精细到单个接口的人机同源 RBAC，保护每一张业务表与每一次调用',
        desc: '无论是人类在浏览器点选，还是外部编码 Agent 通过渐进式 MCP 接管，都严格受控于同一套精确到 GET / POST / PATCH / DELETE 的角色权限开关与实时额度预留账本。',
        cards: [
          ['接口级 RBAC 最小权限开关', '按动态物理表、扩展路由、模型供应商与后台设置逐项勾选，彻底杜绝 Agent 越权改表或误删数据。'],
          ['实时额度冻结与积分消费流水', '内置运行中配额冻结、按次自动结算、充值与退款账本，清晰核算个人与部门模型成本。'],
          ['清晰的开源社区与商业演进边界', '社区版基于 Apache-2.0 允许商用（保留品牌标识与链接）；面向大型组织的多租户能力将在后续商业套餐中提供。'],
        ],
        link: ['查看开源协议与社区边界说明', '/license/'],
      },
    },
    comparison: {
      eyebrow: '中文生态真实选型对照',
      title: '对比 New API、Sub2API、NocoBase、Dify 与 claude-mem，1flowbase 补齐了什么？',
      subtitle: '不贬低任何优秀开源项目——清晰列出各自最强场景，帮你决定直接替代还是上下游协同。',
      headers: ['对比项目', '核心定位与优势', '1flowbase 的差异化破局点与协同方式'],
      rows: [
        [
          'New API / One API',
          '主流 Go 模型聚合分发面板',
          '上游渠道覆盖极广，适合纯粹的 API Key 中转分发与商业充值站（New API 为 AGPL-3.0）。',
          '内置表单网关模板同样零门槛上手；多出全量聊天记录落库、工作流发布成 Agent 接口、Rust 流式可逆隐私脱敏，以及更宽松的 Apache-2.0 内核。',
        ],
        [
          'Sub2API / Magpie',
          '订阅池化与本机路由分发网关',
          'Sub2API 擅长多订阅拼车共享，Magpie 擅长本机快速切换编程 Agent 路由。',
          '可直接作为上游源接入，或用 1flowbase 内置表单模板 + 429 重试轮询替代；并补齐 6 端日志采集、关系型记忆库、隐私脱敏与团队业务前台。',
        ],
        [
          'NocoBase',
          '数据模型驱动的开源低代码平台',
          'Node.js 微内核 + 区块与插件生态成熟，适合标准化企业业务系统构建。',
          '低代码区块理念一脉相承，但采用 Rust 单二进制原生运行（Windows/Mac 免重 Docker 与 WSL2 内存开销），且原生融合 AI 网关、结构化记忆、隐私脱敏与渐进式 MCP。',
        ],
        [
          'Dify',
          '可视化 LLM 工作流与 RAG 平台',
          'Prompt 编排、向量 RAG 管线与对话型应用模板生态非常成熟。',
          '不止做对话窗口：提供动态 PostgreSQL 物理业务表、原生 React TSX 在线热改界面、模板一键还原与微信直连，适合长出完整业务系统。',
        ],
        [
          'claude-mem / Mem0',
          '跨会话 Agent 记忆引擎',
          'claude-mem 本地捕获个人编码会话极快，Mem0 提供 drop-in 记忆 SDK 与 MCP 审计。',
          '支持 6 大 Agent 采集并存入 PostgreSQL 关系型结构化表（而非散落本地文件），天然带接口级 RBAC、SQL/MCP 探索能力，且能在记忆之上直接建应用。',
        ],
        [
          'Langfuse',
          'LLM 可观测性与评测平台',
          '专注链路追踪、Prompt 版本管理与在线评测打分。',
          '1flowbase 留存的三级轨迹支持原生插件一键导出至 Langfuse 深度评测；同时在同一底座直接承载网关、隐私脱敏与业务系统运行。',
        ],
      ],
      sourceNote:
        '基于 2026-12-07 各项目公开 GitHub 仓库与官方文档核对。查看详细对比页可进入 /zh/alternatives/。',
    },
    hub: {
      eyebrow: '按你的真实痛点切入 · 附完整解决方案',
      title: '先解决眼前一个具体问题，再逐步生长整套 AI 应用',
      subtitle: '每一篇模板案例与选型对比都附带 1flowbase 真实数据表结构、配置路径与一键复用步骤。',
      cards: [
        [
          '网关模板',
          '开箱即用 AI 聚合路由模板：像 New API/Magpie 一样填表分发，全量存日志',
          '零工作流门槛上手三协议分发与 429 重试轮询，需要时随时升级为多模型虚拟接口。',
          '/templates/ai-gateway-form-router/',
        ],
        [
          '隐私脱敏方案',
          '企业知识库接入外部大模型：Rust 流式可逆隐私脱敏网关实战',
          '12 类内置规则 + 自定义敏感词，出网自动打码、SSE 跨分片无感还原、审计零明文落盘。',
          '/templates/enterprise-ai-privacy-gateway/',
        ],
        [
          '跨 Agent 记忆',
          '告别 30 天清日志：采集 6 大 Agent 对话沉淀 PostgreSQL 组织上下文',
          '统一归档 Claude Code、Codex、Antigravity、WorkBuddy、DSH、OpenCode 并自动提炼 Wiki 与日报。',
          '/templates/cross-agent-memory-wiki/',
        ],
        [
          '微信 + 命令行',
          '微信直连私有知识库 + 事件中心命令行自动化解决方案',
          '在熟悉的微信里用 /指令 查知识库、跑工作流与命令行输出，附飞书/TG/Discord/钉钉扩展路线。',
          '/templates/wechat-ai-assistant-event-cli/',
        ],
        [
          '网关选型对比',
          '1flowbase 对比 New API、Sub2API 与 Magpie：个人与团队怎么选？',
          '从上手门槛、聊天留存、工作流即 Agent 接口、隐私脱敏与开源协议 6 个维度实测对比。',
          '/alternatives/new-api-sub2api-magpie/',
        ],
        [
          '低代码对比',
          '1flowbase 对比 NocoBase：Windows 原生免 Docker 跑 AI 低代码底座',
          '对比 Node+Docker 内存开销与 Rust 原生单包运行体验，附动态建表与模板一键还原实操。',
          '/alternatives/nocobase/',
        ],
      ],
    },
    install: {
      eyebrow: '两分钟自托管体验',
      title: 'Windows / macOS / Linux 原生双击运行，或一行 Docker 命令启动',
      text: '不想装 Docker 可直接在顶部点击下载原生单二进制包；需要内置 PostgreSQL 18 一键拉起完整环境，可复制下方官方部署命令：',
      note: '数据、模型密钥、脱敏规则与业务表 100% 留在你自己的电脑或内网服务器中，无需依赖任何外部云服务。',
      link: '浏览完整文档与模板库',
      reviewScript: '审阅官方部署脚本源码',
      copy: '复制命令',
      copied: '已复制到剪贴板',
      copyError: '请手动选中复制',
    },
    faqEyebrow: '常见问题',
    faqTitle: '网关门槛、关系型记忆、隐私脱敏与社区协议常见问题',
    faqs: [
      [
        '我只是想要一个像 New API 或 Magpie 一样简单的 AI 网关，工作流会不会太复杂？',
        '不会。1flowbase 内置了开箱即用的表单式网关模板，填好模型 Key 和分发规则即可立刻当普通路由网关使用（支持三协议互转与 429 重试轮询），完全不需要碰工作流画布；只有当你需要把多模型评审、看图或工具链封装成 Agent 接口时，才按需打开工作流。',
      ],
      [
        '为什么用关系型数据库（PostgreSQL）而不是 Markdown 文件来存组织上下文和知识库？',
        '文件堆砌在多工具、多人协作时极易失控且难以管控权限与版本更新。我们判断未来大模型自主探索和搜集信息的能力会越来越强，只要在关系型数据库中按规律结构化存放上下文、对话轨迹和业务表，模型既能通过 SQL/MCP 精准探索，又能天然复用事务一致性和接口级 RBAC。',
      ],
      [
        '隐私脱敏插件如何保证外部大模型看不到企业敏感信息，又不破坏回答体验？',
        '内置的 Rust 脱敏内核（/settings/privacy-masking）会在请求发往外部模型前，将命中的手机号、邮箱、密钥与企业自定义敏感词替换为确定性占位符（覆盖消息正文及 MCP/Tool 参数）；模型流式输出返回时再按后进先出（LIFO）跨分片无感还原给用户，审计日志绝不落盘原始明文。',
      ],
      [
        '和 NocoBase 相比，1flowbase 的核心优势在哪里？',
        '我们的低代码区块与数据模型思路借鉴了 NocoBase，但后端全部使用 Rust 原生编写，支持 Windows、macOS、Linux 单包直接运行，省去 Windows 跑 Docker/WSL2 动辄数 GB 内存的负担；同时原生融合了 AI 聚合网关、6 端 Agent 记忆库、隐私脱敏与模板一键导出还原。',
      ],
      [
        '目前支持哪些聊天软件入口和 Agent 日志采集器？',
        '聊天入口现已正式支持微信（可发 /指令 唤醒知识库、工作流与事件中心命令行输出），飞书、Telegram、Discord、钉钉已在规划路线中；Agent 日志采集已覆盖 Claude Code、Codex、Google Antigravity、WorkBuddy、DeepSeek Harness (DSH) 与 OpenCode，后续持续扩展 Pi 等工具。',
      ],
      [
        '开源协议是怎么规定的？允许商用吗？多租户收费吗？',
        '1flowbase 社区版基于 Apache-2.0 协议开源，允许个人、团队与商业场景免费自托管使用；社区约定除系统设置可配置项外，请保留 1flowbase Logo 与官方链接。完整多租户与商业插件属于后续推出的商业化方案（目前尚未发售），详见 /zh/license/。',
      ],
    ],
    closing: {
      title: '把 AI 分发、组织记忆与专属业务应用收进一个原生 Rust 底座',
      sub: 'Apache-2.0 社区版开源 · 单二进制 Rust + PostgreSQL · Windows / macOS / Linux 原生直跑 & Docker。',
      ctaPrimary: '查看快速部署',
      ctaSecondary: '前往 GitHub 点 Star',
    },
  },
  en: {
    title: '1flowbase — Rust AI Privacy Gateway, Agent Memory & App Runtime',
    h1LinkTitle: '1flowbase — Rust AI Privacy Gateway, Cross-Agent Memory & App Runtime',
    heroDescription:
      '1flowbase is an Apache-2.0 pure single-binary Rust and PostgreSQL AI & privacy-masking gateway, cross-agent context store, and native low-code app runtime. Zero Python supply-chain dependencies, streaming PII redaction, 6+ coding agent collectors, and 1-click portable templates.',
    badge: 'Apache-2.0 Open Source · Pure Rust Binary + PostgreSQL · Zero PyPI Runtime',
    headlineDark: '1flowbase ',
    headlineAccent: 'Route AI, Retain Context, Grow Apps',
    subtitle: 'Self-hosted AI & privacy-masking gateway, cross-agent PostgreSQL memory, and native app runtime.',
    leadBold: 'Built for Claude Code, OpenClaw, Codex, Antigravity, OpenCode, and production engineering teams: ',
    leadBody:
      'start with turnkey form-based model routing (zero workflow overhead), redact sensitive PII in streaming responses, archive 6+ coding agent logs into structured PostgreSQL context, and ship governed React apps with 1-click template restore.',
    heroChips: [
      ['AI & Privacy Gateway', 'Form Templates · Workflow APIs · Streaming PII Masking'],
      ['Native App Runtime', 'Zero-Docker Rust · Live Postgres · 1-Click Templates'],
      ['Context & MCP Engine', '6+ Agent Collectors · Relational Memory · 4 Meta-Tools'],
    ],
    primary: 'Local install',
    secondary: 'Self-hosted Docker',
    versionNote: 'Apache-2.0 Community Edition (commercial use permitted) · Native Windows / macOS / Linux binaries & Docker',
    agentStripTitle: 'UNIFIED GATEWAY & LOG COLLECTORS FOR MODERN CODING AGENTS',
    imStripTitle: 'EVERYDAY IM CHANNELS (WECHAT LIVE · MORE INTEGRATIONS ON ROADMAP)',
    modelStripTitle: '3-PROTOCOL TRANSLATION ACROSS FRONTIER & PRIVATE INFERENCE ENDPOINTS',
    sections: {
      memory: {
        eyebrow: '6+ AGENT LOG COLLECTORS · RELATIONAL ORGANIZATIONAL CONTEXT',
        title: 'Capture Every Coding Agent Session into Structured PostgreSQL Memory',
        desc: 'Claude Code purges local transcripts after 30 days, while Codex, Antigravity, WorkBuddy, DSH, and OpenCode trap decisions on isolated laptops. 1flowbase syncs all six agents into structured PostgreSQL tables—because as frontier models grow stronger at exploration, orderly relational storage beats messy Markdown piles with SQL, transactions, and RBAC.',
        cards: [
          ['6+ Zero-Proxy Agent Collectors', 'Native collectors for Claude Code, Codex, Google Antigravity, WorkBuddy, DeepSeek Harness (DSH), and OpenCode (Pi planned).'],
          ['Structured Relational Context Over Files', 'Store knowledge bases, session trajectories, and operational facts in PostgreSQL tables instead of unindexed local files or opaque vector blobs.'],
          ['3-Tier Trace Replay & Eval Loop', 'Inspect session digests, message streams, and Input / Model / Tool latency Gantt bars—export to Langfuse or auto-build daily team wikis.'],
        ],
        link: ['Explore the Cross-Agent Memory & Structured Knowledge Base solution', '/templates/cross-agent-memory-wiki/'],
      },
      privacy: {
        eyebrow: 'IN-PROCESS RUST PRIVACY MASKING · /settings/privacy-masking',
        title: 'Connect Enterprise Knowledge to Frontier LLMs Without Leaking Secrets',
        desc: 'Teams hesitate to send internal docs or code to external models due to PII, customer identifiers, and secrets. 1flowbase embeds a pure Rust reversible masking kernel: redacts outbound payloads and MCP tool schemas before leaving your network, transparently restores placeholders mid-SSE stream, and writes zero plaintext to audit logs.',
        cards: [
          ['12 Built-In Families + Custom Regex', 'Automatically redacts emails, phones, IDs, API keys, and custom business terms across prompts, system messages, and tool/MCP schemas.'],
          ['Chunk-Safe LIFO Streaming Restoration', 'Deterministic workspace HMAC placeholders restore seamlessly across split SSE chunks and tool-call JSON deltas without hurting UX.'],
          ['Fail-Closed Strict Mode & Zero-Plaintext Logs', 'Chain workflow and provider policies with atomic strict redaction and zero-plaintext audit logs (privacy_masking_logs).'],
        ],
        link: ['Explore the Enterprise Streaming Privacy Masking Gateway solution', '/templates/enterprise-ai-privacy-gateway/'],
      },
      superagent: {
        eyebrow: 'IM CHANNELS · EVENT CENTER CLI OUTPUT · HOT WORKFLOWS',
        title: 'Trigger Private AI from Everyday Chat & Automate with Event Hooks + CLI',
        desc: 'Meet operators and end users where they already work: WeChat slash commands are live today (with Feishu, Telegram, Discord, and DingTalk on the roadmap) to query private context or fire workflows—backed by Event Center pre/post API hooks, CLI command output, notifications, schedules, and credits.',
        cards: [
          ['WeChat Live · Multi-Channel Roadmap', 'Trigger private knowledge search and workflows straight from WeChat today; Feishu, Telegram, Discord, and DingTalk channels queued next.'],
          ['Event Center Hooks & CLI Output', 'Intercept pre/post API calls and scheduled events without server restarts—run workflows and capture CLI output instead of fragile cron scripts.'],
          ['Notifications, Calendar & Credit Ledger', 'Unify business operations, persistent memory, and AI routing with built-in notifications, calendar scheduling, and usage credits.'],
        ],
        link: ['Explore the IM Assistant & Event-Driven CLI Automation solution', '/templates/wechat-ai-assistant-event-cli/'],
      },
      mcpChat: {
        eyebrow: 'PROGRESSIVE MCP ENGINE · HUMAN-AGENT PARITY',
        title: '4 Meta-Tools Replace 287 Endpoint Schemas (-98.6% Context Bloat)',
        desc: 'Dumping hundreds of MCP tool definitions into every prompt burns tokens and ruins tool selection. 1flowbase exposes just four meta-tools—mcp_list, mcp_get, mcp_call, and cursor-paginated mcp_result—under identical human and Agent endpoint RBAC.',
        link: ['Read the Claude Code, OpenClaw & Codex unified gateway guide', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
      },
      apps: {
        eyebrow: 'NATIVE ZERO-DOCKER RUST RUNTIME · 1-CLICK PORTABLE TEMPLATES',
        title: 'Govern Vibe-Coded & Low-Code Business Apps Without Heavy Docker Overhead',
        desc: 'Run one native Rust binary on Windows, macOS, or Linux (no 4 GB Docker/WSL2 RAM tax) or deploy via Docker in your VPC. Create physical PostgreSQL tables, hot-edit React 19 TSX blocks without restarts, and export any custom app as a 1-click restorable template.',
        tabs: ['Live Wiki & GitHub Digest', 'Bid Document Compliance Audit', 'Automated Agent Daily Reports'],
        link: ['Browse all turnkey Templates & Production Solutions', '/templates/'],
      },
      governance: {
        eyebrow: 'ENTERPRISE GOVERNANCE · ENDPOINT RBAC & CREDIT LEDGERS',
        title: 'Per-Endpoint RBAC and Auditable Quotas Shared by Humans and Agents',
        desc: 'Secure vibe-coded UIs and autonomous MCP agents behind one shared security boundary: toggle GET / POST / PATCH / DELETE permissions per table or custom workflow endpoint, paired with real-time credit reservations.',
        cards: [
          ['Granular Endpoint RBAC Switches', 'Scope every human role and MCP agent down to individual PostgreSQL tables, custom APIs, and settings endpoints.'],
          ['Real-Time Credit Holds & Ledgers', 'Enforce per-user and per-team spend caps with in-flight reservations, automatic metering, and transparent transaction logs.'],
          ['Clear Apache-2.0 & Commercial Path', 'Community Edition is open-sourced under Apache-2.0 (keep official branding outside system settings); full multi-tenancy is planned as a future commercial tier.'],
        ],
        link: ['Read Open-Source & Community License Overview', '/license/'],
      },
    },
    comparison: {
      eyebrow: 'GLOBAL ECOSYSTEM COMPARISON',
      title: 'How 1flowbase Compares with LiteLLM, Bifrost, claude-mem, NocoBase & Retool',
      subtitle: 'Updated for late-2026 architecture realities—clear boundaries so you know when to replace or pair each tool.',
      headers: ['Project', 'Primary Focus & Strengths', '1flowbase Distinction & Synergy'],
      rows: [
        [
          'LiteLLM',
          'Multi-LLM Gateway (Rust core + Python SDK)',
          'Broad 100+ provider matrix and familiar Python SDK ecosystem for proxying and budgets.',
          '100% pure single-binary Rust with zero PyPI/Python runtime supply-chain surface—plus built-in streaming reversible PII masking, 3-tier Postgres traces, 4-tool Progressive MCP, and an app runtime.',
        ],
        [
          'Bifrost / Portkey',
          'High-speed LLM & MCP Proxy Gateways',
          'Ultra-low-latency model forwarding, fallbacks, semantic caching, and enterprise routing controls.',
          'Goes beyond pure forwarding: persists full conversations in PostgreSQL, publishes multi-model workflows as Agent APIs, collects 6+ local coding agent logs, and ships live React apps on top.',
        ],
        [
          'claude-mem / Mem0',
          'Cross-Session Agent Memory & MCP Access',
          'Fast local session compression (claude-mem) and drop-in memory APIs + scoped MCP governance (Mem0).',
          'Stores cross-agent trajectories & knowledge in structured relational PostgreSQL tables with team RBAC and SQL/MCP exploration—and lets you build real operational apps directly atop that context.',
        ],
        [
          'NocoBase / Retool',
          'Data-Model Low-Code & Vibe-Coded App Governance',
          'Mature CRUD admin modeling (NocoBase) and enterprise auth/audit controls for internal tools (Retool).',
          'Native cross-platform Rust binary (click-to-run on Windows/macOS/Linux without heavy Docker RAM overhead), paired with a built-in AI & privacy gateway, agent memory, and 1-click template restore.',
        ],
        [
          'Dify / n8n',
          'Visual AI Workflow & Automation Studios',
          'Rich drag-and-drop prompt pipelines, RAG studios, and 400+ SaaS integration connectors.',
          'Adds physical PostgreSQL business tables, editable native React 19 TSX interfaces, reversible streaming PII masking, and 4-tool Progressive MCP inside one compiled binary.',
        ],
        [
          'Langfuse',
          'Open-Source LLM Observability & AI Gateway',
          'Deep tracing, prompt versioning, and LLM-as-a-Judge eval pipelines backed by ClickHouse.',
          'Export 1flowbase 3-tier traces straight to Langfuse via our official plugin while running privacy masking, dynamic tables, workflows, and custom React workspaces inside 1flowbase.',
        ],
      ],
      sourceNote:
        'Verified against public GitHub repositories and official documentation on 2026-12-07. Deep-dive comparisons available at /alternatives/.',
    },
    hub: {
      eyebrow: 'START WITH THE PROBLEM YOU NEED TO SOLVE',
      title: 'Turnkey Solution Templates & Deep-Dive Comparisons',
      subtitle: 'Every solution page ships with concrete PostgreSQL schemas, workflow/plugin configs, and 1-click self-hosting steps.',
      cards: [
        [
          'Gateway Template',
          'Turnkey Form-Based AI Gateway: Simple Routing + Full Chat Logs & Workflow APIs',
          'Route OpenAI & Anthropic protocols with 429 failover in minutes—no complex graph required until you want custom Agent APIs.',
          '/templates/ai-gateway-form-router/',
        ],
        [
          'Privacy Solution',
          'Enterprise AI Privacy Masking Gateway: Reversible Streaming PII Redaction',
          'Auto-mask PII, API keys, and internal terms in Rust before external LLM calls, then restore mid-SSE stream with zero-plaintext logs.',
          '/templates/enterprise-ai-privacy-gateway/',
        ],
        [
          'Agent Memory',
          'Cross-Agent Memory & Structured Postgres Wiki for Claude Code, Codex & Antigravity',
          'Stop losing coding agent chats after 30 days: unify 6+ collectors into relational organizational context and daily reports.',
          '/templates/cross-agent-memory-wiki/',
        ],
        [
          'IM & Event CLI',
          'IM-Triggered Private AI Assistant & Event Center CLI Automation',
          'Query private context from WeChat (Feishu/Telegram/Discord/DingTalk on roadmap) and run zero-restart event hooks with CLI output.',
          '/templates/wechat-ai-assistant-event-cli/',
        ],
        [
          'Comparison',
          '1flowbase vs. LiteLLM: Zero-PyPI Rust Security, PII Masking & MCP Runtime',
          'Why security-sensitive engineering teams pick a pure single-binary Rust gateway with built-in reversible redaction and Postgres traces.',
          '/alternatives/litellm-security-alternative/',
        ],
        [
          'Comparison',
          '1flowbase vs. NocoBase & Retool: Native Zero-Docker Rust Runtime for AI Apps',
          'Compare Windows/macOS native speed, governed vibe-coded React TSX blocks, and 1-click portable templates.',
          '/alternatives/nocobase-retool/',
        ],
      ],
    },
    install: {
      eyebrow: 'SELF-HOST IN MINUTES',
      title: 'Run Natively on Windows / macOS / Linux or Launch in One Docker Command',
      text: 'Prefer zero Docker overhead? Grab the native Rust binary above. Want PostgreSQL 18 bundled automatically? Copy the official deployment command below:',
      note: '100% of your API keys, redaction rules, agent histories, and PostgreSQL tables remain on your own hardware.',
      link: 'Browse docs & templates',
      reviewScript: 'Inspect deploy script',
      copy: 'Copy',
      copied: 'Copied',
      copyError: 'Select manually to copy',
    },
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Gateway Simplicity, Relational Context, Privacy Masking & Licensing FAQ',
    faqs: [
      [
        'Is 1flowbase too complex if I just want a clean multi-model AI gateway?',
        'Not at all. Built-in form-based gateway templates let you add providers, translate OpenAI/Anthropic protocols, and enable 429 retry failover in seconds—without touching a workflow graph. Visual workflows are there only when you want to publish multi-model or tool-enabled Agent APIs.',
      ],
      [
        'Why store organizational AI context in relational PostgreSQL tables instead of Markdown files?',
        'Scattered Markdown files and unindexed dumps break down quickly across teams and agents. As frontier models become dramatically better at exploring structured schemas, storing context orderly in PostgreSQL gives you exact SQL/MCP retrieval, atomic updates, and endpoint-level RBAC out of the box.',
      ],
      [
        'How does the Privacy Masking plugin protect sensitive data sent to external LLMs?',
        'The in-process Rust kernel (/settings/privacy-masking) redacts 12 built-in PII families plus custom regex rules across messages and MCP/tool schemas before outbound calls. Deterministic HMAC placeholders are restored mid-SSE stream in LIFO order, while audit logs never persist raw plaintext.',
      ],
      [
        'How does 1flowbase compare to NocoBase for self-hosted internal apps?',
        '1flowbase shares a data-model and block-driven philosophy with NocoBase, but compiles into a native Rust binary for Windows, macOS, and Linux—avoiding heavy Docker/WSL2 memory overhead—and bundles an AI & privacy gateway, 6+ coding agent collectors, and Progressive MCP.',
      ],
      [
        'Which coding agents and messaging channels are supported today?',
        'Zero-proxy log collectors support Claude Code, Codex, Google Antigravity, WorkBuddy, DeepSeek Harness (DSH), and OpenCode (Pi planned). For chat channels, WeChat slash commands are live today, with Feishu, Telegram, Discord, and DingTalk on the active integration roadmap.',
      ],
      [
        'What is the license and commercial boundary?',
        '1flowbase Community Edition is open-sourced under Apache-2.0 and permits commercial self-hosting (outside configurable system settings, please retain the 1flowbase logo and official links). Full multi-tenancy and commercial plugins are planned as future commercial tiers—see /license/ for details.',
      ],
    ],
    closing: {
      title: 'Unify AI Routing, Privacy Masking, Agent Memory & Live Apps in One Rust Binary',
      sub: 'Apache-2.0 Community Edition · Pure Rust + PostgreSQL · Native Windows / macOS / Linux & Docker.',
      ctaPrimary: 'Quick Deploy',
      ctaSecondary: 'Star on GitHub',
    },
  },
};
