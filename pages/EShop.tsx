import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  Tag,
  Clock
} from 'lucide-react';
import { Product, User, UserRole } from '../types';
import { PRODUCTS, KEY_PRODUCT_PROMOS } from '../constants';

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

type ShippingAddress = {
  id: string;
  consignee: string;
  phone: string;
  detail: string;
  isDefault: boolean;
  tag?: string;
};

const ADDRESS_KEY = 'rc_shipping_addresses';

const loadInitialAddressBook = (): ShippingAddress[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const stored = window.localStorage.getItem(ADDRESS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
  }
  return [
    {
      id: 'addr-default',
      consignee: '陈大卫',
      phone: '13500000000',
      detail: '上海市黄浦区中山东一路18号 外滩中心 25楼 数字化办公部',
      isDefault: true,
      tag: '总部'
    },
    {
      id: 'addr-branch',
      consignee: '王晓梅',
      phone: '13900000000',
      detail: '苏州市工业园区独墅湖高教区 XX 路 88 号 办公中心',
      isDefault: false,
      tag: '分公司'
    }
  ];
};

const EShop: React.FC<EShopProps> = ({ user, onAddToCart }) => {
  const [activeType, setActiveType] = useState<'BUY' | 'LEASE' | 'MANAGEMENT'>('BUY');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeTab, setActiveTab] = useState('orders');
  const [activeHotTab, setActiveHotTab] = useState<'PROMO' | 'BUNDLE' | 'DISCOUNT'>('PROMO');
  const [invoiceSourceFilter, setInvoiceSourceFilter] = useState<'ALL' | 'ESHOP' | 'OFFLINE'>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [selectedRegion, setSelectedRegion] = useState('全部地域');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCompareBoard, setShowCompareBoard] = useState(false);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [selectedLeasePackageId, setSelectedLeasePackageId] = useState<string | null>(null);
  const [logisticsTracking, setLogisticsTracking] = useState<string | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showInvoiceProfileDialog, setShowInvoiceProfileDialog] = useState(false);
  const [showAddressBookDialog, setShowAddressBookDialog] = useState(false);
  const [showTradeTabs, setShowTradeTabs] = useState(false);
  const [tradeActiveTab, setTradeActiveTab] = useState<'ALL' | 'CENTER'>('ALL');
  const [addressBook, setAddressBook] = useState<ShippingAddress[]>(() => loadInitialAddressBook());
  const [addressDraft, setAddressDraft] = useState<{ consignee: string; phone: string; detail: string }>({
    consignee: '',
    phone: '',
    detail: ''
  });
  const [addressError, setAddressError] = useState('');
  const [contracts, setContracts] = useState<
    Array<{
      id: string;
      title: string;
      status: '已签署' | '待签署' | '已失效';
      date: string;
      party: string;
      tag: string;
    }>
  >(() => [
    {
      title: '数字化办公租赁服务协议',
      status: '已签署',
      date: '2026-01-07',
      id: 'CN-2026-001',
      party: '理光（中国）投资有限公司',
      tag: '租赁合同'
    },
    {
      title: '已签约客户长期维保合同',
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
    }
  ]);
  const [showNewContractDialog, setShowNewContractDialog] = useState(false);
  const [newContractStep, setNewContractStep] = useState<1 | 2 | 3>(1);
  const [newContractForm, setNewContractForm] = useState<{
    name: string;
    type: string;
    party: string;
  }>({
    name: '',
    type: '租赁合同',
    party: '理光（中国）投资有限公司'
  });
  const [newContractSkus, setNewContractSkus] = useState<string[]>([]);
  const [newContractError, setNewContractError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const promoProducts = useMemo(() => {
    const now = Date.now();
    return KEY_PRODUCT_PROMOS.map((promo) => {
      const product = PRODUCTS.find((p) => p.id === promo.productId);
      if (!product) return null;
      const start = promo.startDate ? new Date(promo.startDate).getTime() : 0;
      const end = promo.endDate ? new Date(promo.endDate).getTime() : Number.MAX_SAFE_INTEGER;
      const active = now >= start && now <= end;
      return active ? { promo, product, start } : null;
    })
      .filter((item): item is { promo: typeof KEY_PRODUCT_PROMOS[number]; product: Product; start: number } => !!item)
      .sort((a, b) => b.start - a.start);
  }, []);

  const bundleItems = useMemo(() => {
    const configs = [
      {
        id: 'BUNDLE_IMC3000_STARTER',
        title: 'IM C3000 入门办公组合',
        description: '1 台 IM C3000 + 原装墨粉套装 + 基础上门服务',
        productIds: ['FES01_2', 'FES01_8']
      },
      {
        id: 'BUNDLE_A4_TEAM',
        title: 'A4 彩色多功能团队组合',
        description: '1 台 M C320FW + 1 台 P C375，覆盖打印与复合需求',
        productIds: ['PRN01', 'PRN02']
      }
    ];

    return configs
      .map((config) => {
        const products = config.productIds
          .map((pid) => PRODUCTS.find((p) => p.id === pid))
          .filter((p): p is Product => !!p);

        if (!products.length) return null;

        const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

        return {
          id: config.id,
          title: config.title,
          description: config.description,
          products,
          totalPrice
        };
      })
      .filter((item): item is { id: string; title: string; description: string; products: Product[]; totalPrice: number } => !!item);
  }, []);

  const discountItems = useMemo(() => {
    const configs = [
      {
        id: 'DISCOUNT_PRN01',
        productId: 'PRN01',
        discountPrice: 6280,
        startDate: '2026-01-01',
        endDate: '2026-03-31'
      },
      {
        id: 'DISCOUNT_PRN02',
        productId: 'PRN02',
        discountPrice: 7380,
        startDate: '2026-02-01',
        endDate: '2026-04-30'
      }
    ];

    const now = Date.now();

    return configs
      .map((config) => {
        const product = PRODUCTS.find((p) => p.id === config.productId);
        if (!product) return null;
        const start = new Date(config.startDate).getTime();
        const end = new Date(config.endDate).getTime();
        const active = now >= start && now <= end;
        if (!active) return null;

        const discountedProduct: Product = {
          ...product,
          price: config.discountPrice
        };

        return {
          id: config.id,
          product,
          discountedProduct,
          originalPrice: product.price,
          discountPrice: config.discountPrice,
          start,
          end
        };
      })
      .filter(
        (item): item is {
          id: string;
          product: Product;
          discountedProduct: Product;
          originalPrice: number;
          discountPrice: number;
          start: number;
          end: number;
        } => !!item
      )
      .sort((a, b) => b.start - a.start);
  }, []);

  const contractProductCandidates = useMemo(() => {
    return PRODUCTS.filter((p: Product) => p.category !== 'SOFTWARE').slice(0, 10);
  }, []);

  const selectedContractProducts = useMemo(
    () => contractProductCandidates.filter((p) => newContractSkus.includes(p.id)),
    [contractProductCandidates, newContractSkus]
  );

  const getRoleLabel = () => {
    if (!user?.role) return '访客商城视角';
    if (user.role === UserRole.NB) return '二级经销商采购视角';
    if (user.role === UserRole.CUSTOMER) return '大客户服务与采购视角';
    if (user.role === UserRole.DISTRIBUTOR) return '一级经销商交易视角';
    if (user.role === UserRole.PARTNER_SI) return '系统集成商交易视角';
     if (user.role === UserRole.SALES) return '销售综合演示视角';
    return '访客商城视角';
  };

  const getRoleDescription = () => {
    if (!user?.role || user.role === UserRole.VISITOR) {
      return '当前为访客体验模式，价格仅供参考，登录后可解锁智能补给、合同管理与交易中心等完整能力。';
    }
    if (user.role === UserRole.NB) {
      return '二级经销商可查看面向下游客户的标准价格与套餐，支持订单创建与履约协同。';
    }
    if (user.role === UserRole.CUSTOMER) {
      return '大客户可在此查看合同价产品、续约方案与专属服务包，并发起采购。';
    }
    if (user.role === UserRole.DISTRIBUTOR) {
      return '一级经销商用于管理区域渠道与终端客户订单，统一查看交易与履约进度。';
    }
    if (user.role === UserRole.PARTNER_SI) {
      return '系统集成商可结合项目报备与解决方案，为客户打包设备与服务。';
    }
    if (user.role === UserRole.SALES) {
      return '销售可在此统一演示不同角色下的价格、套餐与交易流程视角。';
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
      if (!user?.role || user.role === UserRole.VISITOR) {
        setShowLoginDialog(true);
        return;
      }
      setActiveType('MANAGEMENT');
      setActiveTab('orders');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('open-order-panel', handleOpenOrder);
    return () => window.removeEventListener('open-order-panel', handleOpenOrder);
  }, [user.role]);

  React.useEffect(() => {
    const search = location.search;
    const pathname = location.pathname;

    if (!search) {
      setShowTradeTabs(false);
      setTradeActiveTab('ALL');
      return;
    }

    const params = new URLSearchParams(search);
    const view = params.get('view');
    const tab = params.get('tab');
    const tracking = params.get('tracking');
    const q = params.get('q');
    const category = params.get('category');

    if (view === 'promo') {
      setShowTradeTabs(false);
      setActiveType('BUY');
      setActiveCategory('ALL');
      setActiveHotTab('PROMO');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'management' && pathname.startsWith('/eshop/products')) {
      setShowTradeTabs(true);
      setTradeActiveTab('ALL');
      setActiveType('BUY');
      setActiveCategory('ALL');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'management') {
      setShowTradeTabs(false);
      if (!user?.role || user.role === UserRole.VISITOR) {
        setShowLoginDialog(true);
        return;
      }
      setActiveType('MANAGEMENT'); // Do not hide top section
      if (tab === 'orders' || tab === 'contracts' || tab === 'logistics' || tab === 'invoices') {
        setActiveTab(tab);
      }
      if (tracking) {
        setLogisticsTracking(tracking);
      }
      // Scroll to management section
      setTimeout(() => {
        const el = document.getElementById('management-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (category) {
      setShowTradeTabs(false);
      setTradeActiveTab('ALL');
      if (category === 'PRINTER' || category === 'OP') {
        setActiveType('BUY');
        setActiveCategory('OP');
      } else if (category === 'CONSUMABLE') {
        setActiveType('BUY');
        setActiveCategory('CONSUMABLE');
      } else if (category === 'OS') {
        setActiveType('BUY');
        setActiveCategory('OS');
      } else if (category === 'RENTAL') {
        setActiveType('LEASE');
        setActiveCategory('ALL_LEASE');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (q) {
      setShowTradeTabs(false);
      setTradeActiveTab('ALL');
      setActiveType('BUY');
      setActiveCategory('ALL');
      setSearchQuery(q);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.search, location.pathname, user.role]);

  React.useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [location.hash]);

  React.useEffect(() => {
    if (location.pathname.startsWith('/eshop/products')) {
      setActiveType('BUY');
      setActiveCategory('ALL');
    }
  }, [location.pathname]);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(ADDRESS_KEY, JSON.stringify(addressBook));
    } catch {
    }
  }, [addressBook]);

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

  const leasePackages = useMemo<LeasePackage[]>(() => {
  if (user.role === UserRole.CUSTOMER) {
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

  if (user.role === UserRole.NB) {
    return [
      {
        id: 'sme_office_standard',
        name: '标准办公租赁包',
        scene: '新客户写字楼办公',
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

// 模拟智能补给数据（关联已购设备推荐）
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

  const isAllProductsPage = location.pathname.startsWith('/eshop/products');

  const filteredProducts = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p: Product) => {
      if (p.status === 'INACTIVE' || p.status === 'COMING_SOON') return false;

      if (trimmedQuery) {
        const inName = p.name.toLowerCase().includes(trimmedQuery);
        const inDescription = p.description.toLowerCase().includes(trimmedQuery);
        const inTags = (p.tags || []).some(tag => tag.toLowerCase().includes(trimmedQuery));
        if (!inName && !inDescription && !inTags) return false;
      }

      if (trimmedQuery || activeCategory === 'ALL' || activeCategory === 'ALL_LEASE') return true;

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

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    list.sort((a, b) => {
      const salesA = a.sales ?? 0;
      const salesB = b.sales ?? 0;
      if (salesA !== salesB) return salesB - salesA;
      const dateA = a.listedAt ? new Date(a.listedAt).getTime() : 0;
      const dateB = b.listedAt ? new Date(b.listedAt).getTime() : 0;
      return dateB - dateA;
    });
    return list;
  }, [filteredProducts]);

  const renderOrderPanelContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 待上传凭证订单 */}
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
                    <p className="text-xs text-orange-500 font-bold mt-1 tracking-tight">等待线下汇款凭证确认</p>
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

            {/* 已完成订单 */}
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
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-md text-[10px] font-black uppercase">交付凭证</span>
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
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-black text-gray-900">我的合同</h4>
                <p className="text-xs text-gray-400 font-medium mt-1">
                  查看已签署的电子合同，并在此发起新的合同签署。
                </p>
              </div>
              <button
                onClick={() => {
                  setShowNewContractDialog(true);
                  setNewContractStep(1);
                  setNewContractForm({
                    name: '',
                    type: '租赁合同',
                    party: '理光（中国）投资有限公司'
                  });
                  setNewContractSkus([]);
                  setNewContractError('');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-ricoh-red shadow-sm"
              >
                <Plus size={16} />
                新建合同
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {contracts.map((contract) => (
                <div
                  key={contract.id}
                  className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                >
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-700 ${
                      contract.status === '已签署'
                        ? 'bg-green-500'
                        : contract.status === '待签署'
                          ? 'bg-orange-500'
                          : 'bg-gray-500'
                    }`}
                  />

                  <div className="flex items-start justify-between mb-8">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        contract.status === '已签署'
                          ? 'bg-green-50 text-green-600'
                          : contract.status === '待签署'
                            ? 'bg-orange-50 text-orange-600'
                            : 'bg-gray-50 text-gray-400'
                      }`}
                    >
                      <FileText size={32} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                          contract.status === '已签署'
                            ? 'bg-green-100 text-green-700'
                            : contract.status === '待签署'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {contract.status}
                      </span>
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                        {contract.tag}
                      </span>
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
                      <span className="text-[10px] text-gray-300 font-black uppercase tracking-wider">
                        生成日期
                      </span>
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
                    <h4 className="text-2xl font-black text-gray-900 tracking-tight">物流实时追踪</h4>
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
        {
          const invoiceSourceOptions: Array<{ key: 'ALL' | 'ESHOP' | 'OFFLINE'; label: string }> = [
            { key: 'ALL', label: '全部' },
            { key: 'ESHOP', label: '商城订单' },
            { key: 'OFFLINE', label: '线下/合同' },
          ];

          const invoiceRecords: Array<{
            title: string;
            id: string;
            amount: string;
            type: string;
            status: string;
            statusColor: string;
            source: 'ESHOP' | 'OFFLINE';
          }> = [
            { title: '理光 IM C2000 租赁费 (1月)', id: 'INV-202601-001', amount: '¥1,200.00', type: '增值税电子专用发票', status: '已开具', statusColor: 'bg-green-100 text-green-600', source: 'OFFLINE' },
            { title: '耗材采购订单 (RIC20260107002)', id: 'INV-202601-005', amount: '¥25,000.00', type: '增值税电子专用发票', status: '处理中', statusColor: 'bg-blue-100 text-blue-600', source: 'ESHOP' },
            { title: '数字化转型咨询服务费', id: 'CN-2025-882', amount: '¥5,900.00', type: '增值税电子普通发票', status: '已邮寄', statusColor: 'bg-orange-100 text-orange-600', source: 'OFFLINE' },
          ];

          const filteredInvoiceRecords = invoiceSourceFilter === 'ALL'
            ? invoiceRecords
            : invoiceRecords.filter(inv => inv.source === invoiceSourceFilter);

          const visibleInvoices = filteredInvoiceRecords.slice(0, 3);

          return (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 统计卡片 */}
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
                   <h4 className="text-xl font-black text-gray-900">发票记录</h4>
                   <p className="text-xs text-gray-400 font-bold mt-1">电子发票及纸质发票申请进度</p>
                   <div className="flex flex-wrap items-center gap-2 mt-4">
                     {invoiceSourceOptions.map(opt => (
                       <button
                         key={opt.key}
                         onClick={() => setInvoiceSourceFilter(opt.key)}
                         className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${
                           invoiceSourceFilter === opt.key
                             ? 'bg-gray-900 text-white shadow-lg shadow-gray-200'
                             : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900'
                         }`}
                       >
                         {opt.label}
                       </button>
                     ))}
                   </div>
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
                    {visibleInvoices.map((invoice, i) => (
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
                <p className="text-xs text-gray-400 font-bold">显示最近 {visibleInvoices.length} 条记录</p>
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
                <button
                  onClick={() => setShowInvoiceProfileDialog(true)}
                  className="text-xs font-black text-ricoh-red hover:underline"
                >
                  立即前往配置 →
                </button>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 mb-6">
                  <Truck size={24} />
                </div>
                <h5 className="text-sm font-black text-gray-900 mb-2">邮寄地址薄</h5>
                <p className="text-xs text-gray-400 font-medium mb-6">维护纸质发票邮寄地址，支持一键选取</p>
                <button
                  onClick={() => navigate('/profile#shipping-address-book')}
                  className="text-xs font-black text-ricoh-red hover:underline"
                >
                  管理常用地址 →
                </button>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm bg-gradient-to-br from-ricoh-red to-red-600 text-white border-none">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white mb-6">
                  <Info size={24} />
                </div>
                <h5 className="text-sm font-black mb-2 text-white">数字化开票说明</h5>
                <p className="text-xs text-white/80 font-medium mb-6">了解电子发票法律效力及如何下载查验真伪</p>
                <button className="text-xs font-black text-white bg-black/20 px-4 py-2 rounded-lg hover:bg-black/30 transition-colors">
                  查看指南
                </button>
              </div>
            </div>
            </div>
          );
        }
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

  const handleToggleCompare = (product: Product) => {
    const exists = compareList.find(p => p.id === product.id);
    if (exists) {
      setCompareList(compareList.filter(p => p.id !== product.id));
      return;
    }
    if (compareList.length === 0) {
      setCompareList([product]);
      return;
    }
    const base = compareList[0];
    if (base.category !== product.category) {
      alert('只能选择同一类别的产品进行对比');
      return;
    }
    if (compareList.length >= 3) {
      alert('最多同时对比 3 款产品');
      return;
    }
    setCompareList([...compareList, product]);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <div className="border-b border-gray-100 bg-white">
        {activeType !== 'MANAGEMENT' && (
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col items-center gap-4">
            {!isAllProductsPage && (
              <div className="inline-flex rounded-full bg-gray-100/80 p-1 border border-gray-200/80 text-xs md:text-sm font-black text-gray-600">
                <button
                  onClick={() => {
                    setActiveType('BUY');
                    setActiveCategory('ALL');
                  }}
                  className={`px-5 py-1.5 rounded-full transition-all ${
                    activeType === 'BUY'
                      ? 'bg-white text-ricoh-red shadow-sm'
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
                  className={`px-5 py-1.5 rounded-full transition-all ${
                    activeType === 'LEASE'
                      ? 'bg-white text-ricoh-red shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  订阅租赁
                </button>
              </div>
            )}
          </div>
        )}
        {activeType !== 'MANAGEMENT' && !isAllProductsPage && (
          <div className="border-t border-gray-100 bg-white/95">
            <div className="md:hidden border-t border-gray-100 bg-white">
              <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-3">
                {activeType === 'BUY' ? (
                  [
                    { id: 'PROMO' as const, name: '促销活动' },
                    { id: 'BUNDLE' as const, name: '组合套餐' },
                    { id: 'DISCOUNT' as const, name: '折扣商品' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveHotTab(tab.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold border ${
                        activeHotTab === tab.id
                          ? 'bg-ricoh-red text-white border-ricoh-red'
                          : 'bg-white text-gray-500 border-gray-200'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))
                ) : (
                  categories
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
                    ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full overflow-visible pb-32 md:pb-40">
        {activeType === 'BUY' && (
          <div className="flex justify-center mb-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchQuery(searchInput.trim());
              }}
              className="w-full max-w-2xl flex items-center gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center bg-white rounded-full px-5 py-3 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <Search size={18} className="text-gray-400 mr-2" />
                  <input
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="按型号 / 关键字 / 场景搜索商城产品"
                    className="flex-1 text-sm text-gray-700 placeholder:text-gray-400 bg-transparent border-none outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-ricoh-red text-white text-sm font-black shadow-sm hover:bg-red-700 transition-colors"
              >
                搜索
              </button>
            </form>
          </div>
        )}

        {showTradeTabs && (
          <div className="flex flex-col gap-6 mb-8">
            <div className="inline-flex rounded-full bg-gray-100/80 p-1 border border-gray-200/80 text-xs md:text-sm font-black text-gray-600 self-start">
              <button
                onClick={() => {
                  setTradeActiveTab('ALL');
                  setActiveType('BUY');
                  setActiveCategory('ALL');
                }}
                className={`px-5 py-1.5 rounded-full transition-all ${
                  tradeActiveTab === 'ALL'
                    ? 'bg-white text-ricoh-red shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                所有商品
              </button>
            </div>
          </div>
        )}
        {activeType === 'BUY' && (
          <div id="member-packages" className="mb-10 space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="inline-flex rounded-full bg-gray-100 p-1 text-[11px] font-bold text-gray-600">
                  {[
                    { id: 'PROMO' as const, name: '促销活动' },
                    { id: 'BUNDLE' as const, name: '组合套餐' },
                    { id: 'DISCOUNT' as const, name: '折扣商品' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveHotTab(tab.id)}
                      className={`px-4 py-1.5 rounded-full transition-all ${
                        activeHotTab === tab.id
                          ? 'bg-white text-ricoh-red shadow-sm'
                          : 'text-gray-500'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              {activeHotTab === 'PROMO' && (
                <div className="space-y-4">
                  {promoProducts.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-500">
                      当前暂无进行中的促销活动。
                    </div>
                  ) : (
                    promoProducts.map(({ promo, product }) => (
                      <div
                        key={promo.id}
                        className="rounded-2xl border border-gray-100 bg-white p-5 flex flex-col md:flex-row gap-5"
                      >
                        <div className="w-full md:w-40 h-32 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                          <img
                            src={product.image || IMG_FALLBACK}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                            <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600">
                              {promo.tag}
                            </span>
                            {promo.startDate && promo.endDate && (
                              <span className="text-gray-400">
                                活动时间：{promo.startDate} - {promo.endDate}
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm md:text-base font-black text-gray-900">
                            {promo.title}
                          </h3>
                          <p className="text-[13px] text-gray-600">{promo.subtitle}</p>
                          <p className="text-[12px] text-gray-500">活动商品：{product.name}</p>
                        </div>
                        <div className="flex flex-col items-end justify-between gap-3">
                          <div className="text-right">
                            <p className="text-xs text-gray-400">商城价</p>
                            <p className="text-lg font-black text-ricoh-red">
                              ¥{product.price.toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              product.status !== 'COMING_SOON' && onAddToCart(product)
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-ricoh-red text-white text-xs font-black px-4 py-2 hover:bg-red-700 transition-colors"
                          >
                            <ShoppingCart size={14} />
                            加入购物车
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
              {activeHotTab === 'BUNDLE' && (
                <div className="space-y-4">
                  {bundleItems.map((bundle) => (
                    <div
                      key={bundle.id}
                      className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5 flex flex-col md:flex-row gap-5"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="inline-flex items-center gap-2 text-[11px] font-bold text-amber-700">
                          <Tag size={12} />
                          组合套餐
                        </div>
                        <h3 className="text-sm md:text-base font-black text-gray-900">
                          {bundle.title}
                        </h3>
                        <p className="text-[13px] text-gray-700">{bundle.description}</p>
                        <div className="flex flex-wrap gap-2 text-[11px] text-gray-600">
                          {bundle.products.map((p) => (
                            <span
                              key={p.id}
                              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 border border-amber-100"
                            >
                              <Package size={12} />
                              {p.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between gap-3">
                        <div className="text-right">
                          <p className="text-xs text-gray-400">组合参考价</p>
                          <p className="text-lg font-black text-amber-700">
                            ¥{bundle.totalPrice.toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            bundle.products.forEach((p) => {
                              if (p.status !== 'COMING_SOON') {
                                onAddToCart(p);
                              }
                            });
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 text-white text-xs font-black px-4 py-2 hover:bg-ricoh-red transition-colors"
                        >
                          <ShoppingCart size={14} />
                          组合加入购物车
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {activeHotTab === 'DISCOUNT' && (
                <div className="space-y-4">
                  {discountItems.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-500">
                      当前暂无正在进行的折扣商品。
                    </div>
                  ) : (
                    discountItems.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-red-100 bg-white p-5 flex flex-col md:flex-row gap-5"
                      >
                        <div className="w-full md:w-40 h-32 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                          <img
                            src={item.product.image || IMG_FALLBACK}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-red-600">
                            <Tag size={12} />
                            限时折扣
                          </div>
                          <h3 className="text-sm md:text-base font-black text-gray-900">
                            {item.product.name}
                          </h3>
                          <p className="text-[13px] text-gray-600">
                            {item.product.description}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            折扣时间：
                            {new Date(item.start).toLocaleDateString()} -{' '}
                            {new Date(item.end).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex flex-col items-end justify-between gap-3">
                          <div className="text-right space-y-1">
                            <p className="text-xs text-gray-400 line-through">
                              原价 ¥{item.originalPrice.toLocaleString()}
                            </p>
                            <p className="text-lg font-black text-ricoh-red">
                              现价 ¥{item.discountPrice.toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() => onAddToCart(item.discountedProduct)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-ricoh-red text-white text-xs font-black px-4 py-2 hover:bg-red-700 transition-colors"
                          >
                            <ShoppingCart size={14} />
                            加入购物车
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Management moved below */ false ? (
          /* 沉浸式交易管理看板 */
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
          <div className="mb-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-[2.5rem] p-6 lg:p-7 border border-gray-100 shadow-sm">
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

            <div className="space-y-4">
              <div className="bg-white rounded-[2.5rem] p-6 lg:p-7 border border-gray-100 shadow-sm h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                      当前选择的租赁方案
                    </p>
                    <h3 className="text-base font-black text-gray-900">
                      {activeLeasePackage ? activeLeasePackage.name : '暂未选择方案'}
                    </h3>
                  </div>
                  {activeLeasePackage && (
                    <div className="text-right space-y-1">
                      <div className="text-[10px] text-gray-400">参考月租</div>
                      <div className="text-lg font-black text-ricoh-red">
                        {activeLeasePackage.monthlyPrice}
                      </div>
                      <div className="text-[11px] text-gray-500">典型租期 {activeLeasePackage.term}</div>
                    </div>
                  )}
                </div>

                {activeLeasePackage ? (
                  <div className="space-y-4 text-xs text-gray-600 flex-1">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-[11px] font-bold flex items-center gap-1.5">
                        <Briefcase size={12} />
                        {activeLeasePackage.scene}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold">
                        重点区域：{activeLeasePackage.regionFocus}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold flex items-center gap-1.5">
                        <MapPin size={12} />
                        可交付地域：{activeLeasePackage.applicableRegions.join(' / ')}
                      </span>
                      {activeLeasePackage.tags?.includes('PROMO') && (
                        <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 text-[11px] font-bold">
                          当前活动：限时优惠
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                        <div className="text-[11px] font-bold text-gray-500 mb-1.5">包含设备</div>
                        <p className="text-xs text-gray-700 leading-relaxed">{activeLeasePackage.devices}</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                        <div className="text-[11px] font-bold text-gray-500 mb-1.5">服务内容</div>
                        <p className="text-xs text-gray-700 leading-relaxed">{activeLeasePackage.services}</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-gray-50 border border-dashed border-gray-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="text-[11px] font-bold text-gray-500">典型使用场景与建议</div>
                        <span className="text-[10px] text-gray-400">
                          示意说明，实际以销售顾问评估为准
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        <li>· 适合正在评估数字化办公、希望以租赁方式平滑上线的团队。</li>
                        <li>· 建议结合现有设备台账，由理光顾问给出最终部署数量与点位。</li>
                        <li>· 若已有理光设备，可与现有合同和服务打通，集中管理资产。</li>
                      </ul>
                    </div>

                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2 text-[11px] text-gray-500">
                        <ClipboardList size={14} className="text-ricoh-red" />
                        <span>正式环境中可在此入口发起租赁咨询，本演示仅展示方案结构。</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('/customer-wiki?tab=bundles')}
                        className="self-start sm:self-auto inline-flex items-center justify-center px-4 py-2 rounded-full border border-gray-300 text-[11px] font-bold text-gray-700 hover:bg-gray-50"
                      >
                        查看更多典型组合方案
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-xs text-gray-500">
                    当前地域暂无可选租赁方案，可在左侧切换地域或联系销售顾问。
                  </div>
                )}
              </div>

              <div className="bg-white rounded-[2.5rem] p-6 lg:p-7 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                      租赁流程示意
                    </p>
                    <h3 className="text-base font-black text-gray-900">从选型到上线的 4 个步骤</h3>
                  </div>
                  <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-gray-400">
                    <Clock size={14} />
                    典型周期：约 2–4 周
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-[11px] text-gray-600">
                  {[
                    {
                      step: 'STEP 1',
                      title: '提交租赁意向',
                      desc: '在线选择套餐并填写基础需求。',
                    },
                    {
                      step: 'STEP 2',
                      title: '顾问评估与勘查',
                      desc: '理光/经销商根据现场情况调整设备与服务。',
                    },
                    {
                      step: 'STEP 3',
                      title: '确认报价与合同',
                      desc: '确认租期、价格与 SLA，完成电子签署。',
                    },
                    {
                      step: 'STEP 4',
                      title: '部署上线与培训',
                      desc: '现场交付设备，开通云服务并完成管理员培训。',
                    },
                  ].map(item => (
                    <div key={item.step} className="p-3 rounded-2xl bg-gray-50 border border-gray-100">
                      <div className="text-[10px] font-bold text-gray-400 mb-1">{item.step}</div>
                      <div className="font-bold text-gray-900 mb-1">{item.title}</div>
                      <div className="text-[11px] text-gray-600">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 产品网格：展示所有商品 */}
        {activeType === 'BUY' && (
          <div id="products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map(product => (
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
                {/* 左上角对比勾选框 */}
                <div className="absolute top-4 left-4 z-20">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleCompare(product);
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
                  src={product.image || IMG_FALLBACK} 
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
                
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Starting From</p>
                    <p className="text-xl font-black text-gray-900">¥{product.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleCompare(product)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                        compareList.find(p => p.id === product.id)
                          ? 'border-ricoh-red text-ricoh-red bg-red-50'
                          : 'border-gray-200 text-gray-600 hover:border-ricoh-red hover:text-ricoh-red'
                      }`}
                    >
                      加入对比
                    </button>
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
              </div>
            ))}
          </div>
        )}
        </>
        )}

        {/* 交易流程 (Trade Flow) - Integrated at bottom */}
        {activeType === 'MANAGEMENT' && (
        <div id="management-section" className="mt-16 pt-16 border-t border-gray-200">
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
        </div>
        )}
      </div>

      {/* 底部浮动对比栏 */}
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

      {/* 参数对比大屏 */}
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

      {showNewContractDialog && (
        <div className="fixed inset-0 z-[115] flex items-center justify-center px-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">新建合同</h3>
                <p className="text-xs text-gray-500 mt-1">
                  先填写合同基础信息，再选择关联的产品货号，最后确认并发起签署。
                </p>
              </div>
              <button
                onClick={() => {
                  setShowNewContractDialog(false);
                  setNewContractStep(1);
                  setNewContractError('');
                  setNewContractSkus([]);
                }}
                className="text-xs text-gray-400 hover:text-gray-700 font-bold"
              >
                关闭
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-gray-400">
              <span className={`px-2 py-0.5 rounded-full font-bold ${newContractStep === 1 ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'}`}>
                1. 填写信息
              </span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${newContractStep === 2 ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'}`}>
                2. 选择货号
              </span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${newContractStep === 3 ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'}`}>
                3. 确认签署
              </span>
            </div>

            {newContractError && (
              <div className="text-[11px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {newContractError}
              </div>
            )}

            {newContractStep === 1 && (
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-bold text-gray-600 mb-1">合同名称</div>
                    <input
                      value={newContractForm.name}
                      onChange={(e) =>
                        setNewContractForm((prev) => ({
                          ...prev,
                          name: e.target.value
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                      placeholder="例如：数字化办公租赁服务协议（2026-2027）"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-600 mb-1">合同类型</div>
                    <select
                      value={newContractForm.type}
                      onChange={(e) =>
                        setNewContractForm((prev) => ({
                          ...prev,
                          type: e.target.value
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    >
                      <option value="租赁合同">租赁合同</option>
                      <option value="采购合同">采购合同</option>
                      <option value="维保服务">维保服务</option>
                      <option value="软件授权">软件授权</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <div className="text-xs font-bold text-gray-600 mb-1">签约对象</div>
                    <input
                      value={newContractForm.party}
                      onChange={(e) =>
                        setNewContractForm((prev) => ({
                          ...prev,
                          party: e.target.value
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                      placeholder="例如：理光（中国）投资有限公司 / 客户公司名称"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-[11px] text-gray-400">
                    该步骤仅收集合同抬头信息，后续可在正式系统中对接电子签约平台。
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (!newContractForm.name.trim()) {
                          setNewContractError('请填写合同名称后继续。');
                          return;
                        }
                        setNewContractError('');
                        setNewContractStep(2);
                      }}
                      className="px-4 py-2 rounded-full bg-ricoh-red text-white text-xs font-bold hover:bg-red-700"
                    >
                      下一步：选择货号
                    </button>
                  </div>
                </div>
              </div>
            )}

            {newContractStep === 2 && (
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-gray-600 mb-1">选择合同包含的产品货号</div>
                    <p className="text-[11px] text-gray-400">
                      可多选，示意将设备、耗材与服务统一写入一份合同明细中。
                    </p>
                  </div>
                  <div className="text-[11px] text-gray-500">
                    已选中
                    <span className="mx-1 font-bold text-gray-900">{newContractSkus.length}</span>
                    个货号
                  </div>
                </div>
                <div className="border border-gray-200 rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="px-3 py-2 text-left w-10"></th>
                        <th className="px-3 py-2 text-left">货号</th>
                        <th className="px-3 py-2 text-left">产品名称</th>
                        <th className="px-3 py-2 text-left">类别</th>
                        <th className="px-3 py-2 text-right">参考单价</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-50">
                      {contractProductCandidates.map((p) => {
                        const selected = newContractSkus.includes(p.id);
                        return (
                          <tr
                            key={p.id}
                            className={`hover:bg-gray-50 ${selected ? 'bg-red-50/40' : ''}`}
                          >
                            <td className="px-3 py-2">
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() => {
                                  setNewContractSkus((prev) =>
                                    prev.includes(p.id)
                                      ? prev.filter((id) => id !== p.id)
                                      : [...prev, p.id]
                                  );
                                }}
                                className="rounded border-gray-300 text-ricoh-red focus:ring-ricoh-red"
                              />
                            </td>
                            <td className="px-3 py-2 font-mono text-[11px] text-gray-700">{p.id}</td>
                            <td className="px-3 py-2 text-gray-900">{p.name}</td>
                            <td className="px-3 py-2 text-gray-500">{p.category}</td>
                            <td className="px-3 py-2 text-right text-gray-900 font-bold">
                              ¥{p.price.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => {
                      setNewContractStep(1);
                      setNewContractError('');
                    }}
                    className="px-4 py-2 rounded-full border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  >
                    上一步
                  </button>
                  <button
                    onClick={() => {
                      if (!newContractSkus.length) {
                        setNewContractError('请至少选择一个货号后继续。');
                        return;
                      }
                      setNewContractError('');
                      setNewContractStep(3);
                    }}
                    className="px-4 py-2 rounded-full bg-ricoh-red text-white text-xs font-bold hover:bg-red-700"
                  >
                    下一步：确认并签署
                  </button>
                </div>
              </div>
            )}

            {newContractStep === 3 && (
              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-xs font-bold text-gray-600 mb-2">合同关键信息确认</div>
                  <div className="space-y-1 text-xs text-gray-700">
                    <p>
                      <span className="inline-block w-20 text-gray-500">合同名称</span>
                      <span className="font-bold text-gray-900">
                        {newContractForm.name || '未命名合同'}
                      </span>
                    </p>
                    <p>
                      <span className="inline-block w-20 text-gray-500">合同类型</span>
                      <span className="text-gray-900">{newContractForm.type}</span>
                    </p>
                    <p>
                      <span className="inline-block w-20 text-gray-500">签约对象</span>
                      <span className="text-gray-900">
                        {newContractForm.party || '理光（中国）投资有限公司'}
                      </span>
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-gray-600 mb-2">包含货号明细</div>
                  <div className="border border-gray-200 rounded-xl overflow-hidden max-h-40 overflow-y-auto">
                    <table className="w-full text-xs">
                      <thead className="bg-gray-50 text-gray-500">
                        <tr>
                          <th className="px-3 py-2 text-left">货号</th>
                          <th className="px-3 py-2 text-left">产品名称</th>
                          <th className="px-3 py-2 text-right">参考单价</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-50">
                        {selectedContractProducts.map((p) => (
                          <tr key={p.id}>
                            <td className="px-3 py-2 font-mono text-[11px] text-gray-700">{p.id}</td>
                            <td className="px-3 py-2 text-gray-900">{p.name}</td>
                            <td className="px-3 py-2 text-right text-gray-900 font-bold">
                              ¥{p.price.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-[11px] text-gray-400">
                    实际业务中，可在此展示合同金额汇总、服务期限等信息，并跳转至电子签约平台完成盖章。
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => {
                      setNewContractStep(2);
                      setNewContractError('');
                    }}
                    className="px-4 py-2 rounded-full border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  >
                    返回修改
                  </button>
                  <button
                    onClick={() => {
                      if (!newContractForm.name.trim()) {
                        setNewContractError('请填写合同名称后再发起签署。');
                        setNewContractStep(1);
                        return;
                      }
                      if (!newContractSkus.length) {
                        setNewContractError('请至少选择一个货号后再发起签署。');
                        setNewContractStep(2);
                        return;
                      }
                      const now = new Date();
                      const id = `CN-${now.getFullYear()}-${String(contracts.length + 1).padStart(3, '0')}`;
                      const month = String(now.getMonth() + 1).padStart(2, '0');
                      const day = String(now.getDate()).padStart(2, '0');
                      const date = `${now.getFullYear()}-${month}-${day}`;
                      const newContract = {
                        id,
                        title: newContractForm.name.trim(),
                        status: '待签署' as const,
                        date,
                        party: newContractForm.party.trim() || '理光（中国）投资有限公司',
                        tag: newContractForm.type || '合同'
                      };
                      setContracts((prev) => [newContract, ...prev]);
                      setShowNewContractDialog(false);
                      setNewContractStep(1);
                      setNewContractSkus([]);
                      setNewContractError('');
                      setNewContractForm((prev) => ({
                        ...prev,
                        name: ''
                      }));
                      alert('已生成新合同并发起线上签署（演示）。');
                    }}
                    className="px-5 py-2 rounded-full bg-ricoh-red text-white text-xs font-bold hover:bg-red-700"
                  >
                    确认并发起线上签署（演示）
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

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
      {showLoginDialog && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">请先登录</h3>
            <p className="text-sm text-gray-600 mb-6">
              当前为访客身份，登录后即可查看订单、合同、物流与发票等交易信息。
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLoginDialog(false)}
                className="px-4 py-2 text-sm font-semibold text-gray-600"
              >
                以后再说
              </button>
              <button
                onClick={() => {
                  setShowLoginDialog(false);
                  navigate('/profile');
                }}
                className="px-5 py-2 text-sm font-bold text-white bg-ricoh-red rounded-lg hover:bg-red-700"
              >
                去登录
              </button>
            </div>
          </div>
        </div>
      )}

      {showInvoiceProfileDialog && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">发票抬头配置</h3>
                <p className="text-xs text-gray-500 mt-1">
                  演示如何维护企业开票信息，实际对接税务平台后可在此完成配置。
                </p>
              </div>
              <button
                onClick={() => setShowInvoiceProfileDialog(false)}
                className="text-xs text-gray-400 hover:text-gray-700 font-bold"
              >
                关闭
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-xs font-bold text-gray-600 mb-1">发票抬头名称</div>
                <input
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                  placeholder="例如：上海某某数字化科技有限公司"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-bold text-gray-600 mb-1">纳税人识别号</div>
                  <input
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    placeholder="统一社会信用代码"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-600 mb-1">开户行及账号（选填）</div>
                  <input
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    placeholder="用于专票信息完善"
                  />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-600 mb-1">注册地址与电话（选填）</div>
                <input
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                  placeholder="用于税务校验信息"
                />
              </div>
              <p className="text-[11px] text-gray-400">
                本示例仅展示信息结构，未与真实开票系统对接。
              </p>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowInvoiceProfileDialog(false)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert('已保存发票抬头配置（演示）。');
                  setShowInvoiceProfileDialog(false);
                }}
                className="px-4 py-2 rounded-lg bg-ricoh-red text-white text-xs font-bold hover:bg-red-700"
              >
                保存配置（演示）
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddressBookDialog && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">邮寄地址薄</h3>
                <p className="text-xs text-gray-500 mt-1">
                  维护纸质发票邮寄地址，后续在发票申请时即可一键选择。
                </p>
              </div>
              <button
                onClick={() => setShowAddressBookDialog(false)}
                className="text-xs text-gray-400 hover:text-gray-700 font-bold"
              >
                关闭
              </button>
            </div>

            <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
              {addressBook.map(addr => (
                <div
                  key={addr.id}
                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50/60"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-900">
                        {addr.consignee}
                      </span>
                      <span className="text-xs text-gray-500">
                        {addr.phone}
                      </span>
                      {addr.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100">
                          默认
                        </span>
                      )}
                      {addr.tag && (
                        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold border border-gray-200">
                          {addr.tag}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-600">
                      {addr.detail}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() =>
                          setAddressBook(prev =>
                            prev.map(a => ({
                              ...a,
                              isDefault: a.id === addr.id
                            }))
                          )
                        }
                        className="px-3 py-1 rounded-full border border-gray-200 text-[11px] font-bold text-gray-600 hover:border-ricoh-red hover:text-ricoh-red transition-colors bg-white"
                      >
                        设为默认
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('确定删除该邮寄地址吗？')) {
                          setAddressBook(prev => prev.filter(a => a.id !== addr.id));
                        }
                      }}
                      className="px-3 py-1 rounded-full border border-gray-200 text-[11px] font-bold text-gray-500 hover:border-ricoh-red hover:text-ricoh-red transition-colors bg-white"
                    >
                      删除
                    </button>
                  </div>
                </div>
              ))}
              {addressBook.length === 0 && (
                <div className="text-xs text-gray-400">
                  暂无邮寄地址，请在下方添加一个。
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-dashed border-gray-200 space-y-3">
              {addressError && (
                <div className="text-[11px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {addressError}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] text-gray-600 mb-1">收件人</div>
                  <input
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    value={addressDraft.consignee}
                    onChange={e =>
                      setAddressDraft(prev => ({
                        ...prev,
                        consignee: e.target.value
                      }))
                    }
                    placeholder="姓名"
                  />
                </div>
                <div>
                  <div className="text-[11px] text-gray-600 mb-1">联系电话</div>
                  <input
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    value={addressDraft.phone}
                    onChange={e =>
                      setAddressDraft(prev => ({
                        ...prev,
                        phone: e.target.value
                      }))
                    }
                    placeholder="用于物流联系"
                  />
                </div>
              </div>
              <div>
                <div className="text-[11px] text-gray-600 mb-1">邮寄地址</div>
                <textarea
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red min-h-[64px]"
                  value={addressDraft.detail}
                  onChange={e =>
                    setAddressDraft(prev => ({
                      ...prev,
                      detail: e.target.value
                    }))
                  }
                  placeholder="省市区 + 街道 + 楼宇/门牌号"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const missing: string[] = [];
                    if (!addressDraft.consignee.trim()) missing.push('收件人');
                    if (!addressDraft.phone.trim()) missing.push('联系电话');
                    if (!addressDraft.detail.trim()) missing.push('邮寄地址');
                    if (missing.length) {
                      setAddressError(`请完整填写：${missing.join('、')}`);
                      return;
                    }
                    setAddressError('');
                    setAddressBook(prev => {
                      const list = prev.length ? prev : [];
                      const addr: ShippingAddress = {
                        id: `addr-${Date.now()}`,
                        consignee: addressDraft.consignee.trim(),
                        phone: addressDraft.phone.trim(),
                        detail: addressDraft.detail.trim(),
                        isDefault: list.length === 0,
                        tag: list.length === 0 ? '默认' : undefined
                      };
                      return [...list, addr];
                    });
                    setAddressDraft({ consignee: '', phone: '', detail: '' });
                  }}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-bold bg-ricoh-red text-white hover:bg-red-700 transition-colors"
                >
                  添加邮寄地址
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EShop;
