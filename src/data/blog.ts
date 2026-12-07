import type { Locale } from '../config';

export const topicOrder = ['gateway', 'workflows', 'observability', 'field-notes'] as const;
export type BlogTopic = (typeof topicOrder)[number];

export const blogTopics = {
  en: {
    gateway: {
      title: 'AI Gateway & Architecture',
      description: 'Single-binary Rust routing, privacy masking, and production self-hosting.',
      guide: 'smart-routing',
      next: 'Read Smart Routing & Gateway Manual',
      featured: 'self-hosted-ai-gateway-for-small-teams',
    },
    workflows: {
      title: 'Multi-Model Workflows',
      description: 'Compose parallel reviewers and specialized tools into virtual endpoints.',
      guide: 'fusion-workflow',
      next: 'Read Fusion Workflow Manual',
      featured: 'workflow-backed-virtual-models',
    },
    observability: {
      title: 'Agent Observability',
      description: '3-tier run traces, Token BOM cost attribution, and review tooling.',
      guide: 'token-bom',
      next: 'Read Token Cost & Trace Manual',
      featured: 'from-ai-run-logs-to-review-app',
    },
    'field-notes': {
      title: 'App Building Practice',
      description: 'Hands-on patterns for PostgreSQL tables, React UI blocks, and MCP.',
      guide: 'ordered-tree-tables',
      next: 'Read Data Models & React App Manual',
      featured: '',
    },
  },
  zh: {
    gateway: {
      title: 'AI 网关与架构',
      description: 'Rust 单体网关选型、三协议互转、流式脱敏与私有化部署实践。',
      guide: 'smart-routing',
      next: '阅读智能路由与网关手册',
      featured: 'self-hosted-ai-gateway-for-small-teams',
    },
    workflows: {
      title: '多模型工作流',
      description: '把多模型评审、视觉增强与重试策略封装为标准虚拟模型端点。',
      guide: 'fusion-workflow',
      next: '阅读 Fusion 工作流手册',
      featured: 'workflow-backed-virtual-models',
    },
    observability: {
      title: 'Agent 可观测性',
      description: '三层调用轨迹留存、Token BOM 成本核算与运行复盘实践。',
      guide: 'token-bom',
      next: '阅读 Token 成本与轨迹手册',
      featured: 'from-ai-run-logs-to-review-app',
    },
    'field-notes': {
      title: '应用搭建实战',
      description: '围绕 PostgreSQL 数据模型、原生 React 区块与 MCP 协同的工程实践。',
      guide: 'ordered-tree-tables',
      next: '阅读数据模型与开发文档',
      featured: '',
    },
  },
} satisfies Record<Locale, Record<BlogTopic, { title: string; description: string; guide: string; next: string; featured: string }>>;
