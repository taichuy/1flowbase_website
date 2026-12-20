import type { CollectionEntry } from 'astro:content';

type Guide = CollectionEntry<'wikiPages'>;

export function markdownPath(guide: Guide) {
  return `/markdown/${guide.data.lang}/${guide.data.slug}.md`;
}

export function guideMarkdown(guide: Guide, site: URL) {
  const { slug, lang, title } = guide.data;
  const canonical = new URL(`${lang === 'zh' ? '/zh' : ''}/docs/${slug === 'intro' ? '' : slug + '/'}`, site);
  // Root-relative image and document links must survive a paste outside the site.
  const body = (guide.body ?? '').replace(/\]\(\/(?!\/)/g, `](${site.origin}/`);
  return `# ${title}\n\n[${lang === 'zh' ? '网页版' : 'Web version'}](${canonical})\n\n${body.trim()}\n`;
}
