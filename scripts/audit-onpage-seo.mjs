import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

const CORE_PAGES = [
  {
    route: '/',
    file: 'index.html',
    lang: 'en',
    keyword: 'Enterprise AI Platform',
    homeKeyword: 'Enterprise AI Platform',
    isHome: true,
    requireWordCount: true,
    requireDensity: true,
    requireTitleMax60: true,
  },
  {
    route: '/zh/',
    file: 'zh/index.html',
    lang: 'zh-CN',
    keyword: '企业 AI 应用底座',
    homeKeyword: '企业 AI 应用底座',
    isHome: true,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
  {
    route: '/forward-deployed-engineering/',
    file: 'forward-deployed-engineering/index.html',
    lang: 'en',
    keyword: 'Forward Deployed Engineer Platform',
    homeKeyword: 'Enterprise AI Platform',
    isHome: false,
    requireWordCount: true,
    requireDensity: true,
    requireTitleMax60: true,
  },
  {
    route: '/zh/forward-deployed-engineering/',
    file: 'zh/forward-deployed-engineering/index.html',
    lang: 'zh-CN',
    keyword: 'FDE 前线部署工程师平台',
    homeKeyword: '企业 AI 应用底座',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
  {
    route: '/features/',
    file: 'features/index.html',
    lang: 'en',
    keyword: 'Self-Hosted AI Gateway',
    homeKeyword: 'Enterprise AI Platform',
    isHome: false,
    requireWordCount: true,
    requireDensity: true,
    requireTitleMax60: true,
  },
  {
    route: '/zh/features/',
    file: 'zh/features/index.html',
    lang: 'zh-CN',
    keyword: '私有化 AI 网关',
    homeKeyword: '企业 AI 应用底座',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
  {
    route: '/use-cases/',
    file: 'use-cases/index.html',
    lang: 'en',
    keyword: 'Enterprise AI Use Cases',
    homeKeyword: 'Enterprise AI Platform',
    isHome: false,
    requireWordCount: true,
    requireDensity: true,
    requireTitleMax60: true,
  },
  {
    route: '/zh/use-cases/',
    file: 'zh/use-cases/index.html',
    lang: 'zh-CN',
    keyword: '企业 AI 落地场景',
    homeKeyword: '企业 AI 应用底座',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
  {
    route: '/docs/',
    file: 'docs/index.html',
    lang: 'en',
    keyword: 'AI Gateway Documentation',
    homeKeyword: 'Enterprise AI Platform',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: true,
  },
  {
    route: '/zh/docs/',
    file: 'zh/docs/index.html',
    lang: 'zh-CN',
    keyword: 'AI 网关开发文档',
    homeKeyword: '企业 AI 应用底座',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
  {
    route: '/blog/',
    file: 'blog/index.html',
    lang: 'en',
    keyword: 'Enterprise AI Engineering Blog',
    homeKeyword: 'Enterprise AI Platform',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: true,
  },
  {
    route: '/zh/blog/',
    file: 'zh/blog/index.html',
    lang: 'zh-CN',
    keyword: '企业 AI 工程博客',
    homeKeyword: '企业 AI 应用底座',
    isHome: false,
    requireWordCount: false,
    requireDensity: false,
    requireTitleMax60: false,
  },
];

const SAMPLE_CONTENT_PAGES = [
  { route: '/docs/smart-routing/', file: 'docs/smart-routing/index.html', lang: 'en', homeKeyword: 'Enterprise AI Platform' },
  { route: '/docs/fusion-workflow/', file: 'docs/fusion-workflow/index.html', lang: 'en', homeKeyword: 'Enterprise AI Platform' },
  { route: '/docs/token-bom/', file: 'docs/token-bom/index.html', lang: 'en', homeKeyword: 'Enterprise AI Platform' },
  { route: '/docs/glm-vision/', file: 'docs/glm-vision/index.html', lang: 'en', homeKeyword: 'Enterprise AI Platform' },
  { route: '/zh/docs/smart-routing/', file: 'zh/docs/smart-routing/index.html', lang: 'zh-CN', homeKeyword: '企业 AI 应用底座' },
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
  // Exclude breadcrumb nav from semantic body word count (treated as navigation)
  cleaned = cleaned.replace(/<nav\b[^>]*aria-label="(?:Breadcrumb|面包屑导航)"[^>]*>[\s\S]*?<\/nav>/gi, ' ');
  return cleaned;
}

function tokenizeEnglishWords(text) {
  return text.match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/gi) || [];
}

function countPhraseOccurrences(text, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const re = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'gi');
  const matches = text.match(re);
  return matches ? matches.length : 0;
}

function getAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  if (!m) return null;
  return decodeEntities(m[1] ?? m[2] ?? m[3] ?? '');
}

function extractHeadings(html) {
  const cleaned = stripBalancedByAttr(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' '),
    'data-ui-mock="true"'
  );
  const re = /<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi;
  const list = [];
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    list.push({
      level: Number(m[1][1]),
      tag: m[1].toLowerCase(),
      rawInner: m[2],
      text: stripTags(m[2]),
    });
  }
  return list;
}

