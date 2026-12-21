import type { Locale } from '../config';

export interface AlternativeComparison {
  slug: string;
  lang: Locale;
  pairedSlug?: string;
  competitorName: string;
  competitorCategory: string;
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
  related: [label: string, href: string][];
  recommendedTemplates: [label: string, href: string][];
  sources: [label: string, href: string][];
  fit: [existing: string, added: string];
  faqs: [question: string, answer: string][];
}

export const alternativesHubCopy = {
  zh: {
    metaTitle: 'AI 网关、记忆与低代码平台选型对比 | 1flowbase',
    description: '从模型分发、会话归档、知识库和业务应用四个角度比较 1flowbase、New API、Magpie、NocoBase、Dify、Claude-Mem 与 Mem0，附官方资料和试用方法。',
    eyebrow: '技术选型',
    title: '什么时候需要 1flowbase？',
    subtitle: '先看你要解决的问题。如果现有工具已经够用，可以继续用。需要把 AI 的工作和业务结果放在一起复盘时，再看哪个环节适合接入 1flowbase。',
  },
  en: {
    metaTitle: 'Compare 1flowbase with AI Gateways and Application Platforms',
    description: 'Compare 1flowbase with LiteLLM, Bifrost, Portkey, Claude-Mem, Mem0, NocoBase and Retool. Use a practical evaluation and official sources.',
    eyebrow: 'Technology choices',
    title: 'When do you need 1flowbase?',
    subtitle: 'Start with the task your current tools handle. Consider adding 1flowbase when you need to review an agent’s work alongside business results.',
  },
};

const repo = 'https://github.com/';
const memorySources: AlternativeComparison['sources'] = [
  ['Claude-Mem', repo + 'thedotmack/claude-mem'],
  ['Mem0', repo + 'mem0ai/mem0'],
  ['1flowbase Wiki', repo + 'taichuy/1flowbase-official-plugins/tree/main/applications-demo/%40taichuy/wiki'],
];
const nocobaseSources: AlternativeComparison['sources'] = [
  ['NocoBase Core', repo + 'nocobase/nocobase'],
  ['NocoBase 2', repo + 'nocobase/nocobase/tree/2.0'],
  ['1flowbase Native', repo + 'taichuy/1flowbase/tree/main/docker/native'],
];

