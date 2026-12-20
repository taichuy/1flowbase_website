import { getCollection } from 'astro:content';
import { SITE } from '../config';
import { markdownPath } from '../lib/guideText';

export async function GET({ site }: { site?: URL }) {
  const origin = site ?? new URL('https://1flowbase.taichuy.com');
  const guides = await getCollection('wikiPages', ({ data }) => data.kind === 'guide');
  const sections = (['en', 'zh'] as const).map(lang => {
    const list = guides.filter(g => g.data.lang === lang).sort((a, b) =>
      a.data.sectionOrder - b.data.sectionOrder || a.data.categoryOrder - b.data.categoryOrder || a.data.order - b.data.order
    );
    const lines = list.map(g => `- [${g.data.title}](${new URL(markdownPath(g), origin)})`);
    return [lang === 'en' ? '## English guides (Markdown)' : '## 中文指南（Markdown）', '', ...lines].join('\n');
  });
  const pages = [
    ['Install on Windows, Linux or macOS, or use Docker', '/docs/docker-aliyun-deploy/'],
    ['Collect and import coding sessions', '/docs/agent-logs-local/'],
    ['Connect Claude Code, Codex or OpenClaw to a gateway', '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/'],
    ['Configure a model route and check the published ID', '/templates/ai-gateway-form-router/'],
    ['Mask a project code and verify both sides of a request', '/docs/privacy-masking/'],
    ['Build a first order table and form', '/docs/first-order-table/'],
    ['Compare support and guest access to the same order', '/docs/order-lookup-mcp/'],
    ['Connect a client and inspect its MCP catalog', '/docs/quickstart-mcp/'],
    ['Diagnose invalid transport in Codex', '/blog/codex-mcp-invalid-transport/'],
    ['Test a vision route with a synthetic image', '/docs/glm-vision/'],
    ['Turn two sessions into a reviewed decision', '/templates/cross-agent-memory-wiki/'],
    ['Connect a WeChat assistant and inspect event output', '/templates/wechat-ai-assistant-event-cli/'],
    ['Compare approaches and test the differences', '/alternatives/'],
    ['Open-Source & Community License', '/license/'],
  ];
  const text = `# 1flowbase

> An open-source, self-hosted AI gateway, coding session archive and application platform built with Rust and PostgreSQL.

## What it does

- Independent collectors can import sessions from Claude Code, Codex, Google Antigravity, WorkBuddy, DeepSeek Harness and OpenCode. They can run without changing model providers.
- The gateway accepts OpenAI Chat Completions, OpenAI Responses and Anthropic Messages. Choose a route in a form or publish a workflow as a model endpoint.
- Configurable masking rules replace matching text before it goes to an upstream model. Check retention separately for gateway records, collector uploads and exports. External services can receive data.
- Teams can review decisions, store them in PostgreSQL tables, build low-code views and expose selected tools via MCP. Access depends on permissions. Clients do not automatically share all chat history.
- The native package includes PostgreSQL. Docker is also supported.

## Documentation

${pages.map(([name, path]) => `- [${name}](${new URL(path, origin)}) · [中文](${new URL('/zh' + path, origin)})`).join('\n')}

${sections.join('\n\n')}

## Project

- [Website](${origin}) · [中文官网](${new URL('/zh/',origin)})
- [Documentation](${new URL('/docs/',origin)}) · [中文文档](${new URL('/zh/docs/',origin)})
- [Source code](${SITE.repository})
- [Native releases](${SITE.repository}/releases/latest)
- [Documentation source](${SITE.docsRepository})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
