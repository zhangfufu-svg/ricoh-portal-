import React, { useState } from 'react';
import { Activity, User, UserRole } from '../types';
import { ACTIVITIES_DATA, HERO_BANNERS, QUICK_LINKS, NEWS_DATA, IMG_FALLBACK, PRODUCT_NOTIFICATIONS, ROLE_RECOMMENDATIONS } from '../constants';
import { ArrowRight, Search, ShoppingCart, Calendar, MapPin, Briefcase, GraduationCap, Download, Bell, Sparkles, X, CheckCircle2, Zap, TrendingUp, Package, Cloud, ShieldCheck, BarChart3, Rocket, Users, Settings, Wrench, HelpCircle, PieChart, Printer, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ActivityModal from '../src/components/ActivityModal';

interface HomeProps {
  user: User;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const navigate = useNavigate();
  const [interest, setInterest] = useState<'OP' | 'OS' | null>(() => {
    return localStorage.getItem('user_interest') as 'OP' | 'OS' | null;
  });
  const [identity, setIdentity] = useState<UserRole>(user?.role || UserRole.VISITOR);
  const [showGuide, setShowGuide] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // IM02: 弹窗管理逻辑
  React.useEffect(() => {
    const lastPopup = localStorage.getItem('last_popup_date');
    const today = new Date().toDateString();
    if (lastPopup !== today) {
      const timer = setTimeout(() => setShowPopup(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    localStorage.setItem('last_popup_date', new Date().toDateString());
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
  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);

  // 极致防御：确保 banner 即使在配置缺失时也不崩溃
  const getBanner = () => {
    const roleConfig = HERO_BANNERS[identity] || HERO_BANNERS[UserRole.VISITOR];
    return roleConfig[interest || 'OP'] || roleConfig['OP'];
  };
  const banner = getBanner();
  console.log('Home Rendering with Identity:', identity, 'Banner:', banner?.id);

  // 极致防御：确保 links 始终为数组
  const getLinks = () => {
    const roleLinks = QUICK_LINKS[identity] || QUICK_LINKS[UserRole.VISITOR] || QUICK_LINKS.DEFAULT;
    return Array.isArray(roleLinks) ? roleLinks : QUICK_LINKS.DEFAULT;
  };
  const rawLinks = getLinks();
  
  const links = [...rawLinks].sort((a, b) => {
    if (a.isPriority) return -1;
    if (b.isPriority) return 1;
    return (clickCounts[b.id] || 0) - (clickCounts[a.id] || 0);
  });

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
    Search, ShoppingCart, Calendar, MapPin, Briefcase, GraduationCap, Download, Settings, Wrench
  };

  const recommendationIconMap: Record<string, any> = {
    Zap, TrendingUp, Package, Cloud, ShieldCheck, BarChart3, Rocket, Users, Download
  };

  const currentRecommendations = (ROLE_RECOMMENDATIONS && ROLE_RECOMMENDATIONS[identity]) 
    || (ROLE_RECOMMENDATIONS && ROLE_RECOMMENDATIONS[UserRole.VISITOR])
    || { title: '为您推荐', items: [] };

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

  const getRecommendationLink = (index: number) => {
    if (identity === UserRole.DISTRIBUTOR || identity === UserRole.PARTNER_SI) {
      return index === 0 ? '/partner?tab=leads' : '/partner?tab=materials';
    }
    if (identity === UserRole.NB) {
      if (index === 0) return '/eshop?category=RENTAL';
      if (index === 1) return '/service/repair';
    }
    if (identity === UserRole.CUSTOMER) {
      if (index === 0) return '/solutions#industry-solutions';
      if (index === 1) return '/service#device-warranty';
    }
    if (identity === UserRole.VISITOR) {
      if (index === 0) return '/solutions#industry-entry';
      if (index === 1) return '/eshop#products-grid';
    }
    return '/solutions#industry-entry';
  };

  const getMemberPackLink = () => '/eshop#member-packages';

  // 最终防御：如果核心数据缺失，渲染基础框架而非白屏
  if (!banner || !currentRecommendations) {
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
          <div className="bg-white rounded-[40px] shadow-2xl max-w-lg w-full overflow-hidden relative group">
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
              <p className="text-gray-600 leading-relaxed mb-8">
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
            notifVisible ? 'border-y border-gray-100 py-2 opacity-100 translate-y-0' : 'border-y border-transparent py-0 opacity-0 -translate-y-2'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4 text-[11px] font-medium tracking-tight">
            <span className={`px-2 py-0.5 rounded text-white ${currentNotif.type === 'NEW' ? (interest === 'OS' ? 'bg-blue-600' : 'bg-red-600') : 'bg-orange-500'}`}>
              {currentNotif.type === 'NEW' ? '新品' : '公告'}
            </span>
            <span className="text-gray-600">{currentNotif.title}: {currentNotif.content}</span>
            <Link to={currentNotif.link || '/solutions#industry-entry'} className={`hover:underline flex items-center gap-1 ${interest === 'OS' ? 'text-blue-600' : 'text-red-600'}`}>
              查看详情 <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      )}

      {/* 差异化头图展示 */}
      <div className="relative h-[500px] md:h-[650px] rounded-[40px] overflow-hidden shadow-2xl group mx-4 md:mx-0">
        <img 
          src={banner.image} 
          alt={banner.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
            const target = e.target as HTMLImageElement;
            if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-r ${
            interest === 'OS'
              ? 'from-sky-950/85 via-sky-900/40 to-transparent'
              : 'from-black/80 via-black/20 to-transparent'
          }`}
        ></div>
        
        <div className="relative h-full flex flex-col justify-center px-12 md:px-24 max-w-5xl text-white">
          {/* 简约非卡片式模式切换 */}
          <div className="flex items-center gap-8 mb-12">
            <button
              onClick={() => handleInterestSelect('OP')}
              className={`text-sm font-black tracking-widest transition-all relative py-2 ${
                interest === 'OP' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              OP 办公打印
              {interest === 'OP' && <div className="absolute bottom-0 left-0 w-full h-1 bg-red-600 animate-scale-x" />}
            </button>
            <div className="w-[1px] h-4 bg-white/20" />
            <button
              onClick={() => handleInterestSelect('OS')}
              className={`text-sm font-black tracking-widest transition-all relative py-2 ${
                interest === 'OS' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              OS 数字化服务
              {interest === 'OS' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 animate-scale-x" />}
            </button>
          </div>

          <span className={`inline-block px-4 py-1.5 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] mb-8 self-start rounded-full text-white ${interest === 'OS' ? 'bg-blue-600/90' : 'bg-red-600/90'}`}>
            {banner.tag}
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter animate-slide-up">
            {banner.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light max-w-2xl animate-slide-up delay-100">
            {banner.subtitle}
          </p>
          <div className="flex gap-6 animate-slide-up delay-200">
            <Link 
              to={getHeroPrimaryLink()}
              className={`px-10 py-5 rounded-full font-bold transition-all flex items-center gap-3 shadow-2xl hover:-translate-y-1 active:translate-y-0 ${
                interest === 'OS' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-black hover:bg-red-600 hover:text-white'
              }`}
            >
              {identity === UserRole.DISTRIBUTOR || identity === UserRole.PARTNER_SI ? '竞标物料' : '立即探索'} <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* 个性化推广区域 (P1) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-red-600 rounded-full"></span> {currentRecommendations.title}
              {interest && (
                <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full ml-2">
                  当前偏好: {interest === 'OP' ? '办公打印' : '数字化服务'}
                </span>
              )}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {currentRecommendations.items.map((item, index) => {
              const RecIcon = recommendationIconMap[item.icon] || Sparkles;
              const recLink = getRecommendationLink(index);
              return (
                <div 
                  key={index}
                  onClick={() => navigate(recLink)}
                  className={`rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group transition-all hover:-translate-y-1 cursor-pointer ${
                    index === 0 
                      ? (interest === 'OS' ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-red-600 to-red-700')
                      : 'bg-gray-900'
                  }`}
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className={`${index === 0 ? 'text-white/80' : 'text-gray-400'} text-sm mb-4`}>{item.desc}</p>
                    <Link to={recLink} className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                      index === 0 ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-red-600 text-white hover:bg-red-700'
                    }`}>
                      立即了解 <ArrowRight size={16} />
                    </Link>
                  </div>
                  {RecIcon && <RecIcon className={`absolute -right-4 -bottom-4 w-32 h-32 transition-transform duration-500 group-hover:rotate-12 ${
                    index === 0 ? 'text-white/10' : 'text-white/5'
                  }`} />}
                </div>
              );
            })}

            <Link to="/eshop?category=OP#products-grid" className="bg-white border-2 border-gray-50 rounded-2xl p-6 hover:border-red-100 transition-all flex items-center justify-between group">
              <div>
                <h4 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">OP 硬件分类</h4>
                <p className="text-xs text-gray-400">复合机、打印机及生产型设备</p>
              </div>
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>

            <Link to="/eshop?category=OS#products-grid" className="bg-white border-2 border-gray-50 rounded-2xl p-6 hover:border-red-100 transition-all flex items-center justify-between group">
              <div>
                <h4 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">OS 产品分类</h4>
                <p className="text-xs text-gray-400">软件系统、云服务与数字化方案</p>
              </div>
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </div>

        {/* 最新动态 (P1) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {identity === UserRole.VISITOR ? '品牌与大促' : '商城专属优惠'}
            </h2>
            <Link to="/home/news" className={`text-sm font-bold hover:underline ${interest === 'OS' ? 'text-blue-600' : 'text-red-600'}`}>更多</Link>
          </div>
          <div className={`border rounded-2xl p-6 relative overflow-hidden transition-all ${
            identity === UserRole.VISITOR 
              ? 'bg-orange-50 border-orange-100 ring-2 ring-orange-200' 
              : 'bg-gray-50 border-gray-100'
          }`}>
            <div className="relative z-10">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${identity === UserRole.VISITOR ? 'text-orange-600' : 'text-gray-500'}`}>
                {identity === UserRole.VISITOR ? '限时大促' : '会员专享'}
              </span>
              <h3 className="font-black text-gray-900 mt-2 mb-1">
                {identity === UserRole.VISITOR ? '理光开年大促：办公设备 0 元起租' : '您的专属采购包已就绪'}
              </h3>
              <p className="text-xs text-gray-600 mb-4">
                {identity === UserRole.VISITOR ? '新用户申请即享 30 天免费试用及专业上门安装' : '基于您的历史订单，我们为您推荐了以下耗材包'}
              </p>
              <Link to={getMemberPackLink()} className={`text-xs font-bold text-white px-4 py-2 rounded-lg inline-block transition-colors ${
                identity === UserRole.VISITOR ? 'bg-orange-600 hover:bg-orange-700' : (interest === 'OS' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700')
              }`}>
                {identity === UserRole.VISITOR ? '立即抢购' : '进入专区'}
              </Link>
            </div>
            <ShoppingCart className={`absolute -right-4 -bottom-4 w-24 h-24 -rotate-12 ${identity === UserRole.VISITOR ? 'text-orange-600/10' : 'text-gray-400/10'}`} />
          </div>
        </div>
      </section>

      {/* 快捷功能导航 */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span className="w-1 h-6 bg-red-600 rounded-full"></span> 快捷导航
          </h2>
          <span className="text-xs text-gray-400">系统已根据您的使用习惯自动优化排序</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {links.map((link) => {
            const Icon = iconMap[link.icon] || HelpCircle;
            return (
              <Link 
                key={link.id}
                to={link.path}
                onClick={() => handleLinkClick(link.id)}
                className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-red-100 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-50 group-hover:text-red-600 transition-colors">
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{link.name}</h3>
                <p className="text-xs text-gray-400">快速访问该功能模块</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 新闻、市场与活动 (角色化业务逻辑重构) */}
      <section className="pt-8 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                  <Calendar className="text-red-600" size={28} /> 市场活动
                </h2>
                <p className="text-sm text-gray-500 mt-1">查看活动详情并报名参加，了解理光最新市场与行业动向。</p>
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
                    区域联动 · {user.city || '所在城市'}
                  </button>
                </div>
              )}
            </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visibleActivities.map((act) => {
                  const status = registrations[act.id] || act.status;
                  const registered = status === '已预约' || status === '已参加';

                  return (
                    <div
                      key={act.id}
                      onClick={() => setActiveActivity(act)}
                      className={`group relative p-6 rounded-[32px] border transition-all hover:shadow-2xl hover:-translate-y-1 cursor-pointer ${
                        act.scope === 'HQ' ? 'bg-white border-gray-100' : 'bg-blue-50/30 border-blue-100/50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-6">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                            act.scope === 'HQ' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                          }`}
                        >
                          {act.scope === 'HQ' ? '总部直办' : `区域联动 · ${act.city || '本地'}`}
                        </span>
                        <div className="text-right">
                          <div className="text-xs font-black text-gray-900">{act.date}</div>
                          <div className="text-[10px] text-gray-400 font-medium mt-1">{act.location}</div>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors leading-snug">
                        {act.title}
                      </h3>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100/50">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-bold ${
                            registered ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {status}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveActivity(act);
                          }}
                          className={`flex items-center gap-1 text-xs font-black transition-all ${
                            registered
                              ? 'text-green-700'
                              : act.status === '已截止'
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-red-600 group-hover:gap-2'
                          }`}
                          disabled={act.status === '已截止'}
                        >
                          {registered ? (
                            <>
                              <CheckCircle2 size={14} /> 查看详情
                            </>
                          ) : act.status === '已截止' ? (
                            '报名已截止'
                          ) : (
                            <>
                              查看详情并报名 <ArrowRight size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {isDealer && activityFilter === 'REGIONAL_LOCAL' && localRegionalActivities.length === 0 && (
                <div className="bg-blue-50/30 border border-blue-100/50 rounded-[32px] p-6 text-sm text-gray-700">
                  暂无 {user?.city || '本地'} 区域联动活动，可切换回“全部”查看总部活动
                </div>
              )}
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-gray-900">最新动态</h2>
              <Link to="/home/news" className="text-xs font-bold text-gray-400 hover:text-red-600">查看全部</Link>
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
          </div>
        </div>
        <ActivityModal
          activity={activeActivity}
          onClose={() => setActiveActivity(null)}
          onRegister={(id) => handleRegister(id)}
          isRegistered={activeActivity ? (registrations[activeActivity.id] || activeActivity.status) === '已预约' : false}
          userRole={identity}
        />
      </section>
    </div>
  );
};

export default Home;
