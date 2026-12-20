import { getCollection, type CollectionEntry } from 'astro:content';
import { guideMarkdown, markdownPath } from '../../lib/guideText';

export async function getStaticPaths() {
  const guides = await getCollection('wikiPages', ({ data }) => data.kind === 'guide');
  return guides.map(entry => ({ params: { path: markdownPath(entry).slice('/markdown/'.length) }, props: { entry } }));
}

export function GET({ props, site }: { props: { entry: CollectionEntry<'wikiPages'> }; site?: URL }) {
  return new Response(guideMarkdown(props.entry, site ?? new URL('https://1flowbase.taichuy.com')), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
