import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import type { AstroIntegration } from 'astro';
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL ?? 'https://1flowbase.taichuy.com';

function readLocalImageSize(publicRelPath: string): { width: number; height: number } | null {
  try {
    const fullPath = path.join(process.cwd(), 'public', publicRelPath.replace(/^\/+/, ''));
    if (!fs.existsSync(fullPath)) return null;
    const buf = fs.readFileSync(fullPath);
    // PNG header
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    // JPEG SOF markers
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) {
          i += 1;
          continue;
        }
        const marker = buf[i + 1];
        if (marker === 0xff) {
          i += 1;
          continue;
        }
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
        }
        if (marker === 0xd8 || marker === 0xd9) {
          i += 2;
          continue;
        }
        const segLen = buf.readUInt16BE(i + 2);
        if (segLen < 2) break;
        i += 2 + segLen;
      }
    }
  } catch {
    return null;
  }
  return null;
}

function rehypeMarkdownImageDimensions() {
  return function transformer(tree: any) {
    const walk = (node: any) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'element' && node.tagName === 'img') {
        node.properties ||= {};
        const src = String(node.properties.src ?? '');
        if (!node.properties.alt || !String(node.properties.alt).trim()) {
          node.properties.alt = '1flowbase workflow and console interface screenshot';
        }
        if (!node.properties.width || !node.properties.height) {
          const localSize = src.startsWith('/') ? readLocalImageSize(src) : null;
          node.properties.width = localSize?.width ?? 1280;
          node.properties.height = localSize?.height ?? 720;
        }
        if (!node.properties.loading) node.properties.loading = 'lazy';
        if (!node.properties.decoding) node.properties.decoding = 'async';
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
  };
}

function sitemapAlias(): AstroIntegration {
  return {
    name: 'sitemap-xml-alias',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const sitemapIndexPath = path.join(outDir, 'sitemap-index.xml');
        const sitemap0Path = path.join(outDir, 'sitemap-0.xml');
        const sitemap1Path = path.join(outDir, 'sitemap-1.xml');
        const sitemapPath = path.join(outDir, 'sitemap.xml');

        if (!fs.existsSync(sitemapIndexPath)) {
          throw new Error('Expected @astrojs/sitemap to generate dist/sitemap-index.xml, but it was not found.');
        }

        // Single-shard sites serve <urlset> directly at /sitemap.xml for broad crawler and validator compatibility;
        // multi-shard sites automatically fall back to the <sitemapindex>.
        const sourcePath =
          fs.existsSync(sitemap0Path) && !fs.existsSync(sitemap1Path) ? sitemap0Path : sitemapIndexPath;

        fs.copyFileSync(sourcePath, sitemapPath);
        logger.info(`Created sitemap.xml from ${path.basename(sourcePath)}`);
      },
    },
  };
}

function loadRedirectSitemapExclusions(): Set<string> {
  const excluded = new Set<string>([
    '/docs/console-route-registry/',
    '/zh/docs/console-route-registry/',
    '/docs/multi-agent-workspaces/',
    '/zh/docs/multi-agent-workspaces/',
    '/docs/schema-ui-layering/',
    '/zh/docs/schema-ui-layering/',
  ]);
  try {
    const redirectsPath = path.join(process.cwd(), '.cache', '1flowbase-docs', '.website-generated', 'redirects.json');
    if (fs.existsSync(redirectsPath)) {
      const parsed = JSON.parse(fs.readFileSync(redirectsPath, 'utf8')) as Record<string, string>;
      for (const slug of Object.keys(parsed)) {
        const clean = slug.replace(/^\/+|\/+$/g, '');
        if (!clean) continue;
        excluded.add(`/docs/${clean}/`);
        excluded.add(`/zh/docs/${clean}/`);
      }
    }
  } catch {
    // Keep static fallback exclusions if redirects.json has not been generated yet.
  }
  return excluded;
}

// Use editorial dates only. Scheduled deployments should not refresh every URL.
function loadContentDates(): Record<string, string> {
  const docs = path.resolve('.cache/1flowbase-docs/.website-generated/modified.json');
  const dates: Record<string, string> = fs.existsSync(docs) ? JSON.parse(fs.readFileSync(docs, 'utf8')) : {};
  for (const locale of ['en', 'zh']) {
    const prefix = locale === 'zh' ? '/zh' : '';
    const articles = path.resolve('src/content/blog', locale);
    for (const name of fs.readdirSync(articles).filter((entry) => /\.mdx?$/.test(entry))) {
      const frontmatter = fs.readFileSync(path.join(articles, name), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const slug = frontmatter.match(/^slug:\s*['"]?([a-z0-9-]+)/m)?.[1];
      const date = frontmatter.match(/^updatedAt:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1]
        ?? frontmatter.match(/^publishedAt:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
      if (date && slug) dates[`${prefix}/blog/${slug}/`] = date;
    }
  }
  return dates;
}

const contentDates = loadContentDates();
const sitemapExcludedPaths = loadRedirectSitemapExclusions();

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeMarkdownImageDimensions],
  },
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const date = contentDates[new URL(item.url).pathname];
        return date ? { ...item, lastmod: date } : item;
      },
      filter: (page) => {
        if (page.endsWith('/404/')) return false;
        try {
          const pathname = new URL(page).pathname;
          return !sitemapExcludedPaths.has(pathname);
        } catch {
          return true;
        }
      },
    }),
    sitemapAlias(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