function extractAnchors(html) {
  const cleaned = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ');
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  const anchors = [];
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const attrs = m[1];
    anchors.push({
      href: getAttr(attrs, 'href') || '',
      title: getAttr(attrs, 'title') || '',
      ariaLabel: getAttr(attrs, 'aria-label') || '',
      text: stripTags(m[2]),
    });
  }
  return anchors;
}

function checkPage(cfg, seenDescriptions) {
  const fullPath = path.join(DIST_DIR, cfg.file);
  const issues = [];
  if (!fs.existsSync(fullPath)) {
    return { route: cfg.route, missing: true, issues: [`Missing built HTML file: ${cfg.file}`] };
  }
  const html = fs.readFileSync(fullPath, 'utf8');

  // html lang
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || '';
  const htmlLang = getAttr(htmlTag, 'lang') || '';
  if (htmlLang !== cfg.lang) {
    issues.push(`html lang="${htmlLang}" expected "${cfg.lang}"`);
  }

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';
  if (!title) issues.push('Missing <title>');
  if (cfg.keyword && !title.toLowerCase().startsWith(cfg.keyword.toLowerCase())) {
    issues.push(`Title does not start with core keyword "${cfg.keyword}": "${title}"`);
  }
  if (cfg.keyword && !title.includes('1flowbase')) {
    issues.push(`Title missing brand "1flowbase": "${title}"`);
  }
  if (cfg.requireTitleMax60 && title.length > 60) {
    issues.push(`EN Title exceeds 60 chars (${title.length}): "${title}"`);
  }

  // Meta description & absence of meta keywords
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let description = '';
  let ogTitle = '';
  let ogDesc = '';
  let ogUrl = '';
  for (const tag of metaTags) {
    const name = (getAttr(tag, 'name') || '').toLowerCase();
    const prop = (getAttr(tag, 'property') || '').toLowerCase();
    if (name === 'keywords') {
      issues.push('Forbidden <meta name="keywords"> present');
    }
    if (name === 'description') description = getAttr(tag, 'content') || '';
    if (prop === 'og:title') ogTitle = getAttr(tag, 'content') || '';
    if (prop === 'og:description') ogDesc = getAttr(tag, 'content') || '';
    if (prop === 'og:url') ogUrl = getAttr(tag, 'content') || '';
  }
  if (!description) {
    issues.push('Missing <meta name="description">');
  } else {
    if (description.trim() === title.trim()) {
      issues.push('Meta description is identical to <title>');
    }
    if (seenDescriptions.has(description)) {
      issues.push(`Duplicate meta description shared with ${seenDescriptions.get(description)}`);
    } else {
      seenDescriptions.set(description, cfg.route);
    }
    if (cfg.keyword && !description.toLowerCase().includes(cfg.keyword.toLowerCase())) {
      issues.push(`Meta description missing core keyword "${cfg.keyword}"`);
    }
  }
  if (!ogTitle || !ogDesc || !ogUrl) {
    issues.push('Incomplete Open Graph tags (og:title / og:description / og:url)');
  }

  // Canonical & Hreflang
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
  for (const reqHl of ['en', 'zh-CN', 'x-default']) {
    if (!hreflangs.has(reqHl)) {
      issues.push(`Missing hreflang="${reqHl}"`);
    }
  }

  // Headings
  const headings = extractHeadings(html);
  const h1s = headings.filter((h) => h.level === 1);
  if (h1s.length !== 1) {
    issues.push(`Expected exactly 1 <h1>, found ${h1s.length}`);
  } else {
    const h1 = h1s[0];
    if (cfg.keyword && !h1.text.toLowerCase().includes(cfg.keyword.toLowerCase())) {
      issues.push(`H1 "${h1.text}" missing core keyword "${cfg.keyword}"`);
    }
    if (cfg.isHome) {
      const h1Anchors = extractAnchors(h1.rawInner);
      if (h1Anchors.length === 0) {
        issues.push('Homepage H1 missing inner <a href>');
      } else {
        const a = h1Anchors[0];
        if (a.href !== cfg.route) issues.push(`Homepage H1 link href="${a.href}" !== "${cfg.route}"`);
        if (!a.title.toLowerCase().includes(cfg.keyword.toLowerCase())) {
          issues.push(`Homepage H1 link title="${a.title}" missing "${cfg.keyword}"`);
        }
      }
    }
  }
  if (headings.length > 0 && headings[0].level !== 1) {
    issues.push(`First heading is <${headings[0].tag}> instead of <h1>`);
  }
  for (let i = 1; i < headings.length; i++) {
    const prev = headings[i - 1];
    const curr = headings[i];
    if (curr.level > prev.level + 1) {
      issues.push(`Heading hierarchy skip: <${prev.tag}> ("${prev.text}") -> <${curr.tag}> ("${curr.text}")`);
    }
  }

  // FAQ <details><summary><h3> check inside FAQ sections
  const faqSectionMatches = [...html.matchAll(/<section\b[^>]*data-faq-section=["']true["'][^>]*>([\s\S]*?)<\/section>/gi)];
  for (const faqSec of faqSectionMatches) {
    if (!/<h2\b/i.test(faqSec[1])) {
      issues.push('FAQ section missing <h2> heading');
    }
    const summaries = faqSec[1].match(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi) || [];
    for (const sum of summaries) {
      if (!/<h3\b/i.test(sum)) {
        issues.push(`FAQ <summary> does not use <h3>: "${stripTags(sum).slice(0, 50)}"`);
      }
    }
  }

  // Semantic body text, first paragraph, word count & density
  const mainSemanticHtml = extractMainSemanticHtml(html);
  const firstPMatch = mainSemanticHtml.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
  const firstPText = firstPMatch ? stripTags(firstPMatch[1]) : '';
  if (cfg.keyword && firstPText) {
    const firstSentence = firstPText.split(/(?<=[.!?。！？])\s*/)[0] || firstPText;
    if (!firstSentence.toLowerCase().includes(cfg.keyword.toLowerCase())) {
      issues.push(`First paragraph first sentence missing core keyword "${cfg.keyword}": "${firstSentence.slice(0, 120)}"`);
    }
  }

  const semanticText = stripTags(mainSemanticHtml);
  const words = tokenizeEnglishWords(semanticText);
  const wordCount = words.length;
  const occurrences = cfg.keyword ? countPhraseOccurrences(semanticText, cfg.keyword) : 0;
  const phraseWordCount = cfg.keyword ? tokenizeEnglishWords(cfg.keyword).length : 0;
  const strictDensity = wordCount > 0 ? (occurrences / wordCount) * 100 : 0;
  const tokenCoverage = wordCount > 0 ? ((occurrences * phraseWordCount) / wordCount) * 100 : 0;

  if (cfg.requireWordCount) {
    if (wordCount < 600) {
      issues.push(`EN word count below 600 minimum: ${wordCount}`);
    }
  }
  if (cfg.requireDensity) {
    if (strictDensity < 3.0 || strictDensity > 5.0) {
      issues.push(
        `Core keyword density outside 3.0%-5.0% target: ${strictDensity.toFixed(2)}% (${occurrences} occurrences / ${wordCount} words)`
      );
    }
  }

  // Images check (exclude decorative aria-hidden="true")
  const mainWithoutMock = stripBalancedByAttr(html, 'data-ui-mock="true"');
  const imgTags = mainWithoutMock.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgTags) {
    const ariaHidden = (getAttr(img, 'aria-hidden') || '').toLowerCase();
    const src = getAttr(img, 'src') || '';
    if (ariaHidden === 'true') continue;
    const alt = getAttr(img, 'alt');
    const width = getAttr(img, 'width');
    const height = getAttr(img, 'height');
    if (!alt || !alt.trim()) issues.push(`Non-decorative <img> missing descriptive alt: ${src}`);
    if (!width || !height) issues.push(`<img> missing explicit width/height: ${src}`);
  }

  // Internal links & Homepage dual entry check
  const allAnchors = extractAnchors(html);
  const homePath = cfg.lang === 'zh-CN' ? '/zh/' : '/';
  const homeBacklinks = allAnchors.filter((a) => a.href === homePath);
  for (const bl of homeBacklinks) {
    const combined = `${bl.text} ${bl.title} ${bl.ariaLabel}`.toLowerCase();
    if (cfg.homeKeyword && !combined.includes(cfg.homeKeyword.toLowerCase())) {
      issues.push(`Link to "${homePath}" missing homepage keyword "${cfg.homeKeyword}": text="${bl.text}" title="${bl.title}"`);
    }
  }

  let dualLinkSummary = null;
  if (cfg.isHome) {
    const mainAnchors = extractAnchors(mainSemanticHtml);
    const prefix = cfg.lang === 'zh-CN' ? '/zh' : '';
    const importantTargets = [
      `${prefix}/forward-deployed-engineering/`,
      `${prefix}/features/`,
      `${prefix}/use-cases/`,
    ];
    dualLinkSummary = {};
    for (const target of importantTargets) {
      const matching = mainAnchors.filter((a) => a.href === target || a.href.startsWith(`${target}#`));
      const distinctTexts = [...new Set(matching.map((a) => a.text.trim()).filter(Boolean))];
      dualLinkSummary[target] = distinctTexts;
      if (distinctTexts.length < 2) {
        issues.push(`Homepage <main> needs >=2 distinct descriptive anchors to "${target}", found ${distinctTexts.length}: ${JSON.stringify(distinctTexts)}`);
      }
    }
  }

  // JSON-LD check
  const ldMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const ldTypes = [];
  if (ldMatches.length === 0) {
    issues.push('Missing application/ld+json structured data');
  }
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const items = Array.isArray(parsed) ? parsed : parsed['@graph'] ? parsed['@graph'] : [parsed];
      for (const item of items) {
        if (item && item['@type']) ldTypes.push(item['@type']);
      }
    } catch (err) {
      issues.push(`Invalid JSON-LD: ${err.message}`);
    }
  }

  return {
    route: cfg.route,
    lang: cfg.lang,
    title,
    titleLen: title.length,
    descriptionLen: description.length,
    h1: h1s[0]?.text || '',
    h2List: headings.filter((h) => h.level === 2).map((h) => h.text),
    headingCount: headings.length,
    wordCount,
    keyword: cfg.keyword || '(content page)',
    occurrences,
    strictDensity: Number(strictDensity.toFixed(2)),
    tokenCoverage: Number(tokenCoverage.toFixed(2)),
    ldTypes,
    dualLinkSummary,
    issues,
  };
}

