// Included with sessionReader in the local-only iframe. Never interpolate transcript HTML.
const zh = document.documentElement.lang === 'zh';
const t = (cn,en)=>zh?cn:en;
const sample = [
  {type:'user',message:{role:'user',content:t('Bay Books 的订单什么时候到？','When will the Bay Books order arrive?')}},
  {type:'assistant',message:{id:'a',role:'assistant',content:[{type:'text',text:t('订单 #1048 已发货，预计周五送达。','Order #1048 shipped and is due Friday.')}],usage:{input_tokens:1600,cache_read_input_tokens:700,cache_creation_input_tokens:300,output_tokens:600}}},
  {type:'user',message:{role:'user',content:t('请再确认一下日期。','Can you double-check the date?')}},
  {type:'assistant',message:{id:'b',role:'assistant',content:[{type:'text',text:t('发货记录写的是周五，实际以签收为准。','The shipping record says Friday. Delivery may change.')}],usage:{input_tokens:400,cache_read_input_tokens:1600,cache_creation_input_tokens:0,output_tokens:200}}}
].map(row=>JSON.stringify(row)).join('\n');
const $ = id=>document.getElementById(id);
const fmt = n=>n===null?'—':n.toLocaleString('en-US');
document.body.innerHTML = `
<div class="actions">
  <button id="load">${t('重看示例','Reload sample')}</button>
  <label class="open">${t('打开自己的 JSONL','Open your JSONL')}<input id="file" type="file" accept=".jsonl,.ndjson"></label>
  <button id="clear">${t('清空','Clear')}</button>
</div>
<div id="info" role="status"></div>
<div class="tabs">
  <button id="usage">${t('Token 明细','Token breakdown')}</button>
  <button id="messages">${t('搜索对话','Search chat')}</button>
</div>
<div id="panel"></div>
<div class="foot"><span>${t('仅本机处理 · 单文件 ≤ 10 MB','Local only · One file, up to 10 MB')}</span><button id="save">${t('下载示例文件','Sample JSONL')} ↓</button></div>`;
let view = document.body.dataset.view;
let session, sequence = 0;
const text = (tag,body,parent)=>{
  const node=document.createElement(tag);
  node.textContent=body;
  parent.append(node);
  return node;
};
function render() {
  const panel=$('panel');
  panel.replaceChildren();
  for (const id of ['usage','messages']) $(id).setAttribute('aria-pressed',String(view===id));
  if (!session) return;
  if (view==='messages') {
    const input=document.createElement('input');
    input.type='search';
    input.placeholder=t('输入关键词，如 周五','Search for a word, e.g. Friday');
    input.setAttribute('aria-label',t('搜索消息','Search messages'));
    input.autocomplete='off';
    input.spellcheck=false;
    panel.append(input);
    const result=text('small','',panel);
    const list=text('div','',panel);
    let page=0;
    const nav=text('div','',panel);
    nav.className='pages';
    const prev=text('button',t('上一页','Previous'),nav);
    const next=text('button',t('下一页','Next'),nav);
    function search(){
      const term=input.value.trim().toLowerCase();
      const matches=session.messages.filter(m=>m.text.toLowerCase().includes(term));
      result.textContent=matches.length?t(`共 ${matches.length} 条 · 第 ${page+1} 页`,`${matches.length} messages · Page ${page+1}`):t('未找到匹配的对话文本。','No matching chat text.');
      list.replaceChildren();
      for (const msg of matches.slice(page*10,page*10+10)){
        const el=text('article','',list);
        text('b',(msg.role==='user'?t('用户','User'):session.format)+' · '+t('第 '+msg.line+' 行','Line '+msg.line),el);
        text('p',msg.text,el);
      }
      prev.disabled=!page;
      next.disabled=(page+1)*10>=matches.length;
      nav.hidden=matches.length<=10;
    }
    input.oninput=()=>{page=0;search()};
    prev.onclick=()=>{page--;search();panel.scrollTop=0};
    next.onclick=()=>{page++;search();panel.scrollTop=0};
    search();
  } else {
    const {format,parts,missing,anonymous,invalid}=session;
    if (parts.every(n=>n===null)) {
      text('p',t('没有可核对的用量字段。你仍可搜索对话。','No usable usage data. You can still search messages.'),panel);
      return;
    }
    const total=parts.reduce((a,b)=>a+(b??0),0);
    const labels=[t('普通输入','Input'),t('读取缓存','Cache read'),t('写入缓存','Cache write'),t('输出','Output')];
    if(format==='Codex'){
      labels.splice(2,1);
      if(parts[1]===null) labels[0]=t('总输入（含缓存）','All input incl. cache');
    }
    const heading=text('div','',panel);
    text('strong',fmt(total),heading);
    text('span',t(' 已记录的 Token',' recorded tokens'),heading);
    const bar=text('div','',panel);
    bar.className='bar';
    parts.forEach((n,i)=>{
      const color=['#2162da','#18a88d','#f2ad39','#956be6'][i];
      const seg=text('i','',bar);
      seg.style.background=color;
      seg.style.width=(total?100*n/total:0)+'%';
      const item=text('div','',panel);
      item.className='item';
      text('i','',item).style.background=color;
      text('span',labels[i],item);
      text('b',fmt(n),item);
    });
    text('small',format==='Codex'?t('取最后一个累计快照。推理 Token 已包含在输出中。','Last cumulative snapshot. Reasoning is included in output.'):t('相同消息 ID 只计最后一条用量。','Only the last usage per message ID counts.'),panel);
    if(missing||anonymous||invalid||parts.includes(null))text('small',t('部分字段缺失或记录被跳过。— 表示未知，合计仅供参考。','Partial data. A dash means unknown. Some fields or records were skipped.'),panel);
  }
  panel.scrollTop=0;
}
function reset(message){
  sequence++;
  session=null;
  $('file').value='';
  $('info').textContent=message;
  render();
}
function show(raw,isSample){
  const data=readSession(raw);
  if(data.error)return reset(data.error==='mixed'?t('请选择单个会话。','Choose one session.'):t('无法识别格式，请选择 Claude Code 或 Codex 的 JSONL。','Choose a Claude Code or Codex JSONL transcript.'));
  session=data;
  $('info').textContent=(isSample?t('示例会话 · 无需文件','Sample · No file needed'):t('本地文件','Local file'))+' · '+data.format+(data.invalid?t(' · 跳过 '+data.invalid+' 行',' · Skipped lines: '+data.invalid):'');
  render();
}
$('file').onchange=async e=>{
  const file=e.target.files[0];
  if(!file)return;
  reset(t('正在读取…','Reading…'));
  const id=sequence;
  if(file.size>10000000)return reset(t('文件超过 10 MB。请选较小的会话。','File exceeds 10 MB. Choose a smaller session.'));
  try{
    const raw=await file.text();
    if(id===sequence)show(raw,false);
  }catch{if(id===sequence)reset(t('无法读取文件。','Could not read the file.'))}
};
$('usage').onclick=()=>{view='usage';render()};
$('messages').onclick=()=>{view='messages';render()};
$('load').onclick=()=>{reset('');show(sample,true)};
$('clear').onclick=()=>reset(t('已清空。可重看示例或打开自己的文件。','Cleared. Reload the sample or open your own file.'));
$('save').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([sample],{type:'application/octet-stream'}));
  link.download='1flowbase-sample.jsonl';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),5000);
};
show(sample,true);
