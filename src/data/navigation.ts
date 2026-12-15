import { SITE, localePath, type Locale } from '../config';

type Entry = [icon: string, zh: string, en: string, url: string];
type Group = [zh: string, en: string, links: Entry[]];
interface Menu {
  id: string;
  name: [string, string];
  paths: string[];
  groups: Group[];
}

const menuTree: Menu[] = [
  {
    id: 'product', name: ['产品', 'Product'], paths: ['/features/'],
    groups: [
      ['产品概览', 'Overview', [
        ['cube', '全部功能', 'All features', '/features/'],
        ['database', '聊天与工作轨迹', 'Agent activity', '/#capabilities'],
        ['layout', '数据表与应用页面', 'Tables & app builder', '/#templates'],
        ['flow', 'MCP 与访问权限', 'MCP & permissions', '/#mcp-engine'],
      ]],
      ['AI 管理', 'AI management', [
        ['book', '业务上下文与记忆', 'Context & memory', '/#memory'],
        ['layout', '团队与模板', 'Teams & templates', '/#team'],
        ['flow', '插件与消息渠道', 'Plugins & messaging', '/#extensions'],
        ['route', 'AI 网关与模型路由', 'AI gateway & routing', '/#gateway'],
        ['shield', '隐私与脱敏', 'Privacy & masking', '/#privacy'],
      ]],
    ],
  },
  {
    id: 'solutions', name: ['解决方案', 'Solutions'],
    paths: ['/templates/', '/use-cases/', '/alternatives/', '/forward-deployed-engineering/'],
    groups: [
      ['按场景', 'By use case', [
        ['book', '跨助手交接项目', 'Hand off across assistants', '/templates/cross-agent-memory-wiki/'],
        ['route', '统一接入多个模型', 'Connect multiple models', '/templates/ai-gateway-form-router/'],
        ['shield', '保护企业敏感数据', 'Protect sensitive data', '/templates/enterprise-ai-privacy-gateway/'],
        ['flow', '用微信触发工作流', 'Run workflows in WeChat', '/templates/wechat-ai-assistant-event-cli/'],
      ]],
      ['选型与落地', 'Evaluate & deploy', [
        ['layout', '应用模板库', 'Template library', '/templates/'],
        ['report', '实战案例', 'Case studies', '/use-cases/'],
        ['more', '开源产品对比', 'Compare alternatives', '/alternatives/'],
        ['cube', '企业私有化交付', 'Enterprise deployment', '/forward-deployed-engineering/'],
      ]],
    ],
  },
  {
    id: 'docs', name: ['文档', 'Docs'], paths: ['/docs/', '/license/'],
    groups: [
      ['快速入门', 'Get started', [
        ['book', '文档首页', 'Documentation', '/docs/'],
        ['download', '安装与部署', 'Installation', '/docs/docker-aliyun-deploy/'],
        ['database', '导入历史会话', 'Import sessions', '/docs/agent-logs-local/'],
        ['flow', '连接 AI 助手', 'Connect AI assistants', '/docs/quickstart-mcp/'],
      ]],
      ['开发与运维', 'Develop & operate', [
        ['layout', '系统架构', 'Architecture', '/docs/architecture/'],
        ['code', '插件开发', 'Plugin development', '/docs/plugin-extensions/'],
        ['shield', '脱敏配置指南', 'Masking guide', '/docs/privacy-masking/'],
      ]],
    ],
  },
  {
    id: 'community', name: ['社区', 'Community'], paths: ['/blog/'],
    groups: [
      ['交流与动态', 'Community', [
        ['book', '工程博客', 'Engineering blog', '/blog/'],
        ['user', '微信交流群', 'WeChat group', SITE.repository + '/blob/main/docs/assets/community/wechat.jpg'],
        ['clock', '版本更新', 'Release notes', SITE.repository + '/releases'],
      ]],
      ['参与开源', 'Contribute', [
        ['github', '问题反馈与建议', 'Report an issue', SITE.issues],
        ['cube', '官方插件仓库', 'Official plugins', 'https://github.com/taichuy/1flowbase-official-plugins'],
        ['code', '参与文档编辑', 'Contribute to docs', SITE.docsRepository],
      ]],
    ],
  },
];

export function navigation(lang: Locale, path: string) {
  const zh = lang === 'zh';
  return menuTree.map(({id,name,paths,groups}) => ({
    id, paths,
    title: name[zh ? 0 : 1],
    active: paths.some(prefix => path.startsWith(localePath(lang, prefix))),
    groups: groups.map(([cn,en,items]) => ({
      heading: zh ? cn : en,
      items: items.map(([icon,label,english,url]) => ({
        icon,
        label: zh ? label : english,
        external: url.startsWith('https://'),
        href: url.startsWith('/') ? localePath(lang, url) : url,
      })),
    })),
  }));
}
