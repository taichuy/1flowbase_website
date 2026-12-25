// Check the actual static output, including links Astro cannot check at compile time.
import { existsSync, globSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, sep } from 'node:path';
import assert from 'node:assert/strict';

const dist = resolve('dist');
const read = file => readFileSync(join(dist, file), 'utf8');
const site = new URL(process.env.SITE_URL ?? 'https://1flowbase.taichuy.com');
const errors = new Set();
const issue = (path, reason) => errors.add(`${path} — ${reason}`);
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(?:x27|39);/g, "'");
const attrs = markup => Object.fromEntries([...markup.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1],decode(m[2] ?? m[3])]));
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(decode(m[1])));
const sitemap = read('sitemap.xml');
const sitemapContent = sitemap.includes('<sitemapindex') ? locs(sitemap).map(u => read(u.pathname)).join('\n') : sitemap;
const urls = locs(sitemapContent);
assert(urls.length && new Set(urls.map(u=>u.href)).size === urls.length, 'Empty sitemap or duplicate URLs');
assert(read('robots.txt').includes(`Sitemap: ${new URL('/sitemap.xml', site)}`), 'robots.txt must reference sitemap.xml');
const pages = new Map();
const resources = new Set();
const labels = {title: new Map(),description: new Map()};
const links = [];
const orderLessons = ['first-order-table', 'order-entry-page', 'order-lookup-mcp'];
const markdownLinks = new Set([...read('llms.txt').matchAll(/\]\((https?:\/\/[^\s)]+\/markdown\/[^\s)]+\.md)\)/g)].map(m => m[1]));
let guideCount = 0;
for (const url of urls) {
  const path = url.pathname;
  if (url.origin !== site.origin || !path.endsWith('/') || url.hash || url.search) issue(path,'Unexpected sitemap URL');
  const html = read(path+'index.html');
  const markup = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const tags = name => [...markup.matchAll(new RegExp('<'+name+'\\b[^>]*>','gi'))].map(m=>attrs(m[0]));
  const meta = tags('meta');
  const head = tags('link');
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(m=>decode(m[1]));
  const lang = tags('html')[0]?.lang;
  const alternates = head.filter(l=>l.hreflang);
  const guide = path.match(/^\/(zh\/)?docs\/(?:([a-z0-9-]+)\/)?$/);
  if (guide) {
    guideCount++;
    const md = '/markdown/' + (guide[1] ? 'zh' : 'en') + '/' + (guide[2] ?? 'intro') + '.md';
    const href = new URL(md, site).href;
    if (!head.some(l => l.rel === 'alternate' && l.type === 'text/markdown' && l.href === href)) issue(path, 'Missing Markdown alternate');
    if (!markdownLinks.delete(href)) issue(path, 'Missing from llms.txt');
    const article = read(md);
    if (!article.startsWith('# ') || !article.includes('](' + url.href + ')')) issue(path, 'Markdown missing heading or web link');
    if (/\]\(\/(?!\/)/.test(article)) issue(path, 'Markdown contains a relative link');
    // The copy attribute includes code blocks and quoted ">" characters.
    const copy = html.match(/\bdata-copy-markdown="([^"]*)"/)?.[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    if (copy?.trim() !== article.trim()) issue(path, 'Copied and downloaded Markdown differ');
  }
  const children = new Set();
  pages.set(path,{ ids:new Set(ids), lang, alternates, children });
  if (lang !== (path.startsWith('/zh/')?'zh-CN':'en')) issue(path, 'Wrong document language');
  if (new Set(ids).size !== ids.length) issue(path, 'Repeated ids: '+ids.filter((id,i)=>ids.indexOf(id)!==i).join(', '));
  if (tags('h1').length !== 1) issue(path, 'Expected one h1');
  if (head.filter(l=>l.rel==='canonical').length !== 1 || !head.some(l=>l.rel==='canonical'&&l.href===url.href)) issue(path,'Non-self canonical');
  if (meta.some(m=>/robots|googlebot/i.test(m.name)&&/noindex|nofollow|none/i.test(m.content))) issue(path,'Page blocked');
  if (!alternates.some(l=>l.hreflang===lang&&l.href===url.href) || !alternates.some(l=>l.hreflang==='x-default')) issue(path,'Missing self or default hreflang');
  const metadata = {
    title:[...markup.matchAll(/<title>([^<]*)<\/title>/gi)].map(m=>decode(m[1]).trim()),
    description:meta.filter(m=>m.name==='description').map(m=>m.content?.trim()),
  };
  for (const [key,values] of Object.entries(metadata)) {
    const value = values[0];
    if (values.length!==1 || !value) issue(path,'Expected one nonempty '+key);
    if (labels[key].has(value)) issue(path,'Repeated '+key+' from '+labels[key].get(value));
    labels[key].set(value,path);
  }
  for (const key of ['url','title','description','image']) {
    const value = meta.find(m=>m.property==='og:'+key)?.content;
    if (!value || (key==='url' && value!==url.href)) issue(path,'Invalid og:'+key);
    if (key==='image'&&value) links.push([url,value,'asset']);
  }
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!schemas.length) issue(path,'No JSON-LD');
  for (const schema of schemas) {
    try {
      const data = [JSON.parse(schema[1])].flat();
      if (!data.length||data.some(item=>!item['@context']||!(item['@type']||item['@graph']))) issue(path,'Incomplete JSON-LD');
    } catch { issue(path,'Invalid JSON-LD'); }
  }
  const anchors = tags('a');
  const prefix = lang === 'zh-CN' ? '/zh' : '';
  if (path === prefix + '/use-cases/') {
    const exercises = [...markup.matchAll(/<article\b[^>]*\bid="(case-\d+)"[^>]*>([\s\S]*?)<\/article>/gi)];
    const targets = [
      '/blog/from-agent-conversations-to-project-tracker/',
      '/blog/claude-code-openclaw-codex-ai-gateway-logs-mcp/',
      '/docs/privacy-masking/', '/docs/token-bom/#session-demo', '/docs/order-lookup-mcp/',
    ];
    if (exercises.length !== targets.length) issue(path, 'Missing or extra exercise');
    targets.forEach((href, i) => {
      const [_, id, body = ''] = exercises[i] ?? [];
      const action = [...body.matchAll(/<a\b[^>]*>/gi)].map(m => attrs(m[0])).filter(a => a['data-action'] === 'case_guide_open');
      if (id !== 'case-0' + (i + 1) || !/<ol\b/.test(body) || !/<li\b/.test(body) ||
          action.length !== 1 || action[0].href !== prefix + href || action[0]['data-example'] !== id) {
        issue(path, 'Check exercise steps, anchor and guide ' + (i + 1));
      }
    });
  }
  const setup = anchors.filter(a => a['data-action'] === 'archive_setup_open');
  if (guide?.[2] === 'agent-logs-local') {
    if (setup.length !== 1 || setup[0].href !== prefix + '/docs/docker-aliyun-deploy/') issue(path, 'Missing local archive setup link');
  } else if (setup.length) issue(path, 'Archive setup action outside the session guide');
  const stepLinks = anchors.filter(a => a['data-link-location'] === 'order_steps');
  const isOrderLesson = guide && orderLessons.includes(guide[2]);
  const scripts = [...html.split('</head>')[0].matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const hooks = scripts.filter(m => /\bdata-campaign-attribution\b/.test(m[1]));
  const tracker = scripts.find(m => attrs(m[1]).src === 'https://umami.taichuy.com/script.js');
  if (hooks.length !== 1 || !hooks[0][2].includes('beforeSend') || !tracker || hooks[0].index >= tracker.index ||
      ['data-exclude-search','data-exclude-hash'].some(key => attrs(tracker[1])[key] !== 'true') ||
      html.includes('data-order-attribution')) issue(path, 'Expected one attribution hook before the filtered tracker');
  if (isOrderLesson) {
    const expected = orderLessons.filter(slug => slug !== guide[2]).map(slug => '/' + (guide[1] ?? '') + 'docs/' + slug + '/');
    if (stepLinks.length !== expected.length || stepLinks.some((a, i) => a.href !== expected[i])) {
      issue(path, 'Order tutorial must link to the other two lessons in the same language');
    }
    const current = [...markup.matchAll(/<span aria-current="step">\s*<b>(\d+)<\/b>/g)];
    if (current.length !== 1 || Number(current[0][1]) !== orderLessons.indexOf(guide[2])+1) issue(path, 'Incorrect current lesson');
  } else if (stepLinks.length || markup.includes('aria-current="step"')) {
    issue(path, 'Order lesson navigation or tracking outside the tutorial');
  }
  for (const a of anchors) {
    if (a.href) links.push([url,a.href,'a']);
    if (a['data-intent']==='star' && a.href!=='https://github.com/taichuy/1flowbase') issue(path,'Star link does not open the project');
    if (a['data-action']==='download_binary_click' && !a.href?.includes('/download/') && a['data-link-location']!=='hero_main') {
      issue(path,'Package download label on a release listing');
    }
  }
  for (const button of tags('button')) {
    if (/\]\(\/(?!\/)/.test(button['data-copy-markdown']??'')) issue(path,'Relative link in copyable Markdown');
  }
  for (const tag of [...tags('img'), ...tags('source'), ...tags('video'),...tags('image'),...head.filter(l=>['stylesheet','icon','preload','apple-touch-icon'].includes(l.rel))]) {
    for (const ref of [tag.src,tag.href,tag.poster]) if(ref) links.push([url,ref,'asset']);
    if (tag.srcset&&!tag.srcset.startsWith('data:')) for (const item of tag.srcset.split(',')) links.push([url,item.trim().split(/\s+/)[0],'asset']);
  }
  for (const m of html.matchAll(/<script\b[^>]+>/gi)) {
    const src = attrs(m[0]).src;
    if(src) links.push([url,src,'asset']);
  }
  for (const img of tags('img')) if (!('alt' in img) || !img.width || !img.height) issue(path,'Image missing alt or dimensions '+img.src);
}
assert(guideCount > 0 && !markdownLinks.size, 'Check unexpected Markdown entries in llms.txt: ' + [...markdownLinks].join(', '));
console.log('Checked ' + guideCount + ' Markdown guides, HTML alternates and copy buttons.');
const redirectRules = existsSync(join(dist, '_redirects')) ? read('_redirects').split(/\r?\n/) : [];
// The docs snapshot, published HTML, feed and discoverable URLs must agree.
const generated = resolve('.cache/1flowbase-docs/.website-generated');
const contentDates = JSON.parse(readFileSync(join(generated, 'modified.json'), 'utf8'));
const isPost = path => /^\/(?:zh\/)?blog\/[a-z0-9-]+\/$/.test(path);
const posts = Object.keys(contentDates).filter(isPost);
const feed = read('rss.xml');
const catalog = read('llms.txt');
assert(posts.length && posts.length === [...pages.keys()].filter(isPost).length, 'Unexpected blog sitemap entries');
assert.equal((feed.match(/<item>/g) ?? []).length, posts.length, 'Unexpected blog feed entries');
const rawAsset = /^https:\/\/raw\.githubusercontent\.com\/taichuy\/1flowbase_docs\/([a-f0-9]{40})\/blog\/assets\//;
const versions = new Set();
for (const path of posts) {
  const url = new URL(path, site).href;
  if (!pages.has(path) || !sitemapContent.includes(`<loc>${url}</loc><lastmod>${contentDates[path]}`)) issue(path, 'Missing post or editorial date');
  if (!feed.includes(`<link>${url}</link>`) || !catalog.includes(`](${url})`)) issue(path, 'Missing post in feed or llms.txt');
  const source = `${path.startsWith('/zh/') ? 'zh' : 'en'}/${path.split('/').at(-2)}.md`;
  if (!read(path + 'index.html').includes(`href="https://github.com/taichuy/1flowbase_docs/blob/main/blog/${source}"`)) issue(path, 'Missing Markdown source link');
}
for (const [from, ref] of links) {
  if (!isPost(from.pathname) || !ref.includes('/blog/assets/')) continue;
  const match = rawAsset.exec(ref);
  if (match) versions.add(match[1]);
  else if (!ref.startsWith('https://github.com/taichuy/1flowbase_docs/blob/')) issue(from.pathname, 'Unpinned blog media ' + ref);
}
for (const rule of readFileSync(join(generated, 'blog-redirects.txt'), 'utf8').trim().split(/\r?\n/)) {
  const [from, to] = rule.split(' ');
  const match = rawAsset.exec(to);
  if (!match || !redirectRules.includes(rule) || existsSync(join(dist, from))) issue(from, 'Invalid historical download redirect');
  if (match) versions.add(match[1]);
}
assert.equal(versions.size, 1, 'Blog media should reference one Git revision');
for (const pattern of ['src/content/blog/**/*.{md,mdx}', 'public/images/blog/**/*', 'dist/**/blog/assets/**/*',
  'dist/images/blog/**/*', 'dist/.wiki-content/blog/**/*', 'dist/.cache/**/*']) {
  if (globSync(pattern).length) issue(pattern, 'Article sources and attachments belong in 1flowbase_docs');
}
console.log(`Checked ${posts.length} published articles, dates, media, redirects and RSS.`);
// A retired guide should make one server-side hop, even without the final slash.
for (const prefix of ['/docs/', '/zh/docs/']) {
  for (const entry of readdirSync(join(dist, prefix), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const from = prefix + entry.name + '/';
    const file = from + 'index.html';
    if (!existsSync(join(dist, file))) continue;
    const refresh = read(file).match(/<meta\b[^>]*http-equiv="refresh"[^>]*>/i);
    if (!refresh) continue;
    const to = attrs(refresh[0]).content?.replace(/^0;url=/, '');
    if (pages.has(from) || !to?.startsWith(prefix) || !pages.has(to)) issue(from, 'Invalid documentation redirect target or sitemap entry');
    for (const source of [from, from.slice(0, -1)]) {
      const matches = redirectRules.filter(rule => rule.split(/\s+/)[0] === source);
      if (matches.length !== 1 || matches[0] !== source + ' ' + to + ' 301') issue(source, 'Cloudflare redirect differs from the HTML fallback');
    }
  }
}
for (const [path,{lang,alternates}] of pages) {
  for (const {href,hreflang} of alternates) {
    const target = new URL(href);
    const other = pages.get(target.pathname);
    if (target.origin!==site.origin || !other || (hreflang!=='x-default' && other.lang!==hreflang) ||
        !other?.alternates.some(a=>a.hreflang===lang&&a.href===new URL(path,site).href)) issue(path,'Nonreciprocal hreflang '+href);
  }
}
for (const [,href] of read('llms.txt').matchAll(/\]\(([^)\s]+)\)/g)) {
  links.push([new URL('/llms.txt', site),href,'llms']);
}
for (const [from,ref,type] of links) {
  const u = new URL(ref,from);
  if(u.origin!==site.origin) continue;
  const to = pages.get(u.pathname);
  if (to) {
    if (type==='a') pages.get(from.pathname).children.add(u.pathname);
    const id = decodeURIComponent(u.hash.slice(1)).split(':~:')[0];
    if(id && !to.ids.has(id)) issue(from.pathname, 'Missing fragment '+decodeURIComponent(u.pathname+u.hash));
  } else {
    const file = resolve(dist,'.'+decodeURIComponent(u.pathname));
    if (!file.startsWith(dist+sep) || !statSync(file,{throwIfNoEntry:false})?.isFile()) issue(from.pathname,'Missing internal target '+decodeURIComponent(u.pathname));
    else resources.add(u.pathname);
  }
}
for (const path of posts) {
  const index = path.startsWith('/zh/') ? '/zh/blog/' : '/blog/';
  if (!pages.get(index)?.children.has(path)) issue(path, 'Not linked from the localized blog index');
}
const seen = new Set(['/']);
for (const path of seen) for (const child of pages.get(path).children) seen.add(child);
for (const path of pages.keys()) if (!seen.has(path)) issue(path,'Unreachable from homepage');
console.log(`Checked ${pages.size} sitemap pages, ${seen.size} reachable, ${links.length} link and resource references, ${resources.size} distinct files.`);
for (const line of [...errors].slice(0,65)) console.error(line);
if(errors.size) {
  console.error(`${errors.size} site issues`);
  process.exitCode=1;
}
