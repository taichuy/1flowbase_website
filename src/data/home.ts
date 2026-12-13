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
  lead: string;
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
    title: '1flowbase — Open-Source AI Gateway & Low-Code App Builder',
    heroDescription: 'Self-host an AI gateway for model routing, privacy masking and usage tracking. Archive Claude Code and Codex sessions and build internal apps on PostgreSQL.',
    badge: 'Open source · Self-hosted',
    headline: ['Connect AI to','your data.'],
    lead: 'Build internal apps for orders, customers and projects with 1flowbase. Give AI access to selected records so teammates can ask what shipped and what’s still in progress.',
    primary: 'Download',
    secondary: 'Deploy with Docker',
    agentStripTitle: 'Session collectors for',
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
      ['book', 'Build a project tracker from agent conversations', '/blog/from-agent-conversations-to-project-tracker/'],
      ['report', 'Trace token costs back to a conversation', '/docs/token-bom/'],
      ['flow', 'Combine model responses in one workflow', '/docs/fusion-workflow/'],
      ['database', 'Send agent traces to Langfuse', '/docs/agent-logs-langfuse/'],
    ],
    faqTitle: 'Before you install',
    faqs: [
      ['Do I need to change my model provider?', 'No. Local collectors sync sessions independently of the gateway. Keep using your existing client and provider. If you also want to route model requests, publish a model and point a compatible client at its endpoint.'],
      ['Can I import older conversations?', 'You can import supported sessions that still exist on disk. A collector cannot recover a deleted file. Check the source directory and take a backup before changing your retention settings.'],
      ['Does a new agent automatically see my history?', 'No. Choose the records to share, grant access to the relevant MCP tools and connect the client. A team can review a decision and save it in a table or wiki with links to the original sessions.'],
      ['Does my data stay on my machine?', 'The database runs on infrastructure you control. A remote model still receives the requests you route to it. Configure masking, collector access and log retention separately. Check all three with synthetic data first.'],
      ['What is the open-source license, and is commercial self-hosting allowed?', '1flowbase Community Edition is licensed under Apache-2.0 and free for personal and commercial self-hosted use (please retain official branding outside configurable system settings). Enterprise multi-tenancy is planned as a future commercial tier.'],
    ],
    closing: {
      title: 'Star 1flowbase on GitHub.',
      sub: 'Star 1flowbase on GitHub to find the source, installation steps and examples when you need them.',
      action: 'Star on GitHub',
    },
  },
  zh: {
    title: '1flowbase 开源 AI 网关与低代码应用平台 | 模型路由、会话归档与隐私脱敏',
    heroDescription: '自托管 1flowbase，为不同任务选择模型、隐藏敏感信息，归档 Claude Code 和 Codex 历史会话并核对 Token 用量。用数据表、工作流和角色权限搭建团队内部应用。',
    badge: '开源 · 自托管',
    headline: ['让 AI 用上','你的业务数据。'],
    lead: '用 1flowbase 搭建订单和项目管理应用。给 AI 配好权限，同事就能直接问它「发货了吗？」「项目进展如何？」',
    primary: '下载原生包',
    secondary: 'Docker 部署',
    agentStripTitle: '支持会话归档',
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
      ['book', '把编程助手的对话整理成项目台账', '/blog/from-agent-conversations-to-project-tracker/'],
      ['report', '查清一次对话的 Token 花在了哪里', '/docs/token-bom/'],
      ['flow', '用工作流合并多个模型的回答', '/docs/fusion-workflow/'],
      ['database', '把会话轨迹发送到 Langfuse', '/docs/agent-logs-langfuse/'],
    ],
    faqTitle: '安装前常见问题',
    faqs: [
      ['采集会话需要更换模型供应商吗？', '不需要。采集器独立于网关运行，可以保留当前客户端和模型配置。如果还需要统一分发模型，再发布模型并将兼容客户端指向网关。'],
      ['以前的聊天记录还能导入吗？', '可以导入磁盘上仍然存在且格式受支持的会话。已经被清理的文件无法通过采集器恢复。建议先检查源目录并备份，再调整保留时间。'],
      ['新接入的助手会自动看到所有历史记录吗？', '不会。你需要选择要共享的记录，为相应的 MCP 工具授权并配置客户端。团队也可以先核对结论，写入业务表或 Wiki，再附上原始会话作为依据。'],
      ['数据会离开本机吗？', '数据库由你部署和管理。使用远程模型时，发往该模型的请求仍会离开本机。请分别设置外发脱敏、采集权限和日志保留策略，先用模拟数据验证。'],
      ['开源协议是怎么规定的？支持商业使用吗？', '1flowbase 社区版采用 Apache-2.0 协议开源，支持个人与商业场景免费自托管使用（除系统设置允许配置的品牌项外，请保留官方标识与链接）。面向大型组织的多租户管理等能力将在后续商业版中提供。'],
    ],
    closing: {
      title: '给 1flowbase 点一颗星',
      sub: '在 GitHub 给 1flowbase 点个 Star，下一次要归档会话或部署网关时，就能找到源码和指南。',
      action: 'Star on GitHub',
    },
  },
};
