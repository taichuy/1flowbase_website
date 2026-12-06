export const SITE = {
  name: '1flowbase',
  homeKeyword: {
    en: 'Rust AI Gateway',
    zh: 'Rust AI 网关',
  },
  homeAnchor: {
    en: '1flowbase — Self-Hosted Rust AI & MCP Gateway',
    zh: '1flowbase — Rust 开源自托管 AI 网关与 MCP 应用底座',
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
  verifiedDate: '2026-12-06',
  defaultDescription:
    '1flowbase is an Apache-2.0, single-binary Rust and PostgreSQL AI Gateway, Progressive MCP engine, and app runtime for Claude Code, OpenClaw, Codex, and production teams.',
} as const;

export type Locale = 'en' | 'zh';

export const localePath = (locale: Locale, path = '/') => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'zh' ? `/zh${normalized === '/' ? '/' : normalized}` : normalized;
};
