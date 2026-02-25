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

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  cartCount?: number;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, cartCount = 0 }) => {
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

  const navItems: NavItem[] = [
    { 
      name: '首页', 
      path: '/', 
      id: 'FHM',
      icon: <LayoutDashboard size={18} />
    },
    {
      name: '内容中心',
      path: '/solutions/industry',
      id: 'FCC',
      icon: <BookOpen size={18} />,
      children: [
        {
          id: 'FCC-SOL',
          name: '解决方案',
          path: '/solutions/industry'
        },
        {
          id: 'FCC-WIKI',
          name: '客户百科',
          path: '/customer-wiki'
        }
      ]
    },
    {
      name: '在线商城',
      path: '/eshop',
      id: 'FES',
      icon: <ShoppingCart size={18} />,
      children: [
        {
          id: 'FES01',
          name: '热销中',
          path: '/eshop'
        },
        {
          id: 'FES06',
          name: '全部商品',
          path: '/eshop/products'
        }
      ]
    },
    {
      name: '服务与支持',
      path: '/service#device-warranty',
      id: 'FSV',
      icon: <Wrench size={18} />
    },
    {
      name: '联系理光',
      path: '/contact/dealer',
      id: 'FCT',
      icon: <Wrench size={18} />,
      children: [
        ...(user?.role === UserRole.NB
          ? [
              {
                id: 'FCT01',
                name: '二级经销商申请表',
                path: '/contact/dealer'
              }
            ]
          : []),
        {
          id: 'FCT02',
          name: '产品咨询申请表',
          path: '/contact/product'
        },
        {
          id: 'FCT03',
          name: '报修申请表',
          path: '/contact/warranty'
        },
        {
          id: 'FCT04',
          name: '回收申请表',
          path: '/contact/recycle'
        }
      ]
    },
    ...((user?.role === UserRole.NB ||
        user?.role === UserRole.DISTRIBUTOR ||
        user?.role === UserRole.PARTNER_SI ||
        user?.role === UserRole.SALES)
      ? [{
          name: '伙伴专区',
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
        }]
      : []),
    {
      name: '个人中心',
      path: '/profile',
      id: 'FMP',
      icon: <Settings size={18} />
    },
  ];

  React.useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const getRoleName = (role: string) => {
    switch(role) {
      case UserRole.NB: return '二级经销商';
      case UserRole.CUSTOMER: return '大客户';
      case UserRole.DISTRIBUTOR: return '一级经销商';
      case UserRole.PARTNER_SI: return '系统集成商';
      case UserRole.SALES: return '销售';
      case UserRole.VISITOR:
      default:
        return '访客';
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
                          <div className="flex gap-3">
                            <div className="bg-white/95 rounded-[26px] shadow-[0_16px_40px_rgba(15,23,42,0.16)] py-3 px-3 min-w-[160px]">
                              <div className="space-y-2">
                                <button
                                  type="button"
                                  onClick={() => setActiveContentRoot('solutions')}
                                  className={`block w-full text-left rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors ${
                                    activeContentRoot === 'solutions'
                                      ? 'bg-red-500 text-white'
                                      : 'bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red'
                                  }`}
                                >
                                  解决方案
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setActiveContentRoot('wiki')}
                                  className={`block w-full text-left rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors ${
                                    activeContentRoot === 'wiki'
                                      ? 'bg-red-500 text-white'
                                      : 'bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red'
                                  }`}
                                >
                                  客户百科
                                </button>
                              </div>
                            </div>
                            {activeContentRoot && (
                              <div className="bg-white/95 rounded-[26px] shadow-[0_16px_40px_rgba(15,23,42,0.16)] py-3 px-3 min-w-[200px]">
                                <div className="space-y-2">
                                  {activeContentRoot === 'solutions' ? (
                                    <>
                                      <NavLink
                                        to="/solutions/industry"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        行业解决方案
                                      </NavLink>
                                      <NavLink
                                        to="/solutions/cases"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        案例库
                                      </NavLink>
                                      <NavLink
                                        to="/solutions/os-center"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        OS 中心
                                      </NavLink>
                                    </>
                                  ) : (
                                    <>
                                      <NavLink
                                        to="/customer-wiki/selection"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        智能选型
                                      </NavLink>
                                      <NavLink
                                        to="/customer-wiki/products"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        产品列表
                                      </NavLink>
                                      <NavLink
                                        to="/customer-wiki/guides"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        用户指南
                                      </NavLink>
                                      <NavLink
                                        to="/solutions/dealers"
                                        className="block w-full rounded-2xl px-4 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                      >
                                        经销商查找
                                      </NavLink>
                                    </>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="bg-white/95 rounded-[26px] shadow-[0_16px_40px_rgba(15,23,42,0.16)] py-3 px-3 min-w-[200px]">
                            <div className="space-y-2">
                              {item.children.map((child) => (
                                <NavLink
                                  key={child.id}
                                  to={child.path || item.path}
                                  className="block w-full rounded-2xl px-5 py-2 text-[13px] font-medium transition-colors bg-red-50/70 text-gray-800 hover:bg-red-100 hover:text-ricoh-red"
                                >
                                  {child.name}
                                </NavLink>
                              ))}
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
                  <div className="text-right hidden lg:block">
                    <div className="text-sm font-bold text-gray-800 group-hover:text-ricoh-red transition-colors">
                      {user?.name || '访客'}
                    </div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">
                      {getRoleName(user?.role || '')}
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
             <div>
                <BrandLockup />
                <p className="text-xs text-gray-500 leading-relaxed">
                   理光集团致力于通过创新的技术和服务，助力客户实现数字化工作场所的变革。
                </p>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">产品与服务</h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-ricoh-red">办公打印设备</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">商业印刷</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">工业喷墨</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">软件解决方案</a></li>
               </ul>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">关于理光</h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li><a href="#" className="hover:text-ricoh-red">企业概况</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">可持续发展 (ESG)</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">新闻中心</a></li>
                 <li><a href="#" className="hover:text-ricoh-red">招贤纳士</a></li>
               </ul>
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">联系我们</h4>
               <ul className="space-y-2 text-sm text-gray-500">
                 <li>全国服务热线: 400-888-XXXX</li>
                 <li>工作时间: 周一至周五 9:00-18:00</li>
                 <li className="flex gap-4 mt-4">
                    {/* Social Placeholders */}
                    <div className="w-8 h-8 bg-gray-200 rounded-full hover:bg-ricoh-red cursor-pointer transition-colors"></div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full hover:bg-ricoh-red cursor-pointer transition-colors"></div>
                 </li>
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
