import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

const CORE_PAGES = [
  { route: '/docs/first-order-table/', file: 'docs/first-order-table/index.html', lang: 'en', keyword: 'order table', maxTokenCoverage: 6.5 },
  { route: '/zh/docs/first-order-table/', file: 'zh/docs/first-order-table/index.html', lang: 'zh-CN', keyword: '订单表', maxTokenCoverage: 6.5 },
  { route: '/docs/order-entry-page/', file: 'docs/order-entry-page/index.html', lang: 'en', keyword: 'order entry', maxTokenCoverage: 6.5 },
  { route: '/zh/docs/order-entry-page/', file: 'zh/docs/order-entry-page/index.html', lang: 'zh-CN', keyword: '订单录入', maxTokenCoverage: 6.5 },
  { route: '/docs/order-lookup-mcp/', file: 'docs/order-lookup-mcp/index.html', lang: 'en', keyword: 'MCP', maxTokenCoverage: 6.5 },
  { route: '/zh/docs/order-lookup-mcp/', file: 'zh/docs/order-lookup-mcp/index.html', lang: 'zh-CN', keyword: 'MCP', maxTokenCoverage: 6.5 },
  { route: '/blog/codex-mcp-invalid-transport/', file: 'blog/codex-mcp-invalid-transport/index.html', lang: 'en', keyword: 'invalid transport', maxTokenCoverage: 6.5 },
  { route: '/zh/blog/codex-mcp-invalid-transport/', file: 'zh/blog/codex-mcp-invalid-transport/index.html', lang: 'zh-CN', keyword: 'invalid transport', maxTokenCoverage: 6.5 },
  { route: '/blog/workflow-backed-virtual-models/', file: 'blog/workflow-backed-virtual-models/index.html', lang: 'en', keyword: 'virtual model', maxTokenCoverage: 6.5 },
  { route: '/zh/blog/workflow-backed-virtual-models/', file: 'zh/blog/workflow-backed-virtual-models/index.html', lang: 'zh-CN', keyword: '虚拟模型', maxTokenCoverage: 6.5 },
  { route: '/', file: 'index.html', lang: 'en', keyword: 'Rust', maxTokenCoverage: 6.5 },
  { route: '/zh/', file: 'zh/index.html', lang: 'zh-CN', keyword: '1flowbase', maxTokenCoverage: 6.5 },
  { route: '/features/', file: 'features/index.html', lang: 'en', keyword: 'AI Gateway', maxTokenCoverage: 6.5 },
  { route: '/zh/features/', file: 'zh/features/index.html', lang: 'zh-CN', keyword: 'AI 网关', maxTokenCoverage: 6.5 },
  { route: '/use-cases/', file: 'use-cases/index.html', lang: 'en', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/zh/use-cases/', file: 'zh/use-cases/index.html', lang: 'zh-CN', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/forward-deployed-engineering/', file: 'forward-deployed-engineering/index.html', lang: 'en', keyword: 'Forward-Deployed', maxTokenCoverage: 6.5 },
  { route: '/zh/forward-deployed-engineering/', file: 'zh/forward-deployed-engineering/index.html', lang: 'zh-CN', keyword: 'FDE', maxTokenCoverage: 6.5 },
  { route: '/docs/', file: 'docs/index.html', lang: 'en', keyword: 'Documentation', maxTokenCoverage: 6.5 },
  { route: '/zh/docs/', file: 'zh/docs/index.html', lang: 'zh-CN', keyword: '文档', maxTokenCoverage: 6.5 },
  { route: '/blog/', file: 'blog/index.html', lang: 'en', keyword: 'Blog', maxTokenCoverage: 6.5 },
  { route: '/zh/blog/', file: 'zh/blog/index.html', lang: 'zh-CN', keyword: '博客', maxTokenCoverage: 6.5 },
  { route: '/blog/rust-litellm-alternative-ai-mcp-gateway/', file: 'blog/rust-litellm-alternative-ai-mcp-gateway/index.html', lang: 'en', keyword: 'LiteLLM', maxTokenCoverage: 6.5 },
  { route: '/zh/blog/rust-litellm-alternative-ai-mcp-gateway/', file: 'zh/blog/rust-litellm-alternative-ai-mcp-gateway/index.html', lang: 'zh-CN', keyword: 'LiteLLM', maxTokenCoverage: 6.5 },
  { route: '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/', file: 'blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/index.html', lang: 'en', keyword: 'Claude Code', maxTokenCoverage: 6.5 },
  { route: '/zh/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/', file: 'zh/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/index.html', lang: 'zh-CN', keyword: 'Claude Code', maxTokenCoverage: 6.5 },
  { route: '/templates/', file: 'templates/index.html', lang: 'en', keyword: '1flowbase', maxTokenCoverage: 6.5 },
  { route: '/zh/templates/', file: 'zh/templates/index.html', lang: 'zh-CN', keyword: '1flowbase', maxTokenCoverage: 6.5 },
  { route: '/templates/ai-gateway-form-router/', file: 'templates/ai-gateway-form-router/index.html', lang: 'en', keyword: 'AI Gateway', maxTokenCoverage: 6.5 },
  { route: '/zh/templates/ai-gateway-form-router/', file: 'zh/templates/ai-gateway-form-router/index.html', lang: 'zh-CN', keyword: '网关', maxTokenCoverage: 6.5 },
  { route: '/templates/enterprise-ai-privacy-gateway/', file: 'templates/enterprise-ai-privacy-gateway/index.html', lang: 'en', keyword: 'Privacy', maxTokenCoverage: 6.5 },
  { route: '/zh/templates/enterprise-ai-privacy-gateway/', file: 'zh/templates/enterprise-ai-privacy-gateway/index.html', lang: 'zh-CN', keyword: '脱敏', maxTokenCoverage: 6.5 },
  { route: '/templates/cross-agent-memory-wiki/', file: 'templates/cross-agent-memory-wiki/index.html', lang: 'en', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/zh/templates/cross-agent-memory-wiki/', file: 'zh/templates/cross-agent-memory-wiki/index.html', lang: 'zh-CN', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/templates/wechat-ai-assistant-event-cli/', file: 'templates/wechat-ai-assistant-event-cli/index.html', lang: 'en', keyword: 'WeChat', maxTokenCoverage: 6.5 },
  { route: '/zh/templates/wechat-ai-assistant-event-cli/', file: 'zh/templates/wechat-ai-assistant-event-cli/index.html', lang: 'zh-CN', keyword: '微信', maxTokenCoverage: 6.5 },
  { route: '/alternatives/', file: 'alternatives/index.html', lang: 'en', keyword: '1flowbase', maxTokenCoverage: 6.5 },
  { route: '/zh/alternatives/', file: 'zh/alternatives/index.html', lang: 'zh-CN', keyword: '1flowbase', maxTokenCoverage: 6.5 },
  { route: '/alternatives/litellm-security-alternative/', file: 'alternatives/litellm-security-alternative/index.html', lang: 'en', keyword: 'LiteLLM', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/alternatives/bifrost-portkey/', file: 'alternatives/bifrost-portkey/index.html', lang: 'en', keyword: 'Bifrost', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/alternatives/claude-mem-mem0/', file: 'alternatives/claude-mem-mem0/index.html', lang: 'en', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/alternatives/nocobase-retool/', file: 'alternatives/nocobase-retool/index.html', lang: 'en', keyword: 'NocoBase', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/zh/alternatives/new-api-sub2api-magpie/', file: 'zh/alternatives/new-api-sub2api-magpie/index.html', lang: 'zh-CN', keyword: 'New API', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/zh/alternatives/nocobase/', file: 'zh/alternatives/nocobase/index.html', lang: 'zh-CN', keyword: 'NocoBase', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/zh/alternatives/dify/', file: 'zh/alternatives/dify/index.html', lang: 'zh-CN', keyword: 'Dify', maxTokenCoverage: 6.5, singleLocale: true },
  { route: '/zh/alternatives/claude-mem-mem0/', file: 'zh/alternatives/claude-mem-mem0/index.html', lang: 'zh-CN', keyword: 'PostgreSQL', maxTokenCoverage: 6.5 },
  { route: '/license/', file: 'license/index.html', lang: 'en', keyword: 'Apache', maxTokenCoverage: 6.5 },
  { route: '/zh/license/', file: 'zh/license/index.html', lang: 'zh-CN', keyword: 'Apache', maxTokenCoverage: 6.5 },
];

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<\/(p|div|section|article|li|h[1-6]|tr|td|th|dt|dd|summary|figcaption|blockquote|header|nav)>/gi, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function stripBalancedByAttr(html, attrNeedle) {
  let out = html;
  while (true) {
    const idx = out.indexOf(attrNeedle);
    if (idx === -1) break;
    const tagStart = out.lastIndexOf('<', idx);
    if (tagStart === -1) break;
    const openMatch = out.slice(tagStart).match(/^<([a-zA-Z0-9-]+)\b[^>]*>/);
    if (!openMatch) break;
    const tagName = openMatch[1].toLowerCase();
    const openEnd = tagStart + openMatch[0].length;
    if (openMatch[0].endsWith('/>')) {
      out = out.slice(0, tagStart) + ' ' + out.slice(openEnd);
      continue;
    }
    let depth = 1;
    const tagRegex = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
    tagRegex.lastIndex = openEnd;
    let endPos = out.length;
    let m;
    while ((m = tagRegex.exec(out)) !== null) {
      const token = m[0];
      if (token.startsWith('</')) {
        depth -= 1;
        if (depth === 0) {
          endPos = m.index + token.length;
          break;
        }
      } else if (!token.endsWith('/>')) {
        depth += 1;
      }
    }
    out = out.slice(0, tagStart) + ' ' + out.slice(endPos);
  }
  return out;
}

