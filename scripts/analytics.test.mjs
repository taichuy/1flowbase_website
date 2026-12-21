import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { entryContext, eventFor, githubDestination, orderLessonClick, pageContext, setupAnalytics } from '../src/lib/analytics.ts';

const root = 'https://github.com/taichuy/1flowbase';
const home = 'https://1flowbase.taichuy.com';
const mockStorage = () => {
  const store = new Map();
  return { getItem: key => store.get(key), setItem: (key, val) => store.set(key, val) };
};

test('only the exact GitHub project URL counts, including fragments and trailing slash', () => {
  for (const href of [root, root + '/', root + '/?ref=docs#quick-start', root.toUpperCase()]) {
    const url = new URL(href);
    assert.equal(eventFor(url), 'github_repo_click');
    assert.equal(githubDestination(url).is_repository_landing, true);
  }
  assert.equal(githubDestination(new URL(root + '?test=1#quick-start')).target_anchor, 'quick-start');
  for (const url of ['https://github.com.example.org/taichuy/1flowbase', 'https://github.com:9090/taichuy/1flowbase', home, 'mailto:info@example.com']) {
    assert.equal(eventFor(new URL(url)), null);
  }
});

test('source, docs, releases, plugins and issues are separate from repository visits', () => {
  for (const [suffix, expected] of [
    ['/blob/main/src/main.rs','source'], ['/blob/main/docs/setup.md','docs'], ['/issues/5','issues'],
    ['/releases/latest','release'], ['_docs','docs'], ['-official-plugins','plugin'], ['-lookalike','other'],
  ]) {
    const url = new URL(root + suffix);
    assert.equal(githubDestination(url).target_type, expected);
    assert.equal(eventFor(url), 'github_resource_click');
  }
  assert.equal(eventFor(new URL(root + '/releases/latest/download/1flowbase-windows-x64.zip')), 'download_binary_click');
  assert.equal(eventFor(new URL(root + '/releases/latest'), 'download_binary_click'), 'github_resource_click');
  assert.equal(eventFor(new URL(root + '-official-plugins/releases/download/v1/test.zip')), 'github_resource_click');
  assert.equal(eventFor(new URL(home + '/#get-started'), 'jump_docker_deploy'), 'jump_docker_deploy');
  assert.equal(eventFor(null, 'copy_docker_command'), 'copy_docker_command');
});

test('Google landing survives an internal page change without persisting searches', () => {
  const storage = mockStorage();
  const first = new URL(home + '/docs/agent-logs-local/?ignored=private');
  const entry = entryContext(first, 'https://www.google.com/search?q=private', storage, 100);
  assert.equal(entry.entry_source, 'google');
  assert.equal(entry.entry_channel, 'google_referral');
  assert.equal(entry.entry_language, 'en');
  assert.doesNotMatch(JSON.stringify(entry), /private/);
  assert.deepEqual(entryContext(new URL(home + '/templates/'), first.href, storage, 500), entry);
  assert.equal(entryContext(new URL(home), '', storage, 1800501).entry_source, 'direct_or_unknown');
  assert.equal(entryContext(first, 'https://search.google.com/search-console').entry_source, 'search_console');
  assert.notEqual(entryContext(first, 'https://www.google.com.unrelated.site').entry_source, 'google');
  assert.equal(entryContext(first, 'https://www.google.co.uk').entry_source, 'google');
});

test('README campaign replaces the previous visit, with locale and task kept separate', () => {
  const storage = mockStorage();
  entryContext(new URL(home), 'https://google.com/', storage);
  const fromReadme = new URL(home + '/zh/?utm_source=github&utm_medium=readme_cn&utm_content=privacy_demo#privacy');
  const landing = entryContext(fromReadme, '', storage);
  const next = new URL(home + '/zh/templates/cross-agent-memory-wiki/');
  assert.equal(landing.entry_source, 'github');
  assert.equal(landing.entry_utm_medium, 'readme_cn');
  assert.equal(landing.entry_utm_content, 'privacy_demo');
  assert.equal(landing.entry_language, 'zh-CN');
  assert.deepEqual(entryContext(next, fromReadme.href, storage), landing);
  assert.equal(pageContext(next.pathname).page_language, 'zh-CN');
  assert.equal(pageContext(next.pathname).task, 'history');
  assert.equal(pageContext(next.pathname).page_type, 'template');
  assert.equal(pageContext('/docs/agent-logs-local/').page_type, 'guide');
  assert.equal(pageContext('/').page_type, 'home');
  assert.equal(entryContext(next, 'https://google.com/', storage).entry_source, 'google');
});

