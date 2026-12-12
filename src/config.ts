export const SITE = {
  name: '1flowbase',
  homeKeyword: {
    en: 'Rust AI Gateway',
    zh: 'Rust AI 网关',
  },
  homeAnchor: {
    en: '1flowbase',
    zh: '1flowbase',
  },
  repository: 'https://github.com/taichuy/1flowbase',
  docsRepository: 'https://github.com/taichuy/1flowbase_docs',
  websiteRepository: 'https://github.com/taichuy/1flowbase_website',
  websiteDirectory: 'https://github.com/taichuy/1flowbase_website',
  blogDirectory: 'https://github.com/taichuy/1flowbase_website',
  docsDirectory: '/docs/',
  docsSourceDirectory: 'https://github.com/taichuy/1flowbase_docs/blob/main/docs.config.json',
  wiki: 'https://github.com/taichuy/1flowbase_docs',
  issues: 'https://github.com/taichuy/1flowbase/issues',
  license: 'Apache-2.0',
  fdeUpdatedAt: '2026-12-13',
  defaultDescription:
    'Self-host an AI gateway, archive coding sessions in PostgreSQL, and build business apps with 1flowbase. Native packages for Windows, Linux and macOS, plus Docker.',
} as const;

export type Locale = 'en' | 'zh';

export const localePath = (locale: Locale, path = '/') => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'zh' ? `/zh${normalized === '/' ? '/' : normalized}` : normalized;
};
