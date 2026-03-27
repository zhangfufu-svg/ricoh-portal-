import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import BrandLockup from './BrandLockup';
import { Menu, X, User as UserIcon, LogOut, ShoppingCart, Briefcase, Settings, Wrench, Search, LayoutDashboard, BookOpen, Mail, Handshake } from 'lucide-react';
import { User, UserRole } from '../types';

type NavSubItem = {
  id: string;
  name: string;
  path?: string;
};

type NavItem = {
  name: string;
  path: string;
  id: string;
  icon: React.ReactNode;
  children?: NavSubItem[];
};

type FrontRole =
  | 'VISITOR'
  | 'REGISTERED_USER'
  | 'UNVERIFIED_NB'
  | 'DEALER_SI'
  | 'INTERNAL_SALES';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  cartCount?: number;
  frontRole?: FrontRole;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, cartCount = 0, frontRole }) => {
  const ESG_URL = 'https://www.ricoh.com.cn/about/esg/';
  const SALES_CARD_URL = 'https://isupportondemand.contentour.com/questionnaire/questionnaire_view/questionnaire_id/691/invite/272';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const [showInbox, setShowInbox] = React.useState(false);
  const [activeContentRoot, setActiveContentRoot] = React.useState<'solutions' | 'wiki' | null>(null);
  const hoverTimeoutRef = React.useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  type InboxMessage = {
    id: string;
    type: 'alert' | 'order' | 'points';
    title: string;
    content: string;
    time: string;
    unread?: boolean;
  };

  const inboxMessages: InboxMessage[] = [
    {
      id: 'MSG-POINTS-01',
      type: 'points',
      title: '积分成长提醒：本月已获取 240 分',
      content: '完成资料完善与活动报名，您的理光积分已增加 240 分，当前等级为金牌，距离钻石还差 2520 分。',
      time: '1 小时前',
      unread: true,
    },
    {
      id: 'MSG-ORDER-01',
      type: 'order',
      title: '订单已发货：IM C2000 黑色墨粉',
      content: '订单号 #ORD-2026-001 已从上海仓发出，可在“交易中心-订单管理”查看物流详情。',
      time: '昨天',
      unread: true,
    },
    {
      id: 'MSG-ALERT-01',
      type: 'alert',
      title: '设备预警：IM C2000 黄色墨粉余量极低',
      content: '设备 W889210001 检测到黄色 (Y) 墨粉余量低于 10%，建议尽快在商城补货或联系经销商。',
      time: '2 天前',
      unread: false,
    },
  ];

  const unreadCount = inboxMessages.filter(m => m.unread).length;
  const [searchType, setSearchType] = React.useState<'NAV' | 'PRODUCT' | 'FORM' | 'CASE'>('NAV');

  const effectiveFrontRole: FrontRole = React.useMemo(() => {
    if (frontRole) return frontRole;
    if (user.role === UserRole.VISITOR) return 'VISITOR';
    if (user.role === UserRole.SALES) return 'INTERNAL_SALES';
    if (user.role === UserRole.CUSTOMER) return 'REGISTERED_USER';
    if (
      user.role === UserRole.NB ||
      user.role === UserRole.DISTRIBUTOR ||
      user.role === UserRole.PARTNER_SI
    ) {
      return 'DEALER_SI';
    }
    return 'REGISTERED_USER';
  }, [frontRole, user.role]);

  const showServiceSupport = effectiveFrontRole !== 'VISITOR';
  const showPartnerZone = effectiveFrontRole === 'DEALER_SI' || effectiveFrontRole === 'INTERNAL_SALES';
  const showProfileNav =
    effectiveFrontRole === 'REGISTERED_USER' ||
    effectiveFrontRole === 'UNVERIFIED_NB' ||
    effectiveFrontRole === 'DEALER_SI' ||
    effectiveFrontRole === 'INTERNAL_SALES';
  const partnerZoneLabel = effectiveFrontRole === 'INTERNAL_SALES' ? '销售专区' : '伙伴专区';

  const navItems: NavItem[] = [
    { 
      name: '首页', 
      path: '/', 
      id: 'FHM',
      icon: <LayoutDashboard size={18} />
    },
    {
      name: '选择理光',
      path: '/solutions/industry',
      id: 'FCR',
      icon: <Briefcase size={18} />,
      children: [
        {
          id: 'FCR02',
          name: '智能选型',
          path: '/customer-wiki/selection'
        },
        {
          id: 'FCR05',
          name: '产品对比',
          path: '/solutions/product-compare'
        },
        {
          id: 'FCR01',
          name: '解决方案',
          path: '/solutions/industry'
        },
        {
          id: 'FCR03',
          name: '经销商查找',
          path: '/solutions/dealers'
        },
        {
          id: 'FCR04',
          name: '联系理光',
          path: '/contact/dealer'
        }
      ]
    },
    {
      name: '内容中心',
      path: '/solutions/industry',
      id: 'FCC',
      icon: <BookOpen size={18} />,
      children: [
        {
          id: 'FCC-SCENE',
          name: '场景推荐',
          path: '/customer-wiki/scenarios'
        },
        {
          id: 'FCC-SOL',
          name: '解决方案',
          path: '/solutions/industry'
        },
        {
          id: 'FCC-PROD',
          name: '产品列表',
          path: '/customer-wiki/products'
        },
        {
          id: 'FCC-WIKI',
          name: '资料库',
          path: '/customer-wiki'
        }
      ]
    },
    {
      name: '在线商城',
      path: '/eshop',
      id: 'FES',
      icon: <ShoppingCart size={18} />
    },
    ...(showServiceSupport
      ? [
          {
            name: '服务与支持',
            path: '/service#device-warranty',
            id: 'FSV',
            icon: <Wrench size={18} />,
            children: [
              {
                id: 'FSV01',
                name: '防伪验证',
                path: '/service#device-warranty'
              },
              {
                id: 'FSV04',
                name: '设备状态查询',
                path: '/service?action=status_query'
              },
              {
                id: 'FSV02',
                name: '报修申请表',
                path: '/service#warranty'
              },
              {
                id: 'FSV03',
                name: 'ESG',
                path: ESG_URL
              }
            ]
          }
        ]
      : []),
    ...(showPartnerZone
      ? [
          {
            name: partnerZoneLabel,
            path: '/partner#partner-zone',
            id: 'FDT',
            icon: <UserIcon size={18} />,
            children: [
              {
                id: 'FDT01',
                name: '业务支持',
                path: '/partner#partner-zone'
              },
              {
                id: 'FDT02',
                name: '学习中心',
                path: '/partner/learning#dealer-academy'
              },
              {
                id: 'FDT03',
                name: '生态合作伙伴',
                path: '/partner/eco-partner'
              }
            ]
          }
        ]
      : []),
    ...(showProfileNav
      ? [
          {
            name: '个人中心',
            path: '/profile',
            id: 'FMP',
            icon: <Settings size={18} />
          }
        ]
      : []),
  ];

  React.useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const getRoleName = (role: FrontRole) => {
    switch (role) {
      case 'VISITOR':
        return '游客';
      case 'REGISTERED_USER':
        return '注册用户';
      case 'UNVERIFIED_NB':
        return '未认证二级代理商';
      case 'DEALER_SI':
        return '一/二级代理商、SI';
      case 'INTERNAL_SALES':
        return '内部销售';
      default:
        return '游客';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 font-sans shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <BrandLockup className="flex-shrink-0" />
              
              <nav className="hidden md:ml-12 md:flex md:space-x-4">
                {navItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="relative flex items-center h-20"
                    onMouseEnter={() => {
                      if (hoverTimeoutRef.current) {
                        window.clearTimeout(hoverTimeoutRef.current);
                        hoverTimeoutRef.current = null;
                      }
                      setOpenMenuId(item.id);
                    }}
                    onMouseLeave={() => {
                      if (hoverTimeoutRef.current) {
                        window.clearTimeout(hoverTimeoutRef.current);
                      }
                      hoverTimeoutRef.current = window.setTimeout(() => {
                        setOpenMenuId((current) => (current === item.id ? null : current));
                      }, 160);
                    }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={(e) => {
                        if (item.children && item.children.length > 0) {
                          e.preventDefault();
                          setOpenMenuId(item.id);
                        }
                      }}
                      className={({ isActive }) =>
                        `inline-flex items-center px-3 pt-1 border-b-2 text-sm font-medium transition-all duration-200 h-20 ${
                          isActive
                            ? 'border-ricoh-red text-ricoh-red'
                            : 'border-transparent text-gray-600 hover:text-ricoh-red hover:border-gray-200'
                        }`
                      }
                    >
                      <span className="mr-2 flex-shrink-0">{item.icon}</span>
                      <span className="whitespace-nowrap">{item.name}</span>
                    </NavLink>
                    {item.children && item.children.length > 0 && openMenuId === item.id && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50">
                        {item.id === 'FCC' ? (
                          <div className="bg-white/95 rounded-[26px] shadow-[0_16px_40px_rgba(15,23,42,0.16)] py-4 px-4 space-y-3 min-w-[220px]">
                            <NavLink
                              to="/customer-wiki/scenarios"
                              className="block rounded-[24px] px-4 py-3 text-[13px] font-medium bg-red-50/60 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                            >
                              场景推荐
                            </NavLink>

                            <div className="rounded-[24px] bg-red-50/80 px-4 py-3 space-y-1.5">
                              <div className="text-[13px] font-bold text-gray-900">解决方案</div>
                              <NavLink
                                to="/solutions/industry"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                行业解决方案
                              </NavLink>
                              <NavLink
                                to="/solutions/os-center"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                数字化服务
                              </NavLink>
                            </div>

                            <NavLink
                              to="/customer-wiki/products"
                              className="block rounded-[24px] px-4 py-3 text-[13px] font-medium bg-red-50/60 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                            >
                              产品列表
                            </NavLink>

                            <div className="rounded-[24px] bg-red-50/50 px-4 py-3 space-y-1.5">
                              <div className="text-[13px] font-bold text-gray-900">资料库</div>
                              <NavLink
                                to="/solutions/cases"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                案例库
                              </NavLink>
                              <NavLink
                                to="/customer-wiki/videos"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                视频库
                              </NavLink>
                              <NavLink
                                to="/customer-wiki/guides#user-guides"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                使用小贴士
                              </NavLink>
                              <NavLink
                                to="/customer-wiki/qualifications"
                                className="block text-[12px] text-gray-700 hover:text-ricoh-red"
                              >
                                理光资质
                              </NavLink>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-white/95 rounded-[26px] shadow-[0_16px_40px_rgba(15,23,42,0.16)] py-3 px-3 min-w-[200px]">
                            <div className="space-y-2">
                              {item.children.map((child) =>
                                (child.path || '').startsWith('http') ? (
                                  <a
                                    key={child.id}
                                    href={child.path}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block w-full rounded-2xl px-5 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                  >
                                    {child.name}
                                  </a>
                                ) : (
                                  <NavLink
                                    key={child.id}
                                    to={child.path || item.path}
                                    className="block w-full rounded-2xl px-5 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                  >
                                    {child.name}
                                  </NavLink>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <NavLink
                to="/eshop/cart"
                className={({ isActive }) =>
                  `relative p-2 transition-colors ${
                    isActive ? 'text-ricoh-red' : 'text-gray-600 hover:text-ricoh-red'
                  }`
                }
                title="购物车"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-ricoh-red text-white text-[10px] rounded-full px-1.5 py-0.5 leading-none shadow-sm">
                    {cartCount}
                  </span>
                )}
              </NavLink>
              <button
                onClick={() => setShowInbox(true)}
                className="relative p-2 text-gray-600 hover:text-ricoh-red transition-colors"
                title="消息中心"
              >
                <Mail size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 bg-ricoh-red text-white text-[10px] rounded-full px-1.5 py-0.5 leading-none shadow-sm">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => navigate('/eshop?view=management&tab=orders')}
                className="p-2 text-gray-600 hover:text-ricoh-red transition-colors"
                title="交易中心"
              >
                <Handshake size={20} />
              </button>
              <div className="flex items-center gap-4 border-l pl-6 border-gray-200 h-8">
                <NavLink to="/profile" className="flex items-center gap-3 group">
                  <div className="text-right hidden lg:block space-y-1">
                    <div className="flex items-center justify-end gap-2">
                      <div className="text-sm font-bold text-gray-800 group-hover:text-ricoh-red transition-colors">
                        {user?.name || '访客'}
                      </div>
                      {effectiveFrontRole === 'INTERNAL_SALES' && (
                        <a
                          href={SALES_CARD_URL}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-ricoh-red border border-red-200 hover:bg-red-100"
                        >
                          个人名片
                        </a>
                      )}
                    </div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">
                      {getRoleName(effectiveFrontRole)}
                    </div>
                  </div>
                  <img
                    src={user?.avatar || 'https://www.ricoh.com.cn/images/common/logo.png'}
                    alt="User"
                    className="w-9 h-9 rounded-full border-2 border-white shadow-sm object-cover group-hover:border-ricoh-red transition-all"
                  />
                </NavLink>
                <button
                  onClick={onLogout}
                  className="ml-3 text-gray-400 hover:text-ricoh-red transition-colors"
                  title="退出登录"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
            
            <div className="-mr-2 flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-ricoh-red hover:bg-gray-50 focus:outline-none"
              >
                <span className="sr-only">打开菜单</span>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          <div className="hidden md:block pb-4">
            <form
              className="mt-2 flex flex-col gap-2 bg-gray-50 rounded-2xl border border-gray-100 px-4 py-2"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem('global-search') as HTMLInputElement | null;
                const value = input?.value.trim() || '';
                navigate(`/search?q=${encodeURIComponent(value)}&type=${searchType}`);
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Search size={16} className="text-gray-400" />
                  <span className="font-semibold text-gray-700">全局搜索</span>
                  <span className="hidden lg:inline text-[11px] text-gray-400">
                    支持按导航、商品、表单、案例等关键字快速检索
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold">
                  {[
                    { id: 'NAV' as const, label: '导航' },
                    { id: 'PRODUCT' as const, label: '商品' },
                    { id: 'FORM' as const, label: '表单' },
                    { id: 'CASE' as const, label: '案例' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSearchType(t.id)}
                      className={`px-2.5 py-1 rounded-full border text-[11px] ${
                        searchType === t.id
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-red-400 hover:text-red-600'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  name="global-search"
                  type="search"
                  placeholder="请输入要搜索的关键字"
                  className="flex-1 text-sm rounded-xl border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  搜索
                </button>
              </div>
            </form>
          </div>
        </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full z-50 overflow-y-auto max-h-[calc(100vh-80px)]">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.id}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block pl-3 pr-4 py-3 border-l-4 text-base font-medium ${
                      isActive
                        ? 'bg-red-50 border-ricoh-red text-ricoh-red'
                        : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="whitespace-nowrap">{item.name}</span>
                  </div>
                </NavLink>
              </div>
            ))}
          </div>
          <div className="pt-4 pb-4 border-t border-gray-200">
            <div className="flex items-center px-4">
              <div className="flex-shrink-0">
                <img className="h-10 w-10 rounded-full object-cover" src={user.avatar} alt="" />
              </div>
              <div className="ml-3">
                <div className="text-base font-medium text-gray-800">{user.name}</div>
                <div className="text-sm font-medium text-gray-500">{user.company}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation (Sync with hierarchical structure) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 flex justify-around items-center h-16 px-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        {navItems.filter(item => !['FHM05', 'FSL05', 'FES05'].includes(item.id)).map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
                isActive ? 'text-ricoh-red' : 'text-gray-400'
              }`
            }
          >
            {item.icon}
            <span className="text-[10px] mt-1 font-bold">{item.name}</span>
          </NavLink>
        ))}
        <button
          onClick={() => setShowInbox(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 transition-colors text-gray-400"
        >
          <Mail size={18} />
          <span className="text-[10px] mt-1 font-bold whitespace-nowrap">消息</span>
        </button>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
              isActive ? 'text-ricoh-red' : 'text-gray-400'
            }`
          }
        >
          <img
            src={user.avatar}
            alt=""
            className={`w-5 h-5 rounded-full border ${
              location.pathname === '/profile' ? 'border-ricoh-red' : 'border-transparent'
            }`}
          />
          <span className="text-[10px] mt-1 font-bold whitespace-nowrap">我的</span>
        </NavLink>
      </div>

      {showInbox && (
        <div className="fixed inset-0 z-50 flex items-start justify-end pt-24 pr-4">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setShowInbox(false)}
          />
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 space-y-5 mr-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  消息中心
                </div>
                <div className="text-sm font-bold text-gray-900 mt-1">
                  最近通知
                </div>
              </div>
              <button
                className="text-xs font-bold text-gray-400 hover:text-gray-600"
                onClick={() => setShowInbox(false)}
              >
                关闭
              </button>
            </div>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {inboxMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-xl border text-xs ${
                    msg.unread
                      ? 'bg-red-50/70 border-red-100'
                      : 'bg-gray-50 border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-bold text-gray-900">
                      {msg.title}
                    </div>
                    <span className="text-[11px] text-gray-400">
                      {msg.time}
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-600 leading-relaxed">
                    {msg.content}
                  </div>
                  {msg.type === 'points' && (
                    <button
                      onClick={() => {
                        setShowInbox(false);
                        navigate('/profile#loyalty-points');
                      }}
                      className="mt-2 inline-flex items-center text-[11px] font-bold text-red-600 hover:underline"
                    >
                      查看积分成长详情
                    </button>
                  )}
                  {msg.type === 'order' && (
                    <button
                      onClick={() => {
                        setShowInbox(false);
                        navigate('/eshop?view=management&tab=orders');
                      }}
                      className="mt-2 inline-flex items-center text-[11px] font-bold text-red-600 hover:underline"
                    >
                      查看订单与物流
                    </button>
                  )}
                  {msg.type === 'alert' && (
                    <button
                      onClick={() => {
                        setShowInbox(false);
                        navigate('/profile?tab=devices');
                      }}
                      className="mt-2 inline-flex items-center text-[11px] font-bold text-red-600 hover:underline"
                    >
                      前往设备仪表盘
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
             <div className="space-y-2">
                <BrandLockup />
                <div className="pt-2">
                  <p className="text-lg font-bold text-gray-700 tracking-wider">400 - 888 - 0022</p>
                  <p className="text-xs font-medium text-gray-500 mt-1">全国售后技术服务热线</p>
                </div>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <span className="w-1 h-3 bg-red-600 rounded-full"></span> 快速导航
               </h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li><NavLink to="/solutions/industry" className="hover:text-ricoh-red transition-colors">选择理光</NavLink></li>
                 <li><NavLink to="/customer-wiki/selection" className="hover:text-ricoh-red transition-colors">智能选型</NavLink></li>
                 <li><NavLink to="/eshop" className="hover:text-ricoh-red transition-colors">在线商城</NavLink></li>
                 <li><NavLink to="/service" className="hover:text-ricoh-red transition-colors">服务与支持</NavLink></li>
               </ul>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <span className="w-1 h-3 bg-red-600 rounded-full"></span> 服务与支持
               </h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li><NavLink to="/service#device-warranty" className="hover:text-ricoh-red transition-colors">防伪验证</NavLink></li>
                 <li><NavLink to="/service?action=status_query" className="hover:text-ricoh-red transition-colors">设备状态查询</NavLink></li>
                 <li><NavLink to="/service#warranty" className="hover:text-ricoh-red transition-colors">报修申请表</NavLink></li>
                 <li><a href={ESG_URL} target="_blank" rel="noreferrer" className="hover:text-ricoh-red transition-colors">ESG</a></li>
               </ul>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <span className="w-1 h-3 bg-red-600 rounded-full"></span> 关于门户
               </h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li><NavLink to="/sitemap" className="hover:text-ricoh-red transition-colors">门户概况</NavLink></li>
                 <li><NavLink to="/home/news" className="hover:text-ricoh-red transition-colors">新闻与市场活动</NavLink></li>
                 <li><NavLink to="/home/news" className="hover:text-ricoh-red transition-colors">线下展厅预约</NavLink></li>
                 <li><NavLink to="/contact/product" className="hover:text-ricoh-red transition-colors">联系理光</NavLink></li>
               </ul>
             </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
            <p>&copy; 2024 理光（中国）投资有限公司 版权所有。 沪ICP备XXXXXXXX号</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <NavLink to="/privacy" className="hover:text-ricoh-red transition-colors">隐私政策</NavLink>
              <NavLink to="/terms" className="hover:text-ricoh-red transition-colors">使用条款</NavLink>
              <NavLink to="/sitemap" className="hover:text-ricoh-red transition-colors">网站地图</NavLink>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
