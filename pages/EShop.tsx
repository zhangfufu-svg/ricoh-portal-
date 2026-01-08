import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ShoppingCart,
  Search,
  Plus,
  Check,
  Package,
  Briefcase,
  FileText,
  Truck,
  CreditCard,
  RefreshCcw,
  ShieldCheck,
  Info,
  X,
  Download,
  ExternalLink,
  History,
  Zap,
  ClipboardList,
  Upload,
  MapPin,
  Layers,
  Building2,
  Mail,
  Tag
} from 'lucide-react';
import { Product, User, UserRole } from '../types';
import { PRODUCTS } from '../constants';

interface EShopProps {
  user: User;
  onAddToCart: (p: Product) => void;
}

interface LeasePackage {
  id: string;
  name: string;
  scene: string;
  regionFocus: string;
  monthlyPrice: string;
  term: string;
  devices: string;
  services: string;
  applicableRegions: string[];
  tags?: string[];
}

const IMG_FALLBACK = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNlOWVjZWYiLz48dGV4dCB4PSI1MCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMCIgZmlsbD0iI2FkYjVidiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+UklDT0g8L3RleHQ+PC9zdmc+';

const EShop: React.FC<EShopProps> = ({ user, onAddToCart }) => {
  const [activeType, setActiveType] = useState<'BUY' | 'LEASE' | 'MANAGEMENT'>('BUY');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeTab, setActiveTab] = useState('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [selectedRegion, setSelectedRegion] = useState('全部地域');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCompareBoard, setShowCompareBoard] = useState(false);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [selectedLeasePackageId, setSelectedLeasePackageId] = useState<string | null>(null);
  const [leaseIntentSubmittedFor, setLeaseIntentSubmittedFor] = useState<string | null>(null);
  const [logisticsTracking, setLogisticsTracking] = useState<string | null>(null);
  const location = useLocation();

  const getRoleLabel = () => {
    if (!user?.role) return '访客商城视角';
    if (user.role === UserRole.SME) return '中小企业采购专区';
    if (user.role === UserRole.KA) return '大客户集中采购视角';
    if (user.role === UserRole.PARTNER) return '渠道伙伴交易视角';
    return '访客商城视角';
  };

  const getRoleDescription = () => {
    if (!user?.role || user.role === UserRole.GUEST) {
      return '当前为访客体验模式，价格仅供参考，登录后可解锁智能补给、合同管理与交易中心等完整能力。';
    }
    if (user.role === UserRole.SME) {
      return '为成长型企业提供灵活的直购与订阅租赁组合，支持后续设备扩容、票据合规与服务升级。';
    }
    if (user.role === UserRole.KA) {
      return '支持多地域设备集中采购与合同资产管理，可与企业账号及审批流程对接，聚焦总拥有成本。';
    }
    if (user.role === UserRole.PARTNER) {
      return '用于管理代理客户订单与渠道合同，结合项目报备、渠道价格与合伙人激励，统一查看交易资产。';
    }
    return '';
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    if (target.src !== IMG_FALLBACK) {
      target.src = IMG_FALLBACK;
    }
  };

  React.useEffect(() => {
    const handleOpenOrder = () => {
      setActiveType('MANAGEMENT');
      setActiveTab('orders');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('open-order-panel', handleOpenOrder);
    return () => window.removeEventListener('open-order-panel', handleOpenOrder);
  }, []);

  React.useEffect(() => {
    const search = location.search;
    if (!search) return;
    const params = new URLSearchParams(search);
    const view = params.get('view');
    const tab = params.get('tab');
    const tracking = params.get('tracking');
    if (view === 'management') {
      setActiveType('MANAGEMENT');
      if (tab === 'orders' || tab === 'contracts' || tab === 'logistics' || tab === 'invoices') {
        setActiveTab(tab);
      }
      if (tracking) {
        setLogisticsTracking(tracking);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.search]);

  const categories = [
    { id: 'ALL', name: '全部产品', type: 'BUY' },
    { id: 'OP', name: 'OP 硬件', type: 'BUY' },
    { id: 'CONSUMABLE', name: '原厂耗材', type: 'BUY' },
    { id: 'OS', name: 'OS 软件', type: 'BUY' },
    { id: 'ALL_LEASE', name: '全部产品', type: 'LEASE' },
    { id: 'LEASE_SCENE', name: '场景定制', type: 'LEASE' },
    { id: 'LEASE_PROMO', name: '限时特惠', type: 'LEASE' },
  ];

  const regions = ['全部地域', '华东', '华南', '华北', '西部'];

  const promoContent = useMemo(() => {
    if (user.role === UserRole.PARTNER) {
      return {
        primary: {
          badgeMain: '渠道进货包',
          badgeSub: 'IM C2000 渠道样机+物料',
          desc: '3 台 IM C2000 样机 + 原装耗材套装 + 门店陈列物料，适合新开店快速起盘。',
          priceLabel: '渠道打包价',
          price: '¥68,000',
          originalPrice: '¥82,000',
          footerRight: '含一次线下产品培训'
        },
        secondary: {
          badgeMain: '项目租赁包',
          badgeSub: '伙伴代运营方案',
          desc: '按项目周期打包设备租赁与维保，可挂靠伙伴统一结算，支持阶梯返利。',
          priceLabel: '指导价',
          price: '¥2,499/月',
          originalPrice: '¥2,899/月',
          footerRight: '详情以伙伴协议为准',
          buttonText: '查看渠道政策'
        }
      };
    }

    if (user.role === UserRole.KA) {
      return {
        primary: {
          badgeMain: '框架协议采购包',
          badgeSub: 'IM C 系列集团标准机型',
          desc: '按总部框架协议价批量采购 IM C 系列，统一设备型号与服务标准，便于集中运维。',
          priceLabel: '框架协议价',
          price: '¥15,800 起',
          originalPrice: '¥18,800',
          footerRight: '支持多区域统一交付'
        },
        secondary: {
          badgeMain: '多地租赁一口价',
          badgeSub: '全国分支机构方案',
          desc: '面向全国分支机构的统一租赁打包方案，每月按设备数量阶梯计费，含远程监控。',
          priceLabel: '月度打包价',
          price: '¥1,899/月',
          originalPrice: '¥2,299/月',
          footerRight: '可对接内部审批系统',
          buttonText: '联系客户经理'
        }
      };
    }

    if (user.role === UserRole.SME) {
      return {
        primary: {
          badgeMain: '限时 9 折',
          badgeSub: 'IM C2000 成长型办公包',
          desc: '1 台 IM C2000 + 原装墨粉套装 + 1 年上门维保，适合 10–30 人团队。',
          priceLabel: '促销价',
          price: '¥16,800',
          originalPrice: '¥18,800',
          footerRight: '活动倒计时：3 天'
        },
        secondary: {
          badgeMain: '租赁首年减免',
          badgeSub: '中小企业租赁包',
          desc: '订阅租赁 IM C3000 系列，可选择“首月 0 元 + 分期付”，搭配云打印服务。',
          priceLabel: '首年预计成本',
          price: '¥1,299/月',
          originalPrice: '¥1,599/月',
          footerRight: '仅限本季度签约',
          buttonText: '查看租赁方案'
        }
      };
    }

  return {
    primary: {
      badgeMain: '限时优惠',
      badgeSub: 'IM C2000 入门办公包',
      desc: '1 台 IM C2000 + 原装墨粉套装 + 基础上门服务，适合作为入门级彩色多功能机。',
      priceLabel: '参考价',
      price: '¥16,800',
      originalPrice: '¥18,800',
      footerRight: '价格以实际下单为准'
    },
    secondary: {
      badgeMain: '订阅租赁体验',
      badgeSub: '按月付费方案',
      desc: '按月租赁多功能一体机，含基础维保服务，适合暂未确定长期需求的团队体验使用。',
      priceLabel: '参考月租',
      price: '¥1,399/月',
      originalPrice: '¥1,599/月',
      footerRight: '登录后可查看正式报价',
      buttonText: '登录查看详情'
    }
  };
}, [user.role]);

const leasePackages = useMemo<LeasePackage[]>(() => {
  if (user.role === UserRole.PARTNER) {
    return [
      {
        id: 'partner_project_city',
        name: '城市项目代运营整体租赁包',
        scene: '渠道带项目运营 / 集采项目',
        regionFocus: '重点城市项目型终端客户',
        monthlyPrice: '¥2,899/月起',
        term: '36 个月',
        devices: 'IM C3000 x2 + IM 600SR x1（可按项目调整）',
        services: '含上门部署、定期巡检、远程监控及项目运营报表输出，可对接项目报备及渠道专项价格政策',
        applicableRegions: ['全部地域', '华东', '华南', '华北'],
        tags: ['SCENE', 'PROMO']
      },
      {
        id: 'partner_industry_park',
        name: '园区企业批量部署租赁包',
        scene: '产业园 / 写字楼集中办公楼宇',
        regionFocus: '园区集中型企业客户',
        monthlyPrice: '¥3,499/月起',
        term: '48 个月',
        devices: 'IM C4500 x2 + IM 600SR x2（支持分批上线）',
        services: '统一运维服务台、故障 SLA 承诺、集中结算与多主体开票，适配园区物业/运营方合作模式',
        applicableRegions: ['全部地域', '华东', '华南', '西部'],
        tags: ['SCENE']
      },
      {
        id: 'partner_chain_store',
        name: '连锁门店轻量票据租赁包',
        scene: '连锁门店小票/单据输出',
        regionFocus: '全国连锁与区域连锁场景',
        monthlyPrice: '¥899/月起（按门店数阶梯定价）',
        term: '24 个月，可续约',
        devices: '黑白 A4 多功能机 x3（样板配置，可按门店级数扩展）',
        services: '远程监控、耗材集中配送、按月集中结算，支持按门店号拆分账单与门店关停调剂',
        applicableRegions: ['全部地域', '华东', '华南', '华北', '西部'],
        tags: ['PROMO']
      }
    ];
  }

  if (user.role === UserRole.KA) {
    return [
      {
        id: 'ka_headquarter_branch',
        name: '总部+分支统一标准机型租赁包',
        scene: '集团多地域统一办公平台',
        regionFocus: '全国分支/子公司机构',
        monthlyPrice: '¥4,299/月起',
        term: '36 个月',
        devices: 'IM C3000 系列 x4（可按总部标准机型清单扩展）',
        services: '统一框架协议价格、集中合同与资产管理、全国服务覆盖，可输出设备台账与 TCO 分析报表',
        applicableRegions: ['全部地域', '华东', '华南', '华北', '西部'],
        tags: ['SCENE']
      },
      {
        id: 'ka_finance_center',
        name: '财务共享 / 结算中心高负载租赁包',
        scene: '财务共享中心 / 票据集中处理',
        regionFocus: '一线及重点城市核心园区',
        monthlyPrice: '¥5,199/月起',
        term: '36 个月',
        devices: '高速黑白机 x2 + 彩机 x1（支持冗余备机配置）',
        services: '高可用 SLA、备机保障、夜间批量任务支持，可对接财务系统并输出按业务线/成本中心维度的统计报表',
        applicableRegions: ['全部地域', '华东', '华南', '华北'],
        tags: ['SCENE', 'PROMO']
      }
    ];
  }

  if (user.role === UserRole.SME) {
    return [
      {
        id: 'sme_office_standard',
        name: '标准办公租赁包',
        scene: '中小企业写字楼办公',
        regionFocus: '核心城市商圈',
        monthlyPrice: '¥1,299/月起',
        term: '24 个月',
        devices: 'IM C2000 x1 + 黑白 A4 机 x1',
        services: '含耗材与上门维护，支持后续设备扩容',
        applicableRegions: ['全部地域', '华东', '华南', '华北'],
        tags: ['SCENE']
      },
      {
        id: 'sme_industrial',
        name: '制造业车间耐用租赁包',
        scene: '生产车间/仓储场景',
        regionFocus: '工业园区',
        monthlyPrice: '¥1,899/月起',
        term: '36 个月',
        devices: '黑白 A3 机 x2',
        services: '耐用型硬件，含粉尘环境巡检与预防性维护',
        applicableRegions: ['全部地域', '华东', '华北', '西部'],
        tags: ['SCENE', 'PROMO']
      }
    ];
  }

  return [
    {
      id: 'guest_basic_office',
      name: '基础办公体验租赁包',
      scene: '小型办公室场景',
      regionFocus: '主要城市',
      monthlyPrice: '¥1,199/月起',
      term: '12 个月',
        devices: '彩机 x1',
        services: '含基础上门维护与远程支持',
        applicableRegions: ['全部地域', '华东', '华南', '华北', '西部'],
        tags: ['SCENE']
      }
  ];
}, [user.role]);

const visibleLeasePackages = useMemo(() => {
  return leasePackages.filter((pkg: LeasePackage) => {
    if (selectedRegion !== '全部地域' && !pkg.applicableRegions.includes(selectedRegion)) {
      return false;
    }
    if (activeCategory === 'LEASE_SCENE') {
      return pkg.tags?.includes('SCENE') ?? false;
    }
    if (activeCategory === 'LEASE_PROMO') {
      return pkg.tags?.includes('PROMO') ?? false;
    }
    return true;
  });
}, [leasePackages, selectedRegion, activeCategory]);

const activeLeasePackage = useMemo(() => {
  if (visibleLeasePackages.length === 0) return null;
  if (selectedLeasePackageId) {
    const found = visibleLeasePackages.find((pkg: LeasePackage) => pkg.id === selectedLeasePackageId);
    if (found) return found;
  }
  return visibleLeasePackages[0];
}, [visibleLeasePackages, selectedLeasePackageId]);

// 模拟 FES12 智能补给数据 (FES08: 关联已购设备推荐)
const replenishmentReminders = [
    { 
      id: 'R1', 
      device: 'IM C2000 (Office_A)', 
      component: '黑色墨粉', 
      level: 12, 
      product: PRODUCTS.find((p: Product) => p.id === 'FES01_6'),
      status: 'critical'
    },
    { 
      id: 'R2', 
      device: 'IM C3000 (Finance)', 
      component: '废粉仓', 
      level: 8, 
      product: PRODUCTS.find((p: Product) => p.id === 'FES01_7'),
      status: 'warning'
    },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p: Product) => {
      if (p.status === 'INACTIVE') return false;
      // 搜索过滤优先 (FES02)
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      // 如果是搜索或查看“全部”，则展示所有产品，不再受 BUY/LEASE 维度限制
      if (searchQuery || activeCategory === 'ALL' || activeCategory === 'ALL_LEASE') return true;

      // 正常分类过滤
      const isBuyMode = activeType === 'BUY';
      if (isBuyMode && p.category === 'RENTAL') return false;
      if (!isBuyMode && p.category !== 'RENTAL') return false;

      return (activeCategory === 'OP' && p.category === 'PRINTER') ||
             (activeCategory === 'CONSUMABLE' && p.category === 'CONSUMABLE') ||
             (activeCategory === 'OS' && p.category === 'SOFTWARE') ||
             (activeCategory === 'LEASE_SCENE' && p.tags.includes('场景定制')) ||
             (activeCategory === 'LEASE_PROMO' && p.tags.includes('限时'));
    });
  }, [searchQuery, activeCategory, activeType]);

  const renderOrderPanelContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 待上传凭证订单 (FES03) */}
            <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-gray-50 bg-orange-50/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-black px-3 py-1 bg-orange-100 text-orange-600 rounded-full flex items-center gap-1.5">
                    <History size={12} />
                    待上传凭证
                  </span>
                  <span className="text-sm text-gray-400 font-bold">订单号: RIC20260107002</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500 font-bold">2026-01-07 10:15</span>
                  <button className="text-gray-400 hover:text-ricoh-red"><ExternalLink size={16} /></button>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 bg-gray-50 rounded-2xl p-4 flex items-center justify-center">
                    {PRODUCTS[1] && (
                      <img src={PRODUCTS[1].image} alt="" className="w-full h-full object-contain" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-black text-gray-900 mb-2">{PRODUCTS[1].name}</h4>
                    <p className="text-gray-500 text-sm font-medium">数量：1台 | 配件：黑色墨粉 x2 | 包含：上门安装服务</p>
                    <div className="mt-4 flex gap-4">
                      <div className="text-xs font-bold text-gray-400">支付方式: <span className="text-gray-900">对公转账</span></div>
                      <div className="text-xs font-bold text-gray-400">预计送达: <span className="text-gray-900">2026-01-10</span></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">¥25,000</p>
                    <p className="text-xs text-orange-500 font-bold mt-1 tracking-tight">等待线下汇款凭证确认 (FES03)</p>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-orange-50/50 rounded-2xl border border-orange-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center shadow-inner">
                      <Upload size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-orange-800 font-bold">上传银行回单或转账截图</p>
                      <p className="text-xs text-orange-600 font-medium mt-0.5">理光财务将在 1 个工作日内完成审核</p>
                    </div>
                  </div>
                  <button className="px-8 py-3 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 active:scale-95">
                    立即上传
                  </button>
                </div>
              </div>
            </div>

            {/* 已完成订单 (FES06) */}
            <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-black px-3 py-1 bg-green-100 text-green-600 rounded-full flex items-center gap-1.5">
                    <Check size={12} />
                    已交付
                  </span>
                  <span className="text-sm text-gray-400 font-bold">订单号: RIC20260107001</span>
                </div>
                <span className="text-sm text-gray-500 font-bold">2026-01-07 14:20</span>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 bg-gray-50 rounded-2xl p-4 flex items-center justify-center">
                    {PRODUCTS[0] && (
                      <img src={PRODUCTS[0].image} alt="" className="w-full h-full object-contain" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-black text-gray-900 mb-2">{PRODUCTS[0].name}</h4>
                    <p className="text-gray-500 text-sm font-medium">配置：标准租赁包 + 高级维保服务 (24个月)</p>
                    <div className="mt-4 flex gap-6">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-green-500" />
                        <span className="text-xs font-bold text-gray-600">服务保障中</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Truck size={14} className="text-gray-400" />
                        <span className="text-xs font-bold text-gray-600">顺丰快递: SF1422...</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-gray-900">¥12,000</p>
                    <p className="text-xs text-gray-400 font-bold mt-1">支付方式: 企业对公转账</p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-50 flex justify-between items-center">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-md text-[10px] font-black uppercase">FES06-交付凭证</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-md text-[10px] font-black uppercase">验收单</span>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-6 py-2.5 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all">下载合同</button>
                    <button className="px-6 py-2.5 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all">申请发票</button>
                    <button className="px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-ricoh-red transition-all shadow-lg shadow-gray-200">再次购买</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'contracts':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {[
              { 
                title: '数字化办公租赁服务协议', 
                status: '已签署', 
                date: '2026-01-07', 
                id: 'CN-2026-001', 
                party: '理光（中国）投资有限公司',
                tag: '租赁合同'
              },
              { 
                title: '企业大客户长期维保合同', 
                status: '待签署', 
                date: '2026-01-05', 
                id: 'CN-2026-002', 
                party: '理光（中国）投资有限公司',
                tag: '维保服务'
              },
              { 
                title: '软件授权与技术支持协议', 
                status: '已失效', 
                date: '2024-12-20', 
                id: 'CN-2024-088', 
                party: '理光（中国）投资有限公司',
                tag: '软件授权'
              },
            ].map(contract => (
              <div key={contract.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-700 ${
                  contract.status === '已签署' ? 'bg-green-500' : contract.status === '待签署' ? 'bg-orange-500' : 'bg-gray-500'
                }`} />
                
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    contract.status === '已签署' ? 'bg-green-50 text-green-600' : contract.status === '待签署' ? 'bg-orange-50 text-orange-600' : 'bg-gray-50 text-gray-400'
                  }`}>
                    <FileText size={32} />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                      contract.status === '已签署' ? 'bg-green-100 text-green-700' : contract.status === '待签署' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {contract.status}
                    </span>
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{contract.tag}</span>
                  </div>
                </div>

                <h4 className="text-xl font-black text-gray-900 mb-3 group-hover:text-ricoh-red transition-colors leading-tight">
                  {contract.title}
                </h4>
                <div className="space-y-2 mb-10">
                  <p className="text-sm text-gray-400 font-bold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                    合同编号: <span className="text-gray-600">{contract.id}</span>
                  </p>
                  <p className="text-sm text-gray-400 font-bold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                    签约对象: <span className="text-gray-600">{contract.party}</span>
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-300 font-black uppercase tracking-wider">生成日期</span>
                    <span className="text-sm text-gray-600 font-bold">{contract.date}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-xl bg-gray-50 text-gray-400 hover:bg-ricoh-red hover:text-white transition-all flex items-center justify-center shadow-sm">
                      <Download size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-xl bg-gray-50 text-gray-400 hover:bg-ricoh-red hover:text-white transition-all flex items-center justify-center shadow-sm">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'logistics':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="xl:col-span-2 space-y-8">
              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8">
                   <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-2xl flex items-center gap-2 animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                      <span className="text-xs font-black">正在派送中</span>
                   </div>
                </div>
                
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center shadow-lg shadow-blue-100">
                    <Truck size={40} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 tracking-tight">物流实时追踪 (FES04)</h4>
                    <p className="text-sm text-gray-400 font-bold mt-1 tracking-widest uppercase">
                      顺丰速运: {logisticsTracking || 'SF142239088412'}
                    </p>
                  </div>
                </div>

                <div className="relative space-y-12 pl-10 border-l-2 border-gray-50 ml-6">
                  {[
                    { time: '2026-01-07 10:00', text: '顺丰速运 正在为您派送', desc: '派送员：王小二 (138****8888)，请保持电话畅通', active: true },
                    { time: '2026-01-07 08:30', text: '快件到达 [上海黄浦分拣中心]', desc: '正在进行分拣' },
                    { time: '2026-01-06 22:00', text: '快件离开 [苏州工业园区集散中心]', desc: '已发往下一站' },
                    { time: '2026-01-06 18:00', text: '理光仓库 已发货', desc: '包裹已出库，等待顺丰揽收' },
                  ].map((step, idx) => (
                    <div key={idx} className="relative group">
                      <div className={`absolute -left-[51px] top-1.5 w-7 h-7 rounded-full border-4 border-white shadow-md transition-all duration-300 ${
                        step.active ? 'bg-ricoh-red scale-125 ring-8 ring-red-50' : 'bg-gray-200 group-hover:bg-gray-300'
                      }`} />
                      <div>
                        <p className={`text-lg font-black mb-1 transition-colors ${step.active ? 'text-ricoh-red' : 'text-gray-900'}`}>{step.text}</p>
                        <p className="text-sm text-gray-500 font-medium mb-2">{step.desc}</p>
                        <p className="text-xs text-gray-400 font-black tracking-widest">{step.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-gray-900 text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/5 rounded-full" />
                <h5 className="text-lg font-black mb-6 flex items-center gap-2">
                  <MapPin size={20} className="text-ricoh-red" />
                  配送信息
                </h5>
                <div className="space-y-8">
                  <div>
                    <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-2">收货人</p>
                    <p className="text-base font-bold text-white">陈大卫 <span className="ml-2 text-white/60">135****0000</span></p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-2">收货地址</p>
                    <p className="text-base font-bold text-white leading-relaxed">上海市黄浦区中山东一路18号 外滩中心 25楼 数字化办公部</p>
                  </div>
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-1">包裹数量</p>
                      <p className="text-xl font-black">2 件</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-1">总重量</p>
                      <p className="text-xl font-black">45.5 kg</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h5 className="text-sm font-black text-gray-900 mb-6 flex items-center gap-2">
                  <Layers size={18} className="text-gray-400" />
                  包裹清单
                </h5>
                <div className="space-y-4">
                  {[
                    { name: '理光 IM C2000 主机', qty: '1', img: PRODUCTS[0]?.image ?? IMG_FALLBACK },
                    { name: '黑色墨粉 842255', qty: '2', img: PRODUCTS[1]?.image ?? IMG_FALLBACK },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors">
                      <div className="w-12 h-12 bg-gray-50 rounded-lg p-1 flex items-center justify-center">
                        <img src={item.img} alt="" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-black text-gray-900">{item.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold">数量: {item.qty}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'invoices':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 统计卡片 (FES07) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: '待开票总额', value: '¥28,450.00', icon: <CreditCard className="text-amber-500" />, bg: 'bg-amber-50' },
                { label: '本月已开票', value: '¥12,000.00', icon: <Check className="text-green-500" />, bg: 'bg-green-50' },
                { label: '发票抬头', value: '上海某某数字化科技有限公司', icon: <Building2 className="text-blue-500" />, bg: 'bg-blue-50' },
              ].map((stat, i) => (
                <div key={i} className={`${stat.bg} p-6 rounded-[2rem] border border-white/50 shadow-sm flex items-center gap-5`}>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
                    <p className="text-lg font-black text-gray-900 line-clamp-1">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm">
              <div className="p-8 border-b border-gray-50 bg-gray-50/20 flex items-center justify-between">
                <div>
                   <h4 className="text-xl font-black text-gray-900">发票记录 (FES07)</h4>
                   <p className="text-xs text-gray-400 font-bold mt-1">电子发票及纸质发票申请进度</p>
                </div>
                <div className="flex gap-3">
                  <button className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-black hover:bg-ricoh-red transition-all flex items-center gap-2 shadow-lg shadow-gray-200">
                    <Plus size={16} />
                    批量开票
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50">
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">详情内容</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">金额</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">类型</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">状态</th>
                      <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { title: '理光 IM C2000 租赁费 (1月)', id: 'INV-202601-001', amount: '¥1,200.00', type: '增值税电子专用发票', status: '已开具', statusColor: 'bg-green-100 text-green-600' },
                      { title: '耗材采购订单 (RIC20260107002)', id: 'INV-202601-005', amount: '¥25,000.00', type: '增值税电子专用发票', status: '处理中', statusColor: 'bg-blue-100 text-blue-600' },
                      { title: '数字化转型咨询服务费', id: 'CN-2025-882', amount: '¥5,900.00', type: '增值税电子普通发票', status: '已邮寄', statusColor: 'bg-orange-100 text-orange-600' },
                    ].map((invoice, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-6">
                          <p className="text-sm font-black text-gray-900 group-hover:text-ricoh-red transition-colors">{invoice.title}</p>
                          <p className="text-[10px] text-gray-400 font-bold mt-1 tracking-tighter uppercase">{invoice.id}</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-base font-black text-gray-900">{invoice.amount}</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-xs font-bold text-gray-500 bg-gray-50 px-2 py-1 rounded-md">{invoice.type}</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${invoice.statusColor}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {invoice.status === '已开具' ? (
                              <>
                                <button className="p-2 hover:bg-white hover:text-ricoh-red text-gray-400 rounded-lg transition-all border border-transparent hover:border-gray-100 shadow-sm" title="下载 PDF">
                                  <Download size={16} />
                                </button>
                                <button className="p-2 hover:bg-white hover:text-ricoh-red text-gray-400 rounded-lg transition-all border border-transparent hover:border-gray-100 shadow-sm" title="发送邮件">
                                  <Mail size={16} />
                                </button>
                              </>
                            ) : (
                              <button className="text-xs font-black text-gray-400 hover:text-gray-900 transition-colors">
                                查看详情
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-8 bg-gray-50/30 border-t border-gray-50 flex items-center justify-between">
                <p className="text-xs text-gray-400 font-bold">显示最近 3 条记录，共 12 条</p>
                <button className="text-xs font-black text-gray-900 hover:text-ricoh-red transition-colors flex items-center gap-1">
                  查看全部记录 <ExternalLink size={12} />
                </button>
              </div>
            </div>

            {/* 底部功能卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 mb-6">
                  <Briefcase size={24} />
                </div>
                <h5 className="text-sm font-black text-gray-900 mb-2">发票抬头管理</h5>
                <p className="text-xs text-gray-400 font-medium mb-6">统一管理企业开票信息，支持多抬头切换</p>
                <button className="text-xs font-black text-ricoh-red hover:underline">立即前往配置 →</button>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 mb-6">
                  <Truck size={24} />
                </div>
                <h5 className="text-sm font-black text-gray-900 mb-2">邮寄地址薄</h5>
                <p className="text-xs text-gray-400 font-medium mb-6">维护纸质发票邮寄地址，支持一键选取</p>
                <button className="text-xs font-black text-ricoh-red hover:underline">管理常用地址 →</button>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm bg-gradient-to-br from-ricoh-red to-red-600 text-white border-none">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white mb-6">
                  <Info size={24} />
                </div>
                <h5 className="text-sm font-black mb-2 text-white">数字化开票说明</h5>
                <p className="text-xs text-white/80 font-medium mb-6">了解电子发票法律效力及如何下载查验真伪</p>
                <button className="text-xs font-black text-white bg-black/20 px-4 py-2 rounded-lg hover:bg-black/30 transition-colors">查看指南</button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // 对比看板差异高亮逻辑
  const getDiffClass = (key: string, value: string) => {
    if (!highlightDiff || compareList.length < 2) return 'text-white/80';
    const values = compareList.map(p => p.specs[key]);
    const isDifferent = new Set(values).size > 1;
    return isDifferent 
      ? 'bg-ricoh-red/20 text-white ring-1 ring-ricoh-red/50 shadow-[0_0_20px_rgba(230,0,18,0.2)]' 
      : 'text-white/80 opacity-60';
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-500">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100">
                <ShoppingCart size={12} className="text-gray-600" />
                在线商城
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-200 text-gray-600">
                {getRoleLabel()}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              {activeType === 'BUY' && '快速选购理光 OP/OS 产品'}
              {activeType === 'LEASE' && '以订阅方式获得高端设备与服务'}
              {activeType === 'MANAGEMENT' && '统一管理订单、合同与发票资产'}
            </h1>
            <p className="text-xs md:text-sm text-gray-500 max-w-2xl">
              {getRoleDescription()}
            </p>
          </div>
          {activeType !== 'MANAGEMENT' && (
            <div className="w-full md:w-80">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="搜索商城内的产品..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-ricoh-red focus:ring-1 focus:ring-ricoh-red/20 bg-gray-50"
                />
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-gray-100 bg-white/95">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center p-1 bg-gray-100/60 rounded-xl border border-gray-200/70">
                <button
                  onClick={() => {
                    setActiveType('BUY');
                    setActiveCategory('ALL');
                  }}
                  className={`px-5 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
                    activeType === 'BUY'
                      ? 'bg-white text-ricoh-red shadow-md'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  商城直购
                </button>
                <button
                  onClick={() => {
                    setActiveType('LEASE');
                    setActiveCategory('ALL_LEASE');
                  }}
                  className={`px-5 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
                    activeType === 'LEASE'
                      ? 'bg-white text-ricoh-red shadow-md'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  订阅租赁
                </button>
                <button
                  onClick={() => {
                    setActiveType('MANAGEMENT');
                    setActiveTab('orders');
                  }}
                  className={`px-5 py-1.5 rounded-lg text-xs md:text-sm font-black transition-all ${
                    activeType === 'MANAGEMENT'
                      ? 'bg-white text-ricoh-red shadow-md'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  交易中心
                </button>
              </div>
              {activeType !== 'MANAGEMENT' && (
                <div className="hidden md:flex items-center gap-6">
                  {categories
                    .filter((c) => c.type === activeType)
                    .map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`relative py-3 text-xs md:text-sm font-black transition-all ${
                          activeCategory === cat.id
                            ? 'text-ricoh-red'
                            : 'text-gray-400 hover:text-gray-900'
                        }`}
                      >
                        {cat.name}
                        {activeCategory === cat.id && (
                          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-ricoh-red rounded-full" />
                        )}
                      </button>
                    ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-[11px] font-bold text-gray-500 hover:border-ricoh-red hover:text-ricoh-red transition-colors">
                <Layers size={14} />
                对比中 {compareList.length}/3
              </button>
            </div>
          </div>
          {activeType !== 'MANAGEMENT' && (
            <div className="md:hidden border-t border-gray-100 bg-white">
              <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-3">
                {categories
                  .filter((c) => c.type === activeType)
                  .map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold border ${
                        activeCategory === cat.id
                          ? 'bg-ricoh-red text-white border-ricoh-red'
                          : 'bg-white text-gray-500 border-gray-200'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full overflow-visible pb-32 md:pb-40">
        {activeType !== 'MANAGEMENT' && (
          <div className="mb-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-black">
                    营销活动与捆绑包
                  </span>
                  <span>{activeType === 'BUY' ? '当前有 2 个直购组合/折扣活动' : '当前有 2 个租赁组合/折扣活动'}</span>
                </div>
                <h2 className="text-lg md:text-xl font-black text-gray-900">
                  {activeType === 'BUY'
                    ? '把设备、耗材和服务打包买更划算'
                    : '按业务场景与地域组合设备与服务更省心'}
                </h2>
              </div>
              <button className="self-start md:self-auto text-[11px] font-bold text-gray-500 hover:text-ricoh-red flex items-center gap-1">
                查看全部活动
                <ExternalLink size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-gray-100 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-800 text-white p-6 flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-[10px] font-black">
                    <Zap size={12} />
                    {promoContent.primary.badgeMain}
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px]">
                      {promoContent.primary.badgeSub}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white/80">
                    {promoContent.primary.desc}
                  </p>
                  <div className="flex items-end gap-3">
                    <div>
                      <p className="text-[10px] font-black uppercase text-white/40">{promoContent.primary.priceLabel}</p>
                      <p className="text-2xl font-black">{promoContent.primary.price}</p>
                    </div>
                    <div className="text-xs text-white/60 line-through">{promoContent.primary.originalPrice}</div>
                    <div className="ml-auto text-[11px] text-amber-300 font-bold">
                      {promoContent.primary.footerRight}
                    </div>
                  </div>
                </div>
                <div className="md:w-40 flex items-center justify-center">
                  <div className="rounded-[1.5rem] bg-white/5 border border-white/10 p-3 grid grid-cols-2 gap-2 text-[10px]">
                    <div className="rounded-xl bg-white/5 px-2 py-1.5">
                      <p className="text-white/60">设备</p>
                      <p className="font-black mt-0.5">IM C2000</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-2 py-1.5">
                      <p className="text-white/60">耗材</p>
                      <p className="font-black mt-0.5">原装墨粉套装</p>
                    </div>
                    <div className="rounded-xl bg-white/5 px-2 py-1.5 col-span-2">
                      <p className="text-white/60">服务</p>
                      <p className="font-black mt-0.5">1 年上门维保</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-dashed border-gray-200 bg-white p-6 flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[10px] font-black text-orange-700">
                    <Tag size={12} />
                    {promoContent.secondary.badgeMain}
                    <span className="rounded-full bg-white px-2 py-0.5 text-[9px] text-orange-700">
                      {promoContent.secondary.badgeSub}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    {promoContent.secondary.desc}
                  </p>
                  <div className="flex items-end gap-3">
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400">{promoContent.secondary.priceLabel}</p>
                      <p className="text-2xl font-black text-gray-900">{promoContent.secondary.price}</p>
                    </div>
                    <div className="text-xs text-gray-400 line-through">{promoContent.secondary.originalPrice}</div>
                    <div className="ml-auto text-[11px] text-gray-500 font-bold">
                      {promoContent.secondary.footerRight}
                    </div>
                  </div>
                </div>
                <div className="md:w-40 flex items-center justify-center">
                  <button
                    onClick={() => {
                      setActiveType('LEASE');
                      setActiveCategory('ALL_LEASE');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-black hover:bg-ricoh-red transition-all"
                  >
                    {promoContent.secondary.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeType === 'MANAGEMENT' ? (
          /* 沉浸式交易管理看板 (FES03-07) */
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">交易管理中心</h1>
                <p className="text-gray-500 mt-2 font-medium">管理您的所有订单、合同、物流及发票资产</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all">
                  <Download size={18} />
                  导出报表
                </button>
              </div>
            </div>

            {/* 功能切换 Tab */}
            <div className="flex gap-4 mb-8">
              {[
                { id: 'orders', name: '历史订单', icon: <Package size={18} /> },
                { id: 'contracts', name: '我的合同', icon: <ShieldCheck size={18} /> },
                { id: 'logistics', name: '物流追踪', icon: <Truck size={18} /> },
                { id: 'invoices', name: '发票管理', icon: <CreditCard size={18} /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-ricoh-red text-white shadow-lg shadow-ricoh-red/20' 
                      : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                </button>
              ))}
            </div>

            {/* 看板内容区域 */}
            <div className="grid grid-cols-1 gap-6">
              {renderOrderPanelContent()}
            </div>
          </div>
        ) : (
          <>
        {activeType === 'LEASE' && (
          <div className="mb-10 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-[2.5rem] p-6 lg:p-7 border border-gray-100 shadow-sm lg:col-span-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">按场景/地域选套餐</p>
                  <h3 className="text-base font-black text-gray-900">选择适合的租赁方案</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-gray-600">
                  {visibleLeasePackages.length} 个可选方案
                </span>
              </div>
              <div className="flex flex-col gap-2 mb-3">
                <div className="flex items-center gap-2 text-[11px] text-gray-500">
                  <MapPin size={14} className="text-blue-500" />
                  <span>当前区域：{selectedRegion}，仅展示该区域可交付的租赁方案</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {regions.map(region => (
                    <button
                      key={region}
                      onClick={() => setSelectedRegion(region)}
                      className={`px-3 md:px-4 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                        selectedRegion === region
                          ? 'bg-gray-900 text-white shadow-sm'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {visibleLeasePackages.map(pkg => (
                  <button
                    key={pkg.id}
                    onClick={() => {
                      setSelectedLeasePackageId(pkg.id);
                      setLeaseIntentSubmittedFor(null);
                    }}
                    className={`w-full text-left rounded-2xl border px-4 py-3 transition-all ${
                      activeLeasePackage && activeLeasePackage.id === pkg.id
                        ? 'border-ricoh-red bg-red-50/40 shadow-sm'
                        : 'border-gray-100 hover:border-ricoh-red/40 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-black text-gray-900">{pkg.name}</p>
                        {pkg.tags?.includes('SCENE') && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                            场景定制
                          </span>
                        )}
                        {pkg.tags?.includes('PROMO') && (
                          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold">
                            限时优惠
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-bold text-ricoh-red">{pkg.monthlyPrice}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 mb-1">
                      {pkg.scene} · {pkg.regionFocus}
                    </p>
                    <p className="text-[10px] text-gray-400">期限 {pkg.term}</p>
                  </button>
                ))}
                {visibleLeasePackages.length === 0 && (
                  <div className="text-xs text-gray-500 font-medium">
                    当前地域暂未配置租赁套餐，可切换地域或联系销售获取方案。
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] p-6 lg:p-8 border border-gray-100 shadow-sm lg:col-span-2">
              {activeLeasePackage ? (
                <>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">当前选择的租赁方案</p>
                      <h3 className="text-lg font-black text-gray-900">{activeLeasePackage.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        场景 {activeLeasePackage.scene} · 重点地域 {activeLeasePackage.regionFocus}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 font-bold mb-1">预计起步价</p>
                      <p className="text-2xl font-black text-gray-900">{activeLeasePackage.monthlyPrice}</p>
                      <p className="text-[11px] text-gray-400">具体价格以正式方案为准</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="rounded-2xl border border-gray-100 px-4 py-3">
                      <p className="text-[11px] text-gray-400 font-bold mb-1">标准设备组合</p>
                      <p className="text-xs text-gray-700 font-medium leading-relaxed">
                        {activeLeasePackage.devices}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 px-4 py-3">
                      <p className="text-[11px] text-gray-400 font-bold mb-1">服务与保障</p>
                      <p className="text-xs text-gray-700 font-medium leading-relaxed">
                        {activeLeasePackage.services}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 px-4 py-3">
                      <p className="text-[11px] text-gray-400 font-bold mb-1">服务覆盖地域</p>
                      <p className="text-xs text-gray-700 font-medium leading-relaxed">
                        {activeLeasePackage.applicableRegions.join('、')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="text-xs text-gray-500">
                      提交后会生成租赁意向信息，稍后将有销售顾问与您确认具体设备配置、服务级别及合同条款。
                    </div>
                    <button
                      onClick={() => setLeaseIntentSubmittedFor(activeLeasePackage.id)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-black hover:bg-ricoh-red transition-all"
                    >
                      <ClipboardList size={16} />
                      发起租赁意向
                    </button>
                  </div>
                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-3">
                      租赁流程示意
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-black">
                          1
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">提交租赁意向</p>
                          <p className="text-[11px] text-gray-500">在线填写基本需求与预估设备量</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-black">
                          2
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">顾问沟通及方案确认</p>
                          <p className="text-[11px] text-gray-500">销售顾问与您确认配置与价格</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-black">
                          3
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">合同签署与审批</p>
                          <p className="text-[11px] text-gray-500">完成内部审批并签署租赁合同</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-black">
                          4
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">设备交付与上线</p>
                          <p className="text-[11px] text-gray-500">现场部署、验收并开始计费</p>
                        </div>
                      </div>
                    </div>
                    {leaseIntentSubmittedFor === activeLeasePackage.id && (
                      <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-green-50 text-green-700 text-[11px] font-bold">
                        <ShieldCheck size={14} />
                        已提交租赁意向，将尽快安排顾问与您联系
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-gray-500">
                  当前地域暂未配置租赁方案，请切换地域或稍后再试。
                </div>
              )}
            </div>
          </div>
        )}

        {replenishmentReminders.length > 0 && activeType === 'BUY' && user.role !== UserRole.GUEST && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-black">
                  智能补给提醒
                </span>
                <span>基于已购设备状态自动推荐耗材，一键完成补货</span>
              </div>
              <button
                onClick={() => {
                  replenishmentReminders.forEach(reminder => {
                    if (reminder.product) {
                      onAddToCart(reminder.product);
                    }
                  });
                }}
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-[11px] font-bold text-gray-600 hover:border-ricoh-red hover:text-ricoh-red transition-colors"
              >
                <RefreshCcw size={14} />
                一键补给全部
              </button>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              {replenishmentReminders.map(reminder => (
                <div
                  key={reminder.id}
                  className="flex-1 min-w-0 bg-white px-4 py-4 rounded-2xl border border-gray-100 flex items-center justify-between hover:border-ricoh-red/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                        reminder.status === 'critical' ? 'bg-red-50 text-red-500' : 'bg-amber-50 text-amber-500'
                      }`}
                    >
                      <RefreshCcw size={18} className="animate-spin-slow" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">智能补给 (FES08)</p>
                      <p className="text-xs font-bold text-gray-900 leading-snug">
                        {reminder.device} {reminder.component}不足
                      </p>
                      <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            reminder.status === 'critical' ? 'bg-red-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${reminder.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => reminder.product && onAddToCart(reminder.product)}
                    className="ml-4 px-4 py-2 rounded-full bg-gray-900 text-white text-[11px] font-black hover:bg-ricoh-red transition-colors whitespace-nowrap"
                  >
                    一键补给
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 产品网格 */}
        {activeType === 'BUY' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
              {product.status === 'COMING_SOON' && (
                <div className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black">
                  即将上架
                </div>
              )}
              <div className="aspect-[4/3] bg-gray-50 rounded-2xl p-6 mb-4 relative overflow-hidden flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                {/* 左上角对比勾选框 (FES01) */}
                <div className="absolute top-4 left-4 z-20">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (compareList.find(p => p.id === product.id)) {
                        setCompareList(compareList.filter(p => p.id !== product.id));
                      } else if (compareList.length < 3) {
                        setCompareList([...compareList, product]);
                      }
                    }}
                    className={`w-6 h-6 rounded border-2 transition-all flex items-center justify-center ${
                      compareList.find(p => p.id === product.id)
                        ? 'bg-ricoh-red border-ricoh-red text-white'
                        : 'bg-white/80 border-gray-300 hover:border-ricoh-red'
                    }`}
                  >
                    {compareList.find(p => p.id === product.id) && <Check size={14} strokeWidth={4} />}
                  </button>
                </div>

                {product.tags.includes('限时') && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-ricoh-red text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg shadow-ricoh-red/20 flex items-center gap-1.5">
                      <Zap size={10} fill="currentColor" />
                      限时
                    </div>
                  </div>
                )}
                
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="max-w-full max-h-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-700"
                  onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                    const target = e.target as HTMLImageElement;
                    if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                  }}
                />
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]"
                >
                  <div className="bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-xl text-xs font-black text-gray-900 flex items-center gap-2 shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <Info size={14} /> 查看详情
                  </div>
                </button>
              </div>

              <div className="flex-1 flex flex-col">
                <div className="mb-3">
                  <h3 className="font-black text-gray-900 leading-tight group-hover:text-ricoh-red transition-colors">{product.name}</h3>
                </div>
                
                <p className="text-xs text-gray-500 mb-4 font-medium line-clamp-2 leading-relaxed">{product.description}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Starting From</p>
                    <p className="text-xl font-black text-gray-900">¥{product.price.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => product.status !== 'COMING_SOON' && onAddToCart(product)}
                    disabled={product.status === 'COMING_SOON'}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all shadow-lg active:scale-90 ${
                      product.status === 'COMING_SOON'
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                        : 'bg-gray-900 text-white hover:bg-ricoh-red hover:shadow-ricoh-red/20'
                    }`}
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
              </div>
            ))}
          </div>
        )}
        </>
        )}
      </div>

      {/* 底部浮动对比栏 (FES01) */}
      {compareList.length > 0 && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-3xl p-4 flex items-center gap-6">
            <div className="flex -space-x-4">
              {compareList.map(p => (
                <div key={p.id} className="w-14 h-14 bg-white rounded-2xl p-2 border border-gray-100 shadow-sm relative group">
                  <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-contain"
                      onError={handleImageError}
                    />
                  <button 
                    onClick={() => setCompareList(prev => prev.filter(x => x.id !== p.id))}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {compareList.length < 3 && (
                <div className="w-14 h-14 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-300">
                  <Plus size={20} />
                </div>
              )}
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="flex items-center gap-3">
              <span className="text-sm font-black text-gray-900">{compareList.length}/3 已选对比</span>
              <button 
                disabled={compareList.length < 2}
                onClick={() => setShowCompareBoard(true)}
                className="px-6 py-2.5 bg-ricoh-red text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-200"
              >
                开始参数对比
              </button>
              <button 
                onClick={() => setCompareList([])}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <RefreshCcw size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 参数对比大屏 (FES01 - 对皮板块) */}
      {showCompareBoard && (
        <div className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-ricoh-red rounded-2xl flex items-center justify-center text-white">
                  <Layers size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white tracking-tight">产品参数对比 (对皮)</h2>
                  <p className="text-gray-400 font-medium mt-1">深度横向测评，助力决策更精准</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setHighlightDiff(!highlightDiff)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-black transition-all ${
                    highlightDiff 
                      ? 'bg-ricoh-red text-white shadow-lg shadow-ricoh-red/20' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Zap size={16} fill={highlightDiff ? "currentColor" : "none"} />
                  {highlightDiff ? '高亮差异参数' : '显示全部参数'}
                </button>
                <div className="w-px h-8 bg-white/10" />
                <button 
                  onClick={() => setShowCompareBoard(false)}
                  className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-px bg-white/10 rounded-[3rem] overflow-hidden border border-white/10">
              {/* 标题列 */}
              <div className="bg-white/5 p-8 space-y-12">
                <div className="h-48 flex items-end">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">关键参数 (对皮)</p>
                </div>
                {[
                  { label: '输出速度', key: '速度' },
                  { label: '支持介质', key: '纸张' },
                  { label: '扫描能力', key: '扫描' },
                  { label: '分辨率', key: '分辨率' },
                  { label: '内存配置', key: '内存' },
                  { label: '预热时间', key: '预热' },
                  { label: '纸张容量', key: '纸容量' },
                  { label: '最大功耗', key: '功耗' },
                  { label: '智能系统', key: '系统' },
                  { label: '核心功能', key: '核心' },
                ].map((attr, i) => (
                  <div key={i} className="pt-8 border-t border-white/5 h-[88px] flex flex-col justify-center">
                    <p className="text-sm font-black text-white">{attr.label}</p>
                    <p className="text-[10px] text-white/40 font-bold mt-1 uppercase">Technical Specs</p>
                  </div>
                ))}
              </div>

              {/* 产品列 */}
              {compareList.map(p => (
                <div key={p.id} className="bg-white/5 p-8 space-y-12 group hover:bg-white/[0.08] transition-colors">
                  <div className="h-48 flex flex-col items-center text-center">
                    <img src={p.image} alt="" className="w-32 h-32 object-contain mb-6 group-hover:scale-110 transition-transform duration-500" />
                    <h4 className="text-lg font-black text-white line-clamp-1">{p.name}</h4>
                    <p className="text-[10px] text-ricoh-red font-black mt-1 uppercase tracking-wider">{p.category}</p>
                  </div>

                  {[
                    { key: '速度' },
                    { key: '纸张' },
                    { key: '扫描' },
                    { key: '分辨率' },
                    { key: '内存' },
                    { key: '预热' },
                    { key: '纸容量' },
                    { key: '功耗' },
                    { key: '系统' },
                    { key: '核心' },
                  ].map((attr, i) => {
                    const value = p.specs[attr.key] || '标准配置';
                    const diffClass = getDiffClass(attr.key, value);
                    return (
                      <div key={i} className="pt-8 border-t border-white/10 h-[88px] flex items-center">
                        <div className={`px-4 py-2 rounded-lg transition-all duration-500 w-full ${diffClass}`}>
                          <p className="text-sm font-bold leading-relaxed line-clamp-2">
                            {value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="pt-8 border-t border-white/10">
                    <p className="text-3xl font-black text-white mb-4">¥{p.price.toLocaleString()}</p>
                    <button 
                      onClick={() => { onAddToCart(p); setShowCompareBoard(false); }}
                      className="w-full py-3 bg-ricoh-red text-white rounded-xl text-xs font-black hover:bg-red-700 transition-all shadow-lg shadow-red-900/20"
                    >
                      立即下单
                    </button>
                  </div>
                </div>
              ))}

              {/* 空位补齐 */}
              {[...Array(3 - compareList.length)].map((_, i) => (
                <div key={i} className="bg-white/5 p-8 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 border-2 border-dashed border-white/10 rounded-3xl flex items-center justify-center text-white/10 mb-4">
                    <Plus size={32} />
                  </div>
                  <p className="text-xs text-white/20 font-black">添加产品对比</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
               <button 
                 onClick={() => setShowCompareBoard(false)}
                 className="px-10 py-4 bg-white/10 text-white rounded-2xl text-sm font-black hover:bg-white/20 transition-all border border-white/10"
               >
                 返回商城继续浏览
               </button>
            </div>
          </div>
        </div>
      )}

      {/* 商品详情弹窗 (FES01) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
            <div className="w-full md:w-1/2 bg-gray-50 p-12 flex items-center justify-center">
              <img src={selectedProduct.image} className="max-w-full max-h-full object-contain drop-shadow-2xl" alt="" />
            </div>
            <div className="flex-1 p-12 overflow-y-auto custom-scrollbar relative">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors">
                <X size={24} />
              </button>
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl font-black text-gray-900 leading-tight mb-4">{selectedProduct.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-black uppercase">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(selectedProduct.specs || {}).map(([key, val]) => (
                    <div key={key} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">{key}</p>
                      <p className="text-sm font-black text-gray-900">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-ricoh-red/5 rounded-[2rem] border border-ricoh-red/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-ricoh-red font-black uppercase mb-1">Recommended Price</p>
                    <p className="text-3xl font-black text-gray-900">¥{selectedProduct.price.toLocaleString()}</p>
                  </div>
                  <button onClick={() => { onAddToCart(selectedProduct); setSelectedProduct(null); }} className="bg-ricoh-red text-white px-10 py-4 rounded-2xl font-black text-sm hover:bg-red-600 transition-all shadow-xl shadow-ricoh-red/20">立即下单</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EShop;