console.log('=== 1flowbase Raw HTML On-Page SEO Audit ===');
console.log('Counted Scope: <main id="main-content"> visible semantic HTML (H1/H2/H3/p/li/table/details FAQ included).');
console.log('Excluded from Word/Density Count: <header> nav, <footer>, Breadcrumb <nav>, [data-ui-mock="true"] UI simulations, <pre>/<code> snippets, <svg>, <img alt>, <head> meta, JSON-LD.');
console.log('Tokenization: /[a-z0-9]+(?:[\'’-][a-z0-9]+)*/gi | Density = (exact phrase occurrences / counted EN words) * 100%.\n');

const seenDescriptions = new Map();
const results = [];
for (const cfg of [...CORE_PAGES, ...SAMPLE_CONTENT_PAGES]) {
  results.push(checkPage(cfg, seenDescriptions));
}

// Check sitemap, llms.txt, robots.txt
const globalIssues = [];
const sitemapFiles = fs.existsSync(DIST_DIR)
  ? fs.readdirSync(DIST_DIR).filter((f) => f.startsWith('sitemap') && f.endsWith('.xml'))
  : [];
if (sitemapFiles.length === 0) {
  globalIssues.push('Missing sitemap XML in dist/');
} else {
  if (!sitemapFiles.includes('sitemap.xml')) {
    globalIssues.push('Missing dist/sitemap.xml');
  }
  if (!sitemapFiles.includes('sitemap-index.xml')) {
    globalIssues.push('Missing dist/sitemap-index.xml');
  }
  const sitemapCombined = sitemapFiles.map((f) => fs.readFileSync(path.join(DIST_DIR, f), 'utf8')).join('\n');
  if (sitemapCombined.includes('/404/')) globalIssues.push('Sitemap contains /404/');
  if (!sitemapCombined.includes('/forward-deployed-engineering/')) {
    globalIssues.push('Sitemap missing /forward-deployed-engineering/');
  }
  if (!sitemapCombined.includes('/zh/forward-deployed-engineering/')) {
    globalIssues.push('Sitemap missing /zh/forward-deployed-engineering/');
  }
}

