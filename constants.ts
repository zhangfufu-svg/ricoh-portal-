import { Product, NewsItem, Activity, Course, Dealer, UserRole, DeviceAlert, PartnerLead, ServiceTicket, MarketingCampaign, ProductPromo } from './types';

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

export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: 'MK01',
    title: '开年焕新办公季 · 办公设备限时促销',
    subtitle: '以更低预算，升级一整年办公体验',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
    tag: '品牌大促',
    period: '2026.01.01 - 2026.02.29',
    startDate: '2026-01-01',
    endDate: '2026-02-29',
    audience: '准备在年初统一升级办公环境的企业客户',
    channel: '线上选购 + 渠道伙伴协同',
    description: '面向准备在年初统一升级办公环境的企业客户，本次焕新季活动集中了打印设备、文印管理软件与基础服务的多重优惠。活动期间，可享设备价格直降、租赁首月减免以及免费上门安装调试等权益，并支持线上下单、线下交付联动，让“换一批设备”变成一项可控的年度营销动作。',
    relatedProductsLink: { label: '查看本次焕新季相关产品', href: '/eshop#member-packages' },
    relatedArticlesLink: { label: '查看其他市场活动', href: '/home/news#market-activities' },
    relatedResourcesLink: { label: '在客户百科中查看更多活动资料', href: '/customer-wiki/guides#user-guides' },
    cta: { label: '立即参与开年焕新季活动', href: '/contact/activity-registration?campaign=MK01' }
  },
  {
    id: 'MK02',
    title: '零门槛体验月 · 复合机租赁与云打印联动优惠',
    subtitle: '支持短期试用与以租代购，降低数字化尝试门槛',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
    tag: '体验活动',
    period: '全年滚动',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    audience: '正在评估新一代复合机与云打印方案的企业',
    channel: '租赁试用 + 线上咨询',
    description: '为正在评估新一代智能复合机与云打印方案的企业提供“先体验、再决策”的营销活动。客户可按部门或楼层申请短期租赁与云服务试用，在真实业务环境中验证打印体验、移动办公与成本管控效果。活动期内，签约正式租赁或采购方案的客户，可获免安装费、折抵部分试用费用等额外优惠。',
    relatedProductsLink: { label: '前往查看可体验的机型与套餐', href: '/eshop?category=RENTAL#products-grid' },
    relatedArticlesLink: { label: '查看理光设备使用 TIPS 列表', href: '/customer-wiki/guides#user-guides' },
    relatedResourcesLink: { label: '下载体验项目推进参考资料', href: '/customer-wiki/guides#user-guides' },
    cta: { label: '提交产品试用/租赁咨询申请', href: '/contact/product?campaign=MK02' }
  },
  {
    id: 'MK03',
    title: '绿色办公行动 · 耗材回收与低碳换新计划',
    subtitle: '用营销活动把环保行动与设备升级结合起来',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
    tag: 'ESG 活动',
    period: '2026 年上半年示意',
    startDate: '2026-01-01',
    endDate: '2026-06-30',
    audience: '关注 ESG 与绿色办公的企业客户',
    channel: '回收计划 + 新机采购联动',
    description: '通过“旧机回收 + 新机优惠 + 耗材回收积分”等组合形式，把企业 ESG 目标与办公设备升级结合起来。参与绿色办公行动的客户，可将存量老旧设备与耗材统一回收，并按回收量获得新设备采购折扣或服务时长延展。活动配套标准化宣传物料与内部沟通模板，方便企业在内部发起“绿色办公月”等主题活动。',
    relatedProductsLink: { label: '前往查看支持回收与换新的机型', href: '/eshop?category=OP#products-grid' },
    relatedArticlesLink: { label: '阅读更多绿色办公与 ESG 实践案例', href: '/home/news#market-activities' },
    relatedResourcesLink: { label: '在客户百科中查看绿色办公宣传物料', href: '/customer-wiki/guides#user-guides' },
    cta: { label: '了解如何参与绿色办公行动', href: '#join' }
  }
];

