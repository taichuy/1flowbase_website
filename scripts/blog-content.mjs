import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseFrontmatter } from 'astro/markdown';

// Old bookmarks remain useful even though these files no longer ship in public/.
const oldDownloads = {
  '/downloads/seo-weekly-review.csv': 'measure-seo-changes-with-search-console-and-umami/seo-weekly-review.csv',
  '/downloads/onboarding-feedback-product-decisions/feedback-manual-block.tsx.txt':
    'onboarding-feedback-product-decisions/feedback-manual-block.tsx.txt',
};

export function blogAssetUrl(asset, { assets, revision, preview }) {
  // The Git tree is case-sensitive even when the local checkout is on Windows.
  if (!/^[a-z0-9-]+\/[\w-][\w.-]*$/.test(asset) || !assets.has(asset)) {
    throw new Error(`Missing or invalid article asset: blog/assets/${asset}`);
  }
  if (preview) return `/.cache/1flowbase-docs/blog/assets/${asset}`;
  return `https://raw.githubusercontent.com/taichuy/1flowbase_docs/${revision}/blog/assets/${asset}`;
}

export function renderPost(source, file, snapshot) {
  const { frontmatter: data } = parseFrontmatter(source);
  if (typeof data.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug) || file !== `${data.lang}/${data.slug}.md`) {
    throw new Error(`blog/${file}: lang and slug must match the path`);
  }
  if (data.draft === true) return null;
  const route = `${data.lang === 'zh' ? '/zh' : ''}/blog/${data.slug}/`;
  const date = new Date(data.updatedAt ?? data.publishedAt).toISOString().slice(0, 10);
  const body = source
    .replace(/\]\(https:\/\/1flowbase\.taichuy\.com\//g, '](/')
    .replaceAll('https://github.com/taichuy/1flowbase_docs/blob/main/blog/assets/',
      `https://github.com/taichuy/1flowbase_docs/blob/${snapshot.revision}/blog/assets/`)
    .replace(/(\]\(|(?:href|src)=["'])\.\.\/assets\/([^\s"')]+)/g, (_, start, asset) =>
      start + blogAssetUrl(asset, snapshot));
  return { route, date, body };
}

export async function prepareBlog(root, snapshot) {
  const dates = {};
  const generated = path.join(root, '.website-generated');
  for (const lang of ['en', 'zh']) {
    const out = path.join(generated, 'blog', lang);
    await mkdir(out, { recursive: true });
    const directory = path.join(root, 'blog', lang);
    for (const name of await readdir(directory)) {
      if (!name.endsWith('.md')) continue;
      const source = await readFile(path.join(directory, name), 'utf8');
      const post = renderPost(source, `${lang}/${name}`, snapshot);
      if (!post) continue;
      dates[post.route] = post.date;
      await writeFile(path.join(out, name), post.body);
    }
  }
  if (!Object.keys(dates).length) throw new Error('No published articles in 1flowbase_docs/blog');
  const redirects = Object.entries(oldDownloads).map(([from, asset]) =>
    `${from} ${blogAssetUrl(asset, snapshot)} 302`);
  await writeFile(path.join(generated, 'blog-redirects.txt'), redirects.join('\n') + '\n');
  return dates;
}