const llmsPath = path.join(DIST_DIR, 'llms.txt');
if (!fs.existsSync(llmsPath)) {
  globalIssues.push('Missing dist/llms.txt');
} else {
  const llms = fs.readFileSync(llmsPath, 'utf8');
  if (!llms.includes('Enterprise AI Platform')) globalIssues.push('llms.txt missing homepage primary keyword "Enterprise AI Platform"');
  if (!llms.includes('/forward-deployed-engineering/')) globalIssues.push('llms.txt missing /forward-deployed-engineering/');
}

const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  globalIssues.push('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes('OAI-SearchBot') || !robots.includes('Sitemap: https://1flowbase.taichuy.com/sitemap.xml')) {
    globalIssues.push('robots.txt missing AI search crawler rules or /sitemap.xml Sitemap directive');
  }
}

for (const r of results) {
  const status = r.issues.length === 0 ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${r.route} | Title(${r.titleLen}): "${r.title}"`);
  console.log(`       H1: "${r.h1}" | Words: ${r.wordCount} | Keyword "${r.keyword}": ${r.occurrences}x | Density: ${r.strictDensity}% (token coverage ${r.tokenCoverage}%) | JSON-LD: ${r.ldTypes.join(',')}`);
  if (r.dualLinkSummary) {
    console.log(`       Homepage Dual Anchors: ${JSON.stringify(r.dualLinkSummary)}`);
  }
  for (const iss of r.issues) {
    console.log(`       -> ISSUE: ${iss}`);
  }
}

if (globalIssues.length > 0) {
  console.log('\n[GLOBAL ISSUES]');
  for (const gi of globalIssues) console.log(`  -> ${gi}`);
} else {
  console.log('\n[GLOBAL CHECKS] PASS: sitemap XML (no /404/, includes FDE pages), llms.txt, robots.txt');
}

const totalIssues = results.reduce((sum, r) => sum + r.issues.length, 0) + globalIssues.length;
console.log(`\nTotal Audit Issues: ${totalIssues}`);
if (totalIssues > 0) {
  process.exitCode = 1;
}
