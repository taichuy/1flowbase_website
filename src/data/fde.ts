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
    title: 'FDE 企业现场交付指南｜连接现有系统与 AI 工作流 | 1flowbase',
    description:
      '用自托管 1flowbase 将客户的 ERP、OA 或 CRM 接口接入工作流，给业务人员提供台账和审批页面，按权限向助手开放查询。',
    breadcrumbCurrent: 'FDE 前线部署工程师平台',
    h1: 'FDE 企业现场交付指南',
    h1Top: 'FDE 企业现场交付指南',
    h1BeforeAccent: '连接客户的',
    h1Accent: '现有系统',
    h1AfterAccent: '与 AI 工作流',
    lead:
      '驻场工程师可以先选一个可验证的任务，例如查询订单状态。用工作流封装现有接口，给同事搭一个查询页，再让有权限的助手从 MCP 读取同一条记录。',
    primaryCta: '查看交付流程',
    secondaryCta: '查看部署步骤',
    heroCaption: '示例展示业务台账、按权限开放的工具和文件处理事件，使用模拟数据。',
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
    pivotEyebrow: '从一个只读查询开始',
    pivotBefore: '让同事和助手查询',
    pivotHighlight: '同一条订单记录',
    pivotAfter: '，确认结果、权限和日志后，再逐步开放写入。',
    chapters: [
      {
        title: '协同：快速构建新模块，无缝纳管存量老系统',
        intro: '把客户已有的外部 API 接入工作流。根据需要建表、添加低代码区块，逐步试用面向同事和助手的两个入口。',
        rows: [
          {
            accent: '用你熟悉的 AI 工具与连接器',
            rest: ' 直接代建系统',
            desc: '为每个客户端确认身份和可用工具。先用只读账户完成一次查询，再单独评估建表、发布工作流和生成页面的权限。',
            bullets: [
              '根据客户端支持的方式选择 OAuth 或用户 MCP 密钥',
              '通过 mcp_list、mcp_get、mcp_call 和 mcp_result 按需发现并调用工具',
            ],
            linkLabel: '查看 MCP 连接与权限指南',
            linkHref: '/docs/quickstart-mcp/',
            scene: 'mcp-agents',
          },
          {
            accent: '动态物理表 + 低代码区块',
            rest: ' 让人随时直观调整',
            desc: '通过低代码区块搭建台账与审批界面，工程师可以在浏览器内调整字段和显示顺序。',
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
              '为封装后的接口分配访问权限，选择是否作为 MCP 工具开放，并核对事件记录',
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
            desc: '上传完成后触发解析工作流，日报则设置独立的定时任务。分别确认触发条件、错误处理和重复执行的结果。',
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
        intro: '在客户现场逐项检查权限、网络访问和数据范围。将验证过的应用配置导出为模板，在新环境中重新配置连接与凭据。',
        rows: [
          {
            accent: '人机同源权限约束',
            rest: '，逐项核对读写范围',
            desc: '先为人工界面和 MCP 工具配置接口权限，再用受限账号验证可查、可改和不可见的记录。',
            bullets: [
              '按工作空间检查角色对数据表与扩展接口的增删改查权限',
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
              '绑定微信后，从私聊发送配置好的指令，触发工作流并接收回复',
            ],
            scene: 'plugins-im',
          },
        ],
      },
    ],
    moreTitle: '部署和许可',
    moreCols: [
      {
        accent: '选择部署方式',
        rest: '，检查数据流向',
        bullets: [
          '原生包包含 Rust 服务、管理后台和 PostgreSQL 18',
          '支持 Windows、macOS、Linux 原生包和 Docker 部署。隔离网络需预先准备安装文件或镜像',
          '核对模型供应商、日志导出和消息渠道会收到哪些数据',
          '部署前确定备份、升级和恢复的负责人',
        ],
      },
      {
        accent: 'Apache-2.0 社区版开源',
        rest: '，清晰透明的商用边界',
        bullets: [
          '社区版内核遵循 Apache-2.0 协议，允许个人、团队内部与商业自托管交付',
          '社区希望保留系统设置可配置项以外的 1flowbase 标识与链接，这是自愿请求',
          '多租户、企业商业插件和白标授权仍在规划中，尚未推出',
          '分发前请阅读仓库中的许可证和适用的声明',
        ],
      },
    ],
    faqTitle: '常见问题',
    faqs: [
      [
        '什么是 FDE 前线部署工程师平台？主要适合谁使用？',
        'FDE 指前线部署工程师。1flowbase 面向驻场交付和企业内部 AI 团队，适合把已有业务接口接入工作流并配置查询页面与工具权限。',
      ],
      [
        'WorkBuddy 连接器、ChatGPT、Codex、Claude Code 和 OpenCode 如何协同？',
        '根据客户端支持的方式使用 OAuth 或用户 MCP 密钥连接。工具列表由当前身份和接口授权决定，连接成功后先测试只读查询。',
      ],
      [
        '如何对接客户现场原有的 ERP、OA 等老系统接口？',
        '无需修改老系统源码，直接在工作流中使用「接口扩展」将外部 API 进行二次封装（自定义入参、鉴权转换与响应裁剪），即可纳入 1flowbase 权限、渐进式 MCP 与事件审计体系集中管理。',
      ],
      [
        '事件中心和定时任务如何替代传统的后台轮询脚本？',
        '可以让接口事件触发文件解析等后续操作，再配置定时任务汇总日报。上线前需要检查任务重复执行和失败时的处理。',
      ],
      [
        '商业项目驻场交付可以使用社区版吗？',
        '可以。Apache-2.0 允许商业使用和交付。保留系统设置可配置项以外的标识与链接是社区自愿请求。多租户和白标授权尚未推出。',
      ],
    ],
    closingTitle: '在测试环境中跑通第一个查询',
    closingBody: '部署一个实例，用测试账户连接助手。确认能查询指定记录，也确认修改操作受到限制。',
    closingPrimary: '查看部署步骤',
    closingSecondary: '返回首页',
  },
  en: {
    title: 'Forward-Deployed Engineering (FDE) AI Runtime | 1flowbase',
    description:
      'Connect an existing ERP or CRM API to a self-hosted workflow. Build a staff view and give an assistant scoped access to the same records through MCP.',
    breadcrumbCurrent: 'Forward-Deployed Engineering (FDE)',
    h1: 'Forward-Deployed Engineering (FDE)',
    h1Top: 'Forward-Deployed Engineering (FDE)',
    h1BeforeAccent: 'Connect ',
    h1Accent: 'existing systems',
    h1AfterAccent: ' to AI workflows',
    lead:
      'Start with a task you can verify at the client site, such as looking up an order. Wrap the existing API, build a view for staff and let a permitted assistant read the same record through MCP.',
    primaryCta: 'See how it works',
    secondaryCta: 'Deploy self-hosted',
    heroCaption: 'A project register, scoped tools and a file processing event, illustrated with sample data.',
    whoTitle: 'Why Does Field AI Delivery Keep Stalling?',
    stage1Lead: 'When delivering AI business software inside corporate firewalls or client sites, engineering teams face ',
    stage1LeadHighlight: 'constant pressure:',
    stage1Items: [
      ['Isolated VPCs', 'Strict networks'],
      ['Legacy Systems', 'Messy APIs'],
      ['Shifting Specs', 'Frequent edits'],
      ['Short schedules', 'Limited test windows'],
    ],
    stage2Lead: 'AI coding makes prototypes fast, yet moving from a laptop demo onto real client data exposes ',
    stage2LeadHighlight: 'five recurring roadblocks:',
    stage2Pains: [
      ['Black-box agent calls with untraceable costs', 'Scattered LLM keys hide why answers were slow, wrong, or expensive across team tools'],
      ['Isolated legacy APIs unsafe to expose directly to AI', 'Client ERP, OA, and CRM endpoints carry bespoke auth and noisy payloads without unified RBAC or auditing'],
      ['Fragile cron polling loops for async work', 'Async document parsing forces custom polling scripts and downtime restarts whenever rules change'],
      ['Rebuilding boilerplate turns software into consulting', 'Every engagement repeats CRUD tables, auth, and admin panels from scratch with zero reuse'],
      ['External AI tools hit auth walls or context overflow', 'Dumping hundreds of raw API schemas into prompts overflows context and creates unsafe mutation risk'],
    ],
    pivotEyebrow: 'Start with a read-only lookup',
    pivotBefore: 'Let a teammate and an assistant read ',
    pivotHighlight: 'the same order',
    pivotAfter: '. Check the response, access controls and logs before enabling writes.',
    chapters: [
      {
        title: 'Connect an existing business application',
        intro: 'Wrap one API, map fields to a PostgreSQL table if needed and give staff a view of the result.',
        rows: [
          {
            accent: 'Connect Your Favorite AI Clients',
            rest: ' & Connectors via MCP',
            desc: 'Identify each client and inspect its tools. Test a read-only query before granting separate permissions to build tables, publish workflows or edit pages.',
            bullets: [
              'Choose OAuth or a user MCP key according to the client configuration',
              'Discover tools and retrieve results with mcp_list, mcp_get, mcp_call and mcp_result',
            ],
            linkLabel: 'Connect a client with scoped MCP access',
            linkHref: '/docs/quickstart-mcp/',
            scene: 'mcp-agents',
          },
          {
            accent: 'Live PostgreSQL Tables + React TSX',
            rest: ' Low-Code Blocks',
            desc: 'Business operators need structured tables and review workspaces rather than raw chat boxes; refine any AI-built page directly in the browser.',
            bullets: [
              'Create general, ordered-tree, or file-linked tables that instantly expose PostgreSQL storage and OpenAPI 3.1 CRUD',
              'Switch on UI Mode to edit native React 19 TSX blocks cleanly decoupled from underlying data schemas',
            ],
            linkLabel: 'Inspect all runtime modules',
            linkHref: '/features/',
            scene: 'lowcode-tables',
          },
          {
            accent: 'Legacy System Integration',
            rest: ' via Workflow API Re-Encapsulation',
            desc: 'Enterprise sites run mission-critical ERP, OA, and CRM systems—wrap external APIs inside workflows to govern them without touching legacy code.',
            bullets: [
              'Use API Extension workflows to define clean input/output contracts, inject legacy auth headers, and transform payloads via HTTP, JS, and SQL nodes with zero restarts',
              'Wrapped endpoints automatically inherit endpoint RBAC, Progressive MCP discovery, Event Center hooks, and audit logs',
            ],
            scene: 'legacy-api',
          },
        ],
      },
      {
        title: 'Automate: Embed AI Inside Async Events & Daily Flows',
        intro: 'Going live is just step one—real operations run through background event triggers, scheduled digests, and traced model gateways.',
        rows: [
          {
            accent: 'Async Event Hooks + Scheduled Jobs',
            rest: ' Replace Polling Scripts',
            desc: 'Wake downstream pipelines the millisecond uploads finish or run daily briefings without restarting the server.',
            bullets: [
              'Event Center intercepts pre/post API hooks to validate mutations or trigger parsing workflows immediately',
              'Schedule recurring jobs with conditions, loops, JavaScript and SQL nodes',
            ],
            linkLabel: 'Explore multi-model Fusion workflows',
            linkHref: '/docs/fusion-workflow/',
            scene: 'events-cron',
          },
          {
            accent: 'AI Gateway Analytics',
            rest: ' Trace Every Agent Call & Cost',
            desc: 'Route team and app traffic through one unified gateway with complete 3-tier trajectory visibility.',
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
        title: 'Test access and prepare for the next deployment',
        intro: 'Check permissions, network traffic and data access with the client. Export the validated configuration as a template and set up new credentials in the next environment.',
        rows: [
          {
            accent: 'Check permissions',
            rest: ' for people and assistants',
            desc: 'Configure endpoint access. Use restricted accounts to check what a person and an MCP client can read and update.',
            bullets: [
              'Check the allowed operations for each table and endpoint in the workspace',
              'Built-in credit reservations, automatic per-call deductions, and auditable departmental ledgers',
            ],
            linkLabel: 'Browse practical use cases',
            linkHref: '/use-cases/',
            scene: 'rbac-guard',
          },
          {
            accent: 'Plugin Architecture',
            rest: ' for local integrations',
            desc: 'Extend the runtime with model providers, operational tools, and messaging channels without patching core code.',
            bullets: [
              'Install DeepSeek, OpenAI, Anthropic, Bailian, Gemini, SSH, browser, and proxy extensions on demand',
              'Bind a WeChat account and use a configured command in a private chat to trigger a workflow',
            ],
            scene: 'plugins-im',
          },
        ],
      },
    ],
    moreTitle: 'Deployment and licensing',
    moreCols: [
      {
        accent: 'Self-hosting',
        rest: ' and data handling',
        bullets: [
          'Native packages include the Rust server, web console and PostgreSQL 18',
          'Choose Docker or a native package for Linux, macOS or Windows. Stage the files or images before an offline installation',
          'Check what your model providers, log exports and messaging integrations receive',
          'Assign responsibility for backups, upgrades and recovery before deployment',
        ],
      },
      {
        accent: 'Apache-2.0 Community Edition',
        rest: ', Transparent Commercial Terms',
        bullets: [
          'Open-sourced under Apache-2.0 for personal, internal, and commercial self-hosted use',
          'The community asks that you retain the logo and links outside configurable settings. This request is voluntary',
          'Multi-tenancy, commercial plugins and white-label licensing are planned and have not been released',
          'Review the license and applicable notices before redistributing a build',
        ],
      },
    ],
    faqTitle: 'Forward-Deployed Engineering (FDE) FAQ',
    faqs: [
      [
        'Who is 1flowbase built for in field delivery?',
        'Forward-deployed engineers and internal AI teams can use 1flowbase to connect existing systems, build staff interfaces and grant scoped access to AI clients.',
      ],
      [
        'How do WorkBuddy, ChatGPT, Codex, Claude Code, and OpenCode connect?',
        'Choose OAuth or a user MCP key as supported by the client. Available operations depend on the current user and endpoint permissions. Begin with a read-only query.',
      ],
      [
        'How does 1flowbase integrate legacy ERP, OA, or CRM APIs?',
        'Engineers wrap external HTTP APIs inside API Extension workflows—normalizing schemas and injecting auth headers—so legacy endpoints inherit endpoint RBAC, Progressive MCP access, and event auditing.',
      ],
      [
        'How do async events and scheduled tasks replace background polling scripts?',
        'An API event can trigger follow-up work such as parsing an uploaded file. Use scheduled jobs for recurring reports. Check retries and duplicate triggers before release.',
      ],
      [
        'Can I use 1flowbase Community Edition for commercial client delivery?',
        'Yes. Apache 2.0 allows commercial projects. Retaining marks and links outside configurable settings is a voluntary community request. Multi-tenancy and white-label licensing are unreleased.',
      ],
    ],
    closingTitle: 'Test a first lookup on your own instance',
    closingBody: 'Connect a restricted account and confirm the assistant can read the intended record and cannot edit it.',
    closingPrimary: 'View deployment steps',
    closingSecondary: 'Back to 1flowbase Home',
  },
};
