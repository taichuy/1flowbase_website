// Small read-only replicas of the README screens. Only fixed strings below
// are rendered as HTML. Never interpolate external data into these templates.
export function productScene(key:string, zh:boolean, panelOnly=false) {
  const t=(cn:string,en:string)=>zh?cn:en;
  const add=t('新增','Add'), name=t('名称','Name'), status=t('状态','Status');
  const enabled=t('已启用','Enabled'), edit=t('编辑','Edit');
  const items=(list:string[],fn:(item:string,i:number)=>string)=>list.map(fn).join('');
  const tabs=(...list:string[])=>'<div class="pt-tabs">'+items(list,x=>'<span>'+x+'</span>')+'</div>';
  const title=(label:string)=>'<div class="pt-title">'+label+'</div>';
  const toggle='<i class="pt-switch"></i>';
  const pill=(x:string)=>'<em>'+x+'</em>';
  const panel=(body:string,kind='drawer')=>'<div class="pt-'+kind+'">'+body+'</div>';
  const fields=(rows:string[][])=>rows.map(([label,value])=>'<div class="pt-field">'+label+'<div>'+value+'　⌄</div></div>').join('');
  const grid=(heads:string[],rows:string[][],active=-1)=>
    '<div class="pt-grid" style="--cols:'+heads.length+'">'+[heads,...rows].map((row,i)=>
      '<div class="'+(i===active+1&&i?'pt-current':'')+'" style="--i:'+i+'">'+items(row,v=>'<span>'+v+'</span>')+'</div>').join('')+'</div>';
  const tree=(labels:string[],focus:number)=>'<div class="pt-tree">'+items(labels,(x,i)=>
    '<div class="'+(i===focus?'pt-current':'')+'">›　▱　'+x+'</div>')+'</div>';
  const chip=(x:string)=>'<span class="pt-chip">'+x+'</span>';
  const float=(x:string)=>'<span class="pt-right">'+x+'</span>';
  const note=(x:string)=>'<small class="pt-note">'+x+'</small>';
  const search=(x:string)=>chip('⌕　'+x+'　　　 ');
  const catalog=(focus:string)=>{
    const apps=focus==='Umami'?['Taichuy Calendar','WeChat chat channels','Antigravity','Claude Code','Codex','DeepSeek Hermes','OpenCode','Session Retry Distribution','Umami','Workbuddy']:
    ['Clash / Mihomo Proxy','DeepSeek','Gemini','GitHub','Langfuse','OpenAI','OpenAI-Compatible API Provider','Privacy Masking','Taichuy Calendar','WeChat chat channels','Antigravity','Claude Code'];
    const icons=['◈','◉','✦','◖','✳','◎','◉','◈','▣','●','△','✳'];
    return '<div class="pt-cards">'+items(apps,(x,i)=>
      '<div style="--i:'+i+'" class="'+(x===focus?'pt-selected':'')+'">'+float(chip(x===focus?t('已安装','Installed'):t('安装','Install')))+
      '<b>'+icons[i]+'</b>'+x+'<small>@'+(x==='Umami'?'taichuy':'1flowbase')+'/'+x.toLowerCase().replaceAll(' ','-')+'</small>'+
      '<footer>'+float(t('查看','View'))+t('官方插件','Official')+'　v0.'+(i+1)+'.1</footer></div>')+'</div>';
  };
  const history=()=>title('AI chat history')+'<div class="pt-filters">'+chip(t('过去 7 天　⌄','Last 7 days　⌄'))+chip(t('排序：开始时间　⌄','Start time　⌄'))+chip('⇅')+search(t('搜索标题','Search'))+'</div>'+
    grid([t('标题','Title'),t('请求模型','Model'),t('推理强度','Effort'),t('协议','Protocol'),status,'Tokens',t('耗时','Time')],
    ['Untitled run','You are a helpful assistant. You …',t('看一下最近提交，优化一下','Review recent commits'),'Untitled run','Untitled run',t('升级报告一下','Review changes'),t('那就提前做校验处理源码问题','Fix caching')].map((x,i)=>
    [x,['gpt-6.1-sol','gpt-6-luna','gpt-6.1-terra'][i%3],i%2?'low':'high','OpenAI Responses',pill('succeeded'),['12,834','6,322','24,865'][i%3],(12+i*3)+'s']),2);
  const flow=(routing:boolean)=>{
    const node=(x:number,y:number,label:string,sub:string)=>'<div class="pt-node" style="left:'+x+'%;top:'+y+'%"><b>'+label+'</b>'+sub+'</div>';
    const paths=routing?['M160 270 H245','M375 270 C410 270 392 86 450 86','M375 286 C410 286 392 270 450 270','M375 302 C410 302 392 454 450 454','M580 86 C640 86 598 270 660 270','M580 270 H660','M580 454 C640 454 598 270 660 270','M790 270 H850']:['M225 270 H380','M565 270 H840'];
    return '<div class="pt-flow"><svg viewBox="0 0 1000 540" preserveAspectRatio="none">'+paths.map((d,i)=>'<path style="--i:'+i+'" d="'+d+'"/>').join('')+'</svg>'+
      (routing?node(3,50,t('请求输入','Request'),t('工作流入口','Input'))+node(24.5,50,t('按模型分发','Route model'),t('按模型名称选择','Match model'))+
      ['gpt-6-sol','gpt-6-luna','gpt-6-terra'].map((x,i)=>node(45,16+i*34,x,'OpenAI')).join('')+
      node(66,50,t('返回已执行分支','Join'),t('返回结果','Result'))+node(85,50,t('直接回复','Reply'),t('响应数据','Output')):
      node(4,50,t('开始','Start'),'POST /api/ex/check')+node(38,50,'document',t('数据模型操作节点','Data model'))+'<span class="pt-add">＋</span>')+'</div>';
  };
  let menu=t('扩展中心','Extensions'),body='',overlay='';
  let nav=[menu,t('模型供应商','Providers'),t('网络中心','Network'),t('应用管理','Apps'),t('MCP 管理','MCP'),t('用户管理','Users'),t('通讯中心','Channels'),t('事件中心','Events'),t('UI 管理','UI settings'),t('备份与恢复','Backups'),t('权限管理','Roles'),t('API 文档','API docs'),'API key',t('数据源','Data sources'),t('隐私脱敏','Privacy'),t('文件管理','Files')];
  switch(key){
    case 'history':case 'messages':case 'trace':
      menu='AI chat history';
      nav=['Reports',t('应用分组','Groups'),t('模型供应商','Providers'),t('API 密钥','API keys'),menu,'Scheduled tasks','Daily reports',t('文件管理','Files')];
      body=history();
      if(key==='messages')overlay=panel(title(t('运行详情','Run details'))+
        '<small>01a1a973-5f03-73b7-b2e0-e8310a5cd4b3　⧉</small>'+
        '<div class="pt-answer"><b>• '+t('调整中断条件','Stop conditions')+'</b>　'+t('最新提交不再因为主机可用内存低于 10% 就直接停止，改为连续两次内存压力偏高时才中断清理本次 scope。','Only stop after two consecutive memory pressure readings.')+
        '<br><code>scripts/node-reset-trust-cache/core/scope.js:149</code><br><br><b>'+t('使用示例','Usage')+'</b><br><br><code>node scripts/node-reset-trust-cache/cli.js --warmup-only</code>　'+t('保留现有缓存和运行中的服务，只补齐预热。新的脚本会按需清理当前目录中的缓存。','Keep running services and warm up the current cache.')+
        '<br><br>'+t('以上是根据这次代码审查分析的结论。','Based on the latest code review.')+'</div>'+
        '<div class="pt-input">'+t('和 Bot 聊天','Chat with Bot')+'<div>gpt-6.1-terra　high　➤</div></div>');
      if(key==='trace')overlay=panel(title(t('总轨迹','Run trace'))+tabs(t('客户端请求','Requests'),t('工作流内部事件','Workflow events'))+
        tabs('Responses',t('时间','Time'),t('按分组归纳','Group'),t('展开请求','Expand'),t('收起请求','Collapse'))+'<div class="pt-timeline"></div>'+note('2026/11/15 10:04:32 — 2026/11/15 10:04:38')+tabs(t('全部','All'),'Responses 1',t('推理 1','Reasoning 1'),t('系统提示词 3','System 3'),t('工具调用 1','Calls 1'),t('工具定义 14','Tools 14'))+grid([t('工具定义','Tool definitions'),name,t('序号','Index')],['exec_command','write_stdin','list_mcp_resources','list_mcp_resource_templates','read_mcp_resource','request_user_input','view_image','get_goal'].map((x,i)=>[pill(t('工具定义','Tool')),x,'#'+(13+4*i)])),'wide');
      break;
    case 'collector':
      menu=t('采集 CLI','Collector CLI');nav=[t('日志','Logs'),'API',menu];
      body=title(menu)+note(t('先检查能否安装到 1flowbase，再下载对应客户端，上传会话记录。','Choose a collector for your client and upload session logs.'))+tabs(t('全部','All'),'Claude Code','Codex','DeepSeek Hermes','OpenCode')+
        '<div class="pt-cards pt-cli">'+items(['Claude Code','Codex','DeepSeek Hermes','OpenCode'],x=>'<div><b>'+x[0]+'</b>'+x+'<small>'+t('版本','Version')+' 0.1.1</small>'+chip(t('下载采集','Collector'))+note('Native '+x+' log collector')+note(t('此次将采集该客户端的本地会话记录','Collect local sessions from this client'))+'<em>↓ '+(x==='Codex'?t('下载采集 CLI','Download CLI'):t('安装到 1flowbase','Install in 1flowbase'))+'</em></div>')+'</div>';break;
    case 'tables':
      menu=nav[3];body=note(t('⌂　数据源管理　/　主数据源','Data sources / Primary'))+title('←　▤　'+t('主数据源','Primary data source')+'　'+pill(t('默认','Default')))+
        '<div class="pt-filters">'+chip('＋ '+t('新建数据表','New table'))+toggle+'　ⓘ</div>'+
        grid(['Data Model',t('API 状态','API status'),t('远端资源标识','Remote identifier'),t('字段数','Fields'),t('操作','Actions')],
        ['Application run log summaries','Application conversations','Application conversation messages','Node runs','Flow run events','Flow run checkpoints'].map((x,i)=>['<b>'+x+'</b>'+note(x.toLowerCase().replaceAll(' ','_')),pill('✓ '+t('开启 API','API on')),'–',String([38,13,14,21,7,9][i]),'✎ '+edit]),0);break;
    case 'react':
      nav=[];body='<div class="pt-editor"><div>'+float(chip('TSX')+chip(t('保存','Save'))+chip('×'))+title(t('TSX 编辑器','TSX editor'))+
        '<pre>import React, { useMemo, useState } from "react";\nimport { Calendar, Card, Button } from "antd";\nimport dayjs from "dayjs";\n\nconst months = Array.from({ length: 12 });\nconst getEvents = (date) => events[date.format("YYYY-MM-DD")];\n\nexport default function Calendar() {\n  const today = new Date();\n  const [current, setCurrent] = useState(dayjs(today));\n  const handleSelect = value => setCurrent(value);\n  const days = useMemo(() => getEvents(current), [current]);\n\n  return (\n    &lt;section&gt;\n      &lt;Month date={today} /&gt;\n    &lt;/section&gt;\n  );\n}</pre></div><div>'+title(t('太初易','Calendar'))+note(t('日期转换与日历查询','Calendar and dates'))+chip('2026　⌄')+chip('11　⌄')+note(t('一　　 二　　 三　　 四　　 五　　 六　　 日','Mo　Tu　We　Th　Fr　Sa　Su'))+'<div class="pt-days">'+Array.from({length:31},(_,i)=>'<span>'+(i+1)+'</span>').join('')+'</div></div></div>';break;
    case 'dashboard':
      menu=t('GitHub 日榜','GitHub daily');nav=[menu,t('历史榜单','Archive')];body=title(menu)+'<div class="pt-banner">◉ GitHub　'+t('官方日榜','Trending')+'</div>'+
        grid(['Repository','Language','Stars','Today'],['facebook/react','microsoft/vscode','vercel/next.js','taichuy/1flowbase'].map((x,i)=>[x,'TypeScript','★ '+[24108,18736,15466,1260][i],'+ '+[324,257,190,85][i]]));break;
    case 'api':case 'channel':
      menu=key==='api'?nav[3]:nav[6];
      body=title(menu)+grid([name,t('类型','Type'),status],(key==='api'?['Agent Flow','Agent Logs','Workflow','Codex','Claude Code']:['System notification','WeChat','Temporary channel']).map(x=>[x,menu,toggle]));
      overlay=panel(title(key==='api'?t('新建应用','New app'):t('编辑通讯渠道','Edit channel'))+fields(key==='api'?[
        [t('类型','Type'),t('工作流','Workflow')],[t('触发方式','Trigger'),t('扩展接口','API endpoint')],[t('接口路径','Path'),'/api/ex/seo/sync-metrics'],[t('请求方式','Method'),'POST']]:
        [[name,t('微信通知','WeChat')],[t('渠道类型','Channel type'),t('微信私聊通讯','WeChat direct')],['Agent Flow','1flowbase'],[t('模型','Model'),'gpt-6.1-terra'],[t('思考强度','Effort'),'xhigh'],[t('文件夹','Folder'),'—'],[t('MCP 服务','MCP'),'wechat-chat-channels　1flowbase']]));break;
    case 'tools':case 'mcp':{
      const tool=key==='tools',label=tool?t('历史聊天与统计','Chat history and stats'):'Umami';
      menu=nav[4];body=title(menu)+grid(['MCP',name,status],[['1flowbase',label,enabled],['Umami','Umami',enabled]]);
      overlay=panel(title(t('目录编辑','Edit directory'))+'<div class="pt-split">'+tree(tool?[t('本地终端','Terminal'),'MCP',t('前台页面','Pages'),t('构建 API','Build API'),label,t('应用','Apps')]:['2fa','admin','auth','batch','connections','dashboard'],4)+
        '<div>'+title(t('编辑分组','Edit group'))+fields([[name,label],[t('路径','Path'),tool?'/ai_chat_logs':'/connections']])+toggle+'</div></div>','modal');break;
    }
    case 'wiki':
      nav=[];body='<div class="pt-split"><div>'+search(t('搜索文档','Find docs'))+pill('＋ '+add)+tree([t('提示词模板','Prompts'),'web: 开发AI gateway',t('深化使用','Advanced usage'),'github',t('开发基本原则','Dev principles'),'agent-logs',t('技术笔记','Tech notes'),'React','1flowbase',t('生活记录','Life')],1)+'</div>'+
        '<div>'+note(t('提示词模板　/　web: 开发AI gateway','Prompts　/　AI gateway'))+float(chip('✎ '+edit)+chip('×'))+title(t('web：开发AI gateway','web: AI gateway'))+pill('AI gateway')+'　'+pill('web')+'　'+pill('ChatGPT')+note(t('│　这里存放与 web 端 ChatGPT 执行沟通时相关的开发环境','│　Web project development instructions'))+title(t('快速复制提示词','Copy prompt'))+
        '<pre># '+t('审核任务','Review task')+'\n1. '+t('检查当前项目的代码及相关文档，梳理模型分发策略。','Review project files and model routing.')+'\n2. /docs/ai-gateway/quickstart.md\n3. /docs/ai-gateway/providers.md\n4. /docs/ai-gateway/routing.md\n\n## '+t('注意','Notes')+'\n- '+t('核对上游配置、模型名称与接口返回值。','Check upstream models and API responses.')+'\n- '+t('对照历史会话复查变更结果。','Review changes against earlier sessions.')+'</pre></div></div>';break;
    case 'traffic':
      menu='Umami';nav=[...nav.slice(0,13),menu];body=tabs(t('数据概览','Overview'),t('实时报告','Realtime'),t('访客分析','Visitors'),t('事件分析','Events'))+
        '<div class="pt-filters">'+float('Asia/Shanghai　'+chip(t('最近 7 天　⌄','Last 7 days　⌄'))+chip(t('刷新','Refresh')))+chip(t('添加筛选','Add filter'))+'</div><div class="pt-stats">'+items([t('访客','Visitors'),t('访问次数','Visits'),t('浏览量','Views'),t('跳出率','Bounce'),t('平均停留','Duration')],(x,i)=>'<div>'+x+'<b>'+['80','100','116','90%','0m 20s'][i]+'</b><em>'+['↑ 11','↑ 15','↓ 42','↑ 8%','↓ 60s'][i]+'</em></div>')+'</div>'+
        '<div class="pt-plot">'+float(chip(t('天　⌄','Day　⌄')))+title(t('流量趋势','Traffic'))+note('🟦　'+t('浏览量','Views')+'　26　　 🟩　'+t('访客','Visitors')+'　17　　 2026-12-15')+'<div class="pt-chart">'+[50,29,28,86,41,38,78].map((h,i)=>'<div style="--i:'+i+'"><i style="height:'+h+'%"></i><i style="height:'+[34,28,28,69,13,38,53][i]+'%"></i></div>').join('')+'</div>'+float('12-15')+'12-09</div>';break;
    case 'users':case 'quota':case 'roles':{
      const roles=key==='roles',quota=key==='quota';
      menu=nav[roles?10:5];
      const teamTabs=tabs(t('用户管理','Users'),t('组织管理','Organizations'),t('用户余额','Balance'));
      if(quota)body=teamTabs+grid([t('账号','Account'),t('是否限额','Limit'),t('当前余额','Balance'),t('已预留','Reserved'),t('可用额度','Available'),t('操作','Actions')],
        ['root','mybrick'].map((x,i)=>[x+note(x),i?toggle:'<i class="pt-switch off"></i>','$0.00','$0.00','$0.00',chip(t('增加额度','Add'))+chip(t('直接扣除','Deduct'))+chip(t('调整余额','Adjust'))+chip(t('查看额度流水','History'))]));
      else if(roles)body='<div class="pt-split"><div>'+chip(t('＋ 新建角色','＋ New role'))+search(t('搜索角色','Roles'))+tree(['Admin','Member',t('只读角色','Read only')],0)+'</div><div>'+
        float(chip('✎ '+edit)+chip(t('删除角色','Delete')))+title('♢ Admin')+note(t('标识：admin　　作用域：workspace','admin　/　workspace'))+
        tabs(t('动态路由','Routes'),t('表·通用设置','Tables'),t('表·单独配置','Permissions'),t('后台设置','Settings'),t('其他','Other'))+
        grid([t('后台设置','Settings'),t('启用','On'),t('授权策略','Access'),t('操作','Action')],nav.slice(0,6).map((x,i)=>['＋　'+x+note(['Extension center','Model providers','Network center operations','App management','MCP management','User management'][i]),toggle,chip(t('完全访问　⌄','Full access　⌄')),t('详细配置','Configure')]))+'</div></div>';
      else body=teamTabs+'<div class="pt-split"><div>'+float(chip(t('＋ 新建部门','Add team')))+title(t('组织','Teams'))+search(t('搜索组织','Search'))+tree([t('组织','Team')],0)+'</div><div>'+
        float(chip(t('＋ 新建用户','Add user')))+title(t('组织','Team'))+grid([t('头像','Avatar'),t('账号','Account'),t('姓名','Name'),t('昵称','Alias'),t('联系方式','Contact'),status,t('操作','Action')],['root','mybrick'].map(x=>['<b class="pt-avatar">'+x[0].toUpperCase()+'</b>',x,x,x,x+'@example.com',pill(enabled),chip('✎ '+edit)+chip(t('重置密码','Reset'))]))+
        '<div class="pt-pager">'+t('共 2 条记录','2 records')+'　 ‹　'+chip('1')+'　›　'+chip('10 / '+t('页','page'))+'</div></div></div>';break;
    }
    case 'nodes':case 'routing':
      menu=key==='routing'?t('编排','Design'):t('工作流','Workflow');nav=[key==='routing'?'codex':t('标书 · 规则检测','Review'),menu,'API',t('日志','Logs'),t('监控','Monitor'),t('统计','Stats')];
      body=flow(key==='routing');
      if(key==='nodes') overlay=panel(tabs(t('内置','Built in'),t('扩展','More'))+search(t('搜索节点','Search nodes'))+note(t('起止输出','Input / Output'))+
        items(['Workflow Start','Workflow End','Tool Result','LLM','Template Transform','If / Else','Variable Aggregator','Iteration','Loop','Code'],(x,i)=>(i===3?note(t('模型与生成','Models')):i===5?note(t('流程控制','Flow control')):'')+'<div class="pt-option">▣　'+x+'</div>'),'picker');break;
    case 'providers':case 'models':
      menu=nav[1];body=tabs(menu,t('模型计费规则','Pricing'),t('请求日志','Logs'))+'<div class="pt-split"><div>'+
        note(t('已安装供应商　5　　　 可用实例　31　　　 异常实例　0','Installed　5　　 Available　31　　 Errors　0'))+
        grid([t('操作','Actions'),name,status,t('版本','Version'),t('说明','Details')],['Anthropic','DeepSeek','Gemini','OpenAI','OpenAI Compatible'].map((x,i)=>[t('管理　编辑　更新','Manage　Edit'),x,pill(enabled)+'　Hybrid',chip('0.1.'+[43,30,25,12,3][i]+'　⌄'),x+' API']))+'</div><div>'+title(menu)+note(t('选择模型供应商，配置并启用上游服务。','Configure your upstream services.'))+chip(t('上传插件','Upload'))+chip(t('刷新','Refresh'))+search(t('搜索供应商','Search'))+items(['Alibaba Cloud Bailian','Anthropic','ChatGPT Codex'],x=>'<div class="pt-supplier">'+x+note('v0.1　 installed　 Hybrid')+float(chip(t('创建应用','Create app')))+'</div>')+'</div></div>';
      if(key==='models')overlay=panel(title(t('配置应用','Configure app'))+fields([[name,'codex'],[t('应用描述','Description'),t('模型调用','Models')]])+grid(['Agent',t('调用方式','Mode'),t('模型','Model'),t('操作','Actions')],['DeepSeek V4','gpt-6-sol','gpt-6-luna','gpt-6-mini','gpt-6.1-terra','gpt-6.1-sol'].map(x=>[x,t('标准模式','Standard'),x,edit+'　×'])));break;
    case 'umami':case 'wechat':case 'mask':{
      const focus=key==='umami'?'Umami':key==='wechat'?'WeChat chat channels':'Privacy Masking';
      body=float(search(t('搜索插件、模板、MCP','Search'))+'　⟳ '+t('刷新目录','Refresh')+'　'+chip('↑ '+t('上传插件','Upload')))+tabs(t('已安装','Installed'),t('发现','Discover'))+
        tabs(t('全部','All'),t('插件','Plugins'),t('应用模板','Templates'),'Agent Flow','MCP',t('多语言','Locales'),t('UI 组件','UI components'))+catalog(focus);break;
    }
    case 'reply':
      return '<div class="pt-ui pt-chat">'+title('Hermes　AI')+'<div class="pt-error">API Error: Connection interrupted<br>Retrying request…</div><div class="pt-bubble">'+t('这个什么意思','What does this mean?')+'</div><div class="pt-answer">'+t('红框里的意思是','The message means')+'<br><b>'+t('API 连接在回复过程中断了，上面的回复可能不完整。','The API connection closed before the reply finished.')+'</b><br>'+t('这通常是网络波动或服务端临时异常导致的。','A network or service interruption can cause this.')+'</div><div class="pt-input">☺　　 +　　　　　　　　　　　　　　　　 ↗</div></div>';
    case 'scope':case 'audit':
      menu=nav[13];
      body=title(menu)+tabs(t('脱敏规则','Rules'),t('脱敏主体','Scope'),t('脱敏日志','Logs'))+
        grid([name,'Agent Flow',status],['any-claude','terminal','codex','1flowbase'].map(x=>[x,x,toggle]));
      if(key==='audit')overlay=panel(title(t('脱敏日志详情','Masking log'))+grid([t('字段','Field'),t('详情','Details')],[['Agent Flow','codex'],['Model','gpt-6.3-astra'],[t('命中 / 还原','Hits / Restored'),'3 / 0'],['PHONE','{{PHONE_01}}'],['PHONE','{{PHONE_02}}']]));break;
  }
  if(panelOnly) return overlay;
  return '<div class="pt-ui pt-'+key+'"><div class="pt-top"><b>1flowbase</b>　 route　　 demo　　 '+t('我的','Me')+'　　 wiki <span>UI　　 AI　　 ♧　 ⚙　 ⓘ　 ⎋　 中　　　 Root</span></div>'+
    '<div class="pt-desktop">'+(nav.length?'<div class="pt-nav">'+items(nav,x=>'<div class="'+(x===menu?'pt-active':'')+'">'+x+'</div>')+'</div>':'')+
    '<div class="pt-main">'+body+'</div></div>'+overlay+'</div>';
}
