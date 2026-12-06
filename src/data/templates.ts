import type { Locale } from '../config';

export interface TemplateSolution {
  slug: string;
  category: 'gateway' | 'privacy' | 'memory' | 'im-automation';
  categoryLabel: string;
  badge: string;
  title: string;
  metaTitle: string;
  description: string;
  subtitle: string;
  modules: string[];
  deployTime: string;
  targetAudience: string;
  kpis: [value: string, label: string][];
  pains: [title: string, detail: string][];
  flowSteps: [step: string, actor: string, action: string, tag: string][];
  solutionIntro: string;
  solutionPillars: [title: string, body: string][];
  schemaTitle: string;
  schemaHeaders: [string, string, string];
  schemaRows: [string, string, string][];
  beforeAfterTitle: string;
  beforeAfterRows: [dimension: string, before: string, after: string][];
  setupSteps: [title: string, detail: string, code?: string][];
  starHook: string;
  faqs: [question: string, answer: string][];
}

export const templatesHubCopy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: [id: string, label: string][];
    ctaTitle: string;
    ctaBody: string;
  }
> = {
  zh: {
    metaTitle: 'AI 应用模板与企业落地解决方案库 | 1flowbase',
    description:
      '按真实痛点即拿即用：开箱表单 AI 网关、Rust 流式可逆隐私脱敏、6 大 Agent 日志与关系型组织记忆库、微信直连与事件命令行自动化——每套模板均附完整数据表、工作流与一键还原步骤。',
    eyebrow: '一模板一解决方案 · 支持一键导出与还原',
    title: '1flowbase 场景模板与解决方案库',
    subtitle:
      '不需要从零拼装网关、脱敏脚本或管理后台。挑选贴近你当下痛点的场景，直接复用 1flowbase 完整解决方案并在 `/settings/backups` 一键导入还原。',
    categories: [
      ['all', '全部解决方案'],
      ['gateway', 'AI 聚合分发网关'],
      ['privacy', '隐私脱敏合规'],
      ['memory', '跨 Agent 记忆与知识库'],
      ['im-automation', '微信通讯与事件自动化'],
    ],
    ctaTitle: '还没找到你想要的业务模板？收藏仓库持续获取新模板',
    ctaBody: '我们正在持续推出覆盖研发、客服、运营与内网交付的可导出模板与官方插件。点一个 Star，第一时间跟进新模板发布。',
  },
  en: {
    metaTitle: 'Self-Hosted AI Templates & Solutions Library | 1flowbase',
    description:
      'Production-ready self-hosted solutions for 1flowbase: form-based multi-model AI gateway, Rust streaming PII privacy masking, 6-agent PostgreSQL memory wiki, and IM-triggered event CLI automation.',
    eyebrow: 'TURNKEY TEMPLATES · 1-CLICK EXPORT & RESTORE',
    title: '1flowbase Solution Templates Library',
    subtitle:
      'Start with the exact bottleneck you face today. Every template bundles real PostgreSQL schemas, gateway/privacy configurations, and reproducible self-hosted deployment steps.',
    categories: [
      ['all', 'All Solutions'],
      ['gateway', 'AI Gateway Routing'],
      ['privacy', 'Privacy Masking'],
      ['memory', 'Cross-Agent Memory'],
      ['im-automation', 'IM & Event CLI'],
    ],
    ctaTitle: 'Want more portable AI app templates? Star 1flowbase on GitHub',
    ctaBody: 'We ship new exportable templates and official plugins continuously. Star the repo to follow releases and request your use case.',
  },
};

