import type { Locale } from '../config';

export type StorySceneId =
  | 'mcp-agents'
  | 'lowcode-tables'
  | 'legacy-api'
  | 'events-cron'
  | 'gateway-trace'
  | 'rbac-guard'
  | 'plugins-im';

export interface StoryRow {
  accent: string;
  rest: string;
  desc: string;
  bullets: string[];
  linkLabel?: string;
  linkHref?: string;
  scene: StorySceneId;
}

export interface StoryChapter {
  title: string;
  intro: string;
  rows: StoryRow[];
}

export interface FdePageCopy {
  title: string;
  description: string;
  breadcrumbCurrent: string;
  h1: string;
  h1Top: string;
  h1BeforeAccent: string;
  h1Accent: string;
  h1AfterAccent: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  heroCaption: string;
  whoTitle: string;
  stage1Lead: string;
  stage1LeadHighlight: string;
  stage1Items: [string, string][];
  stage2Lead: string;
  stage2LeadHighlight: string;
  stage2Pains: [string, string][];
  pivotEyebrow: string;
  pivotBefore: string;
  pivotHighlight: string;
  pivotAfter: string;
  chapters: StoryChapter[];
  moreTitle: string;
  moreCols: {
    accent: string;
    rest: string;
    bullets: string[];
  }[];
  faqTitle: string;
  faqs: [string, string][];
  closingTitle: string;
  closingBody: string;
  closingPrimary: string;
  closingSecondary: string;
}

