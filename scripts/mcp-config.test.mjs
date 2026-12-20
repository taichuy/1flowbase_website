import assert from 'node:assert/strict';
import { test } from 'node:test';
import { codexHttpEntry } from '../src/lib/mcpConfig.ts';

test('a new Codex entry declares a single HTTP transport and optional environment variable', () => {
  assert.equal(codexHttpEntry('orders_demo', 'https://example.invalid/mcp', true).text,
    '[mcp_servers.orders_demo]\nurl = "https://example.invalid/mcp"\nbearer_token_env_var = "ORDERS_MCP_TOKEN"');
  for (const host of ['127.0.0.1', 'localhost', '[::1]']) {
    const url = `http://${host}:7800/mcp/orders-demo`;
    assert.equal(codexHttpEntry('orders-demo', url, false).text, `[mcp_servers.orders-demo]\nurl = "${url}"`);
  }
});

test('reject unsupported inputs instead of emitting a broken or credential-bearing example', () => {
  for (const url of ['http://example.org/mcp', 'https://user:pass@example.org', 'file:///private',
    'https://example.org/x?key=secret', 'https://example.org/#secret', 'https://example.org/x/../b',
    'https://example.org/\nfoo', 'https://example.org/"\ncommand="foo"', 'https://', '']) {
    assert.ok(codexHttpEntry('test', url, true).error, url);
  }
  for (const name of ['', 'name.other', 'odd space', 'unsafe]\ncommand = "bad"', '-test']) {
    assert.equal(codexHttpEntry(name, 'https://example.org/mcp', false).error, 'name');
  }
});
