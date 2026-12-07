#!/usr/bin/env node
/**
 * Submit all URLs from the live sitemap.xml to IndexNow (Bing, Yandex, Naver, Seznam, ChatGPT Search).
 * Usage: node scripts/submit-indexnow.mjs
 */

const HOST = '1flowbase.taichuy.com';
const KEY = 'a4f7c92e1b8d4e6fa30c5d8e7b2a91f4';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function main() {
  const keyRes = await fetch(KEY_LOCATION);
  if (!keyRes.ok) {
    throw new Error(`IndexNow key file not reachable at ${KEY_LOCATION} (HTTP ${keyRes.status})`);
  }
  const keyText = (await keyRes.text()).trim();
  if (keyText !== KEY) {
    throw new Error(`IndexNow key mismatch at ${KEY_LOCATION}`);
  }

  const smRes = await fetch(SITEMAP_URL);
  if (!smRes.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL} (HTTP ${smRes.status})`);
  }
  const xml = await smRes.text();
  const urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim()).filter(Boolean);
  if (urlList.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text().catch(() => '');
  console.log(`[indexnow] submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(`[indexnow] response: ${body.slice(0, 300)}`);

  if (!res.ok && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[indexnow] error:', err.message);
  process.exitCode = 1;
});