function extractMainSemanticHtml(fullHtml) {
  const mainMatch = fullHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const rawMain = mainMatch ? mainMatch[1] : fullHtml;
  let cleaned = rawMain
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ');
  cleaned = stripBalancedByAttr(cleaned, 'data-ui-mock="true"');
  return cleaned;
}

function tokenizeWords(text) {
  return text.match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/gi) || [];
}

function countPhraseOccurrences(text, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const re = new RegExp(escaped, 'gi');
  const matches = text.match(re);
  return matches ? matches.length : 0;
}

function getAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  if (!m) return null;
  return decodeEntities(m[1] ?? m[2] ?? m[3] ?? '');
}

function checkPage(cfg, seenDescriptions) {
  const fullPath = path.join(DIST_DIR, cfg.file);
  const issues = [];
  if (!fs.existsSync(fullPath)) {
    return { route: cfg.route, issues: [`Missing built HTML file: ${cfg.file}`] };
  }
  const html = fs.readFileSync(fullPath, 'utf8');

  if (html.includes('template-link-pending')) {
    issues.push('Contains dead unclickable nav placeholder (template-link-pending)');
  }
  if (!html.includes('data-link-location="header"') || !html.includes('href="https://github.com/taichuy/1flowbase"')) {
    issues.push('Missing GitHub repository link or location metadata');
  }
  if (html.includes('github_star_click')) issues.push('Old Star click tracking still present');

  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || '';
  const htmlLang = getAttr(htmlTag, 'lang') || '';
  if (htmlLang !== cfg.lang) {
    issues.push(`html lang="${htmlLang}" expected "${cfg.lang}"`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';
  if (!title) issues.push('Missing <title>');
  if (!title.includes('1flowbase')) issues.push(`Title missing brand "1flowbase": "${title}"`);
  if (cfg.lang === 'en' && title.length > 72) {
    issues.push(`EN Title too long (${title.length} > 72): "${title}"`);
  }

  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let description = '';
  let ogTitle = '';
  let ogDesc = '';
  let ogImage = '';
  for (const tag of metaTags) {
    const name = (getAttr(tag, 'name') || '').toLowerCase();
    const prop = (getAttr(tag, 'property') || '').toLowerCase();
    if (name === 'keywords') issues.push('Forbidden <meta name="keywords"> present');
    if (name === 'description') description = getAttr(tag, 'content') || '';
    if (prop === 'og:title') ogTitle = getAttr(tag, 'content') || '';
    if (prop === 'og:description') ogDesc = getAttr(tag, 'content') || '';
    if (prop === 'og:image') ogImage = getAttr(tag, 'content') || '';
  }
  if (!description) {
    issues.push('Missing <meta name="description">');
  } else if (seenDescriptions.has(description)) {
    issues.push(`Duplicate meta description shared with ${seenDescriptions.get(description)}`);
  } else {
    seenDescriptions.set(description, cfg.route);
  }
  if (!ogTitle || !ogDesc || !ogImage) {
    issues.push('Incomplete Open Graph metadata');
  }

  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  let canonical = '';
  const hreflangs = new Map();
  for (const tag of linkTags) {
    const rel = (getAttr(tag, 'rel') || '').toLowerCase();
    const href = getAttr(tag, 'href') || '';
    const hl = getAttr(tag, 'hreflang') || '';
    if (rel === 'canonical') canonical = href;
    if (rel === 'alternate' && hl) hreflangs.set(hl, href);
  }
  const expectedCanonical = `https://1flowbase.taichuy.com${cfg.route}`;
  if (canonical !== expectedCanonical) {
    issues.push(`Canonical "${canonical}" !== expected "${expectedCanonical}"`);
  }
  const reqHls = cfg.singleLocale ? [cfg.lang, 'x-default'] : ['en', 'zh-CN', 'x-default'];
  for (const reqHl of reqHls) {
    if (!hreflangs.has(reqHl)) issues.push(`Missing hreflang="${reqHl}"`);
  }

  const mainSemanticHtml = extractMainSemanticHtml(html);
  const h1Matches = [...mainSemanticHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    issues.push(`Expected exactly 1 <h1> in <main>, found ${h1Matches.length}`);
  } else if (/<a\b/i.test(h1Matches[0][1])) {
    issues.push('<h1> should not wrap a self-referencing <a> link');
  }

  // Anti-keyword-stuffing guard on EN pages
  const semanticText = stripTags(mainSemanticHtml);
  const words = tokenizeWords(semanticText);
  const wordCount = words.length;
  const occurrences = cfg.keyword ? countPhraseOccurrences(semanticText, cfg.keyword) : 0;
  const phraseWordCount = cfg.keyword ? Math.max(1, tokenizeWords(cfg.keyword).length) : 1;
  const tokenCoverage = wordCount > 0 ? ((occurrences * phraseWordCount) / wordCount) * 100 : 0;

  if (cfg.lang === 'en' && wordCount >= 200) {
    if (tokenCoverage > cfg.maxTokenCoverage) {
      issues.push(
        `Keyword stuffing risk: "${cfg.keyword}" token coverage ${tokenCoverage.toFixed(2)}% exceeds ${cfg.maxTokenCoverage}% cap (${occurrences}x / ${wordCount} words)`
      );
    }
    const legacyStuffingTerms = ['Enterprise AI Platform', 'Enterprise AI Use Cases', 'Forward Deployed Engineer Platform'];
    for (const term of legacyStuffingTerms) {
      const count = countPhraseOccurrences(semanticText, term);
      if (count > 8) {
        issues.push(`Legacy stuffed phrase "${term}" still appears ${count}x`);
      }
    }
  }

  const ldMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) issues.push('Missing JSON-LD structured data');
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      issues.push(`Invalid JSON-LD: ${err.message}`);
    }
  }

  return {
    route: cfg.route,
    title,
    wordCount,
    keyword: cfg.keyword,
    occurrences,
    tokenCoverage: Number(tokenCoverage.toFixed(2)),
    issues,
  };
}