export const templateSolutions: Record<Locale, TemplateSolution[]> = {
  zh: [
    {
      slug: 'ai-gateway-form-router',
      category: 'gateway',
      categoryLabel: 'AI 聚合分发网关',
      badge: '内置模板 · 零工作流门槛',
      title: '开箱即用 AI 聚合路由网关模板（全量留存日志 + 工作流进阶）',
      metaTitle: '开箱即用 AI 聚合路由网关模板与方案 | 1flowbase',
      description:
        '不想折腾复杂工作流？使用 1flowbase 内置表单网关模板，像 New API / Magpie 一样几分钟配好 OpenAI 与 Anthropic 三协议分发、429 重试轮询并全量留存聊天日志。',
      subtitle:
        '兼顾“普通用户填表即用”的极简体验与“进阶用户把工作流发布为 Agent 接口”的无限扩展力，所有经过网关的对话自动写入 PostgreSQL 成为长期资产。',
      modules: ['AI Gateway', '内置网关表单模板', '三协议互转', '429 重试轮询', 'PostgreSQL 三级日志'],
      deployTime: '3 分钟填表上线',
      targetAudience: '多模型开发者 · 研发团队 · AI 应用后端团队',
      kpis: [
        ['3 大协议', 'OpenAI Chat / Responses 与 Anthropic Messages 无缝互转'],
        ['0 门槛', '内置表单模板直接加模型，无需先学工作流画布'],
        ['100% 留存', '全量聊天记录、工具调用与 Token 账单自动落库'],
      ],
      pains: [
        ['客户端协议各异，切模型反复改配置', 'Claude Code 走 Anthropic 协议，Codex 走 Responses 协议，内部脚本走 Chat Completions，换一次模型要改遍所有环境变量。'],
        ['单账号触发 429 限流导致长任务中断', '写代码或跑批处理到一半遇到上游限流直接报错重来，缺乏多实例自动顺延重试与聚合监控。'],
        ['传统转发网关“过手即忘”，工作流又太重', '普通代理不存完整对话或难查原因；而纯工作流平台要求每次加模型都画流程图，对常规路由太繁琐。'],
      ],
      flowSteps: [
        ['01', 'Claude Code / Codex / 业务 SDK', '仅配置 1 个 1flowbase 统一端点与 Key', '三协议兼容'],
        ['02', '内置网关表单模板', '按模型 ID 分发 + 主实例聚合池 429 自动顺延重试', '零画布门槛'],
        ['03', '进阶：工作流即 Agent API', '按需叠加多模型评审、视觉看图或隐私脱敏发布为虚拟模型', '按需升级'],
        ['04', 'PostgreSQL 三级日志与统计看板', '自动记录完整对话、耗时甘特图与 Token 费用账本', '数据资产'],
      ],
      solutionIntro:
        '1flowbase 通过“双层抽象”解决简单分发与灵活编排的矛盾：默认直接启用官方 `gateway-demo` 表单式网关模板，添加供应商与模型即可用；当某个场景需要多模型协同（例如给 DeepSeek/GLM 加看图能力、或做多模型交叉审校）时，再将编排好的工作流发布为一个标准模型名对外提供服务。',
      solutionPillars: [
        [
          '内置表单模板：像 New API / Magpie 一样零门槛配路由',
          '在控制台「模型供应商」中接入 DeepSeek、Anthropic、OpenAI、Gemini、百炼或内网 Ollama，开启「新实例自动注入主实例」，选择「重试轮询」策略即可自动处理 429 限流，完全无需手绘复杂节点。',
        ],
        [
          '全量聊天记录入库，网关不再是数据终点',
          '每一次请求与工具调用都按三级结构（会话摘要、消息流、节点载荷）持久化到 PostgreSQL，并配套开箱即用的用量与成本报表区块，随时支持按应用、用户与模型维度复盘。',
        ],
        [
          '工作流发布 = Agent 接口，随时无痛进阶',
          '当你希望为个人或团队打造独有 AI（例如“规划模型 + 廉价执行模型 + 私有检索工具”），只需在工作流中编排后点击发布，上游 Claude Code / OpenClaw / 业务系统完全不用改代码，继续按普通模型名调用即可。',
        ],
      ],
      schemaTitle: '1flowbase 解决方案核心组件与配置清单',
      schemaHeaders: ['组件 / 模板模块', '核心配置项与表结构', '开放能力与工程价值'],
      schemaRows: [
        ['模型供应商主实例聚合视图', 'provider_instances · 分组顺序 · 429 重试轮询策略', '多账号/多渠道统一挂载在同一模型 ID 下，限流自动无感切流'],
        ['gateway-demo 应用模板', '路由分发表单页 + 概览/趋势图/用户消费统计 3 大 TSX 区块', '通过扩展中心或 /settings/backups 一键导入，开箱查看 Token 报表'],
        ['三协议统一发布端点', 'POST /v1/chat/completions · /v1/responses · /v1/messages', '一套入口同时承接 Claude Code、Codex、OpenCode 与全部业务 SDK'],
        ['三级会话持久化表', 'flow_runs · application_run_log_summaries · node_run_details', '完整保存输入、模型推理、工具回调与 Token 账单，支持导出与归档恢复'],
      ],
      beforeAfterTitle: '方案落地前后对比（Before vs. After）',
      beforeAfterRows: [
        ['新增与切换模型', '逐个客户端改 JSON/环境变量，遇到协议不兼容只能换工具', '在 1flowbase 表单添加供应商即可生效，三协议自动互转'],
        ['上游 429 限流处理', '任务中途崩溃，需要人工切 Key 重跑', '聚合主实例按顺序自动重试轮询，单节点异常业务无感'],
        ['历史对话与成本核查', '纯转发代理不留对话明细，月底看不清谁花了多少 Token', '全量对话落库 PostgreSQL，自带费用趋势与单次轨迹甘特图'],
        ['升级为多模型 Agent', '必须另写后端服务或迁到另一套编排框架', '直接把工作流发布成同名虚拟模型，客户端零改动升级'],
      ],
      setupSteps: [
        ['1. 原生单包或 Docker 启动 1flowbase', 'Windows / macOS / Linux 可直接下载单二进制包双击启动；如需自动拉起内置 PostgreSQL 18，执行一行官方脚本：', 'curl -fsSL https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/shell/docker-deploy.sh | sh'],
        ['2. 在「模型供应商」填入上游 Key 并开启重试轮询', '打开控制台添加至少两个上游实例（如官方源 + 备用中转或本地 Ollama），在主实例聚合视图将分发规则设为「重试轮询」。'],
        ['3. 导入 `gateway-demo` 模板并接入客户端', '在扩展中心或 `/settings/backups` 启用网关工作台模板，生成应用 API Key，将客户端 `OPENAI_BASE_URL` 或 `ANTHROPIC_BASE_URL` 指向 1flowbase 端点即可生效。'],
      ],
      starHook: '正在寻找既像 New API/Magpie 一样好上手、又能存全量日志与发布工作流的 Rust 网关？先点个 Star 收藏这套模板！',
      faqs: [
        ['完全不会画工作流，只填表单也能正常使用吗？', '可以。内置表单网关模板就是为常规路由与多模型分发设计的，填完模型 Key 和别名就能直接产出兼容 OpenAI 和 Anthropic 的统一接口。'],
        ['全量保存聊天记录会拖慢响应速度或导致磁盘爆满吗？', '1flowbase 后端由 Rust 异步编写，落库不阻塞 SSE 流式首字输出；高流量团队可在后台按应用配置保留周期，并支持将旧记录导出为可校验的 Archive 归档包。'],
        ['可以和已有的 Sub2API 或 Magpie 配合使用吗？', '可以。你可以把 Sub2API 或任意 OpenAI/Anthropic 兼容地址作为 1flowbase 的上游供应商实例接入，由 1flowbase 统一负责日志留存、隐私脱敏与团队权限治理。'],
      ],
    },
    {
      slug: 'enterprise-ai-privacy-gateway',
      category: 'privacy',
      categoryLabel: '隐私脱敏合规',
      badge: 'Rust 内核 · 双向流式还原',
      title: '企业知识库接入外部大模型：Rust 流式可逆隐私脱敏网关方案',
      metaTitle: '企业大模型隐私脱敏网关与流式还原方案 | 1flowbase',
      description:
        '企业内部知识库不敢开放给外部 AI？1flowbase 提供进程级 Rust 隐私脱敏插件（/settings/privacy-masking）：12 类内置规则 + 自定义敏感词，出网自动打码、SSE 跨分片无感还原、零明文审计。',
      subtitle:
        '让团队放心调用外部最强前沿模型，同时把手机号、邮箱、API 密钥、合同编号与企业专有代号 100% 锁在内网边界之内。',
      modules: ['隐私脱敏插件', 'Rust 进程内内核', '12 类内置规则', 'SSE 跨分片还原', '零明文审计日志'],
      deployTime: '5 分钟启用脱敏策略',
      targetAudience: '企业 IT 与安全团队 · 政企/金融/法务 AI 落地团队 · 私有知识库管理者',
      kpis: [
        ['12 类 + 自定义', '内置 PII/密钥规则族 + 线性时间安全正则敏感词库'],
        ['SSE 跨分片还原', 'LIFO 逆序流式还原，支持工具调用 JSON 增量分片'],
        ['0 明文落盘', '内存态还原保险箱 + 仅记录脱敏片段的合规审计表'],
      ],
      pains: [
        ['企业知识库想接顶尖外部模型，但怕泄密不敢开', '纯本地小模型推理能力不足，而直接连外部 Claude / OpenAI / DeepSeek 又面临客户资料、财务数据与密钥外泄风险。'],
        ['单向打码破坏阅读体验，流式输出经常切碎占位符', '普通正则替换把客户名变成 `***` 后，大模型返回的建议根本对不上号；SSE 流式传输把占位符截在两个数据包之间更会导致还原失败。'],
        ['只脱敏正文却漏掉 MCP / Tool 参数与历史快照', '企业 RAG 检索片段、Function Calling 工具参数和后台执行日志往往携带真实隐私数据，容易成为合规审计死角。'],
      ],
      flowSteps: [
        ['01', '员工 / 知识库 / MCP Agent', '发起含真实客户、密钥或项目代号的业务提问', '内网原始数据'],
        ['02', 'Stage 1 → Stage 2 路由链脱敏', 'Rust 进程内核按 agent_flow → model_provider 链式替换为 HMAC 占位符', '出网零敏感明文'],
        ['03', '外部前沿大模型推理', '模型仅看到 {{EMAIL_8f2a9c1b}} 等语义一致占位符，正常推理', '能力不打折'],
        ['04', 'ProviderStreamEventRestorer', 'SSE 流式返回时按 LIFO 跨分片无感还原，审计表仅写脱敏摘要', '无感体验 + 合规'],
      ],
      solutionIntro:
        '不同于需要额外维护一堆 Python 微服务（如 Presidio 独立容器）的传统方案，1flowbase 将高频热路径脱敏内核直接编译进 Rust 宿主进程，并通过 `@taichuy/privacy-masking` 控制面插件提供可视化规则配置、在线试一试与审计检索界面（`/settings/privacy-masking`）。',
      solutionPillars: [
        [
          '全边界覆盖：正文、系统提示词与 MCP / Tool 参数一网打尽',
          '脱敏范围同时覆盖消息文本、System Prompt、工具与 MCP 描述/参数 Schema 及原始协议请求体，并自动重算报文摘要；同时精准保留路由 ID、模型名与工具名，避免破坏协议调用。',
        ],
        [
          '工作空间级 HMAC 确定性占位符 + 跨分片 LIFO 流式还原',
          '同一敏感值在会话内映射为一致的 `{{KIND_<8位标签>}}`，大模型能准确指代实体关系；流式输出时通过状态机追踪文本、推理与工具参数 JSON 增量通道，即使占位符被拆成多片也能精准还原。',
        ],
        [
          '严格模式（Fail-Closed）与零明文持久化审计',
          '策略加载、摘要计算或严格改写任一步失败即阻断上游调用（绝不降级裸奔）。支持按主体关闭输出还原并原子改写 PostgreSQL 运行快照，`privacy_masking_logs` 仅存脱敏后上下文片段与命中计数。',
        ],
      ],
      schemaTitle: '1flowbase 隐私脱敏控制面与运行时规格',
      schemaHeaders: ['模块 / 配置项', '核心机制与约束', '安全与合规收益'],
      schemaRows: [
        ['内置 12 类规则 + 自定义正则', 'Rust regex DFA 有界线性时间编译，拒绝空匹配与 ReDoS 攻击', '兼顾邮箱/手机/密钥通用识别与企业项目代号、合同号等专有词库'],
        ['双主体链式绑定', 'Stage 1: agent_flow → Stage 2: model_provider_instance', '按工作流和按外部模型渠道分层加盾，避免重复嵌套误伤'],
        ['内存态还原保险箱', '2,048 条目 / 30 分钟 TTL 纯内存映射，绝不写入磁盘数据库', '保障多轮续聊体验的同时，彻底消除明文映射表泄露风险'],
        ['privacy_masking_logs 审计表', '记录命中规则、占位符类型、原长度与脱敏片段（零原始明文）', '支持按 Flow Run ID 与主体游标分页审计，轻松通过安全验收'],
      ],
      beforeAfterTitle: '传统外接方案 vs 1flowbase 内置脱敏方案',
      beforeAfterRows: [
        ['部署与运维复杂度', '需单独部署网关 + Presidio Python 容器 + Redis，链路长且易挂', '单二进制 Rust 进程内执行，扩展中心一键启用插件即可配置'],
        ['回答可读性与流式体验', '单向替换为 *** 导致回复不可读，或全量缓冲造成严重首字卡顿', '确定性占位符 + SSE 跨分片 LIFO 实时还原，打字机体验无感'],
        ['RAG / MCP 工具泄漏防护', '只扫用户输入字符串，漏掉工具回调和知识库检索上下文', '全量扫描语义内容、工具参数 Schema 与原生协议报文'],
        ['安全失效处理', '旁路脱敏超时后放行原文出网，埋下重大数据事故隐患', '严格 Fail-Closed：策略异常直接阻断请求，绝不裸奔外发'],
      ],
      setupSteps: [
        ['1. 安装并授权 `@taichuy/privacy-masking` 官方插件', '进入 1flowbase「设置 → 扩展中心」，安装并启用隐私脱敏插件，由 Root 授权 `privacy.subjects.read`、`privacy.policy.sync`、`privacy.logs.read`。'],
        ['2. 在 `/settings/privacy-masking` 配置规则并在线试测', '勾选需要的内置 PII/密钥规则，添加企业专属敏感词（如内部项目代号、客户简称），使用页面内置「在线试一试」实时验证占位符替换效果。'],
        ['3. 绑定外部模型实例或 Agent Flow，开启双向还原', '在「脱敏主体」中绑定发往外部厂商的模型实例（默认开启双向还原；高敏场景可关还原走严格模式），随后可在「脱敏日志」实时核验零明文审计记录。'],
      ],
      starHook: '想让企业知识库和研发团队安全接入外部大模型？先点 Star 收藏这套单二进制 Rust 流式可逆脱敏方案！',
      faqs: [
        ['脱敏会影响大模型对代码或复杂文档的理解质量吗？', '由于采用了确定性占位符（同一实体在整轮请求中共享同一 `{{KIND_xxxxxxxx}}` 标识），大模型完全能够理解实体之间的指代、对比与逻辑关系，而无需知道真实敏感值。'],
        ['停用插件或撤销权限后，策略多久失效？', '1flowbase 采用原子生命周期隔离机制（Atomic Lifecycle Fencing），停用插件或撤权瞬间在数据库事务与内存缓存内同步失效，无需重启服务。'],
        ['可以只对外部公有云模型脱敏，对内网私有 Ollama 模型放行吗？', '完全可以。脱敏主体支持精确绑定到具体的 `model_provider_instance` 或 `agent_flow`，从而实现“外网模型强制脱敏、内网模型直通”的分级合规策略。'],
      ],
    },
    {
      slug: 'cross-agent-memory-wiki',
      category: 'memory',
      categoryLabel: '跨 Agent 记忆与知识库',
      badge: '6 端采集 · 关系型结构化上下文',
      title: '6 大 Agent 日志采集与 PostgreSQL 关系型组织记忆库方案',
      metaTitle: '跨 Agent 日志采集与关系型组织记忆库方案 | 1flowbase',
      description:
        'Claude Code 30 天清日志、Codex / Antigravity / OpenCode 对话散落各处？用 1flowbase 无侵入采集 6 大 Agent 日志并存入 PostgreSQL 结构化表，沉淀个人与企业的复利知识库。',
      subtitle:
        '当大模型探索能力越来越强，上下文资产不该堆在零散的 Markdown 文件夹里——按规律存进关系型数据库，才是一套能跨 Agent 复用、带权限治理且持续增值的组织记忆底座。',
      modules: ['6 大 Agent 采集器', 'PostgreSQL 结构化知识库', 'Wiki 模板', '每日研发日报', 'Progressive MCP'],
      deployTime: '5 分钟接通首台开发机',
      targetAudience: '多工具编码极客 · 研发效能负责人 · 构建企业上下文资产的团队',
      kpis: [
        ['6+ Agent 覆盖', 'Claude Code、Codex、Antigravity、WorkBuddy、DSH、OpenCode'],
        ['关系型结构化', 'PostgreSQL 物理表存储上下文，告别散落文件与黑盒向量'],
        ['永久防丢失', '突破 Claude Code 30 天自动清理限制，支持跨机团队汇总'],
      ],
      pains: [
        ['换个终端或超过 30 天，核心踩坑经验全部蒸发', 'Claude Code 默认 30 天清理本地 JSONL 日志，Codex、Antigravity、WorkBuddy、DSH 与 OpenCode 各自存在不同目录，换工具就要重新把背景讲一遍。'],
        ['Markdown 笔记与向量库越积越乱，根本没法多人协同', '把聊天导出成几千个 `.md` 文件后，旧结论不会自动更新、无法按部门/角色做权限隔离，也不能和项目台账做结构化关联。'],
        ['团队每天花大量时间写日报、追进度，却缺乏真实证据', '开发过程全部发生在各自的本地 Agent 里，管理者看不到阻塞点与真实 Token 消耗分布，复盘全靠口头回忆。'],
      ],
      flowSteps: [
        ['01', '6 大本地 Agent 无侵入 Hook', 'Claude Code / Codex / Antigravity / WorkBuddy / DSH / OpenCode 轮次结束自动入队', '零常驻后台'],
        ['02', '增量断点上传至 1flowbase', '共用采集 SDK 稳定事件 ID + ACK 校验，不改本地代理配置', '多机统一归档'],
        ['03', 'PostgreSQL 结构化上下文表', '原始三级轨迹 + 定时工作流提炼写入 wiki_nodes / 决策台账 / 日报表', '规律存放'],
        ['04', '任何 Agent 经渐进式 MCP 探索复用', '新会话按需检索历史架构决策、代码踩坑与团队 Wiki（带接口 RBAC）', '资产复利'],
      ],
      solutionIntro:
        '我们的核心产品判断是：**未来大模型自主探索和搜集上下文的能力会越来越强，系统不需要过度封装黑盒向量检索，关键在于把个人与组织的上下文按规律结构化存放在关系型数据库中。** 1flowbase 通过 6 大原生采集器 + `wiki` 知识库模板 + 定时提炼工作流，把每一轮 AI 对话沉淀为可检索、可关联、受 RBAC 保护的组织记忆。',
      solutionPillars: [
        [
          '原生 Hook 增量采集，不扫全盘历史、不占常驻进程',
          '所有官方采集器（`claude-code-logs-collector`、`codex-logs-collector`、`antigravity-logs-collector`、`workbuddy-logs-collector`、`deepseek-harness-logs-collector`、`opencode-logs-collector`）均由客户端原生回调触发，支持断网本地队列缓存与断点续传。',
        ],
        [
          '为什么坚持用 PostgreSQL 关系型表而不是散落文件？',
          '关系型物理表天然具备三大优势：① **精确结构化探索**（模型通过 SQL / 渐进式 MCP 按时间、项目、标签、仓库精准钻取，减少幻觉）；② **原子可变更**（决策更新直接改状态字段，不再出现多份互相矛盾的旧 Markdown）；③ **人机同源 RBAC**（不同团队与 Agent 只能看到授权范围内的组织上下文）。',
        ],
        [
          '从原始日志直接长出 Wiki 知识库与每日工作日报',
          '一键导入官方 `wiki` 应用模板（含目录树 `wiki_nodes` 与标签 `wiki_tags`），再挂接一条每日定时工作流，自动汇总当日所有 Agent 会话轨迹、提炼架构决策与 Token BOM 账单并写入团队看板。',
        ],
      ],
      schemaTitle: '结构化组织记忆核心表与插件清单',
      schemaHeaders: ['数据表 / 官方插件', '核心字段与采集能力', '赋能场景'],
      schemaRows: [
        ['6 大 Agent Logs 采集器插件', '稳定事件 ID · 增量断点 · 规范化 Input/Cache/Output Token', '统一归档多台开发机上的 6 类编码/办公 Agent 历史会话'],
        ['wiki_nodes / wiki_tags（官方模板）', '树状目录表（ordered_tree）· Markdown 正文 · 标签关系表', '按业务域、项目与专题规律存放团队知识库与复盘沉淀'],
        ['daily_reports（自定义物理表）', 'report_date · summary · evidence_run_ids · commit_refs', '每日 00:10 自动从近 24h 会话轨迹提炼带证据链的工作日报'],
        ['4 元工具渐进式 MCP（/ai_chat_logs）', '先一级统计、再二级检索会话、按需游标分页读三级明细', '任何新开会话的 Agent 都能跨工具唤醒组织记忆且不爆上下文'],
      ],
      beforeAfterTitle: '传统文件/本地记忆 vs 1flowbase 关系型组织上下文',
      beforeAfterRows: [
        ['多工具覆盖与防丢失', '各工具日志分散且定期被清空，切换 Agent 就彻底失忆', '6 大 Agent 统一增量同步进私有 PostgreSQL，长期安全留存'],
        ['存储形态与检索精度', '大量零散 Markdown 或黑盒向量块，难以精确按条件过滤与更新', '关系型物理表结构化存放，兼顾模型自主探索精度与事务一致性'],
        ['团队协作与权限隔离', '纯本地 SQLite/文件无法多人共享，也缺少细粒度权限控制', '多工作空间 + 接口级 RBAC，团队成员与 Agent 在授权边界内共享记忆'],
        ['与业务系统联动', '记忆停留在聊天框或笔记里，和项目/工单彻底脱节', '同一套数据库直接长出 Wiki、研发日报、项目追踪与成本看板'],
      ],
      setupSteps: [
        ['1. 在 1flowbase 扩展中心安装所需 Agent 采集器包', '按需勾选 Claude Code、Codex、Google Antigravity、WorkBuddy、DSH 或 OpenCode 采集器插件，创建专属 Agent Logs 应用密钥。'],
        ['2. 在开发机运行 2 行采集器配置命令', '执行一次配置与 Hook 注册（保留原有全部客户端配置，随时可卸载）：', 'claude-code-logs-collector configure --endpoint https://YOUR_HOST/api/logs/v1/events --key-stdin\nclaude-code-logs-collector install-hooks'],
        ['3. 导入官方 `wiki` 模板并挂载渐进式 MCP', '在 `/settings/backups` 导入 Wiki 模板，并将 1flowbase MCP 接入你常用的编码 Agent，以后任何新会话都能直接探索团队历史决策与知识库。'],
      ],
      starHook: '想把你和团队每天在 Claude Code、Codex、Antigravity 里产生的对话变成长期复利的私有记忆资产？点 Star 收藏！',
      faqs: [
        ['和 claude-mem 或 Mem0 这类项目有什么区别？', 'claude-mem 偏向单机本地快速压缩个人会话，Mem0 偏向提供记忆 SDK；1flowbase 把跨 Agent 采集、PostgreSQL 结构化组织上下文、接口级 RBAC 与自定义业务前台整合在同一个原生 Rust 底座里，直接打通“记忆 → 业务应用”。'],
        ['安装采集器会强制把电脑里所有旧对话都上传吗？', '不会。官方采集器默认只从安装后的增量轮次开始同步，不会未经允许扫描上传全部历史文件；需要补录历史时可手动触发显式 `import`。'],
        ['后续还会支持 Pi 等其他新兴 Agent 工具吗？', '会。1flowbase 已抽象出统一的 `agent-logs-collector` SDK，后续会持续适配 Pi 等更多热门 Agent 工具并同步发布到官方插件库。'],
      ],
    },
    {
      slug: 'wechat-ai-assistant-event-cli',
      category: 'im-automation',
      categoryLabel: '微信通讯与事件自动化',
      badge: '微信已上线 · 事件中心支持命令行',
      title: '微信直连私有知识库与事件中心命令行自动化方案',
      metaTitle: '微信直连私有 AI 与事件中心命令行自动化方案 | 1flowbase',
      description:
        '员工和客户不愿学新后台？1flowbase 现已打通微信通讯通道（飞书/Telegram/Discord/钉钉持续规划中），支持 /指令 直连工作流、结构化知识库与事件中心命令行输出。',
      subtitle:
        '把 AI 分发、组织记忆和业务流程真正放进你每天打开几十次的聊天窗口，并借助事件中心、通知、日历时间与积分账本自动闭环日常事务。',
      modules: ['微信通讯插件（已上线）', '多渠道规划占位', '事件中心命令行输出', '通知/日历/积分', '热发布工作流'],
      deployTime: '5 分钟绑定微信通道',
      targetAudience: '个人效率极客 · 中小企业客服/运营团队 · 需要远程触发工作流的工程师',
      kpis: [
        ['微信已点亮', '官方 wechat-chat-channels 插件开箱直连，飞书/TG/Discord/钉钉路线就绪'],
        ['事件 + CLI', '支持 API 前后钩子与事件中心命令行输出，告别脆弱轮询'],
        ['业务全闭环', '原生联动通知推送、日历时间调度与积分消耗账本'],
      ],
      pains: [
        ['做了漂亮的 AI 后台，但团队和客户根本懒得打开新网页', '真实工作和生活全在微信等熟悉聊天工具里，独立 Web 聊天框的日活极低，难以形成长期使用习惯。'],
        ['出门在外想查知识库、跑巡检命令或看日报只能掏电脑', '缺乏安全的移动端入口把日常聊天指令直接连到内网结构化数据库和受控命令行环境。'],
        ['文件上传、状态变更全靠定时脚本死循环轮询', '手写 cron 轮询既慢又容易崩溃，改一条业务触发规则还要重新打包重启整个后端服务。'],
      ],
      flowSteps: [
        ['01', '微信等熟悉聊天入口', '发送 `/ask`、`/ops`、`/report` 等自定义斜杠指令或自然语言', '微信已点亮'],
        ['02', '事件中心总线（零重启订阅）', '实时捕获 IM 指令事件、API 请求前后事件或日程定时事件', '毫秒级唤醒'],
        ['03', '热工作流 + 命令行输出 / 隐私脱敏', '查询 PostgreSQL 知识库、执行受控 CLI 命令或调用脱敏外部大模型', '可控可审计'],
        ['04', '回传聊天窗口 + 通知/积分入账', '将精简结论与 CLI 输出返回微信，完整记录写入业务表并更新积分与通知', '生活业务闭环'],
      ],
      solutionIntro:
        '通过组合 `@taichuy/wechat-chat-channels` 通讯插件、1flowbase 事件中心（Event Center）命令行输出能力以及内置的通知、日历与积分模块，你可以在不重启任何服务的前提下，把任意后台工作流变成微信里的一条快捷指令，并随着插件生态扩展平滑复用到飞书、Telegram、Discord 与钉钉。',
      solutionPillars: [
        [
          '微信现已可用，一套工作流面向未来全渠道复用',
          '当前直接启用微信通讯插件即可在私聊窗口里切换模型、开启新会话或执行自定义 `/指令`；所有指令统一转化为事件中心标准事件，未来接入飞书、Telegram、Discord、钉钉时无需重写后台工作流。',
        ],
        [
          '事件中心支持命令行输出，真正在底层打通工程与业务流',
          '事件中心既可以监听业务表的增删改（请求前校验 / 响应后触发解析），也支持在事件驱动工作流中执行受控命令行并实时捕获标准输出，非常适合服务器状态巡检、自动化构建回执与远程研发指挥。',
        ],
        [
          '通知、日程时间与积分账本三位一体，贴近真实生活与组织协作',
          '配合官方 `taichuy-calendar` 日历模板、通知中心与积分余额账本，你可以轻松做出“微信提交需求 → 扣减积分 → 自动排期提醒 → 完成后微信/通知回执”的完整闭环应用。',
        ],
      ],
      schemaTitle: '通讯中心与事件自动化核心模块清单',
      schemaHeaders: ['模块 / 插件', '状态与关键能力', '典型触发场景'],
      schemaRows: [
        ['@taichuy/wechat-chat-channels', '已上线 · 支持微信接入、会话管理与自定义斜杠指令订阅', '手机微信随时查私有 Wiki、查研发日报、触发业务工作流'],
        ['飞书 / Telegram / Discord / 钉钉', '生态规划中（统一复用底层通信事件契约）', '面向海内外团队与企业办公群的统一多渠道触达'],
        ['事件中心（Event Center）', 'API 请求前/响应后钩子 + 命令行输出 + 定时任务', '文件上传瞬间解析、删除前合规拦截、远程巡检命令行输出'],
        ['通知 · 日历时间 · 积分账本', '内置通知中心、`taichuy-calendar` 与实时配额预留表', '个人日程提醒、团队服务台工单流转、对外服务积分计量'],
      ],
      beforeAfterTitle: '传统孤立工具 vs 1flowbase 聊天入口 + 事件驱动闭环',
      beforeAfterRows: [
        ['日常触达摩擦', '员工/客户必须记住网址、登录新后台才能用 AI', '直接在微信发送消息或 /指令，零学习成本高频使用'],
        ['运维与异步自动化', '到处散落 cron 轮询脚本，执行结果无记录、改动需重启', '事件中心毫秒触发 + 命令行输出回传 + 全程日志留痕，零停机热改'],
        ['数据与隐私掌控', '使用第三方 SaaS 机器人需把内部资料与密钥交给云平台', 'Rust 单包自托管 + 隐私脱敏护盾，数据与命令权限 100% 归己所有'],
        ['跨项目模板复用', '每次换团队都要重写机器人胶水代码', '连同数据表、工作流与指令规则一键导出模板包，异地秒级还原'],
      ],
      setupSteps: [
        ['1. 在扩展中心启用 `wechat-chat-channels` 通讯插件', '登录 1flowbase 控制台，在扩展中心安装微信通讯插件并完成渠道绑定，注册常用指令（如 `/ask`、`/ops`、`/report`）。'],
        ['2. 在「事件中心」订阅指令事件并绑定工作流', '新建事件订阅规则监听 `communication.command.*` 或业务表写入事件，关联查询知识库或带命令行输出的工作流。'],
        ['3. 在微信发送指令验证全链路闭环', '向已绑定的微信发送 `/ask` 或 `/ops` 测试指令，在微信内即时查看结构化回复与命令行回执，同时可在后台三级轨迹查看完整调用耗时与权限审计。'],
      ],
      starHook: '想直接在微信里安全操作私有知识库、工作流与命令行输出（且未来平滑扩展到飞书/TG/Discord/钉钉）？点 Star 关注我们！',
      faqs: [
        ['飞书、Telegram、Discord 和钉钉什么时候支持？', '目前微信已率先完成打通并上线插件；飞书、Telegram、Discord 与钉钉正在规划排期中，且底层事件总线已做渠道解耦，你今天编排的工作流届时可直接复用。'],
        ['事件中心执行命令行输出会不会带来安全越权风险？', '不会。所有事件触发与命令行执行均受 1flowbase 角色权限与接口级 RBAC 严格约束，并可在事件中心针对高敏操作增加请求前校验钩子与完整执行审计。'],
        ['可以对外给客户做“微信问答 + 积分扣费”服务吗？', '可以。1flowbase 原生内置用户余额预留、按次扣费与退款流水账本，结合微信入口与知识库即可快速搭建受控的私有化自助服务通道。'],
      ],
    },
  ],
  en: [
    {
      slug: 'ai-gateway-form-router',
      category: 'gateway',
      categoryLabel: 'AI Gateway Routing',
      badge: 'Built-In Template · Zero Graph Friction',
      title: 'Turnkey Form-Based Multi-Model AI Gateway (Full Logs + Workflow APIs)',
      metaTitle: 'Turnkey Self-Hosted AI Gateway Template | 1flowbase',
      description:
        'Skip complex graph setup: use 1flowbase built-in form gateway templates to unify OpenAI & Anthropic protocols with 429 retry pools and full PostgreSQL chat logging in 3 minutes.',
      subtitle:
        'Get proxy-simple form configuration out of the box—plus 100% conversation retention in PostgreSQL and optional upgrade into workflow-backed Agent APIs whenever you need them.',
      modules: ['AI Gateway', 'Form Gateway Template', '3-Protocol Translation', '429 Retry Pool', 'PostgreSQL 3-Tier Logs'],
      deployTime: '3-min form setup',
      targetAudience: 'Coding-agent developers · AI engineering teams · Self-hosted platform leads',
      kpis: [
        ['3 Protocols', 'OpenAI Chat, OpenAI Responses & Anthropic Messages behind one URL'],
        ['0 Graph Required', 'Add keys via built-in form templates—use workflows only when needed'],
        ['100% Retained', 'Every conversation, tool call & token cost stored in PostgreSQL'],
      ],
      pains: [
        ['Incompatible protocols across Claude Code, Codex & internal SDKs', 'Every tool expects a different API dialect and key format—switching providers turns into a repo-wide config chore.'],
        ['Rate-limit 429 failures abort long autonomous agent runs', 'A single upstream 429 midway through a 40-turn coding task forces manual restarts when there is no automatic multi-account failover.'],
        ['Proxies drop context while workflow tools feel too heavy for basic routing', 'Standard LLM proxies only forward requests without turning chats into reusable data, while pure workflow builders force graph wiring for simple model routing.'],
      ],
      flowSteps: [
        ['01', 'Claude Code / OpenClaw / Codex / SDKs', 'Point all clients at one 1flowbase virtual endpoint & key', '3 Protocols'],
        ['02', 'Built-In Form Gateway Template', 'Route by model ID with multi-key 429 retry round-robin', 'Zero-Graph Start'],
        ['03', 'Optional: Publish Workflow = Agent API', 'Upgrade any endpoint to multi-model Fusion, vision tools, or privacy masking', 'Seamless Upgrade'],
        ['04', 'PostgreSQL 3-Tier Logs & Token Dashboard', 'Persist full streams, latency Gantt bars & cost attribution', 'Compounding Data'],
      ],
      solutionIntro:
        '1flowbase resolves the tension between simple proxying and expressive orchestration via a two-tier model: start immediately with the built-in `gateway-demo` form template to manage providers and 429 failover in seconds, then optionally promote any route into a visual multi-model workflow published as a drop-in Agent API.',
      solutionPillars: [
        [
          'Built-In Form Templates: Proxy-Simple Day-One Setup',
          'Register OpenAI, Anthropic, DeepSeek, Gemini, OpenRouter, or private Ollama instances in Settings, enable auto-injection into the Main Instance aggregation view, and pick Retry Round-Robin—zero workflow canvas required.',
        ],
        [
          'Every Gateway Conversation Persisted in PostgreSQL',
          'Unlike stateless proxies, 1flowbase stores full session digests, message streams, and node-level payloads in PostgreSQL alongside built-in cost and usage dashboard blocks.',
        ],
        [
          'Publish Any Workflow as a Standard Virtual Model / Agent API',
          'When you need smart planner-to-worker routing, parallel Fusion verification, or multimodal vision tooling for text models, compose the workflow once and expose it behind the exact same OpenAI or Claude model name.',
        ],
      ],
      schemaTitle: 'Core Solution Components & Configuration Specs',
      schemaHeaders: ['Component / Template', 'Configuration & Storage', 'Engineering Outcome'],
      schemaRows: [
        ['Main Instance Aggregation View', 'provider_instances · priority order · 429 retry round-robin', 'Pools multiple keys/accounts behind one model ID with automatic failover'],
        ['gateway-demo Portable Template', 'Form router + Overview, Trend & User Spend React TSX blocks', 'Install from Extension Center or /settings/backups for instant visibility'],
        ['Unified 3-Protocol Ingress', 'POST /v1/chat/completions · /v1/responses · /v1/messages', 'Zero client patches across Claude Code, OpenClaw, Codex & OpenCode'],
        ['3-Tier PostgreSQL Trace Tables', 'flow_runs · application_run_log_summaries · node_run_details', 'Full auditability, latency attribution & exportable JSON archives'],
      ],
      beforeAfterTitle: 'Before vs. After Adopting 1flowbase Gateway Template',
      beforeAfterRows: [
        ['Adding or swapping models', 'Edit JSON/env vars in every IDE, CLI, and microservice', 'Update one form in 1flowbase; all 3 protocols translate automatically'],
        ['Handling 429 rate limits', 'Long coding sessions fail abruptly and need manual key swaps', 'Automatic group-ordered retry round-robin recovers transparently'],
        ['Conversation & cost visibility', 'Ephemeral proxy logs hide why runs were slow or expensive', 'Full 3-tier PostgreSQL logs with Token BOM & latency Gantt bars'],
        ['Building custom Agent APIs', 'Spin up a separate Python orchestration microservice', 'Promote any route into a hot-published workflow on the same endpoint'],
      ],
      setupSteps: [
        ['1. Launch 1flowbase natively or via Docker', 'Download the single native Rust binary for Windows/macOS/Linux, or start the full PostgreSQL 18 stack in one command:', 'curl -fsSL https://raw.githubusercontent.com/taichuy/1flowbase/main/scripts/shell/docker-deploy.sh | sh'],
        ['2. Configure provider keys & 429 retry round-robin', 'Open Settings → Model Providers, add two or more upstream instances, and select Retry Round-Robin in the Main Instance aggregation panel.'],
        ['3. Enable the `gateway-demo` template & connect clients', 'Create an application API key and point `ANTHROPIC_BASE_URL` or `OPENAI_BASE_URL` at your 1flowbase endpoint to begin routing and recording immediately.'],
      ],
      starHook: 'Want a pure single-binary Rust AI gateway that starts form-simple, stores full logs in Postgres, and scales into Agent APIs? Star 1flowbase on GitHub!',
      faqs: [
        ['Do I have to build a visual workflow just to route standard models?', 'No. Built-in form gateway templates handle multi-model routing, 3-protocol translation, and 429 retry failover with zero graph authoring.'],
        ['How is this safer than Python-based proxies?', '1flowbase compiles into a single Rust binary with zero Python/PyPI runtime dependency tree, dramatically shrinking supply-chain attack surfaces for Tier-0 API key infrastructure.'],
        ['Can I export gateway traces to Langfuse?', 'Yes. Install the official `@taichuy/langfuse` plugin to sync 1flowbase 3-tier traces into Langfuse for deep evals while keeping live routing inside 1flowbase.'],
      ],
    },
    {
      slug: 'enterprise-ai-privacy-gateway',
      category: 'privacy',
      categoryLabel: 'Privacy Masking',
      badge: 'Pure Rust Kernel · Reversible SSE Restore',
      title: 'Enterprise AI Privacy Masking Gateway (Reversible Streaming PII Redaction)',
      metaTitle: 'Self-Hosted AI Privacy Masking Gateway | 1flowbase',
      description:
        'Safely connect internal knowledge bases and coding agents to external LLMs. 1flowbase embeds a Rust reversible privacy masking kernel (/settings/privacy-masking) with chunk-safe SSE restoration and zero-plaintext audit logs.',
      subtitle:
        'Redact emails, phones, secrets, and proprietary terms across prompts and MCP/tool schemas before outbound calls—then restore placeholders mid-stream with zero external microservices.',
      modules: ['Privacy Masking Plugin', 'In-Process Rust Kernel', '12 Built-In Rules', 'LIFO SSE Restore', 'Zero-Plaintext Audit'],
      deployTime: '5-min policy activation',
      targetAudience: 'Enterprise security & IT leads · Legal/finance AI teams · Regulated VPC operators',
      kpis: [
        ['12 + Custom Rules', 'Built-in PII/secret families + linear-time DFA custom regex'],
        ['Chunk-Safe SSE', 'LIFO streaming restoration across split tokens & tool JSON deltas'],
        ['0 Plaintext Logs', 'Memory-only restoration vault + masked-snippet-only audit table'],
      ],
      pains: [
        ['Teams block external frontier LLMs over PII & IP leakage fears', 'Internal wikis, contracts, and codebases hold customer names, credentials, and project codenames that cannot leave the firewall in plaintext.'],
        ['One-way redaction ruins answers; streaming breaks naive regex proxies', 'Replacing entities with `***` destroys reasoning quality, while SSE streaming frequently splits placeholders across chunks or tool-call arguments.'],
        ['External PII microservices add latency, ops fragility & fail-open risks', 'Chaining Python Presidio containers alongside a separate proxy introduces extra hops, missed MCP tool payloads, and failure modes that leak raw text.'],
      ],
      flowSteps: [
        ['01', 'Internal App / Knowledge Base / Agent', 'Sends prompt + retrieved docs + MCP schemas containing PII/secrets', 'Private Network'],
        ['02', 'Staged Rust Kernel (/settings/privacy-masking)', 'Replaces matches with deterministic workspace HMAC placeholders (`{{KIND_xxxxxxxx}}`)', 'Masked Wire Payload'],
        ['03', 'External Frontier LLM', 'Reasons over consistent entity placeholders with zero exposure to raw secrets', 'Full Model Quality'],
        ['04', 'ProviderStreamEventRestorer (LIFO)', 'Restores placeholders transparently mid-SSE stream; logs masked snippets only', 'Zero-Plaintext Audit'],
      ],
      solutionIntro:
        '1flowbase separates **in-process Rust hot-path redaction/restoration** from the `@taichuy/privacy-masking` control-plane plugin. Policies evaluate sequentially across `agent_flow → model_provider_instance`, fail closed on any compilation or rewrite error, and restore streamed outputs from a bounded memory-only vault.',
      solutionPillars: [
        [
          'Full Wire Coverage: Prompts, System Messages & MCP/Tool Schemas',
          'Masks semantic text, system prompts, tool/MCP descriptions and parameter schemas, and native protocol bodies while preserving protocol routing headers (`id`, `type`, `model`) and recomputing wire digests.',
        ],
        [
          'Chunk-Boundary-Safe LIFO Streaming Restoration',
          'Tracks semantic text, reasoning, and native tool-argument JSON channels separately so split placeholders across Anthropic thinking blocks or OpenAI Responses deltas are restored accurately once.',
        ],
        [
          'Strict Fail-Closed Mode & Zero-Plaintext Audit Persistence',
          'Toggle `restore_output = false` for high-compliance bindings to atomically rewrite PostgreSQL `flow_runs` and `node_run_details` before provider egress. `privacy_masking_logs` never persists raw secrets or restoration maps.',
        ],
      ],
      schemaTitle: 'Privacy Masking Architecture & Compliance Specs',
      schemaHeaders: ['Subsystem', 'Technical Guarantee', 'Compliance Value'],
      schemaRows: [
        ['In-Process Rust Kernel', '12 built-in families + bounded DFA custom regex (zero ReDoS)', 'Sub-millisecond masking with zero extra Python/Presidio microservices'],
        ['Sequential Subject Chain', 'Stage 1 (`agent_flow`) → Stage 2 (`model_provider_instance`)', 'Apply global outbound provider guards plus workflow-specific redaction'],
        ['Memory-Only Vault', 'Bounded 2,048-entry / 30-minute TTL in-process map', 'Zero plaintext mapping persisted to disk or database backups'],
        ['privacy_masking_logs', 'Stores rule hits, placeholder kinds & post-mask snippets only', 'Verifiable compliance trail filterable by subject and Flow Run ID'],
      ],
      beforeAfterTitle: 'Separate Redaction Microservices vs. 1flowbase Native Kernel',
      beforeAfterRows: [
        ['Deployment topology', 'LLM proxy + Presidio analyzer + anonymizer + glue scripts', 'Single compiled Rust binary + official `@taichuy/privacy-masking` plugin'],
        ['Streaming UX & tool calls', 'Buffered replies or corrupted partial JSON tool deltas', 'Chunk-boundary-safe LIFO restoration across SSE text & tool JSON'],
        ['MCP & RAG payload safety', 'Only scans top-level user message strings', 'Redacts messages, system prompts, response schemas & MCP tool inputs'],
        ['Lifecycle & revocation', 'Stale caches keep old policies alive until restart', 'Atomic PostgreSQL purge + instant in-process cache invalidation'],
      ],
      setupSteps: [
        ['1. Enable `@taichuy/privacy-masking` in Extension Center', 'Install and activate the official privacy-masking plugin and grant `privacy.subjects.read`, `privacy.policy.sync`, and `privacy.logs.read`.'],
        ['2. Configure rules & test live at `/settings/privacy-masking`', 'Toggle built-in PII/secret families, add custom company regex terms, and verify synthetic payloads immediately with the built-in Live Preview tester.'],
        ['3. Bind external model instances or Agent Flows', 'Attach the policy to outbound provider instances (with reversible SSE restoration enabled by default) and audit zero-plaintext hits in the Privacy Logs tab.'],
      ],
      starHook: 'Need reversible streaming PII masking inside a single-binary Rust AI gateway? Star 1flowbase on GitHub so you have it ready!',
      faqs: [
        ['Can I mask traffic to external APIs while bypassing local Ollama models?', 'Yes. Bindings target specific `model_provider_instance` or `agent_flow` subjects, letting local private models run unmasked while external frontier APIs enforce strict redaction.'],
        ['Does disabling the plugin take effect immediately?', 'Yes. Atomic Lifecycle Fencing clears runtime policies inside PostgreSQL and invalidates the in-process cache immediately upon disable, uninstall, or grant revocation.'],
        ['Are raw sensitive values ever written to `privacy_masking_logs`?', 'Never. Logs store only rule metadata, match counts, original lengths, and post-masking snippets—zero raw plaintext or restoration tables touch disk.'],
      ],
    },
    {
      slug: 'cross-agent-memory-wiki',
      category: 'memory',
      categoryLabel: 'Cross-Agent Memory',
      badge: '6+ Collectors · Structured Postgres Context',
      title: 'Cross-Agent Memory & Structured PostgreSQL Knowledge Base',
      metaTitle: 'Cross-Agent Logs & Postgres Memory Wiki | 1flowbase',
      description:
        'Stop losing Claude Code logs after 30 days or trapping Codex, Antigravity & OpenCode sessions on laptops. Capture 6+ coding agents into structured PostgreSQL organizational memory.',
      subtitle:
        'As frontier models become stronger at exploring schemas, orderly relational PostgreSQL tables beat messy Markdown folders—delivering cross-agent memory with SQL, transactions, and RBAC.',
      modules: ['6+ Agent Collectors', 'Structured Postgres Context', 'Wiki Template', 'Daily Dev Reports', 'Progressive MCP'],
      deployTime: '5-min collector hook',
      targetAudience: 'Multi-agent developers · Engineering managers · Teams building organizational AI context',
      kpis: [
        ['6+ Coding Agents', 'Claude Code, Codex, Antigravity, WorkBuddy, DSH & OpenCode'],
        ['Relational > Files', 'Structured PostgreSQL tables built for agent exploration & RBAC'],
        ['Zero 30d Purge', 'Incremental hook collectors preserve every session permanently'],
      ],
      pains: [
        ['Coding agent context vanishes after 30 days or across tools', 'Claude Code prunes JSONL transcripts after 30 days, while Codex, Antigravity, WorkBuddy, DSH, and OpenCode store isolated local histories that never talk to each other.'],
        ['Markdown piles and opaque vector dumps rot at team scale', 'Exporting thousands of flat `.md` files breaks atomic updates, creates conflicting stale decisions, and cannot enforce department-level RBAC.'],
        ['Zero team visibility into agent progress, blockers, or token burn', 'Managers and engineers waste hours rewriting daily standups because real work lives scattered across local agent terminals.'],
      ],
      flowSteps: [
        ['01', '6+ Zero-Proxy Native Hook Collectors', 'Triggered natively on turn-end / checkpoint across Claude Code, Codex, Antigravity, WorkBuddy, DSH & OpenCode', 'No Daemon Bloat'],
        ['02', 'Resumable Sync to 1flowbase', 'Shared collector SDK with stable event IDs, local queue retry & ACK verification', 'Multi-Machine'],
        ['03', 'Structured PostgreSQL Context Tables', '3-tier trajectories + scheduled workflows distill decisions into `wiki_nodes` & `daily_reports`', 'Orderly Schema'],
        ['04', 'Cross-Agent Exploration via Progressive MCP', 'Any new agent session queries structured memory on demand under endpoint RBAC', 'Compounding Moat'],
      ],
      solutionIntro:
        'Our architectural thesis is straightforward: **as models grow exponentially better at autonomous exploration, organizational context should live in orderly relational tables—not scattered file dumps.** 1flowbase pairs 6+ zero-proxy agent log collectors with dynamic PostgreSQL tables, the official `wiki` template, and 4-tool Progressive MCP so every conversation compounds into shared team intelligence.',
      solutionPillars: [
        [
          'Native Hook Collectors for 6+ Agents (No Proxy Rewiring Required)',
          'Official collectors (`claude-code`, `codex`, `antigravity`, `workbuddy`, `deepseek-harness`, `opencode`) hook directly into native turn-end events—zero background polling daemons, zero full-disk history scraping.',
        ],
        [
          'Why Relational PostgreSQL Beats Flat Files for Organizational Context',
          'Structured tables unlock exact filtering by repo, workspace, date, and owner; atomic transactional updates when specs change; and unified human + MCP Agent RBAC without glue middleware.',
        ],
        [
          'Turn Raw Logs into Live Wikis, Token BOMs & Daily Reports',
          'Import the portable `wiki` template (`wiki_nodes` tree + `wiki_tags`), attach a scheduled distillation workflow, and generate evidence-backed daily engineering reports and Token BOM dashboards automatically.',
        ],
      ],
      schemaTitle: 'Structured Organizational Memory Tables & Collectors',
      schemaHeaders: ['Table / Official Package', 'Schema & Sync Mechanism', 'Cross-Agent Value'],
      schemaRows: [
        ['6+ Agent Logs Collectors', 'Native hooks · stable event IDs · normalized input/cache/output tokens', 'Unified archive across laptops without breaking local proxy configs'],
        ['wiki_nodes & wiki_tags (Template)', 'Ordered tree table + Markdown content + relational tag links', 'Clean hierarchical organizational knowledge base queryable via GUI & MCP'],
        ['daily_reports (Dynamic Table)', 'report_date · deliverables · evidence_run_ids · commit_hashes', 'Scheduled workflow synthesizes verified daily engineering digests'],
        ['4-Tool Progressive MCP (/ai_chat_logs)', 'Stats → conversation search → paginated 3-tier detail drilldown', 'Lets any new agent explore historical context with -98.6% tool bloat'],
      ],
      beforeAfterTitle: 'Local File Memory vs. 1flowbase Relational Organizational Context',
      beforeAfterRows: [
        ['Cross-agent retention', 'Claude Code deletes at 30d; Codex/Antigravity/OpenCode stay siloed', 'All 6+ agents stream incrementally into one durable PostgreSQL store'],
        ['Update & query accuracy', 'Conflicting Markdown files and fuzzy vector chunks return stale rules', 'Transactional relational tables explored precisely via SQL and MCP'],
        ['Team security & governance', 'Local SQLite/files cannot enforce per-team access boundaries', 'Workspace isolation + per-endpoint RBAC shared across humans and agents'],
        ['Downstream operational apps', 'Memory stays trapped in a CLI plugin or note folder', 'Build live wikis, standup trackers & review boards on the same tables'],
      ],
      setupSteps: [
        ['1. Install official collector packages in Extension Center', 'Enable the collectors matching your team stack (Claude Code, Codex, Antigravity, WorkBuddy, DSH, OpenCode) and issue an Agent Logs API key.'],
        ['2. Register native client hooks on developer machines', 'Two commands attach incremental syncing while preserving all existing client hooks:', 'claude-code-logs-collector configure --endpoint https://YOUR_HOST/api/logs/v1/events --key-stdin\nclaude-code-logs-collector install-hooks'],
        ['3. Import the `wiki` template & connect Progressive MCP', 'Restore the official Wiki package via `/settings/backups` and add the 1flowbase MCP server to your coding agents so every future session inherits organizational memory.'],
      ],
      starHook: 'Building persistent, structured PostgreSQL memory across Claude Code, Codex, Antigravity & OpenCode? Star 1flowbase on GitHub!',
      faqs: [
        ['How does this differ from claude-mem or Mem0?', 'claude-mem focuses on fast local single-user session compression; Mem0 provides a memory SDK and MCP gateway. 1flowbase unifies 6+ native collectors, relational PostgreSQL knowledge tables, endpoint RBAC, and live React operational apps inside one single-binary Rust runtime.'],
        ['Will installing a collector scrape and upload my entire old chat history?', 'No. Collectors only stream incremental turns after hook installation unless you explicitly invoke a manual `import` command.'],
        ['Are more agents like Pi planned?', 'Yes. Collectors share a unified SDK (`agent-logs-collector`), making new agent adapters quick to add and distribute via the official plugin registry.'],
      ],
    },
    {
      slug: 'wechat-ai-assistant-event-cli',
      category: 'im-automation',
      categoryLabel: 'IM & Event CLI',
      badge: 'WeChat Live · Event Center CLI Output',
      title: 'IM-Triggered Private AI Assistant & Event-Driven CLI Automation',
      metaTitle: 'IM AI Assistant & Event CLI Automation | 1flowbase',
      description:
        'Deliver private AI workflows inside everyday chat tools: WeChat slash commands are live today (Feishu, Telegram, Discord & DingTalk on roadmap), backed by Event Center CLI output, notifications, calendar, and credits.',
      subtitle:
        'Connect business tables, relational memory, and controlled CLI automation straight to the chat channel your team already uses—zero restarts, 100% self-hosted.',
      modules: ['WeChat Channel (Live)', 'IM Roadmap Channels', 'Event Center CLI Output', 'Notifications & Calendar', 'Credit Ledger'],
      deployTime: '5-min channel binding',
      targetAudience: 'Productivity builders · Operations & support teams · Engineers wanting remote CLI triggers',
      kpis: [
        ['WeChat Live', 'Official wechat-chat-channels live today; Feishu / TG / Discord / DingTalk next'],
        ['Event + CLI', 'Pre/post API hooks & Event Center CLI stdout without server restarts'],
        ['Full Ops Stack', 'Built-in notifications, calendar scheduling & per-call credit ledger'],
      ],
      pains: [
        ['Operators and clients ignore standalone web AI dashboards', 'Real work happens inside messaging apps; forcing people to open a separate chat UI kills daily adoption.'],
        ['Triggering ops checks or querying private context from mobile is awkward', 'Engineers need a governed chat command surface to inspect private Postgres context or run bounded CLI diagnostics remotely.'],
        ['Cron polling glue scripts are brittle and require restarts to change', 'Polling for file uploads or record changes wastes compute and breaks silently when business rules evolve.'],
      ],
      flowSteps: [
        ['01', 'Everyday Chat Channel', 'Send `/ask`, `/ops`, or `/report` via WeChat (Feishu/TG/Discord/DingTalk on roadmap)', 'WeChat Live'],
        ['02', 'Event Center Bus (Zero Restart)', 'Subscribes to IM commands, pre/post API mutations & scheduled jobs', 'Instant Trigger'],
        ['03', 'Hot Workflow + CLI Output + Privacy Guard', 'Queries structured Postgres context, captures CLI output & masks external LLM calls', 'Audited Execution'],
        ['04', 'Chat Reply + Notifications & Credits', 'Returns concise result to chat, logs execution trace & updates credit ledger', 'Closed Loop'],
      ],
      solutionIntro:
        'By combining `@taichuy/wechat-chat-channels`, the zero-restart Event Center (with native CLI output capture), and built-in notifications, calendar scheduling, and credit ledgers, 1flowbase turns private AI routing, memory, and business apps into a single responsive daily assistant.',
      solutionPillars: [
        [
          'WeChat Live Today — Decoupled Event Contract for Upcoming IM Channels',
          'Start running private slash commands in WeChat right away. Because IM triggers normalize into Event Center events, the exact same backend workflows will carry over seamlessly as Feishu, Telegram, Discord, and DingTalk connectors ship.',
        ],
        [
          'Event Center Pre/Post Hooks + Controlled CLI Command Output',
          'Intercept database mutations, file uploads, or slash commands in milliseconds—run deterministic JS/SQL steps or capture CLI command stdout directly into your workflows and notification feeds.',
        ],
        [
          'Built-In Notifications, Calendar Time & Credit Metering',
          'Combine `taichuy-calendar`, system notifications, and real-time credit reservations so personal routines, internal ops alerts, and metered client self-service all run inside one binary.',
        ],
      ],
      schemaTitle: 'IM Channel & Event Automation Stack',
      schemaHeaders: ['Module / Extension', 'Status & Capabilities', 'Primary Use Cases'],
      schemaRows: [
        ['@taichuy/wechat-chat-channels', 'Live · Direct chat sessions & custom `/command` event triggers', 'Query private Wiki, fetch agent daily reports, trigger workflows from mobile'],
        ['Feishu · Telegram · Discord · DingTalk', 'Planned Roadmap · Shared normalized communication event contract', 'Extend one workflow cleanly across global & enterprise chat ecosystems'],
        ['Event Center', 'Pre/post API hooks · Cron triggers · CLI command output capture', 'Instant document parsing on upload, pre-delete guards, remote CLI health checks'],
        ['Notifications · Calendar · Credits', 'Built-in alerts, `taichuy-calendar` template & in-flight credit holds', 'Scheduled reminders, ops escalations & metered internal/client usage'],
      ],
      beforeAfterTitle: 'Fragmented Bots & Cron Scripts vs. 1flowbase Event & IM Hub',
      beforeAfterRows: [
        ['User adoption friction', 'Users must log into yet another web portal to talk to AI', 'Trigger private workflows straight from WeChat slash commands'],
        ['Async ops & CLI automation', 'Fragile polling scripts with scattered logs and restart downtime', 'Event Center hooks + CLI stdout capture with zero-restart hot edits'],
        ['Data & command security', 'Third-party SaaS bots require handing over keys and private docs', '100% self-hosted Rust binary with RBAC and streaming privacy masking'],
        ['Reusability across teams', 'Bot glue code must be rewritten for every new workspace', 'Export tables, workflows & rules via `/settings/backups` and restore in 1 click'],
      ],
      setupSteps: [
        ['1. Install `@taichuy/wechat-chat-channels` from Extension Center', 'Activate the WeChat channel plugin and declare slash commands such as `/ask`, `/ops`, and `/report`.'],
        ['2. Subscribe in Event Center & bind a hot workflow', 'Create an Event Center subscription for `communication.command.*` (or table/file API hooks) connected to your knowledge query or CLI-output workflow.'],
        ['3. Test directly from chat & inspect traces', 'Send a slash command from WeChat to receive structured context and CLI output while inspecting full 3-tier latency traces and credit logs in the console.'],
      ],
      starHook: 'Want private AI, structured memory & event-driven CLI automation inside your everyday chat app? Star 1flowbase on GitHub!',
      faqs: [
        ['When will Feishu, Telegram, Discord, and DingTalk connectors arrive?', 'WeChat is live now; Feishu, Telegram, Discord, and DingTalk are on the roadmap and will plug into the exact same Event Center workflow bindings without rewriting your flows.'],
        ['Is Event Center CLI execution governed by permissions?', 'Yes. Every workflow trigger and CLI execution inherits workspace role boundaries, endpoint RBAC, and full 3-tier execution logging.'],
        ['Can I export the entire IM + Wiki + Workflow setup as a reusable template?', 'Yes. Use `/settings/backups` to export your data models, workflows, pages, and plugin declarations into a portable ZIP archive and restore it on another instance.'],
      ],
    },
  ],
};
