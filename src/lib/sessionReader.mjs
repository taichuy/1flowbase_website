// A single JSONL transcript. Do not combine provider totals or infer monetary costs.
export function readSession(text) {
  const messages = new Map();
  const calls = new Map();
  const sessions = new Set();
  const formats = new Set();
  let latest, invalid = 0, missing = 0, anonymous = 0;
  const count = n => Number.isSafeInteger(n) && n >= 0 ? n : null;

  function addMessage(role, content, key, line) {
    if (!['user','assistant'].includes(role)) return;
    const body = typeof content === 'string' ? content : Array.isArray(content)
      ? content.filter(part => ['text','input_text','output_text'].includes(part?.type) && typeof part.text === 'string')
          .map(part => part.text).join('\n') : '';
    if (body.trim()) messages.set(key, {role, text:body, line});
  }

  let line = 0;
  for (const row of text.split('\n')) {
    line++;
    if (!row.trim()) continue;
    let e;
    try { e = JSON.parse(row); } catch { invalid++; continue; }
    if (!e || typeof e !== 'object') {invalid++;continue;}
    const p = e.payload;
    if (e.type === 'session_meta' && p?.id) sessions.add(p.id);
    if (e.type === 'response_item' && p?.type === 'message') {
      formats.add('Codex');
      addMessage(p.role, p.content, p.id || line, line);
    }
    if (e.type === 'event_msg' && p?.type === 'token_count') {
      formats.add('Codex');
      // These snapshots overlap. Adding them counts previous turns again.
      if (p.info?.total_token_usage) latest = p.info.total_token_usage;
    }
    if (['user','assistant'].includes(e.type) && e.message) {
      formats.add('Claude Code');
      if (e.sessionId) sessions.add(e.sessionId);
      const msg = e.message;
      addMessage(msg.role || e.type, msg.content, e.uuid || line, line);
      if (e.type !== 'assistant' || msg.model === '<synthetic>') continue;
      if (!msg.id && !e.requestId) {anonymous++;continue;}
      const id = msg.id || e.requestId;
      if (msg.usage || !calls.has(id)) calls.set(id, msg.usage);
    }
  }
  if (sessions.size > 1 || formats.size > 1) return {error:'mixed'};
  if (!formats.size) return {error:'format'};
  const format = [...formats][0];
  const parts = [];
  if (format === 'Codex') {
    const input = count(latest?.input_tokens);
    const cache = count(latest?.cached_input_tokens);
    if (input !== null && cache !== null && cache <= input) {
      parts.push(input-cache, cache);
    } else {
      parts.push(input,null);
    }
    parts.push(count(latest?.output_tokens));
  } else {
    for (const field of ['input_tokens','cache_read_input_tokens','cache_creation_input_tokens','output_tokens']) {
      const values = [...calls.values()].map(usage=>count(usage?.[field]));
      const known = values.filter(n=>n!==null);
      parts.push(known.length ? known.reduce((a,b)=>a+b,0) : null);
      missing += values.length-known.length;
    }
  }
  return {format,parts,invalid,missing,anonymous,messages:[...messages.values()]};
}