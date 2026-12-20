type Properties = Record<string, string | number | boolean>;
type AnalyticsWindow = Window & {
  umami?: { track(event: string, properties: Properties): void };
  posthog?: { capture(event: string, properties: Properties, options?: { transport: 'sendBeacon' }): void };
  websiteAnalyticsStarted?: boolean;
};

const entryKey = '1flowbase.analytics.entry.v2';
const idleTimeout = 30 * 60 * 1000;
const tag = (value: string | null) => value && /^[\w.-]{1,64}$/.test(value) ? value.toLowerCase() : '';

function referrerHost(referrer: string) {
  try { return new URL(referrer).hostname; } catch { return ''; }
}

export function entryContext(url: URL, referrer: string, storage?: Storage, now = Date.now()) {
  const host = referrerHost(referrer);
  const source = tag(url.searchParams.get('utm_source') || url.searchParams.get('ref'));
  const internal = host === url.hostname;
  const channel = source || (host === 'search.google.com' ? 'search_console'
    : /^(?:www\.)?google\.(?:[a-z]{2,3}|(?:co|com)\.[a-z]{2})$/.test(host) ? 'google'
    : host === 'github.com' ? 'github'
    : internal ? 'internal'
    : host || 'direct_or_unknown');
  const fresh = {
    entry_path: url.pathname,
    entry_language: url.pathname.startsWith('/zh/') ? 'zh-CN' : 'en',
    entry_referrer_host: host,
    entry_source: channel,
    entry_channel: source ? 'campaign' : channel === 'google' ? 'google_referral'
      : internal ? 'internal' : host ? 'referral' : 'direct_or_unknown',
    entry_utm_source: source,
    entry_utm_medium: tag(url.searchParams.get('utm_medium')),
    entry_utm_campaign: tag(url.searchParams.get('utm_campaign')),
    entry_utm_content: tag(url.searchParams.get('utm_content')),
  };
  let entry = fresh;
  try {
    // Keep a single entry across internal navigation. Never save URL queries or free-text search terms.
    const previous = JSON.parse(storage?.getItem(entryKey) || 'null');
    if (!source && (!host || internal) && previous && now - previous.time < idleTimeout
      && Object.keys(fresh).every(key => typeof previous.entry?.[key] === 'string')) {
      entry = Object.fromEntries(Object.keys(fresh).map(key => [key, previous.entry[key]])) as typeof fresh;
    }
    storage?.setItem(entryKey, JSON.stringify({ time: now, entry }));
  } catch { /* Browsing works without storage. */ }
  return entry;
}

export function pageContext(pathname: string) {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '') || '/';
  const [, section, slug] = path.split('/');
  const type = !section ? 'home'
    : section === 'blog' ? (slug ? 'blog_article' : 'blog_index')
    : section === 'docs' ? (slug ? 'guide' : 'docs_index')
    : section === 'templates' ? (slug ? 'template' : 'templates_index')
    : section === 'alternatives' ? (slug ? 'comparison' : 'comparisons_index') : 'page';
  const task = /agent-logs|memory-wiki|project-tracker|log-structure/.test(path) ? 'history'
    : /privacy|masking/.test(path) ? 'privacy'
    : /docker|install/.test(path) ? 'install'
    : /gateway|smart-routing|fusion-workflow/.test(path) ? 'gateway'
    : /\/docs\/(first-order-table|order-entry-page|order-lookup-mcp)$/.test(path) ? 'orders'
    : /glm-vision/.test(path) ? 'vision'
    : /mcp/.test(path) ? 'mcp' : /wechat/.test(path) ? 'wechat' : 'explore';
  return { page_path: pathname, page_type: type, page_language: pathname.startsWith('/zh/') ? 'zh-CN' : 'en', task };
}

export function githubDestination(url: URL) {
  if (!['https:', 'http:'].includes(url.protocol) || url.port || url.username || url.password ||
    !['github.com', 'raw.githubusercontent.com'].includes(url.hostname)) return null;
  const path = url.pathname.replace(/\/+$/, '').toLowerCase();
  const [, owner, repo, area] = path.split('/');
  const project = owner === 'taichuy' && repo === '1flowbase';
  const root = url.hostname === 'github.com' && path === '/taichuy/1flowbase';
  const type = root ? 'repository'
    : repo === '1flowbase_docs' ? 'docs'
    : repo === '1flowbase-official-plugins' ? 'plugin'
    : area === 'releases' ? 'release'
    : area === 'issues' ? 'issues'
    : project && /\/(?:main|dev|latest)\/docs\//.test(path) ? 'docs'
    : project ? 'source' : 'other';
  return {
    repository: [owner,repo].filter(Boolean).join('/'),
    target_type: type,
    target_anchor: tag(url.hash.slice(1)),
    is_project_repository: project,
    is_repository_landing: root,
  };
}

