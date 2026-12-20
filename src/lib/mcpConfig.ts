// This utility only builds a standalone Codex HTTP entry. Never accept or fetch a token.
export function codexHttpEntry(name: string, address: string, useToken: boolean) {
  if (!/^[a-zA-Z0-9_][a-zA-Z0-9_-]*$/.test(name)) return { error: 'name' } as const;
  // Only bare service endpoints, no credentials, signed URLs, pasted headers or control characters.
  if (!/^https?:\/\/[^/?#@\\\s]+(?:\/[a-zA-Z0-9._~/-]*)?$/i.test(address)) return { error: 'address' } as const;
  let url: URL;
  try { url = new URL(address); } catch { return { error: 'address' } as const; }
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !local) return { error: 'https' } as const;
  if (/\/\.\.?(?:\/|$)/.test(address)) return { error: 'address' } as const;
  const lines = [`[mcp_servers.${name}]`, `url = ${JSON.stringify(url.href)}`];
  if (useToken) lines.push('bearer_token_env_var = "ORDERS_MCP_TOKEN"');
  return { text: lines.join('\n') } as const;
}
