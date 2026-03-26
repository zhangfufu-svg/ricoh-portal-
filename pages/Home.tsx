import React, { useState } from 'react';
import { Activity, User, UserRole } from '../types';
import { ACTIVITIES_DATA, HERO_BANNERS, QUICK_LINKS, NEWS_DATA, IMG_FALLBACK, PRODUCT_NOTIFICATIONS, PRODUCTS, MARKETING_CAMPAIGNS, KEY_PRODUCT_PROMOS } from '../constants';
import { ArrowRight, Search, ShoppingCart, Calendar, MapPin, Briefcase, GraduationCap, Download, Bell, Sparkles, X, CheckCircle2, Zap, TrendingUp, Package, Cloud, ShieldCheck, BarChart3, Rocket, Users, Settings, Wrench, HelpCircle, PieChart, Printer, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ActivityModal from '../src/components/ActivityModal';
import ShowroomBooking from '../components/ShowroomBooking';

interface HomeProps {
  user: User;
}

interface PromoSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  link: string;
  linkLabel: string;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const navigate = useNavigate();
  const [interest, setInterest] = useState<'OP' | 'OS' | null>(() => {
    return localStorage.getItem('user_interest') as 'OP' | 'OS' | null;
  });
  const [identity, setIdentity] = useState<UserRole>(user?.role || UserRole.VISITOR);
  const [showGuide, setShowGuide] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  React.useEffect(() => {
    const key = 'rc_home_popup_shown';
    if (sessionStorage.getItem(key) === '1') {
      return;
    }
    const timer = setTimeout(() => {
      setShowPopup(true);
      sessionStorage.setItem(key, '1');
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  // 监听外部传入的 user.role 变化
  React.useEffect(() => {
    if (user?.role) {
      setIdentity(user.role);
    }
  }, [user?.role]);

  const [currentNotifIndex, setCurrentNotifIndex] = useState(0);
  const [notifVisible, setNotifVisible] = useState(true);

  const [clickCounts, setClickCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('nav_click_counts');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Failed to parse click counts:', e);
      return {};
    }
  });
  
  // 实时报名状态管理
  const [registrations, setRegistrations] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('user_registrations');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Failed to parse registrations:', e);
      return {};
    }
  });

  const handleRegister = (id: string) => {
    const newRegs = { ...registrations, [id]: '已预约' };
    setRegistrations(newRegs);
    localStorage.setItem('user_registrations', JSON.stringify(newRegs));
  };
  const [showShowroomBooking, setShowShowroomBooking] = useState(false);
  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);
  const [allowActivityRegister, setAllowActivityRegister] = useState(true);
  const [marketingIndex, setMarketingIndex] = useState(0);
  const [eshopPromoIndex, setEshopPromoIndex] = useState(0);
  const [promoView, setPromoView] = useState<'campaign' | 'eshop'>('campaign');

  // 极致防御：确保 banner 即使在配置缺失时也不崩溃
  const getBanner = () => {
    const roleConfig = HERO_BANNERS[identity] || HERO_BANNERS[UserRole.VISITOR];
    return roleConfig[interest || 'OP'] || roleConfig['OP'];
  };
  const banner = getBanner();
  console.log('Home Rendering with Identity:', identity, 'Banner:', banner?.id);

  const getLinks = () => {
    const links = QUICK_LINKS.DEFAULT;
    return Array.isArray(links) ? links : [];
  };
  const links = getLinks();
  const prePurchaseLinks = links.slice(0, 8);
  const postPurchaseLinks = links.slice(8);

  // 活动分层过滤逻辑
  const isDealer = identity === UserRole.DISTRIBUTOR || identity === UserRole.PARTNER_SI;
  const [activityFilter, setActivityFilter] = useState<'ALL' | 'REGIONAL_LOCAL'>('ALL');
  const hqActivities = ACTIVITIES_DATA.filter(a => a.scope === 'HQ');
  const regionalActivities = ACTIVITIES_DATA.filter(a => a.scope === 'REGIONAL');
  const localRegionalActivities = regionalActivities.filter(a => a.city === user?.city);

  React.useEffect(() => {
    if (identity !== UserRole.VISITOR && user?.city) {
      setActivityFilter('REGIONAL_LOCAL');
    }
  }, [identity, user?.city]);

  const visibleActivities = (() => {
    if (activityFilter === 'REGIONAL_LOCAL') return localRegionalActivities;
    return ACTIVITIES_DATA;
  })();
  
  // 过滤出适合当前角色看的新闻
  const filteredNews = NEWS_DATA.filter(news => 
    !news.role || news.role.includes(identity)
  );

  const handleLinkClick = (id: string) => {
    const newCounts = { ...clickCounts, [id]: (clickCounts[id] || 0) + 1 };
    setClickCounts(newCounts);
    localStorage.setItem('nav_click_counts', JSON.stringify(newCounts));
  };

  const handleInterestSelect = (type: 'OP' | 'OS') => {
    setInterest(type);
    localStorage.setItem('user_interest', type);
  };

  const currentNotif = PRODUCT_NOTIFICATIONS[currentNotifIndex];

  React.useEffect(() => {
    const total = PRODUCT_NOTIFICATIONS?.length || 0;
    if (!total) return;

    let showTimer: ReturnType<typeof setTimeout> | null = null;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const schedule = () => {
      if (cancelled) return;
      setNotifVisible(true);
      showTimer = setTimeout(() => {
        if (cancelled) return;
        setNotifVisible(false);
        hideTimer = setTimeout(() => {
          if (cancelled) return;
          setCurrentNotifIndex(prev => (prev + 1) % total);
          schedule();
        }, 3000);
      }, 3000);
    };

    schedule();
    return () => {
      cancelled = true;
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  const iconMap: Record<string, any> = {
    Search,
    ShoppingCart,
    Calendar,
    MapPin,
    Briefcase,
    GraduationCap,
    Download,
    Settings,
    Wrench,
    ShieldCheck,
    Printer
  };
  const marketingSlides: PromoSlide[] = MARKETING_CAMPAIGNS
    .filter((c) => c.id !== 'MK03')
    .map(c => ({
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      image: c.image || IMG_FALLBACK,
      tag: c.tag,
      link: `/marketing/${c.id}`,
      linkLabel: '查看活动详情'
    }));

  const eshopPromoSlides: PromoSlide[] = KEY_PRODUCT_PROMOS.map((promo) => {
    const product = PRODUCTS.find((p) => p.id === promo.productId);
    return {
      id: promo.id,
      title: promo.title,
      subtitle: promo.subtitle,
      image: (product && product.image) || promo.image || IMG_FALLBACK,
      tag: promo.tag || '在线商城促销',
      link: promo.cta.href,
      linkLabel: '前往在线商城对应商品'
    };
  });

  const marketingTotal = marketingSlides.length;
  const eshopPromoTotal = eshopPromoSlides.length;

  React.useEffect(() => {
    if (!marketingTotal) return;
    const timer = setInterval(() => {
      setMarketingIndex((prev) => (prev + 1) % marketingTotal);
    }, 8000);
    return () => clearInterval(timer);
  }, [marketingTotal]);

  React.useEffect(() => {
    if (!eshopPromoTotal) return;
    const timer = setInterval(() => {
      setEshopPromoIndex((prev) => (prev + 1) % eshopPromoTotal);
    }, 8000);
    return () => clearInterval(timer);
  }, [eshopPromoTotal]);

  const marketingCurrent = marketingSlides.length
    ? marketingSlides[marketingIndex % marketingSlides.length]
    : null;
  const eshopPromoCurrent = eshopPromoSlides.length
    ? eshopPromoSlides[eshopPromoIndex % eshopPromoSlides.length]
    : null;

  const isCampaignView = promoView === 'campaign';
  const activePromo = isCampaignView ? marketingCurrent : eshopPromoCurrent;

  const getHeroPrimaryLink = () => {
    if (identity === UserRole.DISTRIBUTOR || identity === UserRole.PARTNER_SI) {
      return '/partner?tab=materials';
    }
    if (identity === UserRole.NB) {
      return '/eshop?category=RENTAL';
    }
    if (identity === UserRole.CUSTOMER) {
      return interest === 'OS' ? '/solutions?mode=OS' : '/solutions#industry-solutions';
    }
    if (identity === UserRole.VISITOR) {
      return interest === 'OS' ? '/solutions?mode=OS#industry-entry' : '/solutions#industry-entry';
    }
    return '/solutions#industry-entry';
  };

  // 最终防御：如果核心数据缺失，渲染基础框架而非白屏
  if (!banner) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-500">正在为您加载个性化体验...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-12 pb-12 relative ${interest === 'OS' ? 'theme-os' : 'theme-op'}`}>
      {/* IM01: 身份与兴趣引导蒙层 */}


      {/* IM02: 差异化新品/停售通知弹窗 */}
      {showPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 px-6">
          <div className="bg-white rounded-[40px] shadow-2xl max-w-4xl w-full overflow-hidden relative group">
            <button 
              onClick={closePopup}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
            >
              <X size={20} className="text-gray-400" />
            </button>
            <div className="h-48 bg-gray-900 relative overflow-hidden">
              <img 
                src={banner.image} 
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
                alt="Notification"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
              <div className="absolute bottom-6 left-8">
                <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
                  {currentNotif?.type === 'NEW' ? '新品上市' : '重要通知'}
                </span>
                <h3 className="text-white text-2xl font-black mt-2 tracking-tight">{currentNotif?.title}</h3>
              </div>
            </div>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed mb-8 text-center max-w-2xl mx-auto">
                {currentNotif?.content || '理光最新数字化办公方案已上线，诚邀您体验更加高效的工作流程。'}
              </p>
              <Link 
                to={currentNotif?.link || '/solutions#industry-entry'} 
                onClick={closePopup}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
              >
                了解详情 <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}
      {/* 顶部极简通知条 */}
      {currentNotif && (
        <div
          className={`bg-gray-50 overflow-hidden transition-all duration-500 ${
            notifVisible ? 'border-y border-gray-100 py-3.5 opacity-100 translate-y-0' : 'border-y border-transparent py-0 opacity-0 -translate-y-2'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-4 text-sm md:text-base font-semibold tracking-tight">
            <span className={`px-3 py-0.5 rounded-full text-white ${currentNotif.type === 'NEW' ? (interest === 'OS' ? 'bg-blue-600' : 'bg-red-600') : 'bg-orange-500'}`}>
              {currentNotif.type === 'NEW' ? '新品' : '公告'}
            </span>
            <span className="text-gray-800 text-center">
              {currentNotif.title}: {currentNotif.content}
            </span>
            <Link
              to={currentNotif.link || '/solutions#industry-entry'}
              className={`hover:underline flex items-center gap-1 ${interest === 'OS' ? 'text-blue-600' : 'text-red-600'} text-sm md:text-base font-bold`}
            >
              查看详情 <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      )}

      {activePromo && (
        <section>
          <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
            <div className="relative aspect-[16/9] bg-gray-900 cursor-pointer" onClick={() => navigate(activePromo.link)}>
              <img
                src={activePromo.image || IMG_FALLBACK}
                alt={activePromo.title}
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

              <div className="absolute left-10 top-6 flex items-center gap-6 text-xs md:text-sm font-black tracking-[0.18em]">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPromoView('campaign');
                  }}
                  className={`relative pb-1 transition-colors ${
                    isCampaignView ? 'text-white' : 'text-gray-400 hover:text-gray-100'
                  }`}
                >
                  营销活动
                  {isCampaignView && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500" />
                  )}
                </button>
                <div className="w-px h-3 bg-white/30" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPromoView('eshop');
                  }}
                  className={`relative pb-1 transition-colors ${
                    !isCampaignView ? 'text-white' : 'text-gray-400 hover:text-gray-100'
                  }`}
                >
                  在线商城促销
                  {!isCampaignView && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500" />
                  )}
                </button>
              </div>

              <div className="absolute left-12 top-1/2 -translate-y-1/2 space-y-6 text-white max-w-2xl">
                <span
                  className={`inline-block px-4 py-1.5 backdrop-blur-md text-[10px] font-black tracking-[0.2em] mb-1 rounded-full text-white ${
                    isCampaignView ? 'bg-red-600/90' : 'bg-purple-600/90'
                  }`}
                >
                  {isCampaignView ? '营销活动' : '在线商城促销'}
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tighter text-white drop-shadow">
                  {activePromo.title}
                </h2>
                <p
                  className={`text-lg md:text-xl leading-relaxed font-light max-w-xl line-clamp-2 ${
                    isCampaignView ? 'text-white/80' : 'text-gray-100/90'
                  }`}
                >
                  {activePromo.subtitle || activePromo.title}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (isCampaignView) {
                    setMarketingIndex((prev) =>
                      marketingSlides.length
                        ? (prev - 1 + marketingSlides.length) % marketingSlides.length
                        : 0
                    );
                  } else {
                    setEshopPromoIndex((prev) =>
                      eshopPromoSlides.length
                        ? (prev - 1 + eshopPromoSlides.length) % eshopPromoSlides.length
                        : 0
                    );
                  }
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-400 hover:text-white shadow-lg transition-colors text-sm"
              >
                ‹
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (isCampaignView) {
                    setMarketingIndex((prev) =>
                      marketingSlides.length
                        ? (prev + 1) % marketingSlides.length
                        : 0
                    );
                  } else {
                    setEshopPromoIndex((prev) =>
                      eshopPromoSlides.length
                        ? (prev + 1) % eshopPromoSlides.length
                        : 0
                    );
                  }
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-400 hover:text-white shadow-lg transition-colors text-sm"
              >
                ›
              </button>
            </div>

            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex gap-1">
                {(isCampaignView ? marketingSlides : eshopPromoSlides).map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      if (isCampaignView) {
                        setMarketingIndex(idx);
                      } else {
                        setEshopPromoIndex(idx);
                      }
                    }}
                    className={`w-2 h-2 rounded-full ${
                      idx === (isCampaignView ? marketingIndex : eshopPromoIndex)
                        ? isCampaignView
                          ? 'bg-red-600'
                          : 'bg-purple-600'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <Link
                to={activePromo.link}
                className="text-[11px] font-bold text-ricoh-red flex items-center gap-1"
              >
                {activePromo.linkLabel}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-10 mt-8 rounded-[32px] bg-gray-50 border border-gray-100 px-5 md:px-8 py-8">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1 h-6 bg-red-600 rounded-full"></span>
            <h2 className="text-xl font-bold text-gray-900">我尚未购买理光产品，我想：</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {prePurchaseLinks.map((link) => {
              const Icon = iconMap[link.icon] || HelpCircle;
              return (
                <Link
                  key={link.id}
                  to={link.path}
                  onClick={(e) => {
                    if (link.id === 'QL_PRE_OFFLINE') {
                      e.preventDefault();
                      handleLinkClick(link.id);
                      setShowShowroomBooking(true);
                      return;
                    }
                    handleLinkClick(link.id);
                  }}
                  className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-red-100 hover:shadow-xl hover:-translate-y-0.5 transition-all group"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center mb-4 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-100 transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{link.name}</h3>
                  <p className="text-xs text-gray-400">快速访问该功能模块</p>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">我已购买理光产品，我想：</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {postPurchaseLinks.map((link) => {
              const Icon = iconMap[link.icon] || HelpCircle;
              return (
                <Link
                  key={link.id}
                  to={link.path}
                  onClick={() => handleLinkClick(link.id)}
                  className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-red-100 hover:shadow-xl hover:-translate-y-0.5 transition-all group"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center mb-4 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-100 transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{link.name}</h3>
                  <p className="text-xs text-gray-400">快速访问该功能模块</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pt-8 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">理光新闻</h3>
            </div>
            <div className="bg-gray-50 rounded-[40px] p-8 space-y-8">
              {filteredNews.map((news) => (
                <div key={news.id} className="group cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{news.category}</span>
                    <span className="text-[10px] font-medium text-gray-300 ml-auto">{news.date}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors leading-relaxed">
                    {news.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 font-medium">
                    {news.summary}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <Link to="/home/news" className="text-xs font-bold text-gray-400 hover:text-red-600 flex items-center gap-1">
                更多 <ArrowRight size={12} />
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="text-red-600" size={22} /> 市场活动
                </h3>
                <p className="text-sm text-gray-500 mt-1">查看活动详情与通知更新，了解理光最新市场与行业动向。</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-[40px] p-8 space-y-6">
              {visibleActivities.slice(0, 3).map((act) => {
                const statusLabel = '活动通知';
                return (
                  <div
                    key={act.id}
                    onClick={() => {
                      setAllowActivityRegister(false);
                      setActiveActivity(act);
                    }}
                    className="bg-white border border-gray-100 rounded-2xl p-4 hover:border-red-200 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[10px] font-bold text-gray-400">
                          活动通知 · {act.date}
                        </div>
                        <div className="text-sm font-bold text-gray-900 line-clamp-2">
                          {act.title}
                        </div>
                        <div className="text-[11px] text-gray-500">{act.location}</div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 whitespace-nowrap">
                          {statusLabel}
                        </span>
                        <span className="text-[11px] font-bold text-ricoh-red flex items-center gap-1 whitespace-nowrap">
                          查看详情 <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div>
                <Link to="/home/news" className="text-xs font-bold text-gray-400 hover:text-red-600 flex items-center gap-1">
                  更多 <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-900">线下展厅预约</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="text-blue-600" size={22} /> 展厅预约
                </h3>
                <p className="text-sm text-gray-500 mt-1">亲临理光线下数字化展厅，体验前沿办公技术与创新方案。</p>
              </div>
              {user && user.role !== UserRole.VISITOR && (
                <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-full border border-gray-100 shrink-0">
                  <button
                    onClick={() => setActivityFilter('ALL')}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-colors ${
                      activityFilter === 'ALL' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    全部
                  </button>
                  <button
                    onClick={() => setActivityFilter('REGIONAL_LOCAL')}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-colors ${
                      activityFilter === 'REGIONAL_LOCAL' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    区域联动
                  </button>
                </div>
              )}
            </div>
            <div className="bg-gray-50 rounded-[40px] p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibleActivities.slice(0, 4).map((act) => {
                  const statusLabel = '活动通知';
                  return (
                    <div
                      key={act.id}
                      onClick={() => {
                        setAllowActivityRegister(true);
                        setActiveActivity(act);
                      }}
                      className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer flex flex-col h-full"
                    >
                      <div className="h-32 bg-gray-100 overflow-hidden relative">
                         <img 
                           src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                           alt="展厅" 
                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                         />
                         <div className="absolute top-3 left-3">
                           <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase shadow-sm ${
                             act.scope === 'HQ' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                           }`}>
                             {act.scope === 'HQ' ? '总部直办' : '区域联动'}
                           </span>
                         </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="text-[10px] font-bold text-gray-400 mb-2">
                          {act.date} · {act.location}
                        </div>
                        <h4 className="text-sm font-bold text-gray-900 line-clamp-2 mb-4 group-hover:text-blue-600 transition-colors">
                          {act.title}
                        </h4>
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600 whitespace-nowrap">
                            {statusLabel}
                          </span>
                          <span className="text-[11px] font-bold text-blue-600 flex items-center gap-1 whitespace-nowrap">
                            查看详情 <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {isDealer && activityFilter === 'REGIONAL_LOCAL' && localRegionalActivities.length === 0 && (
                <div className="bg-blue-50/30 border border-blue-100/50 rounded-2xl p-4 text-[11px] text-gray-700 text-center">
                  暂无 {user?.city || '本地'} 区域联动活动，可切换回“全部”查看总部活动
                </div>
              )}
              <div className="pt-2">
                <Link to="/home/news" className="text-xs font-bold text-gray-400 hover:text-blue-600 flex items-center justify-center gap-1">
                  查看所有展厅预约 <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <ActivityModal
          activity={activeActivity}
          onClose={() => setActiveActivity(null)}
          onRegister={(id) => handleRegister(id)}
          isRegistered={activeActivity ? (registrations[activeActivity.id] || activeActivity.status) === '已预约' : false}
          userRole={identity}
          allowRegister={allowActivityRegister}
        />
      </section>
      <ShowroomBooking
        currentUser={user}
        isOpen={showShowroomBooking}
        onClose={() => setShowShowroomBooking(false)}
      />
    </div>
  );
};

export default Home;
