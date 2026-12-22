import type { Locale } from '../config';

export interface TemplateSolution {
  slug: string;
  category: 'gateway' | 'privacy' | 'memory' | 'im-automation';
  categoryLabel: string;
  type: string;
  icon: string;
  title: string;
  description: string;
  subtitle: string;
  guide: [label: string, href: string];
  source: readonly [label: string, href: string];
  setup: string;
  steps: [title: string, action: string][];
  check: string;
  observations: [label: string, value: string][];
  further: [label: string, href: string][];
  faqs: [question: string, answer: string][];
  starHook: string;
}

const plugins = 'https://github.com/taichuy/1flowbase-official-plugins/tree/main';
const gateway = {
  slug: 'ai-gateway-form-router', category: 'gateway', icon: 'route',
  source: ['gateway-demo', plugins + '/applications-demo/%40taichuy/gateway-demo'],
} as const;
const privacy = {
  slug: 'enterprise-ai-privacy-gateway', category: 'privacy', icon: 'shield',
  source: ['privacy-masking', plugins + '/runtime-extensions/%40taichuy/privacy-masking'],
} as const;
const memory = {
  slug: 'cross-agent-memory-wiki', category: 'memory', icon: 'database',
  source: ['Wiki', plugins + '/applications-demo/%40taichuy/wiki'],
} as const;
const wechat = {
  slug: 'wechat-ai-assistant-event-cli', category: 'im-automation', icon: 'flow',
  source: ['wechat-chat-channels', plugins + '/runtime-extensions/%40taichuy/wechat-chat-channels'],
} as const;

export const templatesHubCopy = {
  zh: {
    metaTitle: 'AI 网关、会话归档与微信助手应用模板 | 1flowbase',
    description: '从模型接入、会话归档、数据脱敏和微信助手中选择一个场景。查看官方模板或插件源码、配置步骤和验证方法。',
    title: '用一个案例搭起第一个应用',
    intro: '每个案例都附上需要的模板或插件、配置方法和一项可以自己验证的结果。',
    categories: ['全部', '模型接入', '会话归档', '隐私脱敏', '微信助手'],
    cta: '先收藏，等项目用上再部署',
    ctaBody: '在主仓库的 README 里可以找到安装包、模板和接入步骤。',
  },
  en: {
    metaTitle: 'AI Gateway, Agent History and WeChat Templates | 1flowbase',
    description: 'Explore four self-hosted examples for model routing, agent history, privacy masking and WeChat. Each includes a source link, setup steps and checks.',
    title: 'Build your first application.',
    intro: 'Pick a task, inspect the template or plugin, then verify the result on your instance.',
    categories: ['All', 'Model routing', 'Session history', 'Privacy', 'WeChat'],
    cta: 'Save the project for later.',
    ctaBody: 'The repository README links to the packages, templates and connection guides.',
  },
};

