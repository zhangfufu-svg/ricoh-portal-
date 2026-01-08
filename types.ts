export interface User {
  id: string;
  name: string;
  company: string;
  role: UserRole;
  avatar: string;
  city: string; // FHM05: 用于区域活动过滤
}

export enum UserRole {
  GUEST = 'GUEST',
  SME = 'SME',
  KA = 'KA',
  PARTNER = 'PARTNER',
  ADMIN = 'ADMIN'
}

export interface Product {
  id: string; // FES01
  name: string;
  category: 'PRINTER' | 'SOFTWARE' | 'CONSUMABLE' | 'TONER' | 'RENTAL';
  price: number;
  image: string;
  description: string;
  tags: string[];
  status?: 'ACTIVE' | 'INACTIVE' | 'COMING_SOON';
  specs?: Record<string, string>; // For FSL04 comparison
}

// 对应功能清单的接口定义
export interface NewsItem {
  id: string; // FHM05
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
  id: string; // FSL05
  name: string;
  address: string;
  level: '核心代理商' | '特约经销商';
  lat: number;
  lng: number;
  distance: string;
}

export interface DeviceAlert {
  id: string; // FMP05
  deviceId: string;
  type: 'TONER' | 'SERVICE' | 'ENVIRONMENT';
  message: string;
  severity: 'P0' | 'P1' | 'P2';
}

export interface PartnerLead {
  id: string; // FPT01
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
