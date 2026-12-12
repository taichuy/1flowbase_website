import type { Locale } from '../config';

export const pageCopy = {
  en: {
    features: {
      metaTitle: 'AI gateway protocols, session storage and MCP tools | 1flowbase',
      eyebrow: 'Features and compatibility',
      title: 'What can you run on 1flowbase?',
      description: 'Check supported model APIs, session collectors, PostgreSQL storage, masking rules and MCP permissions before you deploy 1flowbase.',
    },
    useCases: {
      metaTitle: 'Five practical AI gateway and agent history use cases | 1flowbase',
      eyebrow: 'Use cases',
      title: 'What would you like to try first?',
      description: 'Back up coding sessions, share a model gateway, test privacy rules, review token costs or let an assistant query project records. Each example has a simple test.',
    },
  },
  zh: {
    features: {
      metaTitle: '1flowbase 功能与兼容性指南｜模型协议、会话归档、脱敏与 MCP 权限',
      eyebrow: '功能与兼容性',
      title: '1flowbase 支持哪些客户端和模型协议？',
      description: '查看自托管网关支持的三种模型 API、六种编程助手采集器、PostgreSQL 存储方式、隐私脱敏和 MCP 工具权限，部署前先核对兼容性。',
    },
    useCases: {
      metaTitle: 'AI 网关与编程助手会话归档的五个实战案例 | 1flowbase',
      eyebrow: '应用场景',
      title: '你想先解决哪个问题？',
      description: '从备份会话、统一模型入口、隐藏敏感字段、排查 Token 消耗到让助手查询项目台账，按问题选择 1flowbase 配置，每个案例都附有验证方法。',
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
  faqTitle: string;
  faqs: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  secondaryCta: string;
};

export const featuresCopy = {
  en: {
    leadBody: 'The native package bundles the Rust server, web console and PostgreSQL 18. You can start with a local session archive and add routing when you need a shared endpoint.',
    sections: [
      ['Archive coding sessions', 'Import earlier conversations or collect new sessions independently of the model provider. Search your own database for the original discussion.',
        ['Claude Code and Codex', 'Antigravity and WorkBuddy', 'DeepSeek Harness and OpenCode'], 'Set up a collector', '/docs/agent-logs-local/'],
      ['Route model requests', 'Enter a provider, its key and the models to publish in a template. Give clients an application key and the published model ID.',
        ['Chat Completions', 'OpenAI Responses', 'Anthropic Messages'], 'Verify a model route', '/templates/ai-gateway-form-router/'],
      ['Publish a workflow as an API', 'Use branches to ask multiple models for independent reviews. Publish the workflow and inspect the individual responses before using the summary.',
        ['Visual workflow editor', 'Parallel model calls', 'Published model endpoint'], 'Build a multi-model review', '/docs/fusion-workflow/'],
      ['Mask sensitive fields', 'Test a custom rule with a fictitious project code. Check the text sent upstream and what your storage mode retains.',
        ['Rule-based replacement', 'Optional response restoration', 'Strict storage mode'], 'Test a masking rule', '/docs/privacy-masking/'],
      ['Build a project register', 'Create a table for decisions, owners and source sessions. Give colleagues a low-code view to review the proposed update before it is saved.',
        ['PostgreSQL tables', 'Configurable blocks and TSX pages', 'Template export and restore'], 'Build a tracker', '/blog/from-agent-conversations-to-project-tracker/'],
      ['Give assistants scoped tools', 'Grant permission to query a record, then use MCP to discover the operation, inspect its parameters and read the result.',
        ['Per-user credentials', 'Endpoint permissions', 'Paginated results'], 'Connect an MCP client', '/docs/quickstart-mcp/'],
    ],
    specsTitle: 'Which address does each client need?',
    specsIntro: 'These examples use a native installation on the same machine. Replace the host and port for your deployment.',
    specsHeaders: ['Client or service', 'Base URL or request path', 'What to check'],
    specsRows: [
      ['Claude Code', 'http://127.0.0.1:7800', 'The client appends /v1/messages'],
      ['Codex', 'http://127.0.0.1:7800/v1', 'Set wire_api to responses'],
      ['OpenAI-compatible chat', '/v1/chat/completions', 'Choose a published chat model'],
      ['Published models', 'GET /v1/models', 'Use the gateway application key'],
      ['Docker console', 'http://127.0.0.1:3100', 'Confirm your mapped port'],
    ],
    specsSource: 'A model API key and an MCP key serve different purposes. Keep provider keys on the server. Use HTTPS when connecting across a network.',
    galleryTitle: 'Check a decision against the source sessions',
    galleryDescription: 'Open the Claude Code and Codex tabs to see the proposal and the boundary test. A reviewer recorded the decision in the project table. The example uses synthetic data.',
    faqTitle: 'Before you choose a setup',
    faqs: [
      ['Do I need Docker on Windows?', 'No. Extract the complete Windows package to a writable folder, configure the initial root password and run 1flowbase.exe. Keep the data folder with the rest of the package.'],
      ['Can I archive history without using the gateway?', 'Yes. The collector reads supported local sessions and uploads them to the 1flowbase instance you choose. Check which folders and users are included before importing.'],
      ['Will the privacy plugin also mask collector uploads?', 'Treat them as separate data paths. Test gateway requests, stored records, collector uploads and exports independently before using real customer data.'],
      ['Does a new agent automatically see every conversation?', 'No. Give it a suitable query tool and permissions. A reviewed decision with source references is often enough to answer a question.'],
    ],
    ctaTitle: 'Check the code behind your setup',
    ctaBody: 'The repository includes installation steps, release packages and workflow examples. Star it to find them again.',
    cta: 'Star on GitHub',
    secondaryCta: 'Explore field deployment',
  },
  zh: {
    leadBody: '原生包包含 Rust 服务、管理后台和 PostgreSQL 18。可以先备份已有会话，等团队需要统一模型入口时再配网关。',
    sections: [
      ['归档编程助手会话', '导入历史会话，或持续采集新会话。保留现有模型供应商，按项目编号找回当时的讨论。',
        ['Claude Code 和 Codex', 'Antigravity 和 WorkBuddy', 'DeepSeek Harness 和 OpenCode'], '配置本地采集器', '/docs/agent-logs-local/'],
      ['接入多个模型', '在模板表单里填写供应商、密钥和要发布的模型。客户端使用应用密钥和已发布的模型 ID。',
        ['Chat Completions', 'OpenAI Responses', 'Anthropic Messages'], '配置并验证路由', '/templates/ai-gateway-form-router/'],
      ['把工作流发布为 API', '让多个模型分别审查同一份材料，再由工作流汇总。使用结论前可以检查每个分支的原始回答。',
        ['可视化编排', '多个模型并行调用', '发布为模型端点'], '搭建多模型评审流程', '/docs/fusion-workflow/'],
      ['对敏感内容脱敏', '先用虚构的项目编号测试自定义规则，再分别检查外发给模型的内容和本地记录保留的字段。',
        ['按规则替换', '可选的响应还原', '严格存储模式'], '验证一条脱敏规则', '/docs/privacy-masking/'],
      ['搭建团队项目台账', '为项目决定、负责人和来源会话建表。通过低代码页面让同事核对内容，再确认变更。',
        ['PostgreSQL 数据表', '可配置区块和 TSX 页面', '模板导出与还原'], '从会话搭建项目台账', '/blog/from-agent-conversations-to-project-tracker/'],
      ['按权限开放工具', '给助手查询特定记录的权限，再通过 MCP 查找接口、查看参数并读取结果。',
        ['用户独立凭据', '接口级权限', '大结果分页读取'], '接入 MCP 客户端', '/docs/quickstart-mcp/'],
    ],
    specsTitle: '不同客户端的地址怎么填？',
    specsIntro: '以下示例假设客户端和原生包在同一台电脑。远程部署时换成自己的域名和端口。',
    specsHeaders: ['客户端或服务', '地址或请求路径', '注意事项'],
    specsRows: [
      ['Claude Code', 'http://127.0.0.1:7800', '客户端会追加 /v1/messages'],
      ['Codex', 'http://127.0.0.1:7800/v1', '将 wire_api 设为 responses'],
      ['OpenAI 兼容聊天', '/v1/chat/completions', '选择已发布的聊天模型'],
      ['可用模型列表', 'GET /v1/models', '使用网关应用密钥'],
      ['Docker 管理后台', 'http://127.0.0.1:3100', '核对实际映射的端口'],
    ],
    specsSource: '模型 API 和 MCP 使用不同的凭据。供应商密钥保留在服务端，跨网络连接请使用 HTTPS。',
    galleryTitle: '一条项目决定的来龙去脉',
    galleryDescription: '切换到 Claude Code 和 Codex 标签，分别查看修改建议和边界测试。负责人核对两条来源后，把结论写入项目表。示例使用模拟数据。',
    faqTitle: '选型前常见问题',
    faqs: [
      ['Windows 必须安装 Docker 吗？', '不用。把完整安装包解压到可写目录，配置初始管理员密码，运行 1flowbase.exe。请保留完整目录和其中的数据文件。'],
      ['只想备份会话，必须先配网关吗？', '不用。采集器可以读取支持的本地会话并上传到你指定的 1flowbase 实例。导入前请确认目录和用户范围。'],
      ['隐私插件也会处理采集器上传的记录吗？', '采集器有独立的数据通道。使用真实客户数据前，应分别检查网关请求、本地存储、采集器上传和日志导出。'],
      ['新接入的助手会自动看到所有会话吗？', '不会。它需要合适的查询工具和权限。很多问题只需要读取已确认的项目决定及来源即可。'],
    ],
    ctaTitle: '查看部署与工作流源码',
    ctaBody: '仓库里有安装说明、各平台安装包和工作流示例。点个 Star，下次可以从收藏中找回。',
    cta: '在 GitHub 上 Star',
    secondaryCta: '了解企业现场交付',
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
      title: 'Find an old Claude Code discussion while working in Codex',
      problem: 'A teammate asks why exports run in the background. The proposal and the test live in two different clients.',
      solution: 'Import the sessions you own. Search for the ticket number and record the decision with links back to the two sources.',
      flow: ['Import a test session from each client', 'Search for EXP-042', 'Compare the suggestion with the test', 'Record the approved threshold and owner'],
      guideLabel: 'Import session history',
      guideHref: '/docs/agent-logs-local/',
    },
    {
      index: '02',
      title: 'Connect two clients to the same model gateway',
      problem: 'Claude Code and Codex use different API paths. It is easy to repeat /v1 or use the wrong key when switching clients.',
      solution: 'Publish a compatible model in a gateway template. Check its ID and set the base URL for each client before testing one short prompt.',
      flow: ['Publish a model route', 'Check GET /v1/models', 'Send one prompt from each client', 'Check both requests in gateway logs'],
      guideLabel: 'Compare the client configurations',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '03',
      title: 'Hide an internal project code before a model call',
      problem: 'Support wants a draft reply without sending project identifiers to the external provider.',
      solution: 'Set a masking rule for a fictional ticket. Inspect the outgoing placeholder, the restored response and the fields kept in the local log.',
      flow: ['Use a synthetic ticket code', 'Enable a matching rule', 'Inspect the provider request', 'Compare ordinary and strict storage'],
      guideLabel: 'Check each data path',
      guideHref: '/docs/privacy-masking/',
    },
    {
      index: '04',
      title: 'Find the reason a coding session used so many tokens',
      problem: 'The final answer was brief, yet a run consumed far more tokens than expected.',
      solution: 'Use the token breakdown to locate large tool responses and repeated context. Run the same task with a smaller input and compare like for like.',
      flow: ['Select a single recorded session', 'Inspect messages and tool results', 'Reduce one large input', 'Compare token usage and answer quality'],
      guideLabel: 'Read the token breakdown',
      guideHref: '/docs/token-bom/',
    },
    {
      index: '05',
      title: 'Let a teammate ask an assistant about the project register',
      problem: 'The team wants to look up an approved decision without giving a chat client general access to the database.',
      solution: 'Expose a query operation for the register through MCP. Use a restricted account, inspect the parameters and verify that updates are unavailable.',
      flow: ['Create a read-only test account', 'Discover tools with mcp_list', 'Inspect the query with mcp_get', 'Call the query and check access limits'],
      guideLabel: 'Configure scoped MCP access',
      guideHref: '/docs/quickstart-mcp/',
    },
  ],
  zh: [
    {
      index: '01',
      title: '换到 Codex，怎么找回 Claude Code 里讨论过的决定？',
      problem: '同事问为什么导出要走后台。最初的方案写在 Claude Code 中，验证结果却在 Codex 的另一条会话里。',
      solution: '导入自己有权处理的会话，按工单号搜索。对照提议和测试结果，把确认过的决定及两个来源写入项目台账。',
      flow: ['分别导入两个客户端的测试会话', '搜索示例工单 EXP-042', '对照修改建议和边界测试', '记录最终阈值和负责人'],
      guideLabel: '导入历史会话',
      guideHref: '/docs/agent-logs-local/',
    },
    {
      index: '02',
      title: 'Claude Code 和 Codex 怎么共用一个模型网关？',
      problem: '两个客户端使用的 API 路径不同。切换工具时容易多填一层 /v1，或者用错密钥。',
      solution: '在网关模板中发布兼容模型，查询模型 ID，再分别设置客户端的基础地址。各发一句测试消息，确认两次请求都能查到。',
      flow: ['发布一条模型路由', '请求 GET /v1/models', '两个客户端各发送一次提示', '在网关日志中核对两次调用'],
      guideLabel: '对照客户端配置',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '03',
      title: '怎样在调用外部模型前隐藏内部项目编号？',
      problem: '客服想用模型起草回复，工单里的内部项目编号却不适合原样发给供应商。',
      solution: '用虚构编号测试脱敏规则，分别查看外发请求的占位符、还原后的回答和本地日志保存的字段。',
      flow: ['准备一条虚构的工单', '启用匹配编号的规则', '核对发给模型的请求', '比较普通与严格模式的存储结果'],
      guideLabel: '逐项验证脱敏结果',
      guideHref: '/docs/privacy-masking/',
    },
    {
      index: '04',
      title: '回答很短，为什么一次会话花了这么多 Token？',
      problem: '只看最后一段回答，很难判断开销来自输入、历史上下文还是工具返回的大量内容。',
      solution: '从一次会话的 Token 明细里找出反复发送的内容和较大的工具结果。只改一处输入，再执行相同任务，对照用量与回答。',
      flow: ['选取一条会话', '检查消息和工具结果', '缩小一处过大的输入', '对比用量和任务结果'],
      guideLabel: '读懂 Token 明细',
      guideHref: '/docs/token-bom/',
    },
    {
      index: '05',
      title: '如何让助手查项目台账，同时限制修改权限？',
      problem: '同事需要查询已确认的项目决定，但没有必要让聊天客户端直接操作整个数据库。',
      solution: '通过 MCP 开放台账查询接口。用受限账户查看参数、读取一条记录，然后验证该账户没有更新权限。',
      flow: ['准备只读测试账户', '用 mcp_list 查找工具', '用 mcp_get 核对参数', '执行查询并核对访问边界'],
      guideLabel: '配置 MCP 查询权限',
      guideHref: '/docs/quickstart-mcp/',
    },
  ],
} satisfies Record<Locale, UseCase[]>;

export const useCasesExtraCopy = {
  en: {
    matrixTitle: 'How to tell whether the setup worked',
    matrixIntro: 'Test with sample data and a low-privilege account before connecting real projects.',
    matrixHeaders: ['Task', 'Expected result', 'If it fails, check'],
    matrixRows: [
      ['Archive', 'The test ticket is visible in both selected sessions.', 'Collector directory and import range'],
      ['Gateway', 'Both clients can call the published model.', 'Base URL, published ID and key type'],
      ['Masking', 'Only a placeholder reaches the test provider.', 'Rule scope and actual request path'],
      ['Token usage', 'You can identify which input changed the cost.', 'Model, context and tool outputs'],
      ['MCP query', 'The account can read its record and cannot edit it.', 'User and endpoint permissions'],
    ],
    matrixSource: 'Record the configuration and observed result before changing a second setting.',
    faqTitle: 'Choosing a starting point',
    faqs: [
      ['Which task needs the least configuration?', 'If you already have local coding sessions, import a small test conversation first. It does not require a new model provider.'],
      ['Can the team keep data inside its own network?', 'Use an internal instance and approved model endpoints. Review collectors, plugins, exports and messaging integrations for outgoing requests.'],
      ['How do we reuse the setup for another project?', 'Export the application template and restore it in a test instance. Configure credentials separately and repeat the access and data checks.'],
    ],
    ctaTitle: 'Take the next step with a template',
    ctaBody: 'Use the checklist to confirm the result in your own environment.',
    primaryCta: 'Browse templates',
    secondaryCta: 'Star on GitHub',
  },
  zh: {
    matrixTitle: '怎样判断配置成功？',
    matrixIntro: '接入真实项目之前，先用样例数据和低权限账户完成一次验证。',
    matrixHeaders: ['要做的事', '预期结果', '未通过时先排查'],
    matrixRows: [
      ['会话归档', '两个来源的会话中都能找到测试工单', '采集目录和导入范围'],
      ['模型网关', '两个客户端都能调用已发布的模型', '基础地址、模型 ID 和密钥类型'],
      ['隐私脱敏', '测试供应商只收到编号的占位符', '规则范围和实际请求路径'],
      ['Token 明细', '能定位到影响用量的那部分输入', '模型、上下文和工具输出'],
      ['MCP 查询', '账户能查询指定记录且无法编辑', '用户与接口权限'],
    ],
    matrixSource: '记录实际配置和结果，每次只调整一个变量。',
    faqTitle: '选择起点时常见的问题',
    faqs: [
      ['哪个场景准备工作最少？', '如果已有本地编程会话，可以先导入一小段测试对话，无需配置新的模型供应商。'],
      ['团队数据能留在内网吗？', '可以部署内网实例并选用获准的模型端点。接入前还需逐项确认采集、插件、日志导出和聊天渠道的外发请求。'],
      ['怎么在第二个项目里复用？', '导出应用模板，在测试实例中还原。单独配置凭据，再核对权限与数据范围。'],
    ],
    ctaTitle: '挑一个模板动手试试',
    ctaBody: '按检查清单在自己的环境中验证一次结果。',
    primaryCta: '浏览模板',
    secondaryCta: '在 GitHub 上 Star',
  },
} as const;
