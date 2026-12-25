import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogAssetUrl, renderPost } from './blog-content.mjs';

const revision = 'a'.repeat(40);
const snapshot = { revision, assets: new Set(['example/test.webp', 'example/data.txt']) };
const base = `https://raw.githubusercontent.com/taichuy/1flowbase_docs/${revision}/blog/assets/example/`;
const post = (lang, extra = '', body = '') =>
  `---\nlang: ${lang}\nslug: example\npublishedAt: 2026-01-02\n${extra}\n---\n${body}`;

test('article URLs and editorial dates survive sync without requiring a translation', () => {
  const en = renderPost(post('en'), 'en/example.md', snapshot);
  const zh = renderPost(post('zh', 'updatedAt: "2026-02-03"'), 'zh/example.md', snapshot);
  assert.equal(en.route, '/blog/example/');
  assert.equal(en.date, '2026-01-02');
  assert.equal(zh.route, '/zh/blog/example/');
  assert.equal(zh.date, '2026-02-03');
  assert.throws(() => renderPost(post('en'), 'zh/example.md', snapshot), /must match/);
  assert.throws(() => renderPost(post('en'), 'en/other.md', snapshot), /must match/);
});

test('drafts with incomplete assets are excluded from generated posts and dates', () => {
  const source = post('zh', 'draft: true', '![draft](../assets/example/unpublished.webp)');
  assert.equal(renderPost(source, 'zh/example.md', snapshot), null);
});

test('Markdown, HTML images and downloads resolve against the same docs commit', () => {
  const source = post('zh', '', [
    '![test](../assets/example/test.webp)',
    '<a href="../assets/example/test.webp"><img src="../assets/example/test.webp"></a>',
    '<a href="../assets/example/data.txt" download>TXT</a>',
    '[guide](https://1flowbase.taichuy.com/zh/docs/)',
  ].join('\n'));
  const { body } = renderPost(source, 'zh/example.md', snapshot);
  assert.equal(body.split(base + 'test.webp').length - 1, 3);
  assert.ok(body.includes(base + 'data.txt" download'));
  assert.ok(body.includes('[guide](/zh/docs/)'));
  assert.equal(blogAssetUrl('example/test.webp', { ...snapshot, preview: true }),
    '/.cache/1flowbase-docs/blog/assets/example/test.webp');
});

test('missing, mis-cased and out-of-directory attachments fail before publishing', () => {
  for (const name of ['Test.webp', 'absent.txt', '../../private.txt', 'a%2fb.png']) {
    const source = post('en', '', `[file](../assets/example/${name})`);
    assert.throws(() => renderPost(source, 'en/example.md', snapshot), /Missing or invalid article asset/);
  }
});
