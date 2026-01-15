import { Product, NewsItem, Activity, Course, Dealer, UserRole, DeviceAlert, PartnerLead, ServiceTicket } from './types';

export const IMG_FALLBACK = 'https://www.ricoh.com.cn/images/common/logo.png';

export const SERVICE_TICKETS: ServiceTicket[] = [
  {
    id: 'T-8821',
    issue: 'IM C2000 卡纸报错 SC300',
    status: 'IN_PROGRESS',
    date: '2026-01-05',
    device: '理光 IM C2000'
  },
  {
    id: 'T-7740',
    issue: '黑色墨粉已送达，需上门更换',
    status: 'RESOLVED',
    date: '2025-12-28',
    device: '理光 IM 4000'
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'FHM05_1',
    title: '理光发布全新 IM C 系列智能彩色复合机',
    date: '2026-01-02',
    category: '产品通知',
    summary: '新一代 IM C2000/C3000 系列集成了更强大的 AI 处理能力与可持续发展特性。',
    role: [UserRole.VISITOR, UserRole.NB, UserRole.CUSTOMER]
  },
  {
    id: 'FHM05_2',
    title: '2026 理光合作伙伴峰会在沪圆满落幕',
    date: '2025-12-20',
    category: '总部活动',
    summary: '超过 200 家合作伙伴共议数字化转型新机遇。',
    role: [UserRole.DISTRIBUTOR, UserRole.PARTNER_SI]
  }
];

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: 'ACT_HQ_01',
    title: '理光 2026 全球数字化转型研讨会 (上海站)',
    status: '报名中',
    type: '总部研讨会',
    date: '2026-02-15',
    location: '上海总部展示中心',
    scope: 'HQ'
  },
  {
    id: 'ACT_HQ_02',
    title: '理光 ESG 绿色办公全国巡展',
    status: '已预约',
    type: '总部展会',
    date: '2026-01-20',
    location: '全国主要城市同步',
    scope: 'HQ'
  },
  {
    id: 'ACT_REG_01',
    title: '【上海】理光核心经销商 - 数字化办公沙龙',
    status: '报名中',
    type: '区域经销商活动',
    date: '2026-01-25',
    location: '上海静安区授权中心',
    scope: 'REGIONAL',
    city: '上海'
  },
  {
    id: 'ACT_REG_02',
    title: '【深圳】理光核心经销商 - 智能办公体验日',
    status: '报名中',
    type: '区域经销商活动',
    date: '2026-02-05',
    location: '深圳南山区授权中心',
    scope: 'REGIONAL',
    city: '深圳'
  },
  {
    id: 'ACT_REG_03',
    title: '【北京】理光核心经销商 - 数字化办公沙龙',
    status: '报名中',
    type: '区域经销商活动',
    date: '2026-03-10',
    location: '北京朝阳区授权中心',
    scope: 'REGIONAL',
    city: '北京'
  }
];

// PARTNER 专属活动管理数据
export const PARTNER_ACTIVITY_STATS = {
  totalRegistration: 458,
  pendingApproval: 3,
  activeEvents: 5,
  conversionRate: '12.5%'
};

export const PENDING_ACTIVITIES = [
  { id: 'P_ACT_01', title: '华东区夏季新品品鉴会提报', status: '待审核', date: '2026-01-07' },
  { id: 'P_ACT_02', title: '苏州工业园技术交流沙龙', status: '已通过', date: '2026-01-05' }
];

export const DEALERS_DATA: Dealer[] = [
  {
    id: 'D001',
    name: '上海理光核心授权中心',
    address: '上海市静安区静安寺街道',
    level: '核心代理商',
    lat: 31.22,
    lng: 121.45,
    distance: '2.5km'
  },
  {
    id: 'D002',
    name: '理光（上海）特约服务店',
    address: '上海市徐汇区漕河泾开发区',
    level: '特约经销商',
    lat: 31.17,
    lng: 121.39,
    distance: '8.1km'
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'C001',
    title: 'IM C 系列基础安装与配置',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    duration: '45分钟',
    level: '初级',
    progress: 100
  },
  {
    id: 'C002',
    title: '数字化扫描工作流设置详解',
    thumbnail: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop',
    duration: '60分钟',
    level: '中级',
    progress: 35
  },
  {
    id: 'C003',
    title: 'Streamline NX 高级维护指南',
    thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
    duration: '120分钟',
    level: '高级',
    progress: 0
  }
];