export const zhAlternatives: AlternativeComparison[] = [
  {
    slug: 'new-api-sub2api-magpie', lang: 'zh',
    competitorName: 'New API / Sub2API / Magpie', competitorCategory: 'AI 网关',
    title: 'New API、Sub2API、Magpie 和 1flowbase 怎么选？',
    metaTitle: '1flowbase 与 New API、Sub2API、Magpie 的模型路由对比',
    description: '从模型路由、会话记录、敏感词处理与业务工作流比较四种网关。用一轮模拟请求验证两种客户端能否正常工作。',
    subtitle: '先列出要接的客户端、上游账号类型和实际的分发策略。接着看一次请求结束后，团队还需要保留哪些记录。',
    whenCompetitorWins: [
      'New API 适合需要集中管理模型渠道、令牌、计费和额度的场景。',
      'Sub2API 面向订阅接入与调度。接入前核对账号授权和上游服务条款。',
      'Magpie 适合在已有客户端之间共享模型入口，并按配置做回退。它也提供请求记录和脱敏选项。',
    ],
    whenOneFlowWins: [
      '想从表单分发开始，后续再把带条件判断和工具调用的工作流发布成模型。',
      '希望把网关会话和独立采集的历史记录一起查阅，并把结论写进项目表。',
    ],
    matrixHeaders: ['验证项', '已有路由工具', '1flowbase'],
    matrixRows: [
      ['客户端', '检查目标产品和版本的模型别名、协议适配与上游授权。', '分别配置 Claude Code 的 Messages 和 Codex 的 Responses，核对同一模型 ID。'],
      ['记录', '查看请求账本是否包含所需字段，检查正文、费用和保留周期。', '在应用日志中核对会话与运行轨迹。旧会话可以另装采集器导入。'],
      ['脱敏', '确认匹配规则、还原和记录方式。Magpie 也提供相关设置。', '按工作流或模型实例绑定规则，分别测试外发内容与本地运行记录。'],
      ['后续工作', '若主要在已有网关内处理账号、额度和路由，保留现有配置。', '将核对过的结论存入可编辑的表或 Wiki，按权限供其他应用读取。'],
    ],
    solutionTitle: '用同一个模型做一轮对照',
    solutionSummary: '先保留现有入口。用单独的测试应用和模拟问题核对路由，再决定是否需要迁移。',
    solutionSteps: [
      ['固定输入', '让两个客户端使用同一模型，为同一篇文章各拟一个搜索标题。用 SEO-042 标记任务。'],
      ['比较输出', '核对两次请求的模型、耗时和用量。检查能否从发布记录找到最终采用的标题和原始对话。'],
      ['只改必要的部分', '如果只想集中保存历史，可以先装采集器，继续使用原来的模型入口。'],
    ],
    related: [['对照 Dify 的工作流发布方式', '/alternatives/dify/'], ['用同一客户端验证 LiteLLM 迁移', '/blog/rust-litellm-alternative-ai-mcp-gateway/']],
    recommendedTemplates: [['配置网关', '/zh/templates/ai-gateway-form-router/'], ['导入会话', '/zh/docs/agent-logs-local/']],
    fit: ["需要统一管理模型渠道、令牌、额度或回退策略。","还要把用量和原始会话关联到某次发布，交给负责人复查。"],
    faqs: [
      ['已有路由工具需要全部替换吗？', '不需要。先核实历史采集、记录权限和成本，确认确实有新增价值后再调整生产流量。'],
      ['1flowbase 可以直接使用所有订阅吗？', '不能做这种假设。按已安装供应商插件支持的认证方式和上游条款配置。'],
    ],
    sources: [['New API', repo+'QuantumNous/new-api'], ['Sub2API',repo+'Wei-Shaw/sub2api'], ['Magpie',repo+'yetone/magpie']],
  },
  {
    slug: 'nocobase', lang: 'zh',
    competitorName: 'NocoBase', competitorCategory: '业务应用',
    title: 'NocoBase 和 1flowbase 怎么选？',
    metaTitle: '1flowbase 与 NocoBase 的开发方式、部署和 AI 会话对比',
    description: '用一张项目决策表对比 NocoBase Core、NocoBase 2 和 1flowbase。核对 Windows 原生部署、表单与区块、权限和模板复用。',
    subtitle: 'NocoBase Core 和 NocoBase 2 的开发流程不同。先选定要评估的版本，再拿同一张项目决策表比较部署、界面调整和数据权限。',
    whenCompetitorWins: [
      '团队已有 NocoBase 2 的表单、区块和插件，需要继续维护同一套业务系统。',
      '希望按 NocoBase Core 的开发、测试和交付流程协作，并用其工具链管理扩展。',
    ],
    whenOneFlowWins: [
      '希望直接在 Windows、macOS 或 Linux 上解压运行，使用随包 PostgreSQL 做本机验证。',
      '准备把模型网关日志、项目决策表和 MCP 查询放在同一个工作区。',
    ],
    matrixHeaders: ['比较项', 'NocoBase', '1flowbase'],
    matrixRows: [
      ['安装', '按所选版本核对官方运行环境、容器和数据库要求。', '原生包自带后台与 PostgreSQL 18，也支持 Docker Compose。'],
      ['页面', 'NocoBase 2 支持无代码界面配置，Core 强调工程化业务系统开发。', '在线建表，组合低代码区块，需要定制时可以编写 React TSX。'],
      ['数据来源', '围绕既有业务模型、插件和数据源设计。', '可从模型调用和本地会话开始，保留可查的原始记录，再建业务表。'],
      ['交付', '核对版本和所用插件的迁移方式与授权。', '导出模板定义后在新环境验证依赖、凭据和权限。业务数据另行备份。'],
    ],
    solutionTitle: '用一张项目决策表验收',
    solutionSummary: '给两个环境相同的字段和权限要求，记录从安装到修改页面的实际操作。',
    solutionSteps: [
      ['创建表', '用 SEO-042 记录一次首页改版，填入原始标题、上线标题、发布时间和负责人。'],
      ['变更需求', '增加自然搜索点击量和复核日期，让编辑能更新数据，访客只能查看已发布的标题。'],
      ['换环境', '在独立实例上还原页面定义，确认权限、插件和数据依赖。对比相同硬件上的空闲与运行资源。'],
    ],
    related: [['比较会话记忆与结构化记录', '/alternatives/claude-mem-mem0/'], ['把运行日志做成复盘应用', '/blog/from-ai-run-logs-to-review-app/']],
    recommendedTemplates: [['原生包与 Docker', '/zh/docs/docker-aliyun-deploy/'], ['项目台账示例', '/zh/blog/from-agent-conversations-to-project-tracker/']],
    faqs: [
      ['Windows 体验 1flowbase 需要预装 Docker 吗？', '使用 Windows x64 原生包时不需要。完整解压后设置管理员密码，再打开 1flowbase.exe。'],
      ['能直接迁移 NocoBase 插件吗？', '插件接口和数据模型不同。先在测试环境映射字段、接口和权限，再决定是否重写插件。'],
    ],
    fit: ["已有表单、权限和插件，主要工作是维护业务应用。","希望从 Agent 会话建立改版记录，再把业务表按权限开放给 Agent。"],
    sources: nocobaseSources,
  },
  {
    slug: 'dify', lang: 'zh',
    competitorName: 'Dify', competitorCategory: 'AI 工作流',
    title: 'Dify 和 1flowbase 如何分工？',
    metaTitle: 'Dify 与 1flowbase 的工作流、知识库和项目台账对比',
    description: '用一个知识问答任务和一条项目决定比较 Dify 与 1flowbase，核对检索、流程发布、结构化写入、证据来源与权限。',
    subtitle: '同一个问题可以只需要一条有依据的回答，也可能需要修改业务记录。先明确谁能查看、谁能批准和谁能写入。',
    whenCompetitorWins: ['主要任务是文档检索、RAG 流程编排和面向用户的 AI 应用。','团队已经在 Dify 维护知识库、工作流与评测，运行效果符合要求。'],
    whenOneFlowWins: ['希望同一套自托管系统提供模型入口、会话归档和可编辑的 PostgreSQL 表。','需要把负责人、状态和来源挂到一条记录，并提供按权限读取的 MCP 工具。'],
    matrixHeaders: ['验证项', 'Dify', '1flowbase'],
    matrixRows: [
      ['知识组织', '验证文档分段、检索、重排和引用质量。', '用 Wiki 或业务表组织确认过的决定，保留原始记录链接。'],
      ['流程运行', '配置工作流、模型、知识检索和工具节点。', '用路由表单接入模型，或把工作流作为模型接口或自定义 API 发布。'],
      ['业务写入', '通过工具或 API 对接你的业务系统，检查实际授权。', '通过工作区数据表与接口操作业务记录，另行设计审批和幂等。'],
    ],
    solutionTitle: '从只读问答开始，再单独验证写入',
    solutionSummary: '保留当前知识源，确保回答能引用证据。只有经负责人确认后才允许写入。',
    solutionSteps: [
      ['提问', '问“上次首页标题为什么改了？”核对回答引用的改版记录和发布日期。'],
      ['建议变更', '让助手提出一个新标题，记录原标题、候选标题和搜索数据来源。'],
      ['审批与冲突', '用无权用户和已过期的记录分别测试拒绝路径，确认没有覆盖新内容。'],
    ],
    related: [['比较 New API 等网关的接入方式', '/alternatives/new-api-sub2api-magpie/'], ['把工作流发布成虚拟模型', '/blog/workflow-backed-virtual-models/']],
    recommendedTemplates: [['Wiki 案例', '/zh/templates/cross-agent-memory-wiki/'], ['工具权限检查', '/zh/docs/mcp-tool-checks/']],
    faqs: [
      ['结构化记录能替代全部向量检索吗？','不能一概而论。按编号、权限和状态查记录适合结构化查询。跨大量长文档找相近内容时可以继续使用检索系统。'],
      ['需要一次迁移所有工作流吗？','可以先让现有流程请求一个获准读取的业务接口，核对协议与权限后再扩展。'],
    ],
    sources: [['Dify',repo+'langgenius/dify'], ['Dify Docs','https://docs.dify.ai/']],
    fit: ["需要知识库问答、文档检索或 AI 工作流。","要把 AI 建议、审核人和最终上线版本写入同一条可查询的记录。"],
  },
  {
    slug: 'claude-mem-mem0', pairedSlug: 'claude-mem-mem0', lang: 'zh',
    competitorName: 'Claude-Mem / Mem0', competitorCategory: '会话与记忆',
    title: 'Claude-Mem、Mem0 和 1flowbase 分别适合保存什么？',
    metaTitle: '1flowbase、Claude-Mem 与 Mem0 的会话和记忆管理对比',
    description: '用同一个项目决定比较自动上下文、应用记忆和 PostgreSQL 会话归档，核对来源追踪、纠错与读取权限。',
    subtitle: '下次对话需要自动获得提示，还是需要查出谁确认了什么决定？以一次首页标题改版为例，分别比较最适合保存的内容和纠错方式。',
    whenCompetitorWins: ['希望在 Claude Code、Codex 等工具之间复用自动整理的观察和会话上下文，可以先看 Claude-Mem。','已有应用，希望通过 SDK 或服务增加按用户或场景组织的记忆，可以评估 Mem0。'],
    whenOneFlowWins: ['需要同时保留会话来源、业务状态和人工核对过的决定。','希望用 PostgreSQL 存储记录，并通过表、低代码页面和授权工具读写。'],
    matrixHeaders: ['问题', 'Claude-Mem 与 Mem0', '1flowbase'],
    matrixRows: [
      ['保存什么', 'Claude-Mem 侧重观察和上下文复用，Mem0 提供面向应用的记忆能力。', '采集受支持的原始会话，按需要将确认过的决定写入 Wiki 或业务表。'],
      ['如何找到', '按产品与配置验证自动注入、搜索或 SDK 查询。', '按授权范围查询会话，或按工单、负责人和状态查自建表。'],
      ['如何纠错', '在实际版本中验证更新和删除后，下一轮检索能否获得新值。', '修改项目记录并保留证据链接。审批、版本控制和自动提炼需单独设计。'],
    ],
    solutionTitle: '改版结论变了，下一次会话能查到吗？',
    solutionSummary: '三个工具可以服务不同的阶段。先用你自己的工作方式确定哪一层负责最终结论。',
    solutionSteps: [
      ['保留依据', '在任务 SEO-042 中记录初步判断：“改标题后访客增加，建议沿用。”附上当周的流量报表。'],
      ['修正判断', '假设新增访客主要来自广告。请负责人把结论改为“等待自然搜索数据”，并保留原记录。'],
      ['重新开始会话', '换一个客户端询问是否沿用新标题。核对它能否找到最新判断、原始报表和修改原因。'],
    ],
    related: [['用 NocoBase 或 1flowbase 管理台账', '/alternatives/nocobase/'], ['把会话整理成项目台账', '/blog/from-agent-conversations-to-project-tracker/']],
    recommendedTemplates: [['备份本地历史', '/zh/docs/agent-logs-local/'], ['会话到 Wiki', '/zh/templates/cross-agent-memory-wiki/']],
    faqs: [
      ['Claude-Mem 只能在 Claude Code 里用吗？','它也支持 Codex、OpenCode 等工具。具体安装与会话共享范围请查看当前版本说明。'],
      ['1flowbase 会自动把归档写入新会话吗？','归档后需要配置应用查询或授权 MCP 工具。若希望自动形成摘要并注入新会话，还需要设计相应的流程。'],
    ],
    sources: memorySources, fit: ["希望新会话能找回上次讨论的内容。","需要查到结论来自哪次改动、当时的数据和现在是否仍然适用。"],
  },
];

