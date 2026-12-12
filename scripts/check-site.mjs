// Check the actual static output, including links Astro cannot check at compile time.
import { readFileSync, statSync } from 'node:fs';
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
const urls = sitemap.includes('<sitemapindex') ? locs(sitemap).flatMap(u => locs(read(u.pathname))) : locs(sitemap);
assert(urls.length && new Set(urls.map(u=>u.href)).size === urls.length, 'Empty sitemap or duplicate URLs');
assert(read('robots.txt').includes(`Sitemap: ${new URL('/sitemap.xml', site)}`), 'robots.txt must reference sitemap.xml');
const pages = new Map();
const resources = new Set();
const labels = {title: new Map(),description: new Map()};
const links = [];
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
  for (const a of tags('a')) {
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
for (const [path,{lang,alternates}] of pages) {
  for (const {href,hreflang} of alternates) {
    const target = new URL(href);
    const other = pages.get(target.pathname);
    if (target.origin!==site.origin || !other || (hreflang!=='x-default' && other.lang!==hreflang) ||
        !other?.alternates.some(a=>a.hreflang===lang&&a.href===new URL(path,site).href)) issue(path,'Nonreciprocal hreflang '+href);
  }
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
const seen = new Set(['/']);
for (const path of seen) for (const child of pages.get(path).children) seen.add(child);
for (const path of pages.keys()) if (!seen.has(path)) issue(path,'Unreachable from homepage');
console.log(`Checked ${pages.size} sitemap pages, ${seen.size} reachable, ${links.length} link and resource references, ${resources.size} distinct files.`);
for (const line of [...errors].slice(0,65)) console.error(line);
if(errors.size) {
  console.error(`${errors.size} site issues`);
  process.exitCode=1;
}
