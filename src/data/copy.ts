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
      metaTitle: 'Claude Code, Codex and MCP examples with test data | 1flowbase',
      eyebrow: 'Use cases',
      title: 'Five hands-on examples for Claude Code, Codex and MCP',
      description: 'Trace a decision across two chats, connect a gateway, test masking, check token counts or query an order over MCP. Each exercise includes a result you can verify.',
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
      metaTitle: 'Claude Code、Codex 与 MCP 实战教程，附样例和验证步骤 | 1flowbase',
      eyebrow: '应用场景',
      title: 'Claude Code、Codex 与 MCP 的五个实战案例',
      description: '从两条会话中找回项目决定，配置模型网关，验证脱敏，算清 Token 用量，或用 MCP 查订单。每个案例都有测试输入、操作步骤和可以核对的结果。',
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
  input: string;
  solution: string;
  flow: string[];
  guideLabel: string;
  guideHref: string;
};

export const useCasesCopy = {
  en: [
    {
      index: '01',
      title: 'Which export rule did the team approve?',
      input: 'Open the two sample conversations for ticket EXP-042. Claude Code proposes a threshold. Codex reports what happened at the boundary.',
      flow: [
        'Find the proposed rule in source A. Does it say “over” or “at least”?',
        'Check the 50,000 and 50,001 row results in source B.',
        'Write the condition and both source IDs in the decision record. Ask the reviewer to confirm it.',
      ],
      solution: 'In this example, 50,000 rows start a download. 50,001 rows return a job ID. The condition is rows > 50000. Using >= would fail the first check.',
      guideLabel: 'Open the sample ticket and decision record',
      guideHref: '/blog/from-agent-conversations-to-project-tracker/',
    },
    {
      index: '02',
      title: 'Why does Claude Code get a 404 while Codex works?',
      input: 'Use a local native gateway on port 7800, a gateway application key and a published model that accepts both Messages and Responses.',
      flow: [
        'Call GET /v1/models with the key and copy a published ID from data[].id.',
        'Use http://127.0.0.1:7800 for Claude Code and http://127.0.0.1:7800/v1 for Codex.',
        'Ask both clients for 12 + 7. Check the request paths and model ID in the gateway logs.',
      ],
      solution: 'Both clients should answer 19. Look for /v1/messages and /v1/responses. If you see /v1/v1/messages, remove the extra /v1 from ANTHROPIC_BASE_URL.',
      guideLabel: 'Copy the two client configurations',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '03',
      title: 'Did a project code reach the model provider?',
      input: 'Use a test upstream you control and two fictional codes. Ask it to repeat EXP-042 in one request and EXP-AB in another.',
      flow: [
        'Bind a PROJECT masking rule with the pattern EXP-[0-9]{3} to the test route.',
        'Send both requests and inspect the bodies at the upstream.',
        'Have the upstream echo its input. Toggle output restoration and compare the client reply and stored logs.',
      ],
      solution: 'The upstream should see a placeholder for EXP-042 and plain EXP-AB. With restoration on, the client can see EXP-042 again. Check independent collector uploads separately.',
      guideLabel: 'Verify masking and streamed replies',
      guideHref: '/docs/privacy-masking/',
    },
    {
      index: '04',
      title: 'Why did a short reply use 2,200 tokens?',
      input: 'Open the built-in two-turn order conversation in the token viewer. You can use the sample without sharing a transcript.',
      flow: [
        'Find the first turn total of 3,200 tokens.',
        'For turn two, add 400 new input tokens, 1,600 cache reads and 200 output tokens.',
        'Add the two turn totals. Check the result against the session total.',
      ],
      solution: '3,200 + 2,200 = 5,400 tokens. The cache reads are already included. Check provider pricing before estimating what the session cost.',
      guideLabel: 'Check the sample token breakdown',
      guideHref: '/docs/token-bom/#session-demo',
    },
    {
      index: '05',
      title: 'Can a guest read the same order as support over MCP?',
      input: 'In an isolated demo, set up the sample orders and two test accounts. Both can list read_demo_orders. Only support has table read access.',
      flow: [
        'As support, look up order 1048 and record the status and delivery day.',
        'Try 1099 with the same account. Check the total even if the first row is missing.',
        'In a separate guest session, query 1048 and read the JSON-RPC response.',
      ],
      solution: 'Support sees shipped and Friday for 1048, and a total of 0 for 1099. A guest gets a tool error without order data, even with HTTP 200. Revoke both test keys when done.',
      guideLabel: 'Set up the roles and run the queries',
      guideHref: '/docs/order-lookup-mcp/',
    },
  ],
  zh: [
    {
      index: '01',
      title: 'Claude Code 和 Codex 各说了一半，导出规则最后怎么定的？',
      input: '打开模拟工单 EXP-042 的两条会话。Claude Code 提出了导出上限，Codex 记录了临界值测试结果。',
      flow: [
        '读来源 A 的提议，找出原话是「超过」还是「达到」。',
        '查来源 B，分别核对 50,000 行和 50,001 行的结果。',
        '把判断条件和两条来源编号写入台账，请负责人确认。',
      ],
      solution: '样例中，50,000 行直接下载，50,001 行返回后台任务编号。条件应为 rows > 50000，写成 >= 就过不了第一个测试。',
      guideLabel: '打开模拟工单和项目台账示例',
      guideHref: '/blog/from-agent-conversations-to-project-tracker/',
    },
    {
      index: '02',
      title: '同一个模型网关，为什么 Codex 能用，Claude Code 却报 404？',
      input: '用本机原生包的 7800 端口、网关应用密钥和一个同时支持 Messages 与 Responses 的已发布模型。',
      flow: [
        '带上密钥请求 GET /v1/models，从 data[].id 复制模型 ID。',
        'Claude Code 填 http://127.0.0.1:7800，Codex 填 http://127.0.0.1:7800/v1。',
        '两边各问一次「12 加 7 等于几」，在网关日志核对请求路径和模型 ID。',
      ],
      solution: '两边都应回答 19，实际路径分别为 /v1/messages 和 /v1/responses。看到 /v1/v1/messages 时，去掉 ANTHROPIC_BASE_URL 末尾多出的 /v1。',
      guideLabel: '复制两种客户端的配置',
      guideHref: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    },
    {
      index: '03',
      title: '怎样确认模型供应商没有收到内部项目编号？',
      input: '准备一个自己控制的测试上游。分两次发送「请原样重复 EXP-042」和「请原样重复 EXP-AB」。两个编号均为虚构。',
      flow: [
        '给测试路径绑定 PROJECT 脱敏规则，正则填 EXP-[0-9]{3}。',
        '发出两次请求，在测试上游检查实际收到的正文。',
        '让上游原样返回输入，分别开关「还原输出」，核对客户端回复和本地留存。',
      ],
      solution: '上游看到的是 EXP-042 的占位符，EXP-AB 保留原文。开启还原后，客户端能再次看到 EXP-042。独立采集器上传的日志还要单独检查。',
      guideLabel: '逐项验证脱敏和流式回复',
      guideHref: '/docs/privacy-masking/',
    },
    {
      index: '04',
      title: '只回了一句，为什么这一轮用了 2,200 个 Token？',
      input: '打开用量分析器里的两轮模拟查单对话。用内置样例就能算，无需上传自己的日志。',
      flow: [
        '找到第一轮的总数 3,200。',
        '把第二轮的 400 个新输入、1,600 个缓存读取和 200 个输出相加。',
        '把两轮的总数相加，对照页面的会话用量。',
      ],
      solution: '3,200 + 2,200 = 5,400 个 Token。第二轮已包含缓存读取，不能再加一次。实际费用还要核对服务商的计价规则。',
      guideLabel: '打开示例核对 Token 明细',
      guideHref: '/docs/token-bom/#session-demo',
    },
    {
      index: '05',
      title: '访客和客服都看得见 MCP 工具，谁能查到订单？',
      input: '在隔离环境中录入示例订单，准备两个能列出 read_demo_orders 的测试账号。只有客服有订单表查看权限。',
      flow: [
        '用客服账号查 1048，记下发货状态和预计送达日。',
        '同一账号改查 1099。即使第一行不存在，也要核对总数。',
        '另开访客会话查 1048，查看 JSON-RPC 返回的内容。',
      ],
      solution: '客服查 1048 得到 shipped 和 Friday，查 1099 得到总数 0。访客即使收到 HTTP 200，工具也应报错且不返回订单。测试后撤销两枚密钥。',
      guideLabel: '配置测试角色并运行查单请求',
      guideHref: '/docs/order-lookup-mcp/',
    },
  ],
} satisfies Record<Locale, UseCase[]>;

