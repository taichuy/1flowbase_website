import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outPath = path.join(root, 'public', 'images', 'og-default.png');
const logoSvgPath = path.join(root, 'public', 'favicon.svg');
const productShotPath = path.join(root, 'src', 'assets', 'product', 'workflow-editor.png');

const W = 1200;
const H = 630;

// Background + crisp editorial typography on left, clean framed real screenshot slot on right
const bgSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#041914"/>
      <stop offset="55%" stop-color="#062820"/>
      <stop offset="100%" stop-color="#071f2b"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.18" cy="0.18" r="0.55">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.88" cy="0.85" r="0.52">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#a7f3d0" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glow1)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <!-- Top-left brand text (logo PNG composited at x=64, y=56, 48x48) -->
  <text x="126" y="92" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="800" fill="#ffffff" letter-spacing="-0.5">1flowbase</text>

  <!-- Badge pill -->
  <rect x="64" y="132" width="372" height="34" rx="17" fill="#0d3b2e" stroke="#10b981" stroke-opacity="0.5" stroke-width="1.2"/>
  <circle cx="84" cy="149" r="4.5" fill="#34d399"/>
  <text x="98" y="154" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#a7f3d0">Apache-2.0 · Single Rust Binary + PostgreSQL</text>

  <!-- Main Headline -->
  <text x="64" y="232" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="#ffffff" letter-spacing="-1.2">Rust AI Gateway</text>
  <text x="64" y="298" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="#5eead4" letter-spacing="-1.2">&amp; MCP App Runtime</text>

  <!-- Subtitle -->
  <text x="64" y="352" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="500" fill="#cbd5e1">Self-hosted alternative to Python LLM proxies.</text>
  <text x="64" y="384" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="500" fill="#cbd5e1">Built for Claude Code, OpenClaw, Codex &amp; teams.</text>

  <!-- Feature pills -->
  <g font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700">
    <rect x="64" y="424" width="182" height="38" rx="10" fill="#0b2f26" stroke="#2dd4bf" stroke-opacity="0.35"/>
    <text x="82" y="448" fill="#d1fae5">3-Protocol Routing</text>

    <rect x="258" y="424" width="214" height="38" rx="10" fill="#0b2f26" stroke="#2dd4bf" stroke-opacity="0.35"/>
    <text x="276" y="448" fill="#d1fae5">4-Tool MCP (-98.6%)</text>

    <rect x="64" y="474" width="218" height="38" rx="10" fill="#0b2f26" stroke="#38bdf8" stroke-opacity="0.35"/>
    <text x="82" y="498" fill="#e0f2fe">3-Tier Postgres Traces</text>

    <rect x="294" y="474" width="178" height="38" rx="10" fill="#0b2f26" stroke="#38bdf8" stroke-opacity="0.35"/>
    <text x="312" y="498" fill="#e0f2fe">React TSX + RBAC</text>
  </g>

  <!-- Bottom footer URL & GitHub -->
  <line x1="64" y1="548" x2="1136" y2="548" stroke="#94a3b8" stroke-opacity="0.22" stroke-width="1"/>
  <text x="64" y="586" font-family="Consolas, monospace" font-size="18" font-weight="700" fill="#6ee7b7">1flowbase.taichuy.com</text>
  <text x="842" y="586" font-family="Consolas, monospace" font-size="18" font-weight="700" fill="#e2e8f0">github.com/taichuy/1flowbase</text>

  <!-- Right preview window frame -->
  <rect x="642" y="86" width="496" height="420" rx="18" fill="#0f2922" stroke="#34d399" stroke-opacity="0.38" stroke-width="1.5"/>
  <circle cx="668" cy="108" r="5" fill="#fb7185"/>
  <circle cx="686" cy="108" r="5" fill="#fbbf24"/>
  <circle cx="704" cy="108" r="5" fill="#34d399"/>
  <text x="726" y="113" font-family="Consolas, monospace" font-size="13" fill="#94a3b8">1flowbase · Smart Routing &amp; Virtual Models</text>
</svg>
`;

const logoPng = await sharp(logoSvgPath).resize(48, 48).png().toBuffer();

// Prepare crisp rounded crop of real workflow-editor screenshot for the right frame (476 x 364)
const shotW = 476;
const shotH = 364;
const roundMask = Buffer.from(
  `<svg width="${shotW}" height="${shotH}"><rect x="0" y="0" width="${shotW}" height="${shotH}" rx="12" ry="12" fill="#fff"/></svg>`
);
const shotPng = await sharp(productShotPath)
  .resize(shotW, shotH, { fit: 'cover', position: 'left top' })
  .composite([{ input: roundMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(bgSvg))
  .composite([
    { input: logoPng, left: 64, top: 56 },
    { input: shotPng, left: 652, top: 132 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(outPath);

const stat = fs.statSync(outPath);
console.log(`Generated ${outPath} (${W}x${H}, ${(stat.size / 1024).toFixed(1)} KB)`);