export function eventFor(url: URL | null, action?: string) {
  const destination = url && githubDestination(url);
  if (destination?.is_repository_landing) return 'github_repo_click';
  if (action && action !== 'download_binary_click') return action;
  if (!destination) return null;
  if (destination.is_project_repository && destination.target_type === 'release' && url?.pathname.includes('/download/')) return 'download_binary_click';
  return 'github_resource_click';
}

// Track clicks into the three lessons, including links written in Markdown.
// These are navigation signals only. Never capture form values or query strings.
export function orderLessonClick(from: URL, to: URL | null) {
  if (!to || from.origin !== to.origin || from.pathname === to.pathname) return;
  switch (to.pathname.replace(/^\/zh\//, '/')) {
    case '/docs/first-order-table/': return 'order_guide_start';
    case '/docs/order-entry-page/': return 'order_page_open';
    case '/docs/order-lookup-mcp/': return 'order_verify_open';
  }
}

/** One outbound event per action. A GitHub visit cannot establish whether the visitor starred the repository. */
export function setupAnalytics() {
  const client = window as AnalyticsWindow;
  if (client.websiteAnalyticsStarted) return;
  client.websiteAnalyticsStarted = true;
  const url = new URL(location.href);
  let storage: Storage | undefined;
  try { storage = window.sessionStorage; } catch { /* Access may be restricted. */ }
  const context = {
    ...entryContext(url, document.referrer, storage),
    ...pageContext(url.pathname),
  };
  const properties: Properties = {
    ...context,
    page_view_id: crypto.randomUUID?.() || '',
    page_url: url.origin + url.pathname,
    page_title: document.title,
    referrer_host: referrerHost(document.referrer),
    ...(context.page_type === 'blog_article' ? { blog_slug: url.pathname.split('/').at(-2) || '' } : {}),
  };

  const capturePostHog = (event: string, extra: Properties = {}, beacon = false) => {
    try {
      client.posthog?.capture(event, { ...properties, ...extra }, beacon ? { transport: 'sendBeacon' } : undefined);
    } catch { /* Analytics must never interrupt navigation or reading. */ }
  };

  capturePostHog('$pageview');
  if (context.page_type === 'blog_article') capturePostHog('blog_viewed');
  if (context.page_type === 'blog_index') capturePostHog('blog_index_viewed');

  function trackAction(event: MouseEvent) {
    if (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0) return;
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('a[href],button[data-action]');
    if (!target) return;
    const { action, linkLocation, intent, os, arch, channel, example, index } = target.dataset;
    if (event.defaultPrevented && action !== 'watch_demo_open') return;
    let destination: URL | null = null;
    if (target instanceof HTMLAnchorElement) {
      try { destination = new URL(target.href, location.href); } catch { return; }
    } else if (event.type === 'auxclick') return;
    const name = eventFor(destination, action || orderLessonClick(url, destination));
    if (!name) return;
    const info = destination && githubDestination(destination);
    const locationTag = linkLocation || (target.closest('header.site-header') ? 'header' : target.closest('footer') ? 'footer' : 'content');
    const extra: Properties = {
      ...info,
      link_location: locationTag,
      intent: intent || (name === 'github_repo_click' ? 'visit' : action || 'resource'),
      ...(os && { os }), ...(arch && { arch }), ...(channel && { channel }),
      ...(example && { example }), ...(index && { index }),
    };
    capturePostHog(name, extra, true);
    try { client.umami?.track(name, { ...context, ...extra }); } catch { /* Tracking is optional. */ }
  }
  document.addEventListener('click', trackAction);
  document.addEventListener('auxclick', trackAction);

  if (!client.posthog) return;

  let visibleSince: number | null = document.visibilityState === 'visible' ? performance.now() : null;
  let totalVisibleMs = 0;
  let segment = 0;
  const flush = (reason: string, resume: boolean) => {
    if (visibleSince === null) return;
    const now = performance.now();
    const duration = Math.max(0, now - visibleSince);
    visibleSince = resume ? now : null;
    if (duration < 1) return;
    totalVisibleMs += duration;
    capturePostHog('page_engagement', {
      duration_seconds: duration / 1000, total_visible_seconds: totalVisibleMs / 1000,
      segment_index: ++segment, reason,
    }, true);
  };
  window.setInterval(() => flush('heartbeat', document.visibilityState === 'visible'), 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush('hidden', false);
    else if (visibleSince === null) visibleSince = performance.now();
  });
  window.addEventListener('pagehide', () => flush('pagehide', false));
  window.addEventListener('pageshow', () => {
    if (document.visibilityState === 'visible' && visibleSince === null) visibleSince = performance.now();
  });
}