export const templateSolutions: Record<Locale, TemplateSolution[]> = {
  zh: [
    {
      ...gateway,
      categoryLabel: '模型接入', type: '应用模板',
      title: '用自托管 AI 网关接入 Claude Code 和 Codex',
      description: '用表单发布模型，分别配置 Claude Code 的 Messages 和 Codex 的 Responses 地址，核对模型列表、应用密钥和第一条会话记录。',
      subtitle: '一个网关可以服务两个客户端。填表发布模型后，Claude Code 使用网关根地址，Codex 使用带 /v1 的地址。切换示例查看具体配置。',
      guide: ['先安装 1flowbase', '/docs/docker-aliyun-deploy/'],
      setup: '从一条可查的请求开始',
      steps: [
        ['准备一个兼容的模型', '注册供应商实例，填入该供应商的地址、密钥和模型。先用一条不含业务数据的请求验证连通性。需要两种客户端时，核对发布的路由是否支持对应协议。'],
        ['发布对外的模型 ID', '进入模型路由页面，通过表单选择上游实例和模型，配置客户端可见的名称，启用应用并发布。例如你可以把模型命名为 team-coding。普通直连无需自己搭工作流。'],
        ['配置应用密钥', '在该网关应用的 API 页面生成调用密钥，把它保存在客户端环境变量 FLOWBASE_API_KEY 中。供应商密钥留在服务端。示例中的 7800 是本机原生包端口，Docker 默认使用 3100。'],
        ['先列出模型，再发送问题', '运行示例中的 cURL，确认返回的 data 数组包含发布的 ID。在客户端示例中替换 <published-model-id>，发起一轮“请回复 EXP-042”。记录时间和模型 ID，在目标应用的日志页核对对话。'],
      ],
      check: '请求没到预期模型时，查这三处',
      observations: [
        ['模型列表为空', '核对应用是否启用、模型是否已发布，以及密钥对应的应用。'],
        ['出现 404', 'Claude Code 会拼接 /v1/messages，Codex 需要 /v1 作为基础路径。检查是否多写或少写了一层 /v1。'],
        ['看不到对话', '确认当前客户端确实使用该网关，按应用和时间查找真正的对话请求。列模型和计数请求无法代替对话测试。'],
      ],
      further: [
        ['按任务选择模型', '/docs/smart-routing/'],
        ['把并行工作流发布成模型', '/docs/fusion-workflow/'],
        ['团队上线前的验证清单', '/docs/gateway-evaluation/'],
      ],
      faqs: [
        ['网关必须先编排工作流吗？', '普通直连可以用表单。需要分支决策、多模型汇总或自定义处理时，再把工作流作为模型接口发布。'],
        ['可以只保存以前的会话吗？', '可以。在运行客户端的电脑上单独安装采集器。网关只处理接入它的请求，不会自动读取已有的本地会话。'],
        ['模板会附带模型或密钥吗？', '不会。gateway-demo 提供页面、应用及数据模型定义，实际的供应商账号、密钥和权限需自行配置。'],
      ],
      starHook: '收藏主仓库，下一次给新电脑配置客户端时，能从 README 找到这两套地址和安装步骤。',
    },
    {
      ...memory,
      categoryLabel: '会话归档', type: '应用模板',
      title: '从 Claude Code 切到 Codex，怎样交接手头的项目？',
      description: 'Claude Code 额度用完了？下载 HANDOFF.md，在同一个本地文件夹把任务交给 Codex。用两条测试核对进度，再按需把有来源的决定存进团队 Wiki。',
      subtitle: '先让 Claude Code 停止写文件，在同一目录留下 HANDOFF.md，再让 Codex 对照当前代码复述下一步。没有 GitHub 也能做。用下面的模拟工单试试，看看它会怎样处理恰好 50,000 行的导出。',
      guide: ['先查找并导入本地会话', '/docs/agent-logs-local/'],
      setup: '团队下次还要查依据时，再把决定存进 Wiki',
      steps: [
        ['保留两条原始会话', '在 1flowbase 的 Agent Logs 应用中为两款客户端配置采集器，只导入允许归档的本地记录到 PostgreSQL。用 EXP-042 找到提议和复测这两段对话，记下应用、客户端和记录编号。采集历史可独立于模型网关运行。'],
        ['核对临界值', 'Claude Code 提出“超过 50,000 行改为异步”。Codex 的示例回复给出两条边界结果。正式采用前，负责人需要核实真实测试或复现记录，保留证据链接。'],
        ['按需安装 Wiki', '在扩展中心的应用模板中选择 Wiki。模板提供目录、Markdown 编辑、标签和搜索，使用 wiki_nodes 与 wiki_tags 数据模型。首次安装时不带你的会话和文章。'],
        ['发布经过确认的结论', '在项目目录创建 EXP-042 文章，写入结论、负责人、复核状态和两条来源。将阅读权限授予需要的成员。若要按状态筛选，另建项目决策表并关联文章。'],
      ],
      check: '一条可以回查的 Wiki 记录',
      observations: [
        ['结论', '50,000 行及以下直接下载，超过阈值后返回后台任务编号。'],
        ['依据', '会话 A 给出建议，会话 B 记录边界验证。换成你自己的记录链接或 ID。'],
        ['权限', '给测试成员开放这条结论的读取权限。用该账号查 EXP-042，再换未授权账号复查，后者不应读到正文。若通过 MCP 查询，只开放所需的只读工具，另测原始会话是否仍受限。'],
      ],
      further: [
        ['下载模拟工单 JSON', 'https://raw.githubusercontent.com/taichuy/1flowbase_docs/main/assets/examples/export-decision.json'],
        ['把决定整理成项目台账', '/blog/from-agent-conversations-to-project-tracker/'],
        ['让另一个客户端按权限查询记录', '/docs/quickstart-mcp/'],
        ['查看会话与轨迹表结构', '/docs/log-structure/'],
      ],
      faqs: [
        ['能让 Codex 直接接着 Claude Code 的对话吗？', '打开同一目录只能共享磁盘上的文件。这套做法需要主动指定交接笔记。把长期规则放在项目文档里，让 CLAUDE.md 和 AGENTS.md 都指向它。一次性进度只保留当前任务，交接后更新或移走。'],
        ['安装 Wiki 后会自动提炼会话吗？', '模板提供知识库界面和数据结构。上述步骤由人审核后发布。自动提炼、定时更新和审批需要另行配置工作流及权限。'],
        ['可以恢复已经被清理的原始会话吗？', '无法通过采集器找回已删除的文件。请先检查源目录和备份，再导入仍然存在的会话。'],
        ['模拟工单能直接当作模板导入吗？', 'JSON 用来对照字段和边界条件。安装应用请使用扩展中心里的 Wiki 模板，或按官方说明制作模板包。'],
      ],
      starHook: '收藏主仓库，方便团队下次从 README 找到会话采集、Wiki 模板和权限配置。',
    },
    {
      ...privacy,
      categoryLabel: '隐私脱敏', type: '运行时插件',
      title: '让外部模型看不到匹配的项目代号',
      description: '用模拟工单验证 1flowbase 隐私脱敏插件，分别检查模型请求、SSE 回复、本地运行记录和审计片段，再选择合适的还原模式。',
      subtitle: '用一条模拟请求判断规则是否合适。运行前先确认内容在哪里被替换，再决定是否要让客户端看到原文。',
      guide: ['查看脱敏规则与测试步骤', '/docs/privacy-masking/'],
      setup: '先在测试环境里验证一条规则',
      steps: [
        ['先确定边界', '分别列出要拦截的字段、需要读取原文的人和允许保存原文的位置。本地上传、应用历史、脱敏审计和模型上游各自检查。'],
        ['启用插件并配置规则', '启用官方隐私脱敏插件，打开 /settings/privacy-masking。创建自定义规则 EXP-[0-9]{3}，占位符类型为 PROJECT。预览 EXP-042 和 EXP-AB，检查是否只有第一个被替换。'],
        ['绑定实际调用的主体', '为测试工作流或模型实例选择规则并启用策略。仅安装插件或创建规则不会让未绑定的请求自动受保护。'],
        ['各发送一次对照请求', '在受控的上游检查实际请求，让测试服务原样返回占位符。分别启用和关闭双向还原，比较客户端输出和本次运行的保存内容。'],
      ],
      check: '这四个位置要分开检查',
      observations: [
        ['上游请求', '命中的项目编号应为占位符。八位标识是示意值，各工作空间可能不同。'],
        ['客户端回复', '允许还原且占位符完整返回时，客户端可看到原文。严格模式下保留占位符。'],
        ['本地运行', '普通模式可能保留原始输入。严格模式会在上游调用前改写关联运行中受保护的字段。'],
        ['审计片段', '审计信息包含命中规则、统计与脱敏片段。相邻未匹配的文本仍需要访问控制。'],
      ],
      further: [
        ['查看网关表单配置', '/templates/ai-gateway-form-router/'],
        ['检查独立采集器的上传范围', '/docs/agent-logs-local/'],
        ['查阅运行记录的表结构', '/docs/log-structure/'],
      ],
      faqs: [
        ['规则能覆盖所有机密吗？', '不能。保护范围取决于绑定的主体、匹配规则和支持的字段。请用正反例监测误报与漏报。'],
        ['模型把占位符拆成两段怎么办？', '网关能跨 SSE 片段拼合候选占位符。模型若改写或省略了标识，无法保证恢复。'],
        ['关闭输出还原会清理已有记录吗？', '不会自动清理旧日志和备份。还要单独检查接入客户端、采集器与其他存储系统。'],
      ],
      starHook: '收藏主仓库，以后更换模型或修改策略时，可以再次核对脱敏规则、还原和存储边界。',
    },
    {
      ...wechat,
      categoryLabel: '微信助手', type: '运行时插件',
      title: '让微信私聊接入自己的 AI 工作流',
      description: '用 1flowbase 微信聊天渠道插件绑定私聊，选择 Agent Flow 和文件表，核对收件、工作流与发送回执。了解事件中心和命令行输出的边界。',
      subtitle: '先用绑定的微信账号发送一条测试消息，让工作流返回一行文字。再按权限接入项目查询，尝试在手机上查看已确认的决定。',
      guide: ['了解事件和插件如何工作', '/docs/event-lifecycle/'],
      setup: '从一次私聊往返开始',
      steps: [
        ['准备最小工作流', '先用固定的测试内容验证 Agent Flow，确保有最终文本回复。若要查询 EXP-042，再加入只能读取指定项目记录的工具。'],
        ['配置微信私聊渠道', '确认宿主支持收件与下载契约。为工作区启用 wechat-chat-channels 插件并授权收发能力。新建私聊频道，选择该工作流及接收附件的文件表。'],
        ['扫码并启用', '发起二维码授权。用自己的微信扫码并确认，待授权完成后启用频道。收件和回复限定于本次扫码绑定的用户。'],
        ['逐步检查一次回复', '发一条无敏感信息的文字，先检查收件记录，再核对关联工作流的最终回复和实际发送回执。启用业务查询后，分别验证有权和无权读取的样例。'],
      ],
      check: '收到消息后，看哪一步没有完成',
      observations: [
        ['没有收件记录', '检查授权状态、频道启用状态和发送者是否为扫码绑定的账号。'],
        ['有收件，没回复', '核对所选工作流是否生成最终文本。再看发送记录和供应商回执，工作流成功不代表消息已送达。'],
        ['还需要命令行输出', '在事件中心独立配置固定任务的输出或通知。限制任务权限，避免把用户消息直接拼成系统命令。'],
      ],
      further: [
        ['查看系统事件目录', '/docs/event-catalog/'],
        ['检查工具权限和返回字段', '/docs/mcp-tool-checks/'],
        ['准备团队知识库', '/templates/cross-agent-memory-wiki/'],
      ],
      faqs: [
        ['可以直接开放给所有微信好友吗？', '这里演示的是扫码绑定用户与工作流之间的私聊。群聊、客服接待和多人会话要独立评估。'],
        ['微信发送日志保存什么？', '发送日志可能保留消息正文。限制日志、文件表和工作流的访问范围，使用模拟内容完成测试后再接入业务。'],
        ['飞书、Telegram、Discord 和钉钉可以用了吗？', '这四个渠道仍在规划中。当前示例使用微信。'],
      ],
      starHook: '在 GitHub 收藏主仓库，方便回查部署方式和官方插件入口。',
    },
  ],
  en: [
    {
      ...gateway,
      categoryLabel: 'Model routing', type: 'Application template',
      title: 'Self-Hosted AI Gateway for Claude Code and Codex',
      description: 'Publish a model from a form, configure Claude Code Messages and Codex Responses, and verify model IDs, credentials and the first conversation.',
      subtitle: 'Serve two clients from one gateway. Claude Code uses the gateway root and Codex uses the /v1 base URL. Switch between the examples to check your configuration.',
      guide: ['Install 1flowbase', '/docs/docker-aliyun-deploy/'],
      setup: 'Make one request you can trace',
      steps: [
        ['Prepare a compatible model', 'Create a provider instance with its endpoint, upstream credentials and model. Use a harmless request to verify connectivity. If you want both clients, check the protocols supported by the route you plan to publish.'],
        ['Publish a model ID', 'On the model routing page, select the upstream instance and model in the form. Choose a client-facing ID such as team-coding, enable the application and publish it. Direct routing works without building a custom workflow.'],
        ['Set an application key', 'Create a key in the gateway application’s API panel. Store it in FLOWBASE_API_KEY on your client machine. Keep the provider credential on the server. The examples use native port 7800. Docker defaults to 3100.'],
        ['List models, then send a prompt', 'Run the cURL example. Find your published ID in the data array and substitute it for <published-model-id> in the client example. Ask the client to reply with EXP-042. Find the resulting turn in the application logs by time and model.'],
      ],
      check: 'Three checks for a failed request',
      observations: [
        ['No models listed', 'Check that the application is enabled, the model is published and the key belongs to the intended gateway application.'],
        ['HTTP 404', 'Claude Code appends /v1/messages. Codex needs /v1 in its base URL. Look for a missing or repeated /v1.'],
        ['No conversation', 'Check which provider the client actually used, then filter by application and time. Listing models or counting tokens alone cannot verify a conversation.'],
      ],
      further: [
        ['Route by task', '/docs/smart-routing/'],
        ['Publish a parallel workflow as a model', '/docs/fusion-workflow/'],
        ['Check readiness for a team rollout', '/docs/gateway-evaluation/'],
      ],
      faqs: [
        ['Do I need to build a workflow first?', 'For a direct route, start with the form. A workflow is useful when you need a branch decision, synthesis across several models or custom processing.'],
        ['Can I save older conversations?', 'Yes. Install the collectors on the client machine. The gateway handles new requests routed to it and has no automatic access to old local transcripts.'],
        ['Does the template include credentials?', 'No. The gateway-demo template includes page, application and model definitions. You supply accounts, provider credentials and access controls.'],
      ],
      starHook: 'Star the repository to find the client configurations and packages the next time you set up a workstation.',
    },
    {
      ...memory,
      categoryLabel: 'Session history', type: 'Application template',
      title: 'Claude Code to Codex Handoff in the Same Folder',
      description: 'Hit a Claude Code usage limit? Download HANDOFF.md, switch to Codex without GitHub, run two checks, and save the verified decision in a team wiki if needed.',
      subtitle: 'Stop Claude Code from editing, save HANDOFF.md in the project folder, then ask Codex to check the files and explain the next step. You can do this without GitHub. Try the sample ticket and see what should happen at exactly 50,000 rows.',
      guide: ['Find and import local sessions', '/docs/agent-logs-local/'],
      setup: 'Keep the decision in a wiki when your team needs the evidence',
      steps: [
        ['Keep the two sources', 'Configure both collectors in the 1flowbase Agent Logs application. Import only approved local sessions into PostgreSQL. Find the proposal and the retest by searching for EXP-042. Record the application, client and record ID for each. Collection works independently of gateway routing.'],
        ['Verify the boundary', 'Claude Code proposes queuing exports above 50,000 rows. The Codex sample reports two test outcomes. Before accepting a real decision, have the owner verify the test evidence and retain the relevant links.'],
        ['Install the Wiki template', 'Select Wiki under application templates in Extension Center. It includes a directory, Markdown editor, tags and search backed by wiki_nodes and wiki_tags. It ships without your articles or conversations. The original template UI is in Chinese.'],
        ['Publish the reviewed decision', 'Create an EXP-042 page under the project, including the decision, reviewer, status and both sources. Grant read access to the appropriate members. For filtering by status, create a separate decision table and link the page.'],
      ],
      check: 'A decision you can verify later',
      observations: [
        ['Rule', 'Download immediately through 50,000 rows. For larger exports return a background job ID.'],
        ['Evidence', 'Session A proposes the change. Session B reports the boundary checks. Replace both labels with your own record links or IDs.'],
        ['Access', 'Grant a test member read access to the decision and look up EXP-042. Repeat with an unauthorized account and verify it cannot read the article. For MCP access, expose only the required read tool and check that the raw sessions remain restricted.'],
      ],
      further: [
        ['Get the sample ticket JSON', 'https://raw.githubusercontent.com/taichuy/1flowbase_docs/main/assets/examples/export-decision.json'],
        ['Build a project tracker', '/blog/from-agent-conversations-to-project-tracker/'],
        ['Query a record from another MCP client', '/docs/quickstart-mcp/'],
        ['See how session traces are stored', '/docs/log-structure/'],
      ],
      faqs: [
        ['Will Codex inherit the Claude Code chat?', 'Opening the same folder shares files on disk. Explicitly ask Codex to read the note. Keep lasting rules in one project document and point both CLAUDE.md and AGENTS.md to it. Update or retire the short task note after each handoff.'],
        ['Does Wiki automatically extract knowledge?', 'The template supplies the knowledge base interface and data models. A person reviews and publishes the decision in this example. Automatic extraction, scheduling and approvals require additional workflows and permissions.'],
        ['Can I recover transcripts that were already deleted?', 'A collector cannot restore deleted files. Check your source directories and backups before importing the sessions that still exist.'],
        ['Can I install the sample JSON as a template?', 'The JSON illustrates fields and boundary checks. Install Wiki through Extension Center or build a template archive using the official instructions.'],
      ],
      starHook: 'Star the repository to find the collector guide, Wiki template and access checks when your team starts its archive.',
    },
    {
      ...privacy,
      categoryLabel: 'Privacy', type: 'Runtime plugin',
      title: 'Mask Project IDs Before Sending Prompts to an AI Provider',
      description: 'Test a privacy rule with a synthetic ID. Compare the upstream prompt, streaming response, local run data and audit snippet before choosing a restore mode.',
      subtitle: 'Use one synthetic request to check what the provider sees. Switch modes to decide whether a client should receive the original project ID.',
      guide: ['Test the masking rule', '/docs/privacy-masking/'],
      setup: 'Start with one rule in a test environment',
      steps: [
        ['Define the boundary', 'List the sensitive fields, who should see them and which stores may retain originals. Check local uploads, run history, masking audit records and the upstream request individually.'],
        ['Enable the plugin', 'Open /settings/privacy-masking and add the custom regex EXP-[0-9]{3} with placeholder kind PROJECT. Preview EXP-042 and EXP-AB. Only the first sample should match.'],
        ['Bind the rule', 'Enable the policy for the test workflow or model provider instance. Installing the plugin or creating an unbound rule does not apply protection to other requests.'],
        ['Send two controlled requests', 'Inspect the request at an upstream you control and have it echo the placeholder. Test with output restoration on and off, comparing the client response and the stored record.'],
      ],
      check: 'Compare four different surfaces',
      observations: [
        ['Provider', 'The matched ID should become a placeholder. The eight-character suffix is illustrative and depends on your workspace.'],
        ['Client', 'With restoration enabled, the echoed token becomes the original ID. Strict mode keeps the placeholder.'],
        ['Local run', 'Ordinary persistence may retain the original input. Strict mode rewrites protected fields on an associated run before sending the request.'],
        ['Audit', 'The audit includes matches, counts and masked snippets. Nearby unmatched text can still require access controls.'],
      ],
      further: [
        ['Configure a gateway model', '/templates/ai-gateway-form-router/'],
        ['Check the scope of independent collectors', '/docs/agent-logs-local/'],
        ['Read the run log schema', '/docs/log-structure/'],
      ],
      faqs: [
        ['Will the rule catch every secret?', 'No. Protection depends on bindings, supported fields and actual rule matches. Use positive and negative examples to test coverage.'],
        ['What if a placeholder spans two chunks?', 'The gateway can assemble placeholder fragments across SSE chunks. A token changed or omitted by the model may be impossible to restore.'],
        ['Does strict mode clean older data?', 'It does not retroactively clean old logs or backups. Review connected clients, collectors and other stores separately.'],
      ],
      starHook: 'Save the repository so you can repeat the masking and retention checks when models or policies change.',
    },
    {
      ...wechat,
      categoryLabel: 'WeChat', type: 'Runtime plugin',
      title: 'Connect a WeChat Private Chat to an AI Workflow',
      description: 'Bind a private WeChat channel, choose an Agent Flow and a file table, and check message receipt, workflow output and delivery status.',
      subtitle: 'Start with one message from the bound account and a one-line workflow response. Then add a permission-scoped lookup to check a project decision on your phone.',
      guide: ['Explore events and plugins', '/docs/event-lifecycle/'],
      setup: 'Verify a private round trip',
      steps: [
        ['Prepare a minimal workflow', 'Start with a test Agent Flow that returns a final text response. To look up EXP-042, add a tool that can read only the intended project records.'],
        ['Configure a private channel', 'Use a host that supports receiving and downloading messages. Activate wechat-chat-channels for the workspace and grant send and receive permissions. Create a private channel, select the flow and choose a file table for attachments.'],
        ['Authorize and enable', 'Start QR authorization. Scan and confirm from your own WeChat account, then enable the channel after authorization completes. The private conversation is limited to the account that scanned the code.'],
        ['Trace a response', 'Send a harmless text. Check the inbox, the final workflow response and the actual send receipt. Once project tools are connected, test allowed and denied cases separately.'],
      ],
      check: 'Find where a reply stopped',
      observations: [
        ['No incoming message', 'Check authorization, the channel status and the identity of the bound sender.'],
        ['Received but no reply', 'Check whether the selected flow produced final text. Inspect the outgoing log and provider receipt to verify delivery separately.'],
        ['Command output', 'Configure output from fixed, permission-scoped jobs separately in the event center. Keep incoming messages out of executable commands.'],
      ],
      further: [
        ['Browse the event catalog', '/docs/event-catalog/'],
        ['Review tool permissions and response fields', '/docs/mcp-tool-checks/'],
        ['Prepare the team wiki', '/templates/cross-agent-memory-wiki/'],
      ],
      faqs: [
        ['Does this reach every contact?', 'This example connects the QR-authorized account to a private workflow. Group chat and multi-user support would need a separate design.'],
        ['What does the send log store?', 'Send logs can retain message bodies. Restrict access to logs, file tables and workflow records and test with synthetic content first.'],
        ['Are Feishu, Telegram, Discord and DingTalk available?', 'Those channels are planned. This example uses WeChat.'],
      ],
      starHook: 'Star the repository to find installation instructions and the official plugins when you revisit this channel.',
    },
  ],
};