export const fdeCopy: Record<Locale, FdePageCopy> = {
  zh: {
    title: 'FDE 前线部署工程师平台 - 可靠的企业 AI 现场交付底座 | 1flowbase',
    description:
      '不同于让 AI 从零编写脆弱的胶水代码，1flowbase 提供开源私有化的 FDE 前线部署工程师平台，让 WorkBuddy、ChatGPT、Codex、Claude Code、OpenCode 与工程师高效协同，几天内交付可靠的业务系统。',
    breadcrumbCurrent: 'FDE 前线部署工程师平台',
    h1: 'FDE 前线部署工程师平台',
    h1Top: 'FDE 前线部署工程师平台',
    h1BeforeAccent: '把 AI 原型交付为',
    h1Accent: '可靠的',
    h1AfterAccent: '企业业务系统',
    lead:
      '不同于每次进客户现场都从零拼装网关与胶水代码，1flowbase 作为开源私有化的 FDE 前线部署工程师平台，备齐数据表、老系统 API 封装工作流、低代码界面与权限基础设施，让 AI 与工程师协同在几天内交付可持续演进的生产系统。',
    primaryCta: '了解如何工作',
    secondaryCta: '一键私有化部署',
    heroCaption: '同一套私有化底座：支撑政企内网交付 · 存量老系统 API 封装纳管 · 驻场 POC 转生产',
    whoTitle: '为什么企业 AI 现场交付总是卡住？',
    stage1Lead: '在为企业内部或客户现场交付各类业务系统时，FDE 与工程团队始终面临',
    stage1LeadHighlight: '严峻挑战：',
    stage1Items: [
      ['客户内网', '封闭复杂'],
      ['存量系统', '接口杂乱'],
      ['业务需求', '频繁变化'],
      ['驻场周期', '短暂紧迫'],
    ],
    stage2Lead: '引入大模型与 AI 编程虽然能快速做出漂亮 Demo，但真正进入生产现场后，',
    stage2LeadHighlight: '新的问题随之而来：',
    stage2Pains: [
      ['调用过程是黑盒，问题与账单难追溯', '多端 Agent 各自直连上游模型，回答变慢、报错或成本飙升时拿不到完整链路证据'],
      ['存量老系统接口孤立，不敢直接暴露给 AI', '现场 ERP、OA 与 CRM 接口协议老旧且鉴权各异，既不能推倒重写，也缺乏统一权限与审计保护'],
      ['异步长任务靠轮询，胶水脚本极度脆弱', '文件解析与跨表流转不知何时结束，到处手写死循环定时轮询，改一条规则就要停机重启'],
      ['基础模块反复重建，项目沦为定制外包', '每接一个客户都要让人工或 AI 重写数据表、CRUD 接口、管理界面与权限表，做完无法复用'],
      ['外部 AI 连不进现场，或被接口撑爆上下文', '公私网授权打不通，几百个业务接口一次性塞进提示词导致选错工具、越权风险不可控'],
    ],
    pivotEyebrow: '不必每次从零造轮子！试一试 1flowbase',
    pivotBefore: '1flowbase 为 FDE 团队备齐构建企业 AI 业务系统所需的全部 ',
    pivotHighlight: '生产级基础设施',
    pivotAfter: '，让 AI 和人都能在上面高效工作。',
    chapters: [
      {
        title: '协同：快速构建新模块，无缝纳管存量老系统',
        intro: '既为主力 AI 工具与工程师提供建表和低代码区块，也能通过工作流二次封装客户原有的外部 API，几天内打通新老业务骨架。',
        rows: [
          {
            accent: '用你熟悉的 AI 工具与连接器',
            rest: ' 直接代建系统',
            desc: '驻场时间紧迫时，将常用 AI 助手连入平台，十余分钟即可自动完成建表、编排工作流与生成页面。',
            bullets: [
              '支持 WorkBuddy 连接器、ChatGPT（OAuth 免配密钥）、Codex、Claude Code、OpenCode 接入',
              '独创 4 元工具渐进式 MCP（list / get / call / result），替代 287 个接口定义，不爆上下文',
            ],
            linkLabel: '查看智能路由与工具挂载指南',
            linkHref: '/docs/smart-routing/',
            scene: 'mcp-agents',
          },
          {
            accent: '动态物理表 + 低代码区块',
            rest: ' 让人随时直观调整',
            desc: '业务人员需要的是清晰的台账与审批界面而非纯聊天框；AI 生成后，工程师可在浏览器内随时微调。',
            bullets: [
              '在线创建普通表、树状表、文件关联表，即时同步生成 PostgreSQL 物理表与标准接口',
              '开启 UI 模式编写原生 React TSX 低代码区块，数据模型与前端界面彻底解耦',
            ],
            linkLabel: '浏览全部运行时核心模块',
            linkHref: '/features/',
            scene: 'lowcode-tables',
          },
          {
            accent: '老系统接入集成',
            rest: '，工作流二次封装外部 API 统一纳管',
            desc: '客户现场往往运行着不可替代的 ERP、OA 与 CRM 老系统——无需改动老代码，在工作流中即可将外部 API 二次封装并纳入 1flowbase 管理体系。',
            bullets: [
              '通过「接口扩展」工作流自定义入参与响应值，串联 HTTP 调用、内网鉴权注入与 JS / SQL 字段清洗，零重启发布标准接口',
              '封装后自动纳入统一管理体系：同步受接口级 RBAC 权限约束、自动注册为渐进式 MCP 工具供 AI 安全调用，并接入事件中心与调用审计',
            ],
            scene: 'legacy-api',
          },
        ],
      },
      {
        title: '运转：让 AI 深入异步业务流与日常场景',
        intro: '系统搭好只是起点——在真实业务现场，文件审校、周期汇报与模型调度都在后台全天候自动流转。',
        rows: [
          {
            accent: '异步事件触发 + 定时任务',
            rest: ' 告别脆弱轮询脚本',
            desc: '无论是不知道何时传完的标书文件，还是每天准点汇总的业务日报，都由底座事件总线驱动零停机运行。',
            bullets: [
              '事件中心精准拦截接口「请求前校验」或「响应后完成」事件，瞬间唤醒下游工作流',
              '原生内置 Schedule 定时工作流，串联 If 判断、循环、JS 脚本与 SQL 处理复杂逻辑',
            ],
            linkLabel: '查看多模型协同工作流教程',
            linkHref: '/docs/fusion-workflow/',
            scene: 'events-cron',
          },
          {
            accent: 'AI Gateway 网关分析',
            rest: ' 看清每一次调用轨迹与成本',
            desc: '将多模型组合封装在统一网关工作流背后，让每一次 Agent 推理与工具回调都有据可查。',
            bullets: [
              '统一纳管三协议互转、主子模型智能路由、Fusion 并行评审与多账号重试轮询',
              '网关请求与开发机 CLI 会话自动按三级轨迹写入 PostgreSQL，直观拆解耗时并互通 Langfuse',
            ],
            linkLabel: '阅读 Token 成本归因与复盘指南',
            linkHref: '/docs/token-bom/',
            scene: 'gateway-trace',
          },
        ],
      },
      {
        title: '可靠：治理与扩展就绪，沉淀可复用资产',
        intro: '满足政企与严肃商业场景的安全验收，让前一家客户跑通的方案平滑演进并复用到下一家客户。',
        rows: [
          {
            accent: '人机同源权限约束',
            rest: '，让 AI 行为严格可控',
            desc: '人类操作的网页界面与外部 Agent 调用的 MCP 工具完全共享同一套权限边界，杜绝越权隐患。',
            bullets: [
              '多工作空间严格隔离，角色权限点精细勾选到每一个数据表与扩展接口的增删改查',
              '内置运行中额度冻结、按次自动扣费与消费流水账本，部门成本清晰受控',
            ],
            linkLabel: '对照五大企业 AI 落地场景',
            linkHref: '/use-cases/',
            scene: 'rbac-guard',
          },
          {
            accent: '插件化扩展架构',
            rest: '，无缝接入现场生态与通讯入口',
            desc: '面对千差万别的客户内网模型源、运维环境与办公沟通工具，无需改动核心代码即可按需扩展。',
            bullets: [
              '扩展中心提供 DeepSeek、OpenAI、Anthropic、百炼、Gemini、SSH、浏览器与代理插件',
              '通讯中心直连微信等日常入口，发送一条自定义 /指令 即可唤醒后台工作流返回结论',
            ],
            scene: 'plugins-im',
          },
        ],
      },
    ],
    moreTitle: '还有更多',
    moreCols: [
      {
        accent: '单二进制私有化',
        rest: '，完全掌控数据主权',
        bullets: [
          '采用 Rust + PostgreSQL 18 + React 19 主流技术栈，无外部云端锁定',
          '一行 Docker 脚本或 Windows / macOS / Linux 原生安装包即可在隔离内网启动',
          '所有上游模型密钥、业务物理表数据与三级 AI 聊天轨迹 100% 留在你的服务器',
          '轻量高效，单人或小规模 FDE 团队即可轻松完成部署与长期维护',
        ],
      },
      {
        accent: 'Apache-2.0 开源免费',
        rest: '，零商业授权负担',
        bullets: [
          '软件许可费用为 $0（核对日期：2026-11-26），代码完全公开透明',
          '不限用户数、不限工作空间数量、不限业务物理表与工作流规模',
          '允许企业内部生产自用、商业驻场客户交付以及深度二次开发',
          '注：开箱行业模板仍在持续丰富，复杂业务页面推荐连入 Claude Code / Codex / WorkBuddy 协同搭建',
        ],
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      [
        '什么是 FDE 前线部署工程师平台？主要适合谁使用？',
        'FDE 前线部署工程师平台是面向驻场交付工程师与企业内部 AI 团队的私有化转化底座，适合在客户内网或存量数据库上快速交付真实可用的 AI 业务系统。',
      ],
      [
        'WorkBuddy 连接器、ChatGPT、Codex、Claude Code 和 OpenCode 如何协同？',
        '通过内置 OAuth 动态注册或工作区 API Key 授权接入后，这些工具可通过 4 个渐进式 MCP 元工具安全创建数据表、发布工作流并编写低代码页面。',
      ],
      [
        '如何对接客户现场原有的 ERP、OA 等老系统接口？',
        '无需修改老系统源码，直接在工作流中使用「接口扩展」将外部 API 进行二次封装（自定义入参、鉴权转换与响应裁剪），即可纳入 1flowbase 权限、渐进式 MCP 与事件审计体系集中管理。',
      ],
      [
        '事件中心和定时任务如何替代传统的后台轮询脚本？',
        '事件中心在接口请求前或响应后瞬间触发工作流处理文件解析等异步动作，而内置 Schedule 定时工作流负责每日汇总与清理，全程无需重启后端。',
      ],
      [
        '商业项目驻场交付需要购买授权吗？',
        '不需要，1flowbase FDE 前线部署工程师平台采用 Apache-2.0 开源协议免费提供（$0 许可费，核对日期：2026-11-26），可自由用于商业交付。',
      ],
    ],
    closingTitle: '准备好交付下一个企业 AI 业务系统了吗？',
    closingBody: '1 分钟在本地或内网拉起专属实例，连上你熟悉的 AI 客户端即可开始构建。',
    closingPrimary: '一键私有化部署',
    closingSecondary: '返回 1flowbase 企业 AI 应用底座首页',
  },
  en: {
    title: 'Forward Deployed Engineer Platform: On-Prem AI | 1flowbase',
    description:
      'Unlike asking AI to generate fragile glue code from scratch, 1flowbase is an open-source Forward Deployed Engineer Platform giving AI agents and engineers production infrastructure to ship reliable business systems.',
    breadcrumbCurrent: 'Forward Deployed Engineer Platform',
    h1: 'Forward Deployed Engineer Platform',
    h1Top: 'Forward Deployed Engineer Platform',
    h1BeforeAccent: 'Turn AI Pilots into ',
    h1Accent: 'Reliable',
    h1AfterAccent: ' Business Systems',
    lead:
      'Unlike asking AI to write fragile glue code from scratch at every client site, 1flowbase is an open-source, self-hosted Forward Deployed Engineer Platform providing live tables, legacy API encapsulation workflows, low-code React UIs, and RBAC so AI and engineers ship reliable systems in days.',
    primaryCta: 'See how it works',
    secondaryCta: 'Deploy self-hosted',
    heroCaption: 'One Forward Deployed Engineer Platform for client VPC delivery, legacy API governance, and POC-to-production sprints',
    whoTitle: 'Why Does Enterprise Field AI Delivery Keep Stalling?',
    stage1Lead: 'When delivering AI business software inside corporate firewalls or client sites, engineering teams face ',
    stage1LeadHighlight: 'constant pressure:',
    stage1Items: [
      ['Isolated VPCs', 'Strict networks'],
      ['Legacy Systems', 'Messy APIs'],
      ['Shifting Specs', 'Frequent edits'],
      ['Tight Deadlines', 'Days, not months'],
    ],
    stage2Lead: 'AI coding makes prototypes fast, yet without a Forward Deployed Engineer Platform on real client data, ',
    stage2LeadHighlight: 'new roadblocks appear:',
    stage2Pains: [
      ['Black-box agent calls with untraceable costs', 'Without a Forward Deployed Engineer Platform, scattered LLM keys hide why answers were slow, wrong, or expensive'],
      ['Isolated legacy APIs unsafe to expose directly to AI', 'Client ERP, OA, and CRM endpoints carry bespoke auth and noisy payloads without unified Forward Deployed Engineer Platform governance'],
      ['Fragile cron polling loops for async work', 'Lacking an event-driven Forward Deployed Engineer Platform, async parsing forces polling scripts and service restarts'],
      ['Rebuilding boilerplate turns software into consulting', 'Every engagement repeats CRUD tables, auth, and admin panels from scratch without a shared Forward Deployed Engineer Platform'],
      ['External AI tools hit auth walls or context overflow', 'Without a governed Forward Deployed Engineer Platform, raw API schemas overflow prompt context and risk unsafe edits'],
    ],
    pivotEyebrow: 'Stop rebuilding from scratch! Try 1flowbase',
    pivotBefore: '1flowbase equips your team with a complete ',
    pivotHighlight: 'Forward Deployed Engineer Platform',
    pivotAfter: ' so coding agents and engineers build production software together.',
    chapters: [
      {
        title: 'Collaborate: Build New Modules & Govern Legacy Systems',
        intro: 'Give AI clients Progressive MCP tools, refine PostgreSQL tables and React TSX blocks visually, and wrap existing legacy APIs into one Forward Deployed Engineer Platform.',
        rows: [
          {
            accent: 'Connect Your Favorite AI Clients',
            rest: ' & Connectors via MCP',
            desc: 'Authorize your everyday AI tools on the Forward Deployed Engineer Platform to scaffold tables, workflows, and pages in minutes.',
            bullets: [
              'Turnkey support for WorkBuddy connectors, ChatGPT (zero-env OAuth DCR), Codex, Claude Code, and OpenCode',
              '4 Progressive MCP meta-tools on the Forward Deployed Engineer Platform replace 287 full schemas (-98.6% tokens)',
            ],
            linkLabel: 'Read the Smart LLM Routing guide',
            linkHref: '/docs/smart-routing/',
            scene: 'mcp-agents',
          },
          {
            accent: 'Live PostgreSQL Tables + React TSX',
            rest: ' Low-Code Blocks',
            desc: 'Business operators need structured workspaces rather than raw chat boxes; refine any AI-built page visually on the Forward Deployed Engineer Platform.',
            bullets: [
              'Create general, ordered-tree, or file-linked tables that instantly expose PostgreSQL storage and OpenAPI CRUD',
              'Switch on UI Mode to edit native React 19 TSX blocks cleanly decoupled from underlying data schemas',
            ],
            linkLabel: 'Inspect all runtime modules',
            linkHref: '/features/',
            scene: 'lowcode-tables',
          },
          {
            accent: 'Legacy System Integration',
            rest: ' via Workflow API Re-Encapsulation',
            desc: 'Enterprise sites run mission-critical ERP, OA, and CRM systems—re-encapsulate external APIs inside workflows to bring them under unified Forward Deployed Engineer Platform governance without touching legacy code.',
            bullets: [
              'Use API Extension workflows to define clean input/output contracts, inject legacy auth headers, and transform payloads via HTTP, JS, and SQL nodes with zero restarts',
              'Wrapped external endpoints automatically join the Forward Deployed Engineer Platform governance fabric: endpoint RBAC, Progressive MCP discovery, Event Center hooks, and audit logs',
            ],
            scene: 'legacy-api',
          },
        ],
      },
      {
        title: 'Automate: Embed AI Inside Async Events & Daily Flows',
        intro: 'Going live is just step one—real operations on a Forward Deployed Engineer Platform run through background event triggers, scheduled jobs, and traced gateways.',
        rows: [
          {
            accent: 'Async Event Hooks + Scheduled Jobs',
            rest: ' Replace Polling Scripts',
            desc: 'Wake downstream pipelines the millisecond uploads finish or run daily briefings without restarting your Forward Deployed Engineer Platform.',
            bullets: [
              'Event Center on the Forward Deployed Engineer Platform intercepts pre/post API hooks to trigger flows immediately',
              'Native Schedule cron workflows combine If branches, Loops, JavaScript, and SQL nodes with zero downtime',
            ],
            linkLabel: 'Explore multi-model Fusion workflows',
            linkHref: '/docs/fusion-workflow/',
            scene: 'events-cron',
          },
          {
            accent: 'AI Gateway Analytics',
            rest: ' Trace Every Agent Call & Cost',
            desc: 'Route team and app traffic through one Forward Deployed Engineer Platform AI Gateway with complete 3-tier trajectory visibility.',
            bullets: [
              'Unify 3 API protocols with Smart Routing, parallel Fusion verification, and automatic 429 retry pools',
              'Persist gateway calls and local CLI sessions in PostgreSQL with Input, Model, and Tool latency analytics',
            ],
            linkLabel: 'Audit Agent Token BOM costs',
            linkHref: '/docs/token-bom/',
            scene: 'gateway-trace',
          },
        ],
      },
      {
        title: 'Reliable: Governed & Extensible for Repeatable Delivery',
        intro: 'Pass strict enterprise security audits and carry proven assets from one client engagement to the next on a unified Forward Deployed Engineer Platform.',
        rows: [
          {
            accent: 'Human-and-Agent RBAC',
            rest: ' Keeps Every Action in Bounds',
            desc: 'Web UI operators and MCP Agents inherit identical role boundaries across the Forward Deployed Engineer Platform.',
            bullets: [
              'Multi-workspace isolation with granular GET, POST, PATCH, and DELETE switches per endpoint',
              'Built-in credit reservations, automatic per-call deductions, and auditable departmental ledgers',
            ],
            linkLabel: 'Browse Enterprise AI Use Cases',
            linkHref: '/use-cases/',
            scene: 'rbac-guard',
          },
          {
            accent: 'Plugin Architecture',
            rest: ' Adapts to Any Client Environment',
            desc: 'Extend the Forward Deployed Engineer Platform with model providers, operational tools, and messaging channels without patching core code.',
            bullets: [
              'Install DeepSeek, OpenAI, Anthropic, Bailian, Gemini, SSH, browser, and proxy extensions on demand',
              'Connect WeChat messaging slash commands to trigger backend workflows from everyday chat tools',
            ],
            scene: 'plugins-im',
          },
        ],
      },
    ],
    moreTitle: 'And More',
    moreCols: [
      {
        accent: 'Single-Binary Self-Hosting',
        rest: ', Full Data Sovereignty',
        bullets: [
          'Built in Rust, PostgreSQL 18, and React 19 on an open Forward Deployed Engineer Platform',
          'Deploy inside air-gapped VPCs via one Docker script or Linux, macOS, and Windows binaries',
          'Keep 100% of LLM keys, PostgreSQL business tables, and 3-tier chat trajectories on your servers',
          'Lightweight runtime footprint maintainable by a single embedded engineer',
        ],
      },
      {
        accent: 'Apache-2.0 Open Source',
        rest: ', Zero License Lock-In',
        bullets: [
          '100% free ($0 software fee, verified 2026-11-26) Forward Deployed Engineer Platform',
          'No per-seat, per-workspace, or per-table licensing caps across commercial deployments',
          'Permissive Apache-2.0 terms for internal corporate apps and embedded client delivery',
          'Note: Turnkey industry templates remain in progress; pair Claude Code, Codex, or WorkBuddy via MCP for complex UIs',
        ],
      },
    ],
    faqTitle: 'Forward Deployed Engineer Platform FAQ',
    faqs: [
      [
        'What is a Forward Deployed Engineer Platform and who is it built for?',
        'A Forward Deployed Engineer Platform is self-hosted infrastructure enabling embedded engineers and enterprise AI teams to turn model pilots into governed business apps in days.',
      ],
      [
        'How do WorkBuddy, ChatGPT, Codex, Claude Code, and OpenCode work with this Forward Deployed Engineer Platform?',
        'They connect via built-in OAuth DCR or workspace API keys and build tables, workflows, and React TSX pages on the Forward Deployed Engineer Platform using 4 Progressive MCP tools.',
      ],
      [
        'How does a Forward Deployed Engineer Platform integrate legacy ERP, OA, or CRM APIs?',
        'Engineers re-encapsulate external HTTP APIs inside API Extension workflows—normalizing schemas and credentials—so legacy endpoints inherit Forward Deployed Engineer Platform RBAC, Progressive MCP access, and event auditing.',
      ],
      [
        'How do async events and scheduled tasks work on the Forward Deployed Engineer Platform?',
        'The Forward Deployed Engineer Platform Event Center catches pre/post API hooks to wake workflows immediately without polling, while native Schedule jobs execute recurring digests.',
      ],
      [
        'Is the 1flowbase Forward Deployed Engineer Platform free for commercial client delivery?',
        'Yes, the 1flowbase Forward Deployed Engineer Platform is free under Apache-2.0 ($0 fee, verified 2026-11-26) with zero mandatory cloud telemetry.',
      ],
    ],
    closingTitle: 'Ready to Ship Your Next Enterprise AI System?',
    closingBody: 'Launch your self-hosted Forward Deployed Engineer Platform in one minute and connect your favorite AI client.',
    closingPrimary: 'Deploy self-hosted',
    closingSecondary: 'Return to 1flowbase Enterprise AI Platform',
  },
};
