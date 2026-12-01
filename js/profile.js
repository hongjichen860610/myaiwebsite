/* PROFILE：零依赖兜底数据。线上内容以 data.json / /api/data 为准，
   加载成功后由 applyRemoteData 原地覆盖，ID 引用保持不变。 */
export const PROFILE = {
  identity: {
    name: "陈洪机",
    role: "JAVA 工程师",
    years: "16 年",
    age: 40,
    gender: "男",
    city: "广州",
    expectedCity: "广州",
    expectedSalary: "10k–15k",
    educationLevel: "本科 · 统招",
    phone: "私信联系",
    email: "898375292@qq.com",
    status: "广州 · 求职中",
    headline: "把系统从需求，做到上线。",
    intro: "16 年工作经验，长期服务电信行业。现任广东省电信规划设计院全栈开发 / 项目经理，做过企业微信、智慧党建、智慧场馆等项目的前后端开发、维护与推广。写代码和跑长距离，都是长期主义。",
    tags: ["JAVA 工程师", "16 年经验", "广州", "全栈开发 / 项目经理", "长期主义"],
    meta: "40 岁 · 男 · 本科统招 · 现居广州 · 长期服务电信行业 · 跑过全马，也做过 HYROX 背靠背",
    contactNote: "16 年全栈开发与项目管理经验，长期服务电信行业。目前看 JAVA 工程师方向的机会，期望城市广州，期望薪资 10k–15k。私信或邮件都可以直接联系我。"
  },

  experience: [
    {
      period: "2017.07 — 至今",
      role: "全栈开发 / 项目经理",
      company: "广东省电信规划设计院有限公司",
      desc: "负责公司电信业务线上应用与集团客户软件的开发、维护和推广，同时承担团队技术管理和行政管理。",
      highlights: [
        "负责电信业务线上应用、集团客户软件的开发、维护及推广。",
        "承担团队的技术管理与行政管理。",
        "负责需求分析、编写项目需求书、完善过程文档，并参与代码开发。"
      ],
      stack: ["Java", "SpringMVC", "MyBatis", "MySQL", "企业微信 API", "jQuery", "mui"]
    },
    {
      period: "2015.05 — 2017.04",
      role: "前后端开发 / Web 前端",
      company: "广州百事通信息技术有限公司",
      desc: "负责 PC 官网、微信移动端会员卡，以及品牌推广 H5 页面与 H5 小游戏的前端开发。",
      highlights: [
        "百事通 PC 端官网开发及维护。",
        "百事通微信移动端会员卡开发及维护。",
        "微信 H5 游戏和 H5 页面制作，服务唯品会、广州农商银行、狮球唛等品牌。"
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "CreateJS", "Canvas"]
    },
    {
      period: "2012.09 — 2015.03",
      role: "WEB 前端",
      company: "广州市宏浩传媒广告有限公司",
      desc: "负责 PC 端与移动端页面的前端开发和 UI 设计，参与公司电商项目。",
      highlights: [
        "完成 PC 端前端页面制作，解决浏览器兼容性问题。",
        "负责 UI 设计，包括 PC 端页面和移动端页面设计。",
        "参与电商项目开发，使用 Photoshop 切图，并用 Bootstrap 等响应式框架做多设备适配。"
      ],
      stack: ["HTML/CSS", "Bootstrap", "Photoshop"]
    },
    {
      period: "2010.09 — 2011.09",
      role: "工程管理科",
      company: "广东省石油化工建设集团",
      desc: "软件行业之前的工程管理经历，负责石油化工安装工程的日常管理与施工资料。",
      highlights: [
        "负责石油化工安装工程日常管理、CAD 出图，以及施工文件的收集、编写与整理。",
        "参与萝岗制药厂管道铺设、东圃中石油加油站建设、南沙化工处理、茂名火电厂油罐建设等项目。"
      ],
      stack: ["CAD 出图", "施工资料管理"]
    }
  ],

  projects: [
    {
      name: "“互联网+工会”企业微信项目",
      period: "2017.07 — 至今",
      org: "广东省电信规划设计院有限公司",
      role: "项目经理 / 全栈开发",
      summary: "基于企业微信进行开发，把工会日常工作搬到微信上开展，覆盖移动端使用场景。",
      metrics: [{ value: "9 家", label: "推广单位" }],
      highlights: [
        "作为项目经理，负责项目架构建设，并负责前后端开发、维护与上线推广。",
        "项目推广到佛山电信、梅州电信、惠州电信、东莞电信、中时讯公司、中捷公司、公诚咨询公司、广通服、中国电信工会等 9 家单位。"
      ],
      stack: ["企业微信"]
    },
    {
      name: "佛山中级人民法院智慧党建项目",
      period: "2018.12 — 至今",
      org: "广东省电信规划设计院有限公司",
      role: "前后端开发",
      summary: "在企业微信上建设佛山中级人民法院智慧党建项目，包含移动端 WebApp 和 PC 后台，并基于企业微信 API 做二次开发。",
      highlights: [
        "移动端前端主要使用 mui 框架。",
        "PC 端后台主要使用 jQuery 及其各种库。",
        "后端使用 SpringMVC + MyBatis + MySQL 框架。"
      ],
      stack: ["企业微信 API", "mui", "jQuery", "SpringMVC", "MyBatis", "MySQL"]
    },
    {
      name: "智慧场馆系统",
      period: "2018.09 — 至今",
      org: "广东省电信规划设计院有限公司",
      role: "项目管理 / 程序编写 / 现场支撑",
      summary: "基于大数据的互联网智能场馆服务系统，把大数据与运动场馆智能建设结合起来，为健身场馆提供智能化服务。",
      metrics: [{ value: "7 项", label: "核心功能模块" }],
      highlights: [
        "赛事编排管理、场馆视频管理、智能电视终端播放管理。",
        "智能电视终端 APP、与微信工会互联互通、摄像头流媒体数据采集。",
        "赛事现场支撑，并参与项目管理与程序编写。"
      ],
      stack: ["大数据", "流媒体采集", "智能电视终端"]
    },
    {
      name: "顺德公安局情报分析系统",
      period: "2020.06 — 2020.08",
      org: "广东省电信规划设计院有限公司",
      role: "项目管理 / 技术管理",
      summary: "为顺德公安情报分析室定制的情报分析系统。",
      highlights: ["负责项目管理与技术管理。"],
      stack: []
    },
    {
      name: "前端 H5 页面与 H5 小游戏",
      period: "2015.05 — 2017.04",
      org: "广州百事通信息技术有限公司",
      role: "前端开发",
      summary: "为公司承接的品牌推广项目制作 H5 页面和 H5 小游戏，服务唯品会、广州农商银行、狮球唛等品牌。",
      highlights: [
        "使用 HTML5、CSS3、JavaScript 开发页面，常用 CSS3 动画属性制作动效。",
        "使用 CreateJS 操作 Canvas 进行游戏制作。"
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "CreateJS", "Canvas"]
    },
    {
      name: "宏浩传媒 PC 端及移动端商城",
      period: "2013.05 — 2015.03",
      org: "广州市宏浩传媒广告有限公司",
      role: "前端开发 / UI 设计",
      summary: "宏浩传媒电商项目的前端开发，覆盖 PC 端和移动端页面。",
      highlights: [
        "使用 Photoshop 完成前端页面制作和切图。",
        "使用 Bootstrap 等响应式前端框架，适配不同设备的前端页面。"
      ],
      stack: ["Photoshop", "Bootstrap", "HTML/CSS"]
    },
    {
      name: "石油化工管道建设与机电安装",
      period: "2010.09 — 2011.09",
      org: "广东省石油化工建设集团",
      role: "安装技术材料 / 图纸核对",
      summary: "石油化工行业的管道与机电安装项目，参与萝岗制药厂管道铺设、东圃中石油加油站建设、南沙化工处理、茂名火电厂油罐建设。",
      highlights: [
        "负责安装技术材料、图纸的制作和核对。",
        "制作交付文件。"
      ],
      stack: ["CAD 出图", "施工资料管理"]
    }
  ],

  skills: [
    {
      group: "后端与数据",
      items: ["Java", "SpringMVC", "MyBatis", "MySQL", "Python（爬虫 / 后台）"]
    },
    {
      group: "前端基础",
      items: ["HTML5", "CSS3", "JavaScript", "jQuery", "mui", "Bootstrap", "响应式布局"]
    },
    {
      group: "框架与移动端",
      items: ["Vue.js（了解）", "小程序开发", "微信 H5", "企业微信 API 二次开发"]
    },
    {
      group: "工程与性能",
      items: ["页面性能优化", "浏览器兼容性处理", "UI 还原", "Photoshop"]
    },
    {
      group: "项目管理",
      items: ["需求分析", "项目需求书", "过程文档", "技术表达 / 文档写作", "团队技术 / 行政管理", "软件项目招投标"]
    },
    {
      group: "行业与工具",
      items: ["电信企业开发规范", "安全要求", "上云要求", "CAD 出图", "CreateJS / Canvas"]
    }
  ],

  education: [
    {
      period: "2006.09 — 2010.09",
      school: "华南农业大学",
      degree: "本科 · 统招",
      major: "机械设计制造及其自动化",
      notes: ["大学英语六级（CET-6）。"]
    }
  ],

  chips: [
    "你是谁",
    "为什么适合这个岗位",
    "智慧党建项目的难点",
    "技术栈",
    "你跑过马拉松？",
    "为什么看新机会",
    "期望薪资",
    "联系方式"
  ],

  /* ---------- 对话知识库：只写简历可证实的事实 ---------- */
  knowledge: [
    {
      id: "greeting",
      category: "greeting",
      keywords: ["你好", "您好", "hi", "hello", "在吗", "嗨"],
      aliases: ["你好", "您好", "hi", "hello", "在吗", "嗨"],
      answer: "你好，我是陈洪机的 AI 版简历助手。关于我的经历、项目、技术栈和求职意向，都可以直接问我。"
    },
    {
      id: "about-ai",
      category: "meta",
      keywords: ["你是ai", "你是机器人", "是不是ai", "ai吗", "机器人", "真人"],
      aliases: ["你是ai", "你是机器人", "是不是ai", "ai吗", "机器人", "真人"],
      answer: "我是用陈洪机的简历资料生成的 AI 版助手，用第一人称回答，方便你先快速了解。正式沟通可以直接联系本人：私信联系，邮箱 898375292@qq.com。"
    },
    {
      id: "trust-source",
      category: "meta",
      keywords: ["会不会编", "瞎编", "胡编", "回答依据", "资料来源", "知识库", "准不准", "信息哪来", "怎么保证", "答案可信", "数据来源"],
      aliases: ["会不会编", "瞎编", "胡编", "回答依据", "资料来源", "知识库", "准不准", "信息哪来", "怎么保证", "答案可信", "数据来源", "瞎说", "瞎讲", "乱说", "瞎扯"],
      answer: "我的回答都锚定在简历资料里：先在你的问题里匹配到对应的资料条目，再把这部分事实交给模型组织成自然语言，资料里没写的内容不会补写。遇到没把握的问题，我会直接说明并给出联系方式，而不是猜一个答案。"
    },
    {
      id: "intro",
      category: "intro",
      keywords: ["你是谁", "介绍一下", "自我介绍", "个人简介", "介绍下自己", "你是陈洪机", "about", "who are you"],
      aliases: ["你是谁", "介绍一下", "自我介绍", "个人简介", "介绍下自己", "你是陈洪机", "about", "who are you"],
      answer: "我是陈洪机，16 年工作经验，现居广州，目前是广东省电信规划设计院的全栈开发 / 项目经理。长期服务电信行业，做过企业微信、智慧党建、智慧场馆等系统的前后端开发和项目推广。"
    },
    {
      id: "basic-info",
      category: "profile",
      keywords: ["年龄", "多大", "几岁", "出生", "性别", "基本信息"],
      aliases: ["年龄", "多大", "几岁", "出生", "性别", "基本信息"],
      answer: "简历上的基本信息是：40 岁，男，本科统招，16 年工作经验，现居广州。"
    },
    {
      id: "employment-status",
      category: "profile",
      keywords: ["在职", "工作状态", "现在有工作吗", "是否离职", "离职了吗", "求职状态"],
      aliases: ["在职", "工作状态", "现在有工作吗", "是否离职", "离职了吗", "求职状态"],
      answer: "目前在职。我现在在广东省电信规划设计院有限公司做全栈开发 / 项目经理，从 2017 年 7 月至今。"
    },
    {
      id: "job-intent",
      category: "career",
      keywords: ["求职意向", "期望职位", "什么岗位", "目标岗位", "java工程师", "期望城市", "求职方向"],
      aliases: ["求职意向", "期望职位", "什么岗位", "目标岗位", "java工程师", "期望城市", "求职方向"],
      answer: "简历上的期望职位是 **JAVA 工程师**，期望城市广州，期望薪资 10k–15k。"
    },
    {
      id: "years-exp",
      category: "career",
      keywords: ["几年经验", "工作几年", "工作经验", "年限", "多少年", "16年"],
      aliases: ["几年经验", "工作几年", "工作经验", "年限", "多少年", "16年"],
      answer: "简历上是 16 年工作经验，40 岁，本科统招。"
    },
    {
      id: "tech-stack",
      category: "skill",
      keywords: ["技术栈", "技术", "技能", "会什么", "用什么", "熟练度", "java", "springmvc", "mybatis", "mysql", "jquery", "mui", "bootstrap", "vue", "python", "小程序", "前端", "后端"],
      aliases: ["技术栈", "技术", "技能", "会什么", "用什么", "熟练度", "java", "springmvc", "mybatis", "mysql", "jquery", "mui", "bootstrap", "vue", "python", "小程序", "前端", "后端"],
      answer: "后端主要是 Java，配合 SpringMVC、MyBatis 和 MySQL；前端用 HTML5、CSS3、JavaScript，以及 jQuery、mui、Bootstrap。Vue.js 是了解层面；小程序开发比较熟练；Python 主要用来写爬虫和后台。"
    },
    {
      id: "projects",
      category: "project",
      keywords: ["项目", "做过什么", "项目经历", "案例", "作品"],
      aliases: ["项目", "做过什么", "项目经历", "案例", "作品"],
      answer: "主要项目包括：\n• **“互联网+工会”企业微信项目**：项目经理，负责架构和前后端开发，推广到 9 家单位。\n• **佛山中级人民法院智慧党建**：基于企业微信 API 二次开发，负责前后端。\n• **智慧场馆系统**：项目管理、程序编写和现场支撑。\n• 另外还有顺德公安情报分析系统、品牌 H5 页面与 H5 小游戏、宏浩传媒电商前端等项目。\n想看哪个可以继续问细节。"
    },
    {
      id: "union-project",
      category: "project",
      keywords: ["互联网+工会", "工会项目", "工会"],
      aliases: ["互联网+工会", "工会项目", "工会"],
      answer: "我担任项目经理，负责项目架构建设，也负责前后端开发、维护和上线推广。项目基于企业微信，把工会日常工作搬到微信上，已推广到佛山电信、梅州电信、惠州电信、东莞电信、中时讯公司、中捷公司、公诚咨询公司、广通服、中国电信工会等 9 家单位。"
    },
    {
      id: "party-building",
      category: "project",
      keywords: ["智慧党建", "党建", "佛山法院", "法院", "难点", "挑战", "贡献"],
      aliases: ["智慧党建", "党建", "佛山法院", "法院", "难点", "挑战", "贡献"],
      answer: "佛山中级人民法院智慧党建项目是在企业微信上建设的，包含移动端 WebApp 和 PC 后台。我负责前后端开发，并基于企业微信 API 做二次开发：移动端用的是 mui，PC 后台用的是 jQuery，后端是 SpringMVC + MyBatis + MySQL。这类项目要同时覆盖移动端和 PC 后台，复杂度主要在这里；更细的踩坑细节简历里没有展开，可以面试时聊。"
    },
    {
      id: "venue-system",
      category: "project",
      keywords: ["智慧场馆", "场馆", "赛事", "智能电视"],
      aliases: ["智慧场馆", "场馆", "赛事", "智能电视"],
      answer: "智慧场馆系统是基于大数据的互联网智能场馆服务系统，把大数据和运动场馆智能建设结合起来。我负责项目管理、程序编写和现场支撑。功能包括赛事编排管理、场馆视频管理、智能电视终端播放管理、智能电视终端 APP、与微信工会互联互通、摄像头流媒体数据采集和赛事现场支撑。"
    },
    {
      id: "police-analysis",
      category: "project",
      keywords: ["顺德", "公安", "情报分析"],
      aliases: ["顺德", "公安", "情报分析"],
      answer: "顺德公安局情报分析系统是 2020 年 6 月到 8 月为顺德公安情报分析室定制的项目。我负责项目管理与技术管理。"
    },
    {
      id: "h5-brand",
      category: "project",
      keywords: ["h5", "小游戏", "游戏", "唯品会", "农商银行", "狮球唛", "品牌推广"],
      aliases: ["h5", "小游戏", "游戏", "唯品会", "农商银行", "狮球唛", "品牌推广"],
      answer: "在百事通期间，我为品牌推广项目制作 H5 页面和 H5 小游戏，服务过唯品会、广州农商银行、狮球唛等品牌。用 HTML5、CSS3、JavaScript 开发页面，常用 CSS3 动画做动效，也用 CreateJS 操作 Canvas 做过游戏。"
    },
    {
      id: "ecommerce-frontend",
      category: "project",
      keywords: ["商城", "电商", "宏浩"],
      aliases: ["商城", "电商", "宏浩"],
      answer: "宏浩传媒的电商项目，我负责前端开发：用 Photoshop 做页面制作和切图，用 Bootstrap 等响应式框架做不同设备的适配，也负责 PC 端和移动端的 UI 设计。"
    },
    {
      id: "engineering-mgmt",
      category: "experience",
      keywords: ["石油化工", "管道", "机电", "工程管理", "cad", "施工"],
      aliases: ["石油化工", "管道", "机电", "工程管理", "cad", "施工"],
      answer: "这是我软件行业之前的工程管理经历（2010.09–2011.09）。我在工程管理科负责石油化工安装工程的日常管理、CAD 出图和施工文件的收集、编写与整理，参与过萝岗制药厂管道铺设、东圃中石油加油站建设、南沙化工处理和茂名火电厂油罐建设等项目。"
    },
    {
      id: "team-management",
      category: "experience",
      keywords: ["团队", "管理", "带人", "几个人", "行政", "技术管理", "招投标"],
      aliases: ["团队", "管理", "带人", "几个人", "行政", "技术管理", "招投标"],
      answer: "在广东省电信规划设计院，我承担团队的技术管理和行政管理。项目上担任项目经理，负责架构建设、需求分析、项目需求书和过程文档，也负责上线推广。简历里还写了熟悉软件项目招投标流程。"
    },
    {
      id: "telecom-industry",
      category: "experience",
      keywords: ["电信", "行业经验", "规范", "安全要求", "上云", "运营商"],
      aliases: ["电信", "行业经验", "规范", "安全要求", "上云", "运营商"],
      answer: "我服务电信企业多年，熟悉电信企业的系统开发规范、安全要求和上云要求。主要做电信业务线上应用和集团客户软件的开发、维护与推广。"
    },
    {
      id: "current-company",
      category: "experience",
      keywords: ["哪家公司", "现在在哪", "当前公司", "公司名", "公司名称", "现在的工作", "现在公司"],
      aliases: ["哪家公司", "现在在哪", "当前公司", "公司名", "公司名称", "现在的工作", "现在公司"],
      answer: "我目前在广东省电信规划设计院有限公司，做全栈开发 / 项目经理，从 2017 年 7 月至今。"
    },
    {
      id: "work-history",
      category: "experience",
      keywords: ["工作经历", "任职经历", "职业经历", "以前做什么", "在哪工作"],
      aliases: ["工作经历", "任职经历", "职业经历", "以前做什么", "在哪工作"],
      answer: "我 2010 年参加工作，软件行业从 2012 年开始：\n• 2012.09–2015.03 广州市宏浩传媒广告有限公司，WEB 前端。\n• 2015.05–2017.04 广州百事通信息技术有限公司，前后端开发 / Web 前端。\n• 2017.07 至今 广东省电信规划设计院有限公司，全栈开发 / 项目经理。\n另外 2010.09–2011.09 在广东省石油化工建设集团做工程管理。"
    },
    {
      id: "education",
      category: "education",
      keywords: ["学历", "教育背景", "教育", "学校", "毕业", "本科", "大学", "专业", "华农", "华南农业大学", "cet", "英语"],
      aliases: ["学历", "教育背景", "教育", "学校", "毕业", "本科", "大学", "专业", "华农", "华南农业大学", "cet", "英语"],
      answer: "我本科是统招，毕业于华南农业大学，专业是机械设计制造及其自动化（2006.09–2010.09）。大学英语六级（CET-6）。"
    },
    {
      id: "why-fit",
      category: "career",
      keywords: ["为什么适合", "适合", "匹配", "胜任", "优势", "优点", "强项", "为什么选"],
      aliases: ["为什么适合", "适合", "匹配", "胜任", "优势", "优点", "强项", "为什么选"],
      answer: "我有 16 年工作经验，长期服务电信行业，熟悉电信企业的开发规范、安全要求和上云要求。做过企业微信、智慧党建、智慧场馆等项目的全栈开发与项目管理，能把需求、开发、上线推广串起来，也有团队管理和招投标经验。"
    },
    {
      id: "salary",
      category: "career",
      keywords: ["期望薪资", "薪资", "工资", "待遇", "多少钱", "月薪", "10k", "15k", "package", "薪酬"],
      aliases: ["期望薪资", "薪资", "工资", "待遇", "多少钱", "月薪", "10k", "15k", "package", "薪酬"],
      answer: "简历上写的期望薪资是 **10k–15k**，具体可以再沟通。"
    },
    {
      id: "city",
      category: "career",
      keywords: ["城市", "在哪", "广州", "地点", "异地", "relocate", "期望城市"],
      aliases: ["城市", "在哪", "广州", "地点", "异地", "relocate", "期望城市"],
      answer: "我现居广州，简历上的期望城市也是广州。"
    },
    {
      id: "contact",
      category: "contact",
      keywords: ["联系方式", "联系", "电话", "手机", "邮箱", "email", "怎么联系", "沟通"],
      aliases: ["联系方式", "联系", "电话", "手机", "邮箱", "email", "怎么联系", "沟通"],
      answer: "私信联系，邮箱 **898375292@qq.com**。私信或邮件都可以直接联系我。"
    },
    {
      id: "onboard-time",
      category: "career",
      keywords: ["到岗", "入职", "什么时候", "多久", "notice", "报到"],
      aliases: ["到岗", "入职", "什么时候", "多久", "notice", "报到"],
      answer: "简历里没有写到岗时间，这个我们直接聊，联系方式在页面上：私信联系，邮箱 898375292@qq.com。"
    },
    {
      id: "leave-reason",
      category: "career",
      keywords: ["离职原因", "为什么离职", "为什么换", "求职原因", "为什么看机会", "为什么看新机会", "看新机会", "看机会", "换工作", "跳槽", "辞职"],
      aliases: ["离职原因", "为什么离职", "为什么换", "求职原因", "为什么看机会", "为什么看新机会", "看新机会", "看机会", "换工作", "跳槽", "辞职"],
      answer: "简历里没有写具体的离职 / 求职原因，这个我们直接聊，联系方式在页面上：私信联系，邮箱 898375292@qq.com。"
    },
    {
      id: "resume-file",
      category: "career",
      keywords: ["简历", "pdf", "发一份", "要一份"],
      aliases: ["简历", "pdf", "发一份", "要一份"],
      answer: "简历可以直接联系我索取：私信联系，邮箱 898375292@qq.com。"
    },
    {
      id: "interview",
      category: "career",
      keywords: ["面试", "约面", "流程", "安排"],
      aliases: ["面试", "约面", "流程", "安排"],
      answer: "面试时间可以私信或邮件约：私信联系，邮箱 898375292@qq.com。简历里没有写具体的面试流程。"
    },
    {
      id: "capabilities",
      category: "meta",
      keywords: ["能问什么", "可以问", "怎么用", "帮助", "问什么", "你能做什么"],
      aliases: ["能问什么", "可以问", "怎么用", "帮助", "问什么", "你能做什么"],
      answer: "可以问我：个人介绍、求职方向、工作经历、项目细节、技术栈、团队与项目管理经验、教育背景、期望薪资、联系方式等。简历里没有的信息，我会如实说明。"
    },
    {
      id: "thanks",
      category: "greeting",
      keywords: ["谢谢", "感谢", "辛苦"],
      aliases: ["谢谢", "感谢", "辛苦"],
      answer: "不客气，还有想了解的随时问，或者直接联系我：私信联系，邮箱 898375292@qq.com。"
    },
    {
      id: "running",
      category: "persona",
      keywords: ["马拉松", "跑过马拉松", "跑步", "hyrox", "运动", "健身", "全马", "背靠背"],
      aliases: ["马拉松", "跑过马拉松", "跑步", "hyrox", "运动", "健身", "全马", "背靠背", "跑过步"],
      answer: "工作之外我跑过全马，也做过深圳的 HYROX 背靠背。和做项目一样，靠的都是长期坚持——16 年没换赛道和跑长距离是同一种耐心。"
    },
    {
      id: "rag-eval-project",
      category: "project",
      keywords: ["RAG", "评测", "评测集", "Recall", "MRR", "混合检索", "向量检索", "检索增强", "rerank", "切片"],
      aliases: ["RAG评测", "RAG项目", "检索评测", "语义检索", "评测数据", "recall"],
      answer: "我自己搭了一个 RAG 评测台，把简历网站当实验对象：建了 50 题评测集（train 13 / test 37，其中 26 道全新题），对比关键词、纯向量、字面+向量混合和 rerank。在 26 道全新题上，关键词 18/26、纯向量 16/26、混合 19/26，混合的 MRR 从 0.7685 提到 0.8395；rerank 连续三轮零收益就被砍掉了。还做了四种切片 × 有无重排的矩阵，短卡片切碎反而互相抢位，整段召回最稳。单次云端改写约 2 分钱，本地模型免费但慢 20 秒。"
    }
  ]
};


/* identity 必须原地合并：ID 是同一对象引用，整体替换会让页面继续显示旧值。 */
export const ID = PROFILE.identity;

/* 头像字母由姓名派生，避免 render 与 chat 模块共享可变变量。 */
export function getInitial() {
  return String(ID.name || "").trim().slice(0, 1) || "?";
}

export function applyRemoteData(loaded) {
  const idSrc = (loaded.profile && loaded.profile.identity) || {};
  Object.keys(idSrc).forEach(function (k) { ID[k] = idSrc[k]; });
  const p = loaded.profile || {};
  if (Array.isArray(p.experience)) PROFILE.experience = p.experience;
  if (Array.isArray(p.projects)) PROFILE.projects = p.projects;
  if (Array.isArray(p.skills)) PROFILE.skills = p.skills;
  if (Array.isArray(p.education)) PROFILE.education = p.education;
  if (p.chips) PROFILE.chips = p.chips;
  if (Array.isArray(loaded.knowledge)) PROFILE.knowledge = loaded.knowledge;
}