export const KEY_PRODUCT_PROMOS: ProductPromo[] = [
  {
    id: 'KP01',
    productId: 'FES01_2',
    title: 'IM C3000 高速彩色复合机 · 部门级主力机型推荐',
    subtitle: '30 页/分钟彩色输出，适合成长型团队的一台主力机',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop',
    tag: '重点产品',
    startDate: '2026-01-01',
    endDate: '2026-03-31',
    description: 'IM C3000 兼顾输出速度、彩色质量与扩展能力，可覆盖大部分中小企业与部门级文印需求。本次重点产品促销结合了设备直购优惠与指定耗材包折扣，适合正处于业务扩张期、又希望控制一次性投入的团队。',
    relatedProductsLink: { label: '前往商城查看 IM C3000 详细配置', href: '/eshop?highlight=FES01_2#products-grid' },
    relatedArticlesLink: { label: '阅读 IM C3000 选型与部署建议', href: '/customer-wiki/selection' },
    relatedResourcesLink: { label: '下载 IM C3000 产品彩页与规格书', href: '/customer-wiki/guides' },
    cta: { label: '立即在商城购买 IM C3000', href: '/eshop?highlight=FES01_2#products-grid' }
  },
  {
    id: 'KP02',
    productId: 'FES01_8',
    title: '原装 IM C 系列墨粉 · 稳定输出的成本选择',
    subtitle: '针对高频打印场景的官方耗材方案',
    image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop',
    tag: '耗材促销',
    startDate: '2026-01-15',
    endDate: '2026-04-30',
    description: '针对已经部署 IM C 系列设备的存量客户，本次重点产品促销为原装墨粉提供阶梯折扣与年度打包采购建议，帮助企业在保障输出质量的前提下降低单页成本。适合有稳定印量、希望简化补货流程的客户。',
    relatedProductsLink: { label: '前往商城查看原装墨粉型号与价格', href: '/eshop?category=CONSUMABLE#products-grid' },
    relatedArticlesLink: { label: '了解如何规划年度耗材采购', href: '/customer-wiki/selection' },
    relatedResourcesLink: { label: '下载耗材兼容性与使用指引', href: '/customer-wiki/guides' },
    cta: { label: '立即下单购买原装墨粉', href: '/eshop?category=CONSUMABLE#products-grid' }
  },
  {
    id: 'KP03',
    productId: 'FES01_9',
    title: '云打印管理订阅 · 小步快跑的数字化起点',
    subtitle: '按月订阅的轻量云服务，先管好打印再扩展',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    tag: '软件订阅',
    startDate: '2026-02-01',
    endDate: '2026-05-31',
    description: '理光云打印管理订阅适合已经部署多台设备、希望统一管理权限与审计的企业。本次重点产品促销为前几个月订阅费用提供优惠，并附带基础实施指导，帮助企业以较低门槛尝试云服务，为后续更大范围的数字化改造打基础。',
    relatedProductsLink: { label: '查看云打印管理订阅方案', href: '/eshop?category=SOFTWARE#products-grid' },
    relatedArticlesLink: { label: '阅读云打印落地最佳实践', href: '/home/news' },
    relatedResourcesLink: { label: '下载云打印管理方案资料', href: '/customer-wiki/guides' },
    cta: { label: '前往订阅云打印管理服务', href: '/eshop?category=SOFTWARE#products-grid' }
  }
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
    link: '/eshop?highlight=FES01_2#products-grid',
    date: '2026-01-08'
  },
  {
    id: 'NOTIF_2',
    type: 'EOL',
    title: '理光 MP C2011 停产公告',
    content: '经典机型 MP C2011 将于本月底停止供应，建议升级至 IM C2000 系列。',
    link: '/home/news',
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
    { id: 'QL_PRE_NEEDS', name: '梳理需求', icon: 'Briefcase', path: '/solutions?from=needs' },
    { id: 'QL_PRE_TENDER', name: '生成招标文件', icon: 'Download', path: '/customer-wiki/guides?topic=tender' },
    { id: 'QL_PRE_SMART_SELECT', name: '智能选型', icon: 'Search', path: '/customer-wiki/selection' },
    { id: 'QL_PRE_SELF_SELECT', name: '自主选型', icon: 'ShoppingCart', path: '/customer-wiki/products' },
    { id: 'QL_PRE_QUAL', name: '查询理光资质', icon: 'GraduationCap', path: '/customer-wiki/guides?topic=qualification' },
    { id: 'QL_PRE_PRODUCT_INFO', name: '查询产品信息', icon: 'Printer', path: '/customer-wiki/products' },
    { id: 'QL_PRE_OFFLINE', name: '预约线下体验', icon: 'Calendar', path: '#' },
    { id: 'QL_PRE_DEALER', name: '查找经销商', icon: 'MapPin', path: '/solutions/dealers' },
    { id: 'QL_POST_ORDERS', name: '查询电商订单', icon: 'ShoppingCart', path: '/eshop?view=management&tab=orders' },
    { id: 'QL_POST_CONSUMABLES', name: '增补耗材', icon: 'ShoppingCart', path: '/eshop?q=%E8%80%97%E6%9D%90' },
    { id: 'QL_POST_REPAIR', name: '提交报修', icon: 'Wrench', path: '/service/repair#repair-center' },
    { id: 'QL_POST_DOWNLOADS', name: '下载用户手册和驱动', icon: 'Download', path: '/customer-wiki/guides?topic=manual' },
    { id: 'QL_POST_WARRANTY', name: '查询机器/保修状态', icon: 'ShieldCheck', path: '/service#device-warranty' },
    { id: 'QL_POST_AUTH', name: '查询真伪', icon: 'ShieldCheck', path: '/service#device-warranty' },
    { id: 'QL_POST_RECYCLE', name: '回收设备', icon: 'Briefcase', path: '/contact/recycle' }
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

export interface CatalogueProduct {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  isNew?: boolean;
  image: string;
  functions: string[];
  bullets: string[];
}

export const BW_MFP_PRODUCTS: CatalogueProduct[] = [
  {
    id: 'M2510',
    name: 'M 2510',
    subtitle: 'A3黑白数码复合机',
    category: 'A3_BW_MFP',
    isNew: true,
    image: '/products/image.png',
    functions: ['复印', '打印', '扫描', '传真（选购）'],
    bullets: [
      '复印 打印 扫描 传真（选购）',
      '复印速度：黑白，双面同速 25页/分钟（A4/LEF）',
      '10.1英寸智能操作面板，支持多点触控与简体中文界面',
      '支持理光数创空间站系统，轻松获取最新功能和办公应用'
    ]
  },
  {
    id: 'M2310N',
    name: 'M 2310N',
    subtitle: 'A3黑白数码复合机',
    category: 'A3_BW_MFP',
    isNew: true,
    image: '/products/image.png',
    functions: ['复印', '打印', '扫描', '传真（选购）'],
    bullets: [
      '复印 打印 扫描 传真（选购）',
      '复印速度：黑白，双面同速 23页/分钟（A4/LEF）',
      '标配网络打印与扫描功能，便于多台终端共享',
      '机身紧凑，适合小型办公环境与分支机构'
    ]
  },
  {
    id: 'M2810N',
    name: 'M 2810N',
    subtitle: 'A3黑白数码复合机',
    category: 'A3_BW_MFP',
    isNew: true,
    image: '/products/image.png',
    functions: ['复印', '打印', '扫描', '传真（选购）'],
    bullets: [
      '复印 打印 扫描 传真（选购）',
      '复印速度：黑白，双面同速 28页/分钟（A4/LEF）',
      '支持自动双面与多纸盒配置，提升纸张利用率',
      '适合需要更高效率的部门级与科室级场景'
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'FES01_2',
    name: '理光 IM C3000 高速彩色复合机',
    category: 'PRINTER',
    price: 15800,
    image: '/products/image.png',
    description: '30页/分钟高速输出，内置排纸器支持，适合中大型团队。',
    tags: ['高速', '彩色', 'A3'],
    sales: 520,
    listedAt: '2025-01-10',
    specs: { '速度': '30ppm', '核心': '打印/复印/扫描/传真' }
  },
  {
    id: 'FES01_8',
    name: '理光原装 IM C2000/C2500 墨粉',
    category: 'CONSUMABLE',
    price: 680,
    image: '/products/image.png',
    description: '理光原装彩色墨粉，确保色彩还原与机器寿命。',
    tags: ['原装', '耗材', '彩色'],
    sales: 380,
    listedAt: '2025-02-02',
    specs: { '印量': '10500页', '适用机型': 'IM C2000/C2500' }
  },
  {
    id: 'FES01_9',
    name: '理光云打印管理订阅',
    category: 'SOFTWARE',
    price: 399,
    image: '/products/image.png',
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
    image: '/products/image.png',
    description: '包含 IM C3000 一台，每月包含 3000 张黑白 + 300 张彩色。',
    tags: ['租赁', '最受欢迎', '全包'],
    sales: 210,
    listedAt: '2025-01-20',
    specs: { '月租': '¥399', '起租期': '24个月', '包含维护': '是' }
  },
  {
    id: 'FES01_13',
    name: 'HP CM6030 经济型办公租赁包',
    category: 'RENTAL',
    price: 299,
    image: '/products/image.png',
    description: '极高性价比，适合初创团队，包含基本维护服务。',
    tags: ['租赁', '低成本', '翻新机'],
    sales: 140,
    listedAt: '2025-03-01',
    specs: { '月租': '¥299', '起租期': '24个月', '包含维护': '是' }
  },
  {
    id: 'PRN01',
    name: 'P C375 A4彩色打印机',
    category: 'PRINTER',
    price: 6880,
    image: '/products/image.png',
    description: '紧凑型 A4 彩色打印机，适合中小型办公室日常彩色输出。',
    tags: ['彩色打印机', 'A4', '紧凑机身'],
    status: 'ACTIVE',
    sales: 460,
    listedAt: '2024-12-20',
    specs: {
      '主要功能': '打印',
      '打印速度': '黑白/彩色 32 页/分钟（A4）',
      '网络': '支持 2.4GHz/5GHz 双频无线网络',
      '特点': '小巧机身设计，便于桌面摆放'
    }
  },
  {
    id: 'PRN02',
    name: 'M C320FW A4彩色多功能打印机',
    category: 'PRINTER',
    price: 7980,
    image: '/products/image.png',
    description: '集打印、复印、扫描、传真于一体的 A4 彩色多功能设备。',
    tags: ['彩色打印机', '多功能', 'A4'],
    status: 'ACTIVE',
    sales: 580,
    listedAt: '2025-01-05',
    specs: {
      '主要功能': '打印/复印/扫描/传真',
      '打印速度': '黑白/彩色 32 页/分钟（A4）',
      '操作面板': '4.3 英寸全彩触摸屏',
      '特点': '适合空间有限的小型团队'
    }
  },
  {
    id: 'PRN03',
    name: 'IM C320F A4彩色多功能打印机',
    category: 'PRINTER',
    price: 8680,
    image: '/products/image.png',
    description: '拥有更大尺寸智能面板的 A4 彩色多功能打印机。',
    tags: ['彩色打印机', '多功能', '智能面板'],
    status: 'ACTIVE',
    sales: 430,
    listedAt: '2025-02-18',
    specs: {
      '主要功能': '打印/复印/扫描/传真',
      '打印速度': '黑白/彩色 32 页/分钟（A4）',
      '操作面板': '7 英寸智能全彩触摸屏',
      '特点': '支持多种移动打印方式'
    }
  },
  {
    id: 'PRN04',
    name: 'IP C8500 A3彩色打印机',
    category: 'PRINTER',
    price: 15680,
    image: '/products/image.png',
    description: '面向高印量场景的 A3 彩色打印机，兼顾速度与耐久。',
    tags: ['彩色打印机', 'A3', '高耐久'],
    status: 'ACTIVE',
    sales: 310,
    listedAt: '2025-03-10',
    specs: {
      '主要功能': '打印',
      '打印速度': '黑白/彩色 45 页/分钟（A4）',
      '操作面板': '7 英寸智能全彩触摸屏',
      '特点': '整机寿命高、适合高印量办公环境'
    }
  },
  {
    id: 'PRN05',
    name: 'M C250FWB A4彩色多功能打印机',
    category: 'PRINTER',
    price: 6280,
    image: '/products/image.png',
    description: '入门级 A4 彩色多功能机，满足日常打印复印扫描需求。',
    tags: ['彩色打印机', '多功能', '无线网络'],
    status: 'ACTIVE',
    sales: 260,
    listedAt: '2025-02-28',
    specs: {
      '主要功能': '打印/复印/扫描/传真',
      '打印速度': '黑白/彩色 25 页/分钟（A4）',
      '双面功能': '支持自动双面打印/复印/扫描',
      '网络': '支持 2.4GHz/5GHz 双频无线网络'
    }
  },
  {
    id: 'PRN06',
    name: 'P C300W A4彩色打印机',
    category: 'PRINTER',
    price: 4980,
    image: '/products/image.png',
    description: '小型办公环境常用的 A4 彩色打印机，支持双面和无线。',
    tags: ['彩色打印机', 'A4', '无线'],
    status: 'ACTIVE',
    sales: 190,
    listedAt: '2025-03-20',
    specs: {
      '主要功能': '打印',
      '打印速度': '黑白/彩色 25 页/分钟（A4）',
      '双面功能': '支持自动双面打印',
      '网络': '支持 2.4GHz/5GHz 双频无线网络'
    }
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
    id: 'manufacturing',
    title: '智慧制造数字化转型',
    category: '制造',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
    description: '通过理光数字化工厂方案，实现生产流程可视化与文档自动化。',
    opFocus: ['高速打印', '高稳定性', '信息隐私', '智能运维'],
    osFocus: ['文件管理', '集中监控与运维', '流程数字化', '数据分析'],
    intro: '面向制造业工厂、研发中心与多工厂集团客户，理光结合 OP 设备与 OS 软件，为生产现场、质检实验室与后台职能部门提供一体化的文档与信息流转方案。'
  },
  {
    id: 'general-office',
    title: '智慧办公协同方案',
    category: '通用',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    description: '集成云打印、安全扫描与空间管理，打造高效混合办公体验。',
    opFocus: ['高速打印', '低能耗', '高性价比/低 TCO'],
    osFocus: ['文件管理', '协作', '安全与权限', '流程数字化'],
    intro: '适用于大中型企业总部与分支机构，覆盖日常办公打印、合同归档、会议资料输出以及远程/混合办公场景。'
  },
  {
    id: 'finance',
    title: '金融合规影像方案',
    category: '金融',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=1200&auto=format&fit=crop',
    description: '针对金融行业严格的合规性要求，提供安全的影像采集与存储方案。',
    opFocus: ['信息隐私', '高稳定性', '低能耗'],
    osFocus: ['文件管理', '安全与权限', '数据分析'],
    intro: '覆盖银行网点、运营中心、保险营业厅等场景，满足影像留痕、审计追踪与合规保存要求。'
  },
  {
    id: 'education',
    title: '教育智慧校园打印',
    category: '教育',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    description: '为学校提供自助打印、正版软件授权管理与移动教学支撑。',
    opFocus: ['高速打印', '低能耗', '高性价比/低 TCO'],
    osFocus: ['文件管理', '集中监控与运维', '协作'],
    intro: '服务于高校、中小学及培训机构，覆盖教师备课、学生自助打印、考试与教务管理等多种应用场景。'
  }
];

export interface ManagedPrintSolution {
  id: string;
  name: string;
  type: string;
  description: string;
  image?: string;
  detailUrl?: string;
  industries?: string[];
}

export const MANAGED_PRINT_SOLUTIONS: ManagedPrintSolution[] = [
  {
    id: 'streamline-nx-device',
    name: 'RICOH Streamline NX 设备管理方案',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/RICOH-streamline-NX-V3-device-management-solution',
    industries: ['制造业', '金融', '教育', '通用行业']
  },
  {
    id: 'streamline-nx-security',
    name: 'RICOH Streamline NX 安全打印方案',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/RICOH-streamline-NX-V3-secure-printing-solutionon',
    industries: ['金融', '通用行业']
  },
  {
    id: 'ez-charger-suite',
    name: 'RICOH EZ Charger Suite 无服务器打印管控方案',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/RICOH-streamline-NX-V3-device-management-solution',
    industries: ['教育', '通用行业']
  },
  {
    id: 'kofax-equitrac',
    name: 'Kofax® Equitrac®',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/Kofax%C2%AE%20Equitrac%C2%AE-device-management-solution',
    industries: ['教育', '通用行业']
  },
  {
    id: 'doctraker-is-v3',
    name: 'DocTraker IS V3 作业影像追溯安全方案',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/DocTraker-IS-V3-operational-image-traceability-security-solution',
    industries: ['制造业', '金融']
  },
  {
    id: 'local-secure-print',
    name: '本地安全打印解决方案',
    type: '设备管理方案',
    description: '简化您的打印与管理输出设备的工作，优化您费用控管与维护日常作业。',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
    detailUrl: 'https://www.ricoh.com.cn/products/managed-print-solution/local-secure-printing-solution',
    industries: ['制造业', '通用行业']
  }
];

export const PRODUCT_VIDEOS = [
  {
    id: 'imc-series-overview',
    title: 'IM C 系列产品概览：选型与关键卖点',
    duration: '04:10',
    category: '产品概览',
    audience: '新客户/已签约客户/合作伙伴',
    summary: '覆盖 IM C 系列核心参数差异、典型场景与选型建议，帮助快速理解定位与卖点。',
    highlights: ['核心参数差异与场景建议', '常见配置组合与扩展选项', '部署要点与运维建议'],
  },
  {
    id: 'smart-workflow-demo',
    title: '智能工作流演示：扫描到云端与权限控制',
    duration: '03:35',
    category: '解决方案演示',
    audience: '已签约客户/合作伙伴',
    summary: '模拟演示从扫描、OCR、权限管控到归档的完整链路，适配政企与大型组织流程。',
    highlights: ['扫描到云端与归档', '权限与审计追踪', '端到端流程示例'],
  },
  {
    id: 'maintenance-basics',
    title: '基础维护：耗材更换与日常保养要点',
    duration: '05:05',
    category: '维护要点',
    audience: '新客户/合作伙伴',
    summary: '聚焦耗材更换、常规清洁与常见故障预防，降低停机与重复报修概率。',
    highlights: ['耗材更换关键步骤', '日常清洁与预防', '常见故障快速排查'],
  },
];

export const RICOH_CERTIFICATIONS = [
  {
    id: 'ISO9001',
    title: 'ISO 9001 质量管理体系认证',
    issuer: 'ISO (International Organization for Standardization)',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop',
    description: '理光始终坚持以客户为中心，通过持续改进产品和服务质量，满足客户需求。'
  },
  {
    id: 'ISO14001',
    title: 'ISO 14001 环境管理体系认证',
    issuer: 'ISO (International Organization for Standardization)',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb7d5fa5?q=80&w=600&auto=format&fit=crop',
    description: '理光致力于环境保护，在产品设计、生产、回收全生命周期中贯彻绿色环保理念。'
  },
  {
    id: 'ISO27001',
    title: 'ISO 27001 信息安全管理体系认证',
    issuer: 'ISO (International Organization for Standardization)',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
    description: '理光高度重视信息安全，建立完善的信息安全管理体系，保障客户数据安全。'
  },
  {
    id: 'BLI_AWARDS',
    title: 'BLI 年度最佳产品线奖',
    issuer: 'Keypoint Intelligence - Buyers Lab',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=600&auto=format&fit=crop',
    description: '理光凭借卓越的产品性能和可靠性，多次荣获 BLI 年度大奖。'
  },
  {
    id: 'ENERGY_STAR',
    title: '能源之星 (Energy Star) 认证',
    issuer: 'U.S. Environmental Protection Agency',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=600&auto=format&fit=crop',
    description: '理光多款产品通过能源之星认证，具有出色的节能特性，降低办公能耗。'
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