export const PRODUCT_NOTIFICATIONS = [
  {
    id: 'NOTIF_1',
    type: 'NEW',
    title: '理光 IM C3000 系列',
    content: '新一代智能彩色复合机现已开启预订，点击了解数字化办公新标准。',
    link: '/eshop',
    date: '2026-01-08'
  },
  {
    id: 'NOTIF_2',
    type: 'EOL',
    title: '理光 MP C2011 停产公告',
    content: '经典机型 MP C2011 将于本月底停止供应，建议升级至 IM C2000 系列。',
    link: '/solutions',
    date: '2026-01-05'
  }
];

export const HERO_BANNERS = {
  [UserRole.VISITOR]: {
    OP: {
      id: 'FHM02_VISITOR_OP',
      title: '专注办公 智启未来',
      subtitle: '探索理光 IM C 系列智能彩色复合机，重塑您的文印体验',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop',
      tag: '品牌/促销'
    },
    OS: {
      id: 'FHM02_VISITOR_OS',
      title: '数字化变革 领跑时代',
      subtitle: '理光数字化工作场所方案，助力企业实现无缝云端协同',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop',
      tag: '品牌/促销'
    }
  },
  [UserRole.CUSTOMER]: {
    OP: {
      id: 'FHM02_CUSTOMER_OP',
      title: '方案驱动 服务升级',
      subtitle: '查看行业解决方案，快速发起产品服务报修与支持请求',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
      tag: '行业解决方案'
    },
    OS: {
      id: 'FHM02_CUSTOMER_OS',
      title: '持续运营 合规可控',
      subtitle: '面向已签约客户的一站式服务与知识库入口',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
      tag: '数字化咨询'
    }
  },
  [UserRole.NB]: {
    OP: {
      id: 'FHM02_NB_OP',
      title: '高效灵活 轻松办公',
      subtitle: '理光精选租赁套餐，助力新客户低成本拥有高端硬件',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      tag: '促销/租赁'
    },
    OS: {
      id: 'FHM02_NB_OS',
      title: '轻量云办公 极简协作',
      subtitle: '专为新客户设计的理光云打印方案，即开即用',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
      tag: '云端方案'
    }
  },
  [UserRole.DISTRIBUTOR]: {
    OP: {
      id: 'FHM02_DISTRIBUTOR_OP',
      title: '渠道协同 赢在交付',
      subtitle: '项目报备、订单履约与服务协同，一站式经销商工作台',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
      tag: '经销商/协同'
    },
    OS: {
      id: 'FHM02_DISTRIBUTOR_OS',
      title: '赋能升级 伙伴共赢',
      subtitle: '获取培训、认证与工具箱资源，提升渠道服务与方案能力',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
      tag: '经销商/赋能'
    }
  },
  [UserRole.PARTNER_SI]: {
    OP: {
      id: 'FHM02_PARTNER_OP',
      title: '渠道协同 赢在交付',
      subtitle: '项目报备、订单履约与服务协同，一站式合作伙伴工作台',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
      tag: '合作伙伴/协同'
    },
    OS: {
      id: 'FHM02_PARTNER_OS',
      title: '赋能升级 伙伴共赢',
      subtitle: '获取培训、认证与工具箱资源，提升渠道服务与方案能力',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
      tag: '合作伙伴/赋能'
    }
  }
};

