// Run after pnpm build on a machine with a Simplified Chinese font installed.
// These are static share images. The live illustration is HTML/SVG and CSS.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const mark = readFileSync('public/favicon.svg');
const raster = (svg, width) => sharp(svg, {density:192})
  .resize(width, width, {fit:'contain', background:'#00000000'}).png().toBuffer();
const sizes = [16,32,48,64];
const icons = await Promise.all(sizes.map(size=>raster(mark,size)));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1,2);
header.writeUInt16LE(sizes.length,4);
let pos = header.length;
for (const [i,size] of sizes.entries()) {
  const entry = 6+i*16;
  header[entry] = header[entry+1] = size;
  header.writeUInt16LE(1,entry+4);
  header.writeUInt16LE(32,entry+6);
  header.writeUInt32LE(icons[i].length,entry+8);
  header.writeUInt32LE(pos,entry+12);
  pos += icons[i].length;
}
writeFileSync('public/favicon.ico', Buffer.concat([header,...icons]));
await sharp({create:{width:180,height:180,channels:3,background:'#f5fcf9'}})
  .composite([{input:await raster(mark,138)}]).png().toFile('public/apple-touch-icon.png');

const machine = readFileSync('dist/index.html','utf8').match(/<svg class="flow-machine"[^>]*>([\s\S]*?)<\/svg>/)?.[1];
if (!machine) throw new Error('Build the homepage with GatewayIllustration first.');
const scene = machine.replace(/ data-astro-cid-[a-z0-9-]+/g,'')
  .replace(/href="(\/[^"]+\.svg)"/g,(_,file)=>`href="data:image/svg+xml;base64,${readFileSync('public'+file).toString('base64')}"`)
  .replace(/ href=/g,' xlink:href=');
const logo = await raster(mark,52);
for (const zh of [false,true]) {
  const name = 'public/images/og-'+(zh?'zh':'default')+'.png';
  const font = zh?'Microsoft YaHei, Noto Sans CJK SC, sans-serif':'Segoe UI, Arial, sans-serif';
  const card = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="aura" cx=".77" cy=".54" r=".59">
        <stop stop-color="#cef2e5"/><stop offset=".69" stop-color="#f2fbf8"/><stop offset="1" stop-color="white"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#aura)"/>
    <g transform="translate(579 80) scale(.96)">${scene}</g>
    <g font-family="Segoe UI, Arial, sans-serif" fill="#072522">
      <text x="128" y="115" font-size="36" font-weight="700" letter-spacing="-1.6">1flowbase</text>
      <text x="64" y="552" font-size="21" fill="#425c59" font-weight="600">Apache 2.0   ·   Windows   /   macOS   /   Linux   /   Docker</text>
    </g>
    <g font-family="${font}" font-weight="700" font-size="${zh?69:62}" letter-spacing="${zh?-3:-2.8}">
      <text x="60" y="267" fill="#092426">${zh?'切换 AI 助手，':'Switch agents.'}</text>
      <text x="60" y="346" fill="#00775e">${zh?'保留项目记忆。':'Keep your history.'}</text>
    </g>
    <g font-family="${font}" fill="#365550" font-size="26">
      <text x="64" y="416">${zh?'自托管 AI 网关与编程助手会话归档':'A self-hosted AI gateway and session'}</text>
      <text x="64" y="453">${zh?'支持 Claude Code、Codex 等工具':'archive for Claude Code, Codex and more.'}</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(card),{density:144}).resize(1200,630)
    .composite([{input:logo,left:62,top:75}]).png({compressionLevel:9}).toFile(name);
  console.log('Generated '+name);
}
