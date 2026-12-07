export const SITE = {
  name: '1flowbase',
  homeKeyword: {
    en: 'Rust AI Gateway',
    zh: 'Rust AI 网关',
  },
  homeAnchor: {
    en: '1flowbase — Self-Hosted Rust AI Gateway & App Runtime',
    zh: '1flowbase — Rust 开源 AI 网关与应用开发底座',
  },
  repository: 'https://github.com/taichuy/1flowbase',
  docsRepository: 'https://github.com/taichuy/1flowbase_docs',
  websiteRepository: 'https://github.com/taichuy/1flowbase_website',
  websiteDirectory: 'https://github.com/taichuy/1flowbase_docs',
  blogDirectory: 'https://github.com/taichuy/1flowbase_website',
  docsDirectory: '/docs/',
  docsSourceDirectory: 'https://github.com/taichuy/1flowbase_docs/blob/main/docs.config.json',
  wiki: 'https://github.com/taichuy/1flowbase_docs',
  issues: 'https://github.com/taichuy/1flowbase/issues',
  license: 'Apache-2.0',
  verifiedDate: '2026-12-07',
  defaultDescription:
    '1flowbase is an Apache-2.0 single-binary Rust and PostgreSQL AI & privacy-masking gateway, cross-agent context store, and low-code app runtime for Claude Code, OpenClaw, Codex, Antigravity, and production teams.',
} as const;

export type Locale = 'en' | 'zh';

export const localePath = (locale: Locale, path = '/') => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'zh' ? `/zh${normalized === '/' ? '/' : normalized}` : normalized;
};