export const enAlternatives: AlternativeComparison[] = [
  {
    slug: 'litellm-security-alternative', lang: 'en',
    competitorName: 'LiteLLM', competitorCategory: 'Model infrastructure',
    title: 'Compare LiteLLM and 1flowbase for a self-hosted AI gateway',
    metaTitle: 'LiteLLM vs 1flowbase for a Self-Hosted AI Gateway',
    description: 'Compare provider support, privacy rules, deployment and PostgreSQL history. Follow one request from model selection to a reviewed project record.',
    subtitle: 'Start with the providers and protocols your clients require. Then decide who needs to review an individual conversation and where a confirmed decision should live.',
    whenCompetitorWins: [
      'You rely on the Python SDK, an existing proxy installation or a specific provider integration.',
      'Your virtual keys, budgets, logging integrations and guardrails already cover the rollout.',
    ],
    whenOneFlowWins: [
      'You want a native Rust package with PostgreSQL and a console for a workstation trial.',
      'Your team wants workflow endpoints, local session collectors and editable project records in the same workspace.',
    ],
    matrixHeaders: ['Check', 'LiteLLM', '1flowbase'],
    matrixRows: [
      ['Runtime', 'Use the Python SDK or deploy the proxy with the dependencies you need.', 'Extract a native distribution with PostgreSQL or deploy the Compose stack.'],
      ['Model access', 'Provider adapters, virtual keys and configured fallback rules.', 'Form-based routing and workflows exposed through compatible model endpoints.'],
      ['Privacy', 'Configurable guardrails include PII masking with Presidio. Check your edition and configuration.', 'Bind a masking rule to a flow or provider instance. Check local persistence and client restoration independently.'],
      ['MCP', 'LiteLLM offers an MCP gateway. Verify server routing and access with your providers.', 'Clients discover mounted tools, inspect contracts and call authorized operations using four meta-tools.'],
      ['After a turn', 'Check enabled logs, retention, observability integrations and review tools.', 'Inspect a conversation and its trace, then save a reviewed decision in an application table.'],
    ],
    solutionTitle: 'Test compatibility before moving traffic',
    solutionSummary: 'Choose two clients and one upstream model. Keep a copy of the existing configuration and a clear rollback path.',
    solutionSteps: [
      ['Publish a test route', 'Ask two clients to rewrite the same homepage title. Tag both requests SEO-042 and check streaming and tool calls.'],
      ['Check persistence', 'Inspect the request at a controlled upstream and test which fields survive in logs. Verify access as a second user.'],
      ['Compare operations', 'Measure cost, latency, resource use and backup recovery on the same workload. Keep your current proxy if it already fits.'],
    ],
    related: [['Compare routing with Bifrost and Portkey', '/alternatives/bifrost-portkey/'], ['Plan a small team rollout', '/blog/self-hosted-ai-gateway-for-small-teams/']],
    recommendedTemplates: [['Client settings', '/templates/ai-gateway-form-router/'], ['Run the comparison', '/blog/rust-litellm-alternative-ai-mcp-gateway/'], ['Test masking', '/docs/privacy-masking/']],
    faqs: [
      ['Does Rust make the deployment safer by itself?', 'No. Evaluate update procedures, distribution integrity, permissions, secrets, dependencies and the retention of sensitive data in both environments.'],
      ['Can I try the archive without switching my proxy?', 'Yes. Use an approved machine and an independent session collector. Check uploads and permissions before importing older conversations.'],
    ],
    sources: [['LiteLLM',repo+'BerriAI/litellm'], ['MCP gateway','https://docs.litellm.ai/docs/mcp'], ['PII masking','https://docs.litellm.ai/docs/proxy/guardrails/pii_masking_v2']],
    fit: ["You need one model endpoint, virtual keys and spend tracking.","You also want to trace a release back to the conversation and review its cost and results."],
  },
  {
    slug: 'bifrost-portkey', lang: 'en',
    competitorName: 'Bifrost / Portkey', competitorCategory: 'Gateway operations',
    title: 'Choosing between Bifrost, Portkey and 1flowbase',
    metaTitle: 'Compare Bifrost, Portkey and 1flowbase AI Gateways',
    description: 'Choose a gateway for provider routing, failover, trace retention and project handoff. Test a two-provider route before replacing an existing deployment.',
    subtitle: 'A reliable route can be enough for an application team. An operations team may also need to turn the response into an editable record. Evaluate both parts of that job.',
    whenCompetitorWins: [
      'Bifrost fits teams evaluating a gateway with load balancing, fallback and caching options across providers.',
      'Portkey is worth testing when the application depends on gateway configurations, conditional routing and retries.',
    ],
    whenOneFlowWins: ['The same team needs a gateway and a workspace for storing and reviewing conversations.','You want to expose a multi-step workflow as one model ID and use the result in a table or wiki.'],
    matrixHeaders: ['Task', 'Bifrost and Portkey', '1flowbase'],
    matrixRows: [
      ['Route', 'Check each product’s provider support, traffic distribution and retry settings.', 'Select a direct model or build a workflow for branch selection and synthesis.'],
      ['Observe', 'Inspect available logs, telemetry integrations and limits for your chosen deployment and edition.', 'Check the task, conversation and trace in PostgreSQL. Add collectors for local sessions as needed.'],
      ['Review', 'Check how your team attaches a trace to the existing system of record.', 'Create a decision record in a business table and link the original conversation.'],
    ],
    solutionTitle: 'Exercise a two-provider route',
    solutionSummary: 'Use the same model where possible and separate failures in routing from failures in downstream review.',
    solutionSteps: [
      ['Check a normal request', 'Ask for a new homepage title. Record the model, usage, time to first response and the proposed title.'],
      ['Test a planned failure', 'Use a controlled test upstream. Compare retries, stream completion and repeated side effects.'],
      ['Check the handoff', 'Ask a reviewer to locate the run, verify the evidence and record a decision. Measure the steps that require manual transfer.'],
    ],
    related: [['Review a LiteLLM migration', '/alternatives/litellm-security-alternative/'], ['Publish a workflow as a virtual model', '/blog/workflow-backed-virtual-models/']],
    recommendedTemplates: [['Routing guide','/docs/smart-routing/'], ['Gateway rollout','/docs/gateway-evaluation/'], ['Project tracker','/blog/from-agent-conversations-to-project-tracker/']],
    faqs: [
      ['Which gateway is fastest?', 'That depends on your hardware, protocols, workload and enabled features. Compare latency distributions and error rates on identical traffic.'],
      ['Can we keep our existing gateway?', 'Yes. Try the session archive first. If you chain gateways, check retry and timeout budgets so one component does not multiply calls from another.'],
    ],
    sources: [['Bifrost',repo+'maximhq/bifrost'], ['Portkey Gateway',repo+'Portkey-AI/gateway']],
    fit: ["You need to route traffic across providers and manage failures.","A reviewer needs the run, evidence and release decision in an editable record."],
  },
  {
    slug: 'claude-mem-mem0', pairedSlug: 'claude-mem-mem0', lang: 'en',
    competitorName: 'Claude-Mem / Mem0', competitorCategory: 'Agent history',
    title: 'What should you keep in Claude-Mem, Mem0 or 1flowbase?',
    metaTitle: 'Claude-Mem vs Mem0 vs 1flowbase for Agent Memory',
    description: 'Compare automatic context, application memory and PostgreSQL session history. Check one updated decision for freshness, source links and permissions.',
    subtitle: 'A new session may need a relevant hint. A reviewer may need the exact record behind an approved decision. Use the same ticket to test both needs.',
    whenCompetitorWins: [
      'Consider Claude-Mem for automatically captured observations and context reuse across supported clients such as Claude Code and Codex.',
      'Consider Mem0 for adding memory to an application through a service or SDK.',
    ],
    whenOneFlowWins: ['You need the original session, a named reviewer and a decision that colleagues can edit and query.','Your team uses PostgreSQL records, application pages and permission-scoped tools for business operations.'],
    matrixHeaders: ['Question', 'Claude-Mem and Mem0', '1flowbase'],
    matrixRows: [
      ['What is saved?', 'Claude-Mem captures observations and context. Mem0 offers memory operations for applications.', 'Collect supported session records and store approved conclusions in a wiki or application table.'],
      ['How is it retrieved?', 'Check automatic context, search and SDK queries in the product you select.', 'Read authorized turns or query a table by ticket, owner and status.'],
      ['What if it changes?', 'Test updates, deletion and retrieval in a new session.', 'Edit the approved record and retain evidence links. Configure version checks and approvals separately.'],
    ],
    solutionTitle: 'Can the next session find a revised decision?',
    solutionSummary: 'Identify the authoritative record for a team decision. A useful memory should still lead the next client to the latest decision.',
    solutionSteps: [
      ['Keep two sources', 'Record a first impression for SEO-042. Traffic rose after the homepage title changed, so the editor wants to keep it.'],
      ['Revise the decision', 'Suppose paid ads drove most new visits. Have the editor mark the decision pending organic search data and keep the report.'],
      ['Start another session', 'Ask whether to keep the title and verify the answer against the revised record. Repeat the check with an account that lacks access.'],
    ],
    related: [['Compare internal tools with NocoBase and Retool', '/alternatives/nocobase-retool/'], ['Turn conversations into a project tracker', '/blog/from-agent-conversations-to-project-tracker/']],
    recommendedTemplates: [['Import history','/docs/agent-logs-local/'], ['Create a wiki entry','/templates/cross-agent-memory-wiki/']],
    faqs: [
      ['Does Claude-Mem work with Codex?', 'Yes. Claude-Mem lists support for Codex, OpenCode and other clients. Check the current setup and cross-client settings for your version.'],
      ['Will 1flowbase automatically insert the archive into a new prompt?', 'No. Configure authorized queries or MCP tools to access it. Automatic summarization and context injection require additional workflow logic.'],
    ],
    sources: memorySources, fit: ["You want an agent to recall relevant context in its next session.","You need a source record showing who revised a decision and which metrics they checked."],
  },
  {
    slug: 'nocobase-retool', lang: 'en',
    competitorName: 'NocoBase / Retool', competitorCategory: 'Internal tools',
    title: 'NocoBase, Retool and 1flowbase for internal applications',
    metaTitle: 'NocoBase vs Retool vs 1flowbase for Internal Tools',
    description: 'Compare application development, native deployment, data sources and access controls. Build a project tracker and check it on another instance.',
    subtitle: 'Use a decision tracker to compare application design, deployment and data access. Select a specific release or edition of each tool before evaluating it.',
    whenCompetitorWins: [
      'NocoBase 2 offers a no-code approach. NocoBase Core has a distinct development and deployment model. Choose the version that fits your team.',
      'Consider Retool when you want to build internal interfaces and workflows around existing resources and connectors.',
    ],
    whenOneFlowWins: ['You want to test a local package on Windows, macOS or Linux with its own PostgreSQL service.','The application needs to link records to model calls and local coding sessions in one workspace.'],
    matrixHeaders: ['Check', 'NocoBase and Retool', '1flowbase'],
    matrixRows: [
      ['Setup', 'Check the release-specific prerequisites, hosting model and plan for each platform.', 'Run a native distribution with PostgreSQL 18 and the web console or use Docker Compose.'],
      ['Interface', 'Choose the relevant builder, connectors, components and extension mechanisms.', 'Define tables, compose blocks and add custom React TSX where needed.'],
      ['Handoff', 'Check export, permissions and environment configuration for each edition.', 'Export template definitions and verify plugin dependencies and credentials separately on a clean instance.'],
    ],
    solutionTitle: 'Build the same decision tracker',
    solutionSummary: 'Start with a small data model and a permission change. Include the work of running and maintaining the application.',
    solutionSteps: [
      ['Create a table', 'Record the original homepage title, the published version, the release date and the editor for SEO-042.'],
      ['Make a change', 'Add organic search clicks and a review date. Verify which fields a regular team member can edit.'],
      ['Move environments', 'Restore the definition on a fresh instance. Check dependencies, secrets and data separately.'],
    ],
    related: [['Compare Claude-Mem and Mem0 for session recall', '/alternatives/claude-mem-mem0/'], ['Build a review app from run logs', '/blog/from-ai-run-logs-to-review-app/']],
    recommendedTemplates: [['Native installation','/docs/docker-aliyun-deploy/'], ['Project tracker example','/blog/from-agent-conversations-to-project-tracker/']],
    faqs: [
      ['Does 1flowbase on Windows require Docker?', 'The Windows x64 native archive includes PostgreSQL. Extract the complete package and set the initial account password before opening 1flowbase.exe.'],
      ['Can we move an existing plugin as is?', 'Assume you need to map data, interfaces and authorization rules. Test one small feature before planning a wider migration.'],
    ],
    sources: [...nocobaseSources,['Retool Docs','https://docs.retool.com/']],
    fit: ["Your team already runs internal apps, forms and permissions there.","You want to open a release record from an agent session and let authorized agents query it."],
  },
];

export const alternativesByLocale: Record<Locale, AlternativeComparison[]> = {
  zh: zhAlternatives,
  en: enAlternatives,
};