console.log('=== 1flowbase Modern On-Page SEO & Anti-Stuffing Audit ===\n');

const seenDescriptions = new Map();
const results = CORE_PAGES.map((cfg) => checkPage(cfg, seenDescriptions));
const globalIssues = [];

const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  globalIssues.push('Missing dist/sitemap.xml');
} else {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  for (const required of [
    '/templates/',
    '/zh/templates/',
    '/templates/enterprise-ai-privacy-gateway/',
    '/zh/templates/enterprise-ai-privacy-gateway/',
    '/templates/cross-agent-memory-wiki/',
    '/zh/templates/cross-agent-memory-wiki/',
    '/alternatives/',
    '/zh/alternatives/',
    '/alternatives/litellm-security-alternative/',
    '/zh/alternatives/new-api-sub2api-magpie/',
    '/zh/alternatives/nocobase/',
    '/blog/rust-litellm-alternative-ai-mcp-gateway/',
    '/zh/blog/rust-litellm-alternative-ai-mcp-gateway/',
    '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
    '/zh/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
  ]) {
    if (!sm.includes(required)) globalIssues.push(`sitemap.xml missing ${required}`);
  }
}

for (const file of ['llms.txt', 'robots.txt', 'images/og-default.png']) {
  if (!fs.existsSync(path.join(DIST_DIR, file))) {
    globalIssues.push(`Missing dist/${file}`);
  }
}

for (const r of results) {
  const status = r.issues.length === 0 ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${r.route} | Title(${r.title?.length ?? 0}): "${r.title ?? ''}"`);
  console.log(`       Words: ${r.wordCount ?? 0} | Keyword "${r.keyword ?? ''}": ${r.occurrences ?? 0}x (token coverage ${r.tokenCoverage ?? 0}%)`);
  for (const iss of r.issues) console.log(`       -> ISSUE: ${iss}`);
}

if (globalIssues.length > 0) {
  console.log('\n[GLOBAL ISSUES]');
  for (const gi of globalIssues) console.log(`  -> ${gi}`);
}

const totalIssues = results.reduce((sum, r) => sum + r.issues.length, 0) + globalIssues.length;
console.log(`\nTotal Audit Issues: ${totalIssues}`);
if (totalIssues > 0) process.exitCode = 1;
