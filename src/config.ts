export const SITE = {
  name: '1flowbase',
  homeKeyword: {
    en: 'Enterprise AI Platform',
    zh: '企业 AI 应用底座',
  },
  homeAnchor: {
    en: '1flowbase Enterprise AI Platform',
    zh: '1flowbase 企业 AI 应用底座',
  },
  repository: 'https://github.com/taichuy/1flowbase',
  websiteRepository: 'https://github.com/taichuy/1flowbase_website',
  websiteDirectory: 'https://github.com/taichuy/1flowbase_website/wiki',
  blogDirectory: 'https://github.com/taichuy/1flowbase_website/wiki#blog-directory',
  docsDirectory: '/docs/',
  docsSourceDirectory: 'https://github.com/taichuy/1flowbase_website/wiki/Documentation-Directory',
  wiki: 'https://github.com/taichuy/1flowbase/wiki',
  issues: 'https://github.com/taichuy/1flowbase/issues',
  license: 'Apache-2.0',
  verifiedDate: '2026-11-26',
  defaultDescription:
    '1flowbase is an open-source, self-hosted Enterprise AI Platform in Rust and PostgreSQL unifying AI Gateway routing, dynamic tables, React TSX UIs, Progressive MCP, and RBAC.',
} as const;

export type Locale = 'en' | 'zh';

export const localePath = (locale: Locale, path = '/') => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'zh' ? `/zh${normalized === '/' ? '/' : normalized}` : normalized;
};
