export interface User {
  id: string;
  name: string;
  company: string;
  role: UserRole;
  avatar: string;
  city: string;
  email?: string;
}

export enum UserRole {
  VISITOR = 'Visitor',
  NB = 'NB',
  CUSTOMER = 'Customer',
  DISTRIBUTOR = 'Distributor',
  PARTNER_SI = 'Partner (SI)',
  SALES = 'Sales'
}

export interface Product {
  id: string;
  name: string;
  category: 'PRINTER' | 'SOFTWARE' | 'CONSUMABLE' | 'TONER' | 'RENTAL';
  price: number;
  image: string;
  description: string;
  tags: string[];
  status?: 'ACTIVE' | 'INACTIVE' | 'COMING_SOON';
  specs?: Record<string, string>;
  sales?: number;
  listedAt?: string;
}

// 对应功能清单的接口定义
export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: '总部活动' | '经销商活动' | '产品通知';
  summary: string;
  role?: UserRole[];
}

export interface Activity {
  id: string;
  title: string;
  status: '报名中' | '已截止' | '已预约' | '已参加';
  type: string;
  date: string;
  location: string;
  scope: 'HQ' | 'REGIONAL'; // HQ: 总部, REGIONAL: 经销商区域
  city?: string; // 区域活动所属城市
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  level: '初级' | '中级' | '高级';
  progress: number;
}

export interface Dealer {
  id: string;
  name: string;
  address: string;
  level: '核心代理商' | '特约经销商';
  lat: number;
  lng: number;
  distance: string;
}

export interface DeviceAlert {
  id: string;
  deviceId: string;
  type: 'TONER' | 'SERVICE' | 'ENVIRONMENT';
  message: string;
  severity: 'P0' | 'P1' | 'P2';
}

export interface PartnerLead {
  id: string;
  projectName: string;
  clientName: string;
  status: '待审核' | '已查重' | '已报备' | '冲突';
  date: string;
}

export interface ServiceTicket {
  id: string;
  issue: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  date: string;
  device: string;
}

export interface DeviceData {
  id: string;
  model: string;
  serialNumber: string;
  location: string;
  status: 'ACTIVE' | 'WARNING' | 'ERROR' | 'OFFLINE';
  tonerLevelBlack: number;
  tonerLevelColor?: number;
  uptime: number; // percentage
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface MarketingCampaign {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  description: string;
  period?: string;
  startDate?: string;
  endDate?: string;
  audience?: string;
  channel?: string;
  relatedProductsLink?: { label: string; href: string };
  relatedArticlesLink?: { label: string; href: string };
  relatedResourcesLink?: { label: string; href: string };
  cta: { label: string; href: string };
}

export interface ProductPromo {
  id: string;
  productId: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  description: string;
  startDate?: string;
  endDate?: string;
  relatedProductsLink?: { label: string; href: string };
  relatedArticlesLink?: { label: string; href: string };
  relatedResourcesLink?: { label: string; href: string };
  cta: { label: string; href: string };
}
