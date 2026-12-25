import { readFile } from 'node:fs/promises';

// Small fixtures used directly by site tools retain their same-origin URLs.
// Never glob article attachments or arbitrary files into the deployment.
export function getStaticPaths() {
  return [
    'handoff-en.md', 'handoff-zh.md', 'exp-042.test.mjs.txt', 'gateway-test.json',
    'order-acceptance-en.csv', 'order-acceptance-zh.csv', 'orders-sample.csv',
  ].map(file => ({ params: { file }, props: { file } }));
}

export async function GET({ props }: { props: { file: string } }) {
  return new Response(await readFile(`.cache/1flowbase-docs/downloads/${props.file}`));
}