export const QUICK_LINKS = {
  DEFAULT: [
    { id: 'FSL01', name: '智能选型', icon: 'Search', path: '/solutions', isPriority: true },
    { id: 'FES01', name: '产品商城', icon: 'ShoppingCart', path: '/eshop' },
    { id: 'FHM05', name: '市场活动', icon: 'Calendar', path: '/home/news#market-activities' },
    { id: 'FSL05', name: '查找经销商', icon: 'MapPin', path: '/solutions/dealers' }
  ],
  [UserRole.DISTRIBUTOR]: [
    { id: 'FDT00', name: '经销商工作台', icon: 'Briefcase', path: '/partner#partner-zone', isPriority: true },
    { id: 'FPT01', name: '商机报备', icon: 'Briefcase', path: '/partner?tab=leads#partner-leads' },
    { id: 'FPT04', name: '认证培训', icon: 'GraduationCap', path: '/partner/learning' },
    { id: 'FES01', name: '产品商城', icon: 'ShoppingCart', path: '/eshop' }
  ],
  [UserRole.PARTNER_SI]: [
    { id: 'FDT00', name: '合作伙伴专区', icon: 'Briefcase', path: '/partner#partner-zone', isPriority: true },
    { id: 'FPT01', name: '商机报备', icon: 'Briefcase', path: '/partner?tab=leads#partner-leads' },
    { id: 'FPT04', name: '认证培训', icon: 'GraduationCap', path: '/partner/learning' },
    { id: 'FES01', name: '产品商城', icon: 'ShoppingCart', path: '/eshop' }
  ],
  [UserRole.CUSTOMER]: [
    { id: 'FCS01', name: '行业解决方案', icon: 'Briefcase', path: '/solutions#industry-solutions', isPriority: true },
    { id: 'FSL01', name: '在线下单', icon: 'ShoppingCart', path: '/eshop' },
    { id: 'FSV01', name: '产品服务报修', icon: 'Wrench', path: '/service/repair' },
    { id: 'FMP01', name: '个人中心', icon: 'Settings', path: '/profile' }
  ],
  [UserRole.NB]: [
    { id: 'FES01', name: '在线下单', icon: 'ShoppingCart', path: '/eshop', isPriority: true },
    { id: 'FSV01', name: '自助报修', icon: 'Wrench', path: '/service/repair' },
    { id: 'FMP01', name: '我的设备', icon: 'Settings', path: '/profile' },
    { id: 'FSL05', name: '查找经销商', icon: 'MapPin', path: '/solutions/dealers' }
  ]
};

export const PRODUCTS: Product[] = [
  {
    id: 'FES01_2',
    name: '理光 IM C3000 高速彩色复合机',
    category: 'PRINTER',
    price: 15800,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop',
    description: '30页/分钟高速输出，内置排纸器支持，适合中大型团队。',
    tags: ['高速', '彩色', 'A3'],
    specs: { '速度': '30ppm', '核心': '打印/复印/扫描/传真' }
  },
  {
    id: 'FES01_8',
    name: '理光原装 IM C2000/C2500 墨粉',
    category: 'CONSUMABLE',
    price: 680,
    image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800',
    description: '理光原装彩色墨粉，确保色彩还原与机器寿命。',
    tags: ['原装', '耗材', '彩色'],
    specs: { '印量': '10500页', '适用机型': 'IM C2000/C2500' }
  },
  {
    id: 'FES01_9',
    name: '理光云打印管理订阅',
    category: 'SOFTWARE',
    price: 399,
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800',
    description: '基于云的打印审计与配额管理平台，支持多分支机构统一策略下发。',
    tags: ['OS', '云服务', '即将上架'],
    status: 'COMING_SOON',
    specs: { '部署方式': 'SaaS', '适用对象': '多分支机构企业' }
  },
  {
    id: 'FES01_9',
    name: '理光 IM C3000 智能办公租赁包',
    category: 'RENTAL',
    price: 399,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    description: '包含 IM C3000 一台，每月包含 3000 张黑白 + 300 张彩色。',
    tags: ['租赁', '最受欢迎', '全包'],
    specs: { '月租': '¥399', '起租期': '24个月', '包含维护': '是' }
  },
  {
    id: 'FES01_13',
    name: 'HP CM6030 经济型办公租赁包',
    category: 'RENTAL',
    price: 299,
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800',
    description: '极高性价比，适合初创团队，包含基本维护服务。',
    tags: ['租赁', '低成本', '翻新机'],
    specs: { '月租': '¥299', '起租期': '24个月', '包含维护': '是' }
  }
];

export const MY_DEVICES = [
  {
    id: 'RICOH-IM-C2000-8892',
    name: '理光 IM C2000',
    sn: 'W889210001',
    status: '警告',
    toner: { black: 15, cyan: 80, magenta: 75, yellow: 5 },
    alerts: ['黄色 (Y) 墨粉余量极低']
  },
  {
    id: 'RICOH-IM-4000-1123',
    name: '理光 IM 4000',
    sn: 'G112320005',
    status: '正常',
    toner: { black: 65 },
    alerts: []
  }
];