export const useCasesExtraCopy = {
  en: {
    matrixTitle: 'How to tell whether the setup worked',
    matrixIntro: 'Test with sample data and a low-privilege account before connecting real projects.',
    matrixHeaders: ['Task', 'Expected result', 'If it fails, check'],
    matrixRows: [
      ['Archive', 'The decision cites both sources and passes both boundary checks.', 'Source IDs and the comparison operator'],
      ['Gateway', 'Both clients can call the published model.', 'Base URL, published ID and key type'],
      ['Masking', 'EXP-042 becomes a placeholder. EXP-AB stays visible.', 'Rule scope and actual request path'],
      ['Token usage', 'The two turns add up to 5,400 tokens.', 'Cache reads counted twice'],
      ['MCP query', 'Support reads order 1048. The guest receives no order data.', 'User and endpoint permissions'],
    ],
    matrixSource: 'Record the configuration and observed result before changing a second setting.',
    faqTitle: 'Choosing a starting point',
    faqs: [
      ['Which task needs the least configuration?', 'Open the token viewer in example 04. It includes a sample conversation and runs in your browser.'],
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
      ['会话归档', '决定附有两条来源，两个临界值都能通过', '来源编号和比较运算符'],
      ['模型网关', '两个客户端都能调用已发布的模型', '基础地址、模型 ID 和密钥类型'],
      ['隐私脱敏', 'EXP-042 被换成占位符，EXP-AB 保留原文', '规则范围和实际请求路径'],
      ['Token 明细', '两轮合计 5,400 个 Token', '是否重复加入缓存读取'],
      ['MCP 查询', '客服查到 1048，访客拿不到订单内容', '用户与接口权限'],
    ],
    matrixSource: '记录实际配置和结果，每次只调整一个变量。',
    faqTitle: '选择起点时常见的问题',
    faqs: [
      ['哪个场景准备工作最少？', '打开案例 04 的 Token 分析器。浏览器里已经准备好模拟会话，可以直接核算。'],
      ['团队数据能留在内网吗？', '可以部署内网实例并选用获准的模型端点。接入前还需逐项确认采集、插件、日志导出和聊天渠道的外发请求。'],
      ['怎么在第二个项目里复用？', '导出应用模板，在测试实例中还原。单独配置凭据，再核对权限与数据范围。'],
    ],
    ctaTitle: '挑一个模板动手试试',
    ctaBody: '按检查清单在自己的环境中验证一次结果。',
    primaryCta: '浏览模板',
    secondaryCta: '在 GitHub 上 Star',
  },
} as const;
