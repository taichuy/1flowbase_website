import type { Locale } from '../config';

export const agents = [
  ['claude-color', 'Claude Code'],
  ['codex-color', 'Codex'],
  ['antigravity-color', 'Antigravity'],
  ['workbuddy-color', 'WorkBuddy'],
  ['deepseek-color', 'DeepSeek Harness'],
  ['opencode', 'OpenCode'],
] as const;

interface HomeCopy {
  title: string;
  heroDescription: string;
  badge: string;
  headline: [string, string];
  leadIntro?: string;
  lead: string;
  leadConclusion?: string;
  leadEmphasis?: string;
  primary: string;
  secondary: string;
  agentStripTitle: string;
  install: Record<'eyebrow' | 'title' | 'text' | 'copy' | 'copied' | 'copyError' | 'link' | 'reviewScript' | 'note', string>;
  guides: [string, string, string][];
  faqTitle: string;
  faqs: [string, string][];
  closing: { title: string; sub: string; action: string };
}

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    title: '1flowbase — Measure AI by business results',
    heroDescription: 'Measure the business impact of AI agents with 1flowbase. Compare Codex and Claude Code changes with conversion rates and delivery times to see what worked.',
    badge: 'Open source · Self-hosted',
    headline: ['Measure AI', 'by business results.'],
    lead: '1flowbase is an open-source workspace you can host yourself. Compare what your AI agents changed with results like conversion rates and delivery times. Trace each decision, measure its impact, and review what worked.',
    primary: 'Download',
    secondary: 'Deploy with Docker',
    agentStripTitle: 'Works with the agents you already use',
    install: {
      eyebrow: 'Quick start',
      title: 'Run 1flowbase on your own machine.',
      text: 'Extract the full package, including PostgreSQL and the web console. Before the first launch, set BOOTSTRAP_ROOT_PASSWORD in .env to a unique password. Run 1flowbase.exe on Windows or ./start.sh on macOS and Linux. Open 127.0.0.1:7800 and sign in as root.',
      copy: 'Copy', copied: 'Copied', copyError: 'Select the command to copy it.',
      link: 'Installation and upgrades', reviewScript: 'Read the script',
      note: 'Requires Docker and Docker Compose. The default console port is 3100. Review the script before running it.',
    },
    guides: [
      ['database', 'Back up Claude Code and Codex sessions to PostgreSQL', '/docs/agent-logs-local/'],
      ['flow', 'Route requests through a self-hosted AI gateway', '/templates/ai-gateway-form-router/'],
      ['report', 'Trace token costs back to a conversation', '/docs/token-bom/'],
      ['book', 'Build a shared team wiki from agent conversations', '/templates/cross-agent-memory-wiki/'],
      ['shield', 'Mask API keys and DB URLs before sending prompts', '/docs/privacy-masking/'],
      ['database', 'Send agent traces to Langfuse', '/docs/agent-logs-langfuse/'],
    ],
    faqTitle: 'Before you install',
    faqs: [
      ['Do I need a new gateway?', 'No. Collect supported local sessions with Agent Logs while keeping your current client and provider. Gateway routing and retry details require gateway logs.'],
      ['Can I import older conversations?', 'You can explicitly import supported Claude Code and Codex files that are still on disk. Missing messages and billing records cannot be reconstructed.'],
      ['How do the interface, API, and MCP relate?', 'A person uses the app interface, software calls the API, and an agent can invoke selected API operations through MCP. Each request uses the permissions of its calling identity.'],
      ['Can agents change every record?', 'No. Register the tools you want to expose and limit access by role. Test with a read-only account before granting write access.'],
      ['Can I measure financial return?', 'Compare usage and task records with business metrics. Calculating ROI also requires full costs and attributable benefits. A rise in visits alone cannot establish revenue impact.'],
      ['Can I use data from an existing business system?', 'Connect a supported plugin or use a workflow to read an authorized API. Check the connector, credentials, and access scope for your system.'],
      ['How can an agent use an earlier decision?', 'Save the reviewed decision, evidence, and scope in a table or wiki. Let the next session query those records with an authorized tool.'],
      ['Does self-hosting keep every prompt local?', 'An external model receives the content you send to it. Configure access rules and test masking on the relevant gateway paths.'],
      ['Can I use it commercially?', 'The community edition is available under Apache 2.0 for personal and commercial use. Check the license and any separate terms for extensions and model providers.'],
    ],
    closing: {
      title: 'Star 1flowbase on GitHub.',
      sub: 'Star 1flowbase on GitHub to explore the source code, deployment scripts, and real-world templates.',
      action: 'Star on GitHub',
    },
  },
  zh: {
    title: '1flowbase｜用业务结果，衡量 AI 的工作',
    heroDescription: '1flowbase 是开源、可自托管的 AI 工作平台。对照 Codex 和 Claude Code 的工作记录与转化率、交付时间等业务指标，评估 AI 工作效果，找出值得复用的做法。',
    badge: '开源 · 自托管',
    headline: ['用业务变化来量化 ', 'Agent 工作任务'],
    leadIntro: '1flowbase 是一个开源、可自托管、对 AI 友好的工作平台。',
    lead: '将 AI 的工作记录与增长率、转化率等业务指标关联起来，以MCP 开放给agent',
    leadConclusion: '让 Agent 的每次决策都',
    leadEmphasis: '可量化、可追溯、可复盘。',
    primary: '下载原生包',
    secondary: 'Docker 部署',
    agentStripTitle: '支持你正在用的 AI 助手',
    install: {
      eyebrow: '快速开始',
      title: '在自己的电脑上运行',
      text: '完整解压自带 PostgreSQL 和管理后台的原生包。首次启动前，在 .env 里把 BOOTSTRAP_ROOT_PASSWORD 改为自己的强密码。Windows 双击 1flowbase.exe，macOS 和 Linux 运行 ./start.sh。打开 127.0.0.1:7800，用 root 登录。',
      copy: '复制', copied: '已复制', copyError: '请选中命令手动复制。',
      link: '安装与升级指南', reviewScript: '查看脚本源码',
      note: '需要 Docker 和 Docker Compose。后台默认端口为 3100，建议先阅读部署脚本再执行。',
    },
    guides: [
      ['database', '将 Claude Code 和 Codex 的会话备份到 PostgreSQL', '/docs/agent-logs-local/'],
      ['flow', '用自托管 AI 网关配置多模型路由', '/templates/ai-gateway-form-router/'],
      ['report', '查清一次对话的 Token 花在了哪里', '/docs/token-bom/'],
      ['book', '把编程助手的对话整理成团队共享经验 Wiki', '/templates/cross-agent-memory-wiki/'],
      ['shield', '发给模型前自动拦截密钥与数据库连接串', '/docs/privacy-masking/'],
      ['database', '把会话轨迹发送到 Langfuse', '/docs/agent-logs-langfuse/'],
    ],
    faqTitle: '安装前常见问题',
    faqs: [
      ['需要更换现在的 AI 客户端或网关吗？','不需要。可以保留现有客户端和供应商，先用 Agent Logs 采集支持的本地会话。要查看网关路由与重试详情，需要有对应的网关记录。'],
      ['以前的聊天记录可以导入吗？','可以手动导入磁盘上仍然存在且格式受支持的 Claude Code、Codex 等会话文件。缺失的消息和账单不会自动补齐。'],
      ['GUI、API 和 MCP 有什么关系？','人在页面上操作，程序调用接口，Agent 通过 MCP 使用你开放的接口功能。三个入口可以操作同一条记录，具体权限取决于调用身份。'],
      ['Agent 能修改所有后台数据吗？','你可以选择挂载哪些工具，再通过角色限制读写权限。建议先使用只读账号验证可查询的范围。'],
      ['怎样衡量 AI 的业务回报？','把任务用量、改动时间和业务指标放在一起复查。计算财务回报还需要完整成本和可归因收益，流量上涨本身不能证明收入增加。'],
      ['能接入已有的业务数据库吗？','可以先确认现有系统是否有适配的插件，或通过工作流调用已授权的业务接口。能否直接连接某种数据库取决于相应的数据源和配置。'],
      ['怎样让 Agent 使用之前的经验？','把复核过的结论、原始依据和适用条件存入业务表或知识库，再通过授权工具让新会话查询这些记录。'],
      ['私有化部署后，数据还会发给第三方吗？','使用外部模型时，模型供应商会收到实际提交的内容。请按需配置访问范围，并在相关网关路径上验证脱敏规则。'],
      ['可以免费使用和商用吗？','1flowbase 社区版采用 Apache 2.0 协议，支持个人和商业场景自托管。插件和模型服务可能有独立条款或费用。'],
    ],
    closing: {
      title: '给 1flowbase 点一颗星',
      sub: '在 GitHub 给 1flowbase 点个 Star，随时获取源码、自托管脚本和真实闭环模板。',
      action: 'Star on GitHub',
    },
  },
};