test('lesson clicks are same-origin only and keep no pasted data', () => {
  const src = new URL(home + '/docs/');
  for (const prefix of ['', '/zh']) {
    for (const [slug,expected] of [['first-order-table','order_guide_start'],['order-entry-page','order_page_open'],['order-lookup-mcp','order_verify_open']]) {
      const dest = new URL(home + prefix + '/docs/' + slug + '/?ignored=private#example');
      assert.equal(pageContext(dest.pathname).task, 'orders');
      assert.equal(orderLessonClick(src, dest), expected);
      assert.equal(orderLessonClick(dest, dest), undefined);
      assert.equal(orderLessonClick(src, new URL(dest.pathname, 'https://example.invalid')), undefined);
    }
  }
  assert.equal(orderLessonClick(src, null), undefined);
  assert.equal(orderLessonClick(src, new URL(home + '/docs/quickstart-mcp/')), undefined);
  assert.equal(pageContext('/zh/docs/glm-vision/').task, 'vision');
});

test('blocked storage does not break attribution', () => {
  const blocked = { getItem() { throw new Error('storage denied'); } };
  assert.equal(entryContext(new URL(home), '', blocked).entry_source, 'direct_or_unknown');
});

test('one Umami event per eligible click, including middle click, without a PostHog key', t => {
  const events = [];
  const listeners = {};
  class Element { closest(selector) { return selector.startsWith('a[') ? this : null; } }
  class Anchor extends Element {
    constructor(href, dataset) { super(); this.href = href; this.dataset = dataset; }
  }
  const globals = {
    window: {sessionStorage: mockStorage(), umami: {track: (name, properties) => events.push({name, properties})}},
    location: new URL(home + '/docs/agent-logs-local/'),
    document: { title:'Test', referrer:'https://www.google.com/', addEventListener(event, fn) { (listeners[event] ??= []).push(fn); } },
    Element, HTMLAnchorElement: Anchor,
  };
  for (const [key,value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value, configurable:true});
    t.after(() => previous ? Object.defineProperty(globalThis,key,previous) : delete globalThis[key]);
  }
  setupAnalytics();
  setupAnalytics();
  const click = (type,button,target,defaultPrevented = false) => listeners[type].forEach(listener => listener({type,button,target,defaultPrevented}));
  const header = new Anchor(root, {linkLocation:'header'});
  click('click',0,header);
  click('auxclick',1,new Anchor(root + '#quick-start',{linkLocation:'footer'}));
  click('auxclick',2,header);
  click('click',0,new Anchor(root + '-official-plugins',{}));
  click('click',0,new Anchor(root + '/releases/latest',{action:'download_binary_click'}),true);
  click('click',0,new Anchor(root + '/releases/latest/download/1flowbase-windows-x64.zip',{action:'download_binary_click'}));
  click('click',0,new Anchor(home + '/#get-started',{action:'jump_docker_deploy'}));
  assert.deepEqual(events.map(e=>e.name), ['github_repo_click','github_repo_click','github_resource_click','download_binary_click','jump_docker_deploy']);
  assert.equal(events[0].properties.link_location,'header');
  assert.equal(events[1].properties.link_location,'footer');
  assert.ok(events.every(e=>e.properties.entry_source === 'google'));
});

const attribution = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8')
  .match(/<script is:inline data-campaign-attribution>([\s\S]*?)<\/script>/)[1];
const landing = home + '/blog/codex-mcp-invalid-transport/';
function loadHook(search, window = {}) {
  runInNewContext(attribution, { window, location: new URL(landing + search), URLSearchParams });
  return window.umamiConfig?.beforeSend;
}

test('attribute one automatic landing view without sending an extra pageview', () => {
  const window = { umamiConfig: { custom: true } };
  const hook = loadHook('?utm_source=X&utm_medium=Social&utm_campaign=Verify&utm_content=A-1&q=secret&utm_term=x#frag', window);
  assert.equal(loadHook('?ref=other', window), hook);
  assert.equal(window.umamiConfig.custom, true);
  const view = { url: landing };
  const click = { ...view, name: 'link_click' };
  assert.equal(hook('event', click), click);
  assert.equal(hook('identify', view), view);
  assert.equal(hook('event', view).url, landing + '?utm_source=x&utm_medium=social&utm_campaign=verify&utm_content=a-1');
  assert.equal(hook('event', view), view);
  assert.equal(hook('event', { url: home }).url, home);
});

test('accept ref alone or source with medium or campaign, reject repeated and invalid labels', () => {
  for (const query of ['ref=dev.to', 'utm_source=x&utm_medium=social', 'utm_source=x&utm_campaign=launch']) {
    assert.equal(loadHook('?' + query + '&utm_content=bad%20text&q=x#frag')('event', { url: landing }).url, landing + '?' + query);
  }
  for (const query of ['ref=x&ref=x', 'ref=-x', 'ref=' + 'a'.repeat(65), 'utm_source=x', 'utm_campaign=x', 'utm_source=a&utm_source=b&utm_medium=x']) {
    assert.equal(loadHook('?' + query), undefined);
  }
  const hook = loadHook('?ref=X');
  assert.equal(hook('event', { url: home }).url, home);
  assert.equal(hook('event', { url: landing }).url, landing);
});
