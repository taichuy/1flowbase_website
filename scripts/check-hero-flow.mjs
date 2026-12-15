import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
const source = await readFile(new URL('../src/components/HeroFlow.astro', import.meta.url), 'utf8');
const nodeSource = await readFile(new URL('../src/components/HeroFlowNode.astro', import.meta.url), 'utf8');
const script = source.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script);
assert.ok(!source.includes('data-flow-toggle'), 'No prominent in-diagram pause control');
assert.ok(source.indexOf('data-motion-control') > source.indexOf('</figure>'), 'Quiet motion switch stays outside diagram');
assert.ok(!source.includes('conic-gradient'), 'No angular projection speed changes');
assert.ok(source.includes('installHeroBeam'), 'Geometry-based beam installed');
assert.ok(!source.includes('<h3>') && !source.includes('<figcaption>'), 'No layer headings or bottom note');
assert.ok(nodeSource.includes('aria-describedby={id}'), 'Every node has an accessible description');
assert.ok(source.includes('prefers-reduced-motion:reduce'));
const js = ts.transpileModule(script.replace(/import \{ installHeroBeam \} from '[^']+';/, ''), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
for (const reduced of [false, true]) {
  for (const savedOff of [false, true]) {
    const events = {}; const flowEvents = {}; const buttonEvents = {}; const controlEvents = {};
    const store = new Map(savedOff ? [['1flowbase:hero-motion','off']] : []);
    let observerCallback;
    const media = { matches: reduced, addEventListener: (_event, fn) => { events.media = fn; }, removeEventListener() {} };
    const control = { checked: false, disabled: false, addEventListener: (event, fn) => { controlEvents[event] = fn; } };
    const status = { dataset: { on:'On',off:'Off',system:'System' }, textContent:'' };
    const widget = { querySelector: selector => selector === '[data-motion-control]' ? control : selector === '[data-motion-status]' ? status : { removeAttribute() {} } };
    const tip = { hidden: true, style: {}, addEventListener() {}, remove() {}, getBoundingClientRect: () => ({width:200,height:40}) };
    const button = { dataset: { description:'Explanation' }, addEventListener: (event, fn) => { buttonEvents[event] = fn; }, getBoundingClientRect: () => ({left:100,top:200,bottom:240,width:120}) };
    const flow = { dataset: {}, closest: () => widget, querySelector: () => tip, querySelectorAll: () => [button], addEventListener: (event, fn) => { flowEvents[event] = fn; }, contains: node => node === button };
    const doc = { hidden:false, activeElement:null, querySelectorAll: () => [flow], body: { appendChild() {} }, addEventListener: (event, fn) => { events[event] = fn; }, removeEventListener() {} };
    class Observer { constructor(fn) { observerCallback = fn; } observe() {} disconnect() {} }
    vm.runInNewContext(js, {
      document: doc,
      installHeroBeam: () => ({ sync() {}, destroy() {} }),
      window: { innerWidth:400,innerHeight:700,matchMedia: () => media, addEventListener() {}, removeEventListener() {} },
      sessionStorage: { getItem: key => store.get(key), setItem: (key, value) => store.set(key, value) },
      IntersectionObserver: Observer, setTimeout: () => 1, clearTimeout() {},
    });
    const isOff = reduced || savedOff;
    assert.equal(flow.dataset.motion, isOff ? 'static' : 'paused');
    observerCallback([{ isIntersecting:true }]);
    assert.equal(flow.dataset.motion, isOff ? 'static' : 'playing');
    if (!isOff) {
      flowEvents.pointerenter({pointerType:'mouse'}); assert.equal(flow.dataset.motion,'paused');
      flowEvents.pointerleave(); assert.equal(flow.dataset.motion,'playing');
      flowEvents.focusin(); assert.equal(flow.dataset.motion,'paused');
      flowEvents.focusout({relatedTarget:null}); assert.equal(flow.dataset.motion,'playing');
      buttonEvents.click(); assert.equal(flow.dataset.motion,'paused'); assert.equal(tip.hidden,false);
      buttonEvents.click(); assert.equal(flow.dataset.motion,'playing'); assert.equal(tip.hidden,true);
      observerCallback([{isIntersecting:false}]); assert.equal(flow.dataset.motion,'paused');
      observerCallback([{isIntersecting:true}]); assert.equal(flow.dataset.motion,'playing');
      doc.hidden=true; events.visibilitychange(); assert.equal(flow.dataset.motion,'paused');
      doc.hidden=false; events.visibilitychange(); assert.equal(flow.dataset.motion,'playing');
    }
    media.matches=true; events.media(); assert.equal(flow.dataset.motion,'static'); assert.equal(control.disabled,true);
    media.matches=false; events.media(); assert.equal(flow.dataset.motion,savedOff?'static':'playing');
    control.checked=false; controlEvents.change(); assert.equal(store.get('1flowbase:hero-motion'),'off');
    flowEvents.pointerleave(); observerCallback([{isIntersecting:true}]);
    media.matches=true; events.media(); media.matches=false; events.media();
    assert.equal(flow.dataset.motion,'static','Hover, visibility or system preference cannot override manual off');
    control.checked=true; controlEvents.change(); assert.equal(flow.dataset.motion,'playing');
    assert.equal(store.get('1flowbase:hero-motion'),'on');
  }
}
// Test actual beam setup, timing, pause/resume and resize with deterministic geometry.
const beamSource = await readFile(new URL('../src/lib/heroBeam.ts', import.meta.url), 'utf8');
const module = { exports: {} };
let resize;
const allAnimations = [];
const element = () => ({ attrs:{}, classList:{add(){}}, setAttribute(k,v){this.attrs[k]=v;}, appendChild(child){this.child=child;}, remove(){}, animate(frames,options){const a={frames,options,currentTime:0,state:'running',play(){this.state='running';},pause(){this.state='paused';},cancel(){this.state='cancelled';}};allAnimations.push(a);return a;} });
vm.runInNewContext(ts.transpileModule(beamSource, {compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText, {exports:module.exports,document:{createElementNS:element},ResizeObserver:class {constructor(fn){resize=fn;}observe(){}disconnect(){}}});
const { BEAM_SPEED, roundedPerimeter, roundedPath, beamSchedule, beamFrames, installHeroBeam } = module.exports;
assert.equal(BEAM_SPEED,260);
assert.ok(Math.abs(roundedPerimeter(100,40,7)-(280-56+14*Math.PI))<1e-9);
assert.equal(roundedPath(100,40), 'M 94 1 A 5 5 0 0 1 99 6 V 34 A 5 5 0 0 1 94 39 H 6 A 5 5 0 0 1 1 34 V 6 A 5 5 0 0 1 6 1 H 94 Z', 'Clockwise loop starts and ends at the upper-right tangent');
const panels = Array.from({length:18},(_,i)=>({width:i===3?475:140+i*2,height:40,appendChild(svg){this.svg=svg;},getBoundingClientRect(){return {width:this.width,height:this.height};}}));
const fixture = {dataset:{motion:'playing'},querySelectorAll:selector=>{assert.equal(selector,'[data-flow-node]');return panels;}};
const beam = installHeroBeam(fixture);
let active = allAnimations.filter(a=>a.state!=='cancelled');
assert.equal(active.length,18,'Exactly one path per actual card');
const check = () => {
  const lengths=panels.map(p=>roundedPerimeter(p.width-2,p.height-2));
  const schedule=beamSchedule(lengths);
  schedule.cards.forEach((card,i)=>{assert.equal(card.start,i? schedule.cards[i-1].start+schedule.cards[i-1].duration:0);assert.ok(Math.abs(card.duration-lengths[i]/260*1000)<1e-9);});
  assert.equal(schedule.cycle,schedule.cards.at(-1).start+schedule.cards.at(-1).duration+2000);
  lengths.forEach((length,i)=>{
    const a=active[i]; assert.equal(a.options.duration,schedule.cycle);assert.equal(a.options.easing,'linear');assert.equal(a.options.iterations,Infinity);
    const dash=Math.min(54,length*.12); const f=beamFrames(length,schedule.cards[i].start,schedule.cycle,dash);
    assert.deepEqual(a.frames,f);
    assert.equal(Number(f[1].strokeDashoffset),dash,'Head begins at path origin');
    assert.ok(Math.abs(dash-Number(f[4].strokeDashoffset)-length)<1e-9,'Head completes exactly one perimeter before next card');
    assert.equal(panels[i].svg.child.attrs.d,roundedPath(panels[i].width,panels[i].height));
    for(let j=2;j<=4;j++){const distance=Number(f[j].strokeDashoffset)-Number(f[j-1].strokeDashoffset);const seconds=(f[j].offset-f[j-1].offset)*schedule.cycle/1000;assert.ok(Math.abs(-distance/seconds-260)<1e-8,'Equal speed during fade, straight edges and turns');}
  });
  for(let time=0;time<schedule.cycle;time+=17){assert.ok(schedule.cards.filter(c=>time>c.start&&time<c.start+c.duration).length<=1,'Never two active cards');}
  return schedule;
};
const before=check();active.forEach(a=>a.currentTime=before.cards[7].start+before.cards[7].duration*.4);
fixture.dataset.motion='paused';beam.sync();const paused=active[0].currentTime;assert.ok(active.every(a=>a.state==='paused'));fixture.dataset.motion='playing';beam.sync();assert.equal(active[0].currentTime,paused,'Resume keeps card and arc position');
panels.forEach((p,i)=>{p.width=i===3?326:155;p.height=70;});resize();active=allAnimations.filter(a=>a.state!=='cancelled');const after=check();assert.ok(Math.abs(active[0].currentTime-(after.cards[7].start+after.cards[7].duration*.4))<1e-8,'Resize preserves card and proportional perimeter position');
fixture.dataset.motion='static';beam.sync();assert.ok(active.every(a=>a.state==='paused'));beam.destroy();assert.ok(allAnimations.every(a=>a.state==='cancelled'));
console.log('PASS: constant 260px/s SVG arc speed, 18 clockwise card loops from upper-right, single-card order, resize continuity, pause/resume, switch/session, hover/focus/tooltip/offscreen/hidden/reduced-motion, legacy beam component');

const machine = await readFile(new URL('../src/components/GatewayIllustration.astro',import.meta.url),'utf8');
assert.ok(machine.includes('prefers-reduced-motion:no-preference'));
const example = await readFile(new URL('../src/components/ExampleTabs.astro',import.meta.url),'utf8');
const tabsScript = example.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const count of [2,3]) {
  let focused;
  const tabs = Array.from({length:count}, (_,i)=>({
    id:'history-tab-'+i, attrs:{}, handlers:{}, tabIndex: -1,
    setAttribute(k,v){this.attrs[k]=v;},
    getAttribute(k){if (k==='aria-controls') return 'panel-'+i;},
    focus(){focused=i;},
    addEventListener(k,fn){this.handlers[k]=fn;},
  }));
  const panels = Object.fromEntries(tabs.map((_,i)=>['panel-'+i,{hidden:i!==0}]));
  const location = {hash:'#history-tab-1'};
  const events = {};
  const window = {addEventListener:(key,fn)=>{events[key]=fn;}};
  const root = {querySelectorAll:()=>tabs,closest:()=>({id:'capabilities'})};
  const doc = { querySelectorAll:selector=>selector==='[data-tabs]'?[root]:[], getElementById:id=>panels[id] };
  vm.runInNewContext(ts.transpileModule(tabsScript,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText, {document:doc,window,location});
  function checkSelected(index) {
    tabs.forEach((tab,i)=>{
      assert.equal(tab.attrs['aria-selected'],String(i===index));
      assert.equal(tab.tabIndex,i===index?0:-1);
      assert.equal(panels['panel-'+i].hidden,i!==index);
    });
  }
  checkSelected(1);
  location.hash = '#capabilities';
  events.hashchange();
  checkSelected(0);
  tabs[1].handlers.click();
  checkSelected(1);
  for (const [key,expected] of [['Home',0],['ArrowLeft',count-1],['ArrowRight',0],['End',count-1]]) {
    const active = tabs.find(t=>t.tabIndex===0);
    active.handlers.keydown({key, preventDefault(){}});
    assert.equal(focused,expected);
    checkSelected(expected);
  }
}

for (const prefix of ['', '/zh']) {
  const html = await readFile(new URL(`../dist${prefix}/index.html`,import.meta.url),'utf8');
  const hero = html.match(/<section class="runtime-hero"[\s\S]*?<\/section>/)?.[0] ?? '';
  const heading = hero.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  assert.equal(heading, prefix ? '用业务变化来量化 Agent 工作任务' : 'Measure AI by business results.');
  assert.ok(hero.replace(/<[^>]*>/g, '').includes(prefix ? '将 AI 的工作记录与增长率、转化率等业务指标关联起来，以MCP 开放给agent让 Agent 的每次决策都可量化、可追溯、可复盘。' : 'conversion rates and delivery times'));
  assert.ok(!hero.includes('data-filter') && !hero.includes('data-reset'));
  for (const control of ['data-growth','data-value','data-gain','data-views','data-visitors','data-play','data-day="6"','fill-views','fill-visitors','class="reveal']) assert.ok(hero.includes(control),control);
  assert.ok(html.includes('id="why-loop"') && html.includes('loop-reasons') && html.includes('loop-diagram-card'));
  const tour = html.slice(html.indexOf('id="tour"'),html.indexOf('id="comparison"'));
  let previous = -1;
  for (const [scene,count] of Object.entries({logs:4,app:5,memory:3,team:4,gateway:3,plugins:3,wechat:3,privacy:3})) {
    const index = tour.indexOf(`data-studio="${scene}"`);
    assert.ok(index>previous,scene);
    previous=index;
    assert.equal(tour.split(`aria-controls="tour-panel-${scene}"`).length-1,count);
    assert.ok(tour.includes(`id="tour-panel-${scene}"`));
  }
  assert.ok(!tour.includes('tour-banner') && !tour.includes('@taichuy/ssh'));
  for (const file of ['history','trace','collector','react','tools','traffic','quota','routing','umami','reply','audit']) {
    assert.ok(tour.includes('data-choice="'+file+'"'),file);
  }
  assert.ok(!/<(?:img|picture)\b|\.webp/i.test(tour));
  assert.equal(tour.split('<button type="button" data-tour-expand').length-1,8);
  for (const id of ['capabilities','gateway','privacy','templates','memory','team','extensions']) {
    assert.ok(html.includes(`href="${prefix}/#${id}"`) && tour.includes(`id="${id}"`),id);
  }
  for (const id of ['scenarios','architecture','free-tools','mcp-engine','explore','comparison','faq','get-started']) assert.ok(html.includes(`id="${id}"`),id);
  assert.ok(html.indexOf('id="faq"')<html.indexOf('id="get-started"'));
  assert.equal(html.split('class="faq-item"').length-1,9);
  const sharePath = `/images/og-home-results-${prefix ? 'zh' : 'en'}-v2.png`;
  for (const tag of ['og:image', 'twitter:image']) {
    assert.ok(html.includes(`"${tag}" content="https://1flowbase.taichuy.com${sharePath}"`));
    assert.ok(html.includes(`"${tag}:alt" content="1flowbase`));
  }
  const card = await readFile(new URL(`../dist${sharePath}`, import.meta.url));
  assert.equal(card.readUInt32BE(16),1200);
  assert.equal(card.readUInt32BE(20),630);
  for (const location of ['hero', 'closing']) {
    const link = html.match(/<a\s[^>]+>/g)?.find(tag => tag.includes('data-intent="star"') && tag.includes(`data-link-location="${location}"`));
    assert.ok(link?.includes('href="https://github.com/taichuy/1flowbase"'), location);
  }
  assert.ok(hero.includes('href="#get-started"')&&hero.includes('data-local-install'));
  assert.ok(html.includes('BOOTSTRAP_ROOT_PASSWORD') && html.includes('.env'), 'First launch password instructions');
  assert.ok(hero.includes('preload="none"') && !/<video[^>]*\ssrc=/.test(hero), 'Video stays on demand');
  assert.equal((hero.match(/data-download-os="/g)??[]).length,5);
  assert.ok(html.includes(`href="${prefix}/docs/agent-logs-local/"`));
  assert.ok(html.includes(`href="${prefix}/templates/ai-gateway-form-router/"`));
  assert.ok(html.includes(prefix?'示例数据':'Sample data'));
  for (const text of ['5,310','2,660','Umami','MCP']) assert.ok(html.includes(text),text);
  for (const [group,count] of Object.entries({install:3})) {
    for(let i=0;i<count;i++) {
      assert.ok(html.includes(`aria-controls="${group}-panel-${i}"`));
      assert.ok(html.includes(`id="${group}-panel-${i}"`));
      assert.ok(html.includes(`aria-labelledby="${group}-tab-${i}"`));
    }
  }
  const header = html.match(/<header[^>]*>[\s\S]*?<\/header>/)?.[0] ?? '';
  for (const view of ['desktop','mobile']) {
    for (const group of ['product','solutions','docs','community']) {
      assert.ok(header.includes(`id="${view}-${group}-panel"`));
    }
    assert.ok(!header.includes(`id="${view}-resources-panel"`));
    const docs = header.split(`id="${view}-docs-panel"`)[1].split(`aria-controls="${view}-community-panel"`)[0];
    assert.ok(docs.includes(`href="${prefix}/license/"`) && docs.includes(prefix?'社区版协议':'community license'));
  }
  assert.ok(html.includes('data-link-location="header"'));
  assert.match(html, /<a[^>]+href="https:\/\/github.com\/taichuy\/1flowbase"[^>]+data-intent="star"/);
}
console.log('PASS: two locales, business loop overview, product demos, team settings, plugins, FAQ, GitHub Star links, lazy video, and five packages');