export const ORDERS_DATA = [
  {
    id: 'ORD-2026-001',
    items: ['IM C2000 黑色墨粉'],
    date: '2026-01-05',
    status: '运输中',
    tracking: 'SF1422399081'
  },
  {
    id: 'ORD-2025-098',
    items: ['IM C3000 高速彩色复合机'],
    date: '2025-12-15',
    status: '已交付',
    tracking: 'SF1339088122'
  }
];

export const DEVICE_ALERTS: DeviceAlert[] = [
  {
    id: 'FMP05_1',
    deviceId: 'RICOH-IM-C2000-8892',
    type: 'TONER',
    message: '黄色 (Y) 墨粉余量低于 10%，请及时备货',
    severity: 'P1'
  }
];

export const AI_QUICK_QUESTIONS = {
  [UserRole.VISITOR]: [
    '如何选择适合我的理光打印机？',
    '查看最近的优惠促销活动',
    '附近哪里可以体验理光产品？'
  ],
  [UserRole.NB]: [
    '新客户适合选择直购还是租赁？',
    '如何在线下单购买机器/耗材？',
    '如何自助报修并查看进度？'
  ],
  [UserRole.CUSTOMER]: [
    '有哪些行业解决方案可以参考？',
    '如何提交产品服务报修？',
    '如何查询合同与发票相关服务？'
  ],
  [UserRole.DISTRIBUTOR]: [
    '如何快速完成项目报备？',
    '如何进入学院学习/考证？',
    '哪里可以下载市场物料？'
  ],
  [UserRole.PARTNER_SI]: [
    '如何快速完成项目报备？',
    '如何进入学院学习/考证？',
    '哪里可以下载市场物料？'
  ]
};

export const ROLE_RECOMMENDATIONS = {
  [UserRole.VISITOR]: {
    title: '为您推荐',
    items: [
      { title: '智能选型助手', desc: '30秒找到最匹配机型', icon: 'Zap' },
      { title: '热销榜单', desc: '看大家都在用什么', icon: 'TrendingUp' }
    ]
  },
  [UserRole.NB]: {
    title: '新客户上手包',
    items: [
      { title: '轻量化租赁', desc: '首月 0 元体验', icon: 'Package' },
      { title: '自助报修', desc: '在线提交与进度查询', icon: 'Wrench' }
    ]
  },
  [UserRole.CUSTOMER]: {
    title: '已签约客户专区',
    items: [
      { title: '行业解决方案', desc: '快速定位可落地方案', icon: 'Briefcase' },
      { title: '服务与支持', desc: '报修、知识库与支持入口', icon: 'ShieldCheck' }
    ]
  },
  [UserRole.DISTRIBUTOR]: {
    title: '经销商工作台',
    items: [
      { title: '报备加速通道', desc: '专人审核，极速反馈', icon: 'Rocket' },
      { title: '竞标物料', desc: '下载规格书、资质与投标模板', icon: 'Download' }
    ]
  },
  [UserRole.PARTNER_SI]: {
    title: '合作伙伴工作台',
    items: [
      { title: '报备加速通道', desc: '专人审核，极速反馈', icon: 'Rocket' },
      { title: '竞标物料', desc: '下载规格书、资质与投标模板', icon: 'Download' }
    ]
  }
};

export const SOLUTIONS_DATA = [
  {
    title: '智慧制造数字化转型',
    category: '制造',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
    description: '通过理光数字化工厂方案，实现生产流程可视化与文档自动化。'
  },
  {
    title: '智慧办公协同方案',
    category: '通用',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    description: '集成云打印、安全扫描与空间管理，打造高效混合办公体验。'
  },
  {
    title: '金融合规影像方案',
    category: '金融',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=1200&auto=format&fit=crop',
    description: '针对金融行业严格的合规性要求，提供安全的影像采集与存储方案。'
  },
  {
    title: '教育智慧校园打印',
    category: '教育',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    description: '为学校提供自助打印、正版软件授权管理与移动教学支撑。'
  }
];

export const PARTNER_LEADS: PartnerLead[] = [
  {
    id: 'FPT01_1',
    projectName: '某市智慧政务大厅升级项目',
    clientName: 'XX市政务局',
    status: '已报备',
    date: '2026-01-02'
  }
];
