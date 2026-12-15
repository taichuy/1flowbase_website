export const scenes = {
  logs:[
    ['history','会话列表','Conversations'],
    ['messages','对话详情','Messages'],
    ['trace','调用追踪','Tool calls'],
    ['collector','本地采集','Agent Logs']
  ],
  app:[
    ['tables','数据表','Tables'],
    ['react','React 区块','React blocks'],
    ['dashboard','GitHub 日榜示例','GitHub example'],
    ['api','接口扩展','API'],
    ['tools','MCP 目录','MCP tools']
  ],
  memory:[
    ['wiki','知识库','Wiki'],
    ['traffic','业务指标','Site metrics'],
    ['tools','历史聊天与统计','Chat history and stats']
  ],
  team:[
    ['users','组织与用户','Users'],
    ['roles','角色权限','Roles'],
    ['quota','用户额度','Quotas'],
    ['nodes','工作流节点','Workflow nodes']
  ],
  gateway:[
    ['providers','模型供应商','Providers'],
    ['models','模型配置','Models'],
    ['routing','模型分发','Routing']
  ],
  plugins:[
    ['umami','扩展中心','Extensions'],
    ['traffic','流量报表','Traffic'],
    ['mcp','MCP 工具','MCP tools']
  ],
  wechat:[
    ['wechat','微信插件','WeChat'],
    ['channel','渠道设置','Channel'],
    ['reply','微信对话','Reply']
  ],
  privacy:[
    ['mask','隐私插件','Privacy Masking'],
    ['scope','脱敏主体','Scope'],
    ['audit','脱敏日志','Audit log']
  ]
} as const;
