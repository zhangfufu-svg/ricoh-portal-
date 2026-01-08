import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { ACTIVITIES_DATA, HERO_BANNERS, QUICK_LINKS, NEWS_DATA, IMG_FALLBACK, PRODUCT_NOTIFICATIONS, ROLE_RECOMMENDATIONS, PARTNER_ACTIVITY_STATS, PENDING_ACTIVITIES } from '../constants';
import { ArrowRight, Search, ShoppingCart, Calendar, MapPin, Briefcase, GraduationCap, Download, Bell, Sparkles, X, CheckCircle2, Zap, TrendingUp, Package, Cloud, ShieldCheck, BarChart3, Rocket, Users, Settings, Wrench, HelpCircle, FileText, PieChart, PlusCircle, Clock, Printer, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  user: User;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const [interest, setInterest] = useState<'OP' | 'OS' | null>(() => {
    return localStorage.getItem('user_interest') as 'OP' | 'OS' | null;
  });
  const [identity, setIdentity] = useState<UserRole>(user?.role || UserRole.GUEST);
  const [showGuide, setShowGuide] = useState(() => !localStorage.getItem('user_guided'));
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

  const handleGuideComplete = (role: UserRole, type: 'OP' | 'OS') => {
    setIdentity(role);
    setInterest(type);
    localStorage.setItem('user_identity', role);
    localStorage.setItem('user_interest', type);
    localStorage.setItem('user_guided', 'true');
    setShowGuide(false);
  };

  // 监听外部传入的 user.role 变化
  React.useEffect(() => {
    if (user?.role) {
      setIdentity(user.role);
    }
  }, [user?.role]);

  const [currentNotifIndex, setCurrentNotifIndex] = useState(0);

  const [clickCounts, setClickCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('nav_click_counts');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Failed to parse click counts:', e);
      return {};
    }
  });
  
  // FHM05: 实时报名状态状态管理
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

  // 极致防御：确保 banner 即使在配置缺失时也不崩溃
  const getBanner = () => {
    const roleConfig = HERO_BANNERS[identity] || HERO_BANNERS[UserRole.GUEST];
    return roleConfig[interest || 'OP'] || roleConfig['OP'];
  };
  const banner = getBanner();
  console.log('Home Rendering with Identity:', identity, 'Banner:', banner?.id);

  // 极致防御：确保 links 始终为数组
  const getLinks = () => {
    const roleLinks = QUICK_LINKS[identity] || QUICK_LINKS[UserRole.GUEST] || QUICK_LINKS.DEFAULT;
    return Array.isArray(roleLinks) ? roleLinks : QUICK_LINKS.DEFAULT;
  };
  const rawLinks = getLinks();
  
  const links = [...rawLinks].sort((a, b) => {
    // 优先级 1: isPriority 强制置顶 (解决 FHM03 角色入口置顶逻辑)
    if (a.isPriority) return -1;
    if (b.isPriority) return 1;
    // 优先级 2: 点击频次动态排序
    return (clickCounts[b.id] || 0) - (clickCounts[a.id] || 0);
  });

  // FHM05: 活动分层过滤逻辑
  const hqActivities = ACTIVITIES_DATA.filter(a => a.scope === 'HQ');
  const regionalActivities = ACTIVITIES_DATA.filter(a => a.scope === 'REGIONAL' && a.city === user?.city);
  
  // 过滤出适合当前角色看的新闻
  const filteredNews = NEWS_DATA.filter(news => 
    !news.role || news.role.includes(identity)
  );

  const handleLinkClick = (id: string) => {
    const newCounts = { ...clickCounts, [id]: (clickCounts[id] || 0) + 1 };
    setClickCounts(newCounts);
    localStorage.setItem('nav_click_counts', JSON.stringify(newCounts));
  };

  const handleIdentitySelect = (role: UserRole) => {
    setIdentity(role);
    localStorage.setItem('user_identity', role);
  };

  const handleInterestSelect = (type: 'OP' | 'OS') => {
    setInterest(type);
    localStorage.setItem('user_interest', type);
  };

  const currentNotif = PRODUCT_NOTIFICATIONS[currentNotifIndex];

  const iconMap: Record<string, any> = {
    Search, ShoppingCart, Calendar, MapPin, Briefcase, GraduationCap, Download, Settings, Wrench
  };

  const recommendationIconMap: Record<string, any> = {
    Zap, TrendingUp, Package, Cloud, ShieldCheck, BarChart3, Rocket, Users
  };

  const currentRecommendations = (ROLE_RECOMMENDATIONS && ROLE_RECOMMENDATIONS[identity]) 
    || (ROLE_RECOMMENDATIONS && ROLE_RECOMMENDATIONS[UserRole.GUEST])
    || { title: '为您推荐', items: [] };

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
      {showGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="max-w-4xl w-full px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              欢迎来到理光数字化空间
            </h2>
            <p className="text-xl text-white/60 mb-16 font-light">请告诉我们您的身份和关注领域，以便我们为您定制专属体验</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="space-y-6">
                <h3 className="text-sm font-black text-white/40 uppercase tracking-[0.3em]">第一步：选择您的身份</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {[
                    { role: UserRole.GUEST, label: '个人用户 / 访客' },
                    { role: UserRole.SME, label: '中小企业采购' },
                    { role: UserRole.KA, label: '大客户 / 政企' },
                    { role: UserRole.PARTNER, label: '合作伙伴 / 经销商' }
                  ].map(r => (
                    <button
                      key={r.role}
                      onClick={() => setIdentity(r.role)}
                      className={`px-8 py-4 rounded-full font-bold transition-all border-2 ${
                        identity === r.role ? 'bg-white text-black border-white' : 'text-white border-white/20 hover:border-white/50'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-sm font-black text-white/40 uppercase tracking-[0.3em]">第二步：关注的业务领域</h3>
                <div className="flex justify-center gap-6">
                  {[
                    { type: 'OP', label: 'OP 办公打印', icon: <Package size={24} /> },
                    { type: 'OS', label: 'OS 数字化服务', icon: <Cloud size={24} /> }
                  ].map(t => (
                    <button
                      key={t.type}
                      onClick={() => setInterest(t.type as 'OP' | 'OS')}
                      className={`flex flex-col items-center gap-4 p-8 rounded-[32px] transition-all border-2 min-w-[200px] ${
                        interest === t.type ? 'bg-red-600 text-white border-red-600' : 'text-white border-white/20 hover:border-white/50'
                      }`}
                    >
                      {t.icon}
                      <span className="font-black text-lg">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleGuideComplete(identity, interest || 'OP')}
              className="px-16 py-6 bg-white text-black rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-white/10"
            >
              进入理光空间
            </button>
          </div>
        </div>
      )}

      {/* IM02: 差异化新品/停售通知弹窗 */}
      {showPopup && !showGuide && (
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
                to={currentNotif?.link || '/solutions'} 
                onClick={closePopup}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
              >
                了解详情 <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}
      {/* FHM02: 顶部极简通知条 */}
      {currentNotif && (
        <div className="bg-gray-50 border-y border-gray-100 py-2 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4 text-[11px] font-medium tracking-tight">
            <span className={`px-2 py-0.5 rounded text-white ${currentNotif.type === 'NEW' ? (interest === 'OS' ? 'bg-blue-600' : 'bg-red-600') : 'bg-orange-500'}`}>
              {currentNotif.type === 'NEW' ? '新品' : '公告'}
            </span>
            <span className="text-gray-600">{currentNotif.title}: {currentNotif.content}</span>
            <Link to={currentNotif.link} className={`hover:underline flex items-center gap-1 ${interest === 'OS' ? 'text-blue-600' : 'text-red-600'}`}>
              查看详情 <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      )}

      {/* FHM02: 差异化头图展示 */}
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
          {/* FHM01: 简约非卡片式模式切换 */}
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
              to="/solutions"
              className={`px-10 py-5 rounded-full font-bold transition-all flex items-center gap-3 shadow-2xl hover:-translate-y-1 active:translate-y-0 ${
                interest === 'OS' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-black hover:bg-red-600 hover:text-white'
              }`}
            >
              立即探索 <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* FHM04: 个性化推广区域 (P1) */}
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
              return (
                <div 
                  key={index}
                  className={`rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group transition-all hover:-translate-y-1 ${
                    index === 0 
                      ? (interest === 'OS' ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-red-600 to-red-700')
                      : 'bg-gray-900'
                  }`}
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className={`${index === 0 ? 'text-white/80' : 'text-gray-400'} text-sm mb-4`}>{item.desc}</p>
                    <Link to="/solutions" className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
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

            <Link to="/eshop?category=PRINTER" className="bg-white border-2 border-gray-50 rounded-2xl p-6 hover:border-red-100 transition-all flex items-center justify-between group">
              <div>
                <h4 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">OP 硬件分类</h4>
                <p className="text-xs text-gray-400">复合机、打印机及生产型设备</p>
              </div>
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>

            <Link to="/solutions" className="bg-white border-2 border-gray-50 rounded-2xl p-6 hover:border-red-100 transition-all flex items-center justify-between group">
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

        {/* FHM05: 最新动态 (P1) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {identity === UserRole.GUEST ? '品牌与大促' : '专属优惠信息'}
            </h2>
            <Link to="/home/news" className={`text-sm font-bold hover:underline ${interest === 'OS' ? 'text-blue-600' : 'text-red-600'}`}>更多</Link>
          </div>
          <div className={`border rounded-2xl p-6 relative overflow-hidden transition-all ${
            identity === UserRole.GUEST 
              ? 'bg-orange-50 border-orange-100 ring-2 ring-orange-200' 
              : 'bg-gray-50 border-gray-100'
          }`}>
            <div className="relative z-10">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${identity === UserRole.GUEST ? 'text-orange-600' : 'text-gray-500'}`}>
                {identity === UserRole.GUEST ? '限时大促' : '会员专享'}
              </span>
              <h3 className="font-black text-gray-900 mt-2 mb-1">
                {identity === UserRole.GUEST ? '理光开年大促：办公设备 0 元起租' : '您的专属采购包已就绪'}
              </h3>
              <p className="text-xs text-gray-600 mb-4">
                {identity === UserRole.GUEST ? '新用户申请即享 30 天免费试用及专业上门安装' : '基于您的历史订单，我们为您推荐了以下耗材包'}
              </p>
              <Link to="/eshop" className={`text-xs font-bold text-white px-4 py-2 rounded-lg inline-block transition-colors ${
                identity === UserRole.GUEST ? 'bg-orange-600 hover:bg-orange-700' : (interest === 'OS' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700')
              }`}>
                {identity === UserRole.GUEST ? '立即抢购' : '进入专区'}
              </Link>
            </div>
            <ShoppingCart className={`absolute -right-4 -bottom-4 w-24 h-24 -rotate-12 ${identity === UserRole.GUEST ? 'text-orange-600/10' : 'text-gray-400/10'}`} />
          </div>
        </div>
      </section>

      {/* FHM03: 快捷功能导航 */}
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

      {/* FHM05: 新闻、市场与活动 (角色化业务逻辑重构) */}
      <section className="pt-8 border-t border-gray-100">
        {identity === UserRole.PARTNER ? (
          /* PARTNER 视角：活动管理工作台 */
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                  <PieChart className="text-red-600" size={28} /> 活动管理工作台
                </h2>
                <p className="text-sm text-gray-500 mt-1">管理您的区域活动提报、审核进度及报名转化数据</p>
              </div>
              <button className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100">
                <PlusCircle size={20} /> 提报新活动
              </button>
            </div>

            {/* 数据看板 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: '总报名人数', value: PARTNER_ACTIVITY_STATS.totalRegistration, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: '待审核提报', value: PARTNER_ACTIVITY_STATS.pendingApproval, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: '进行中活动', value: PARTNER_ACTIVITY_STATS.activeEvents, icon: Zap, color: 'text-green-600', bg: 'bg-green-50' },
                { label: '平均转化率', value: PARTNER_ACTIVITY_STATS.conversionRate, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                    <stat.icon size={20} />
                  </div>
                  <div className="text-2xl font-black text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 提报进度 */}
              <div className="lg:col-span-2 bg-gray-50 rounded-[32px] p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <FileText size={20} className="text-gray-400" /> 近期活动状态
                </h3>
                <div className="space-y-4">
                  {PENDING_ACTIVITIES.map(act => (
                    <div key={act.id} className="bg-white p-5 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100/50">
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${act.status === '待审核' ? 'bg-orange-500 animate-pulse' : 'bg-green-500'}`} />
                        <div>
                          <div className="font-bold text-gray-900">{act.title}</div>
                          <div className="text-xs text-gray-400 mt-1">提交日期: {act.date}</div>
                        </div>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                        act.status === '待审核' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                      }`}>
                        {act.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* 公告通知 */}
              <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Bell size={20} className="text-red-600" /> 总部重要通知
                </h3>
                <div className="space-y-6">
                  {filteredNews.map(news => (
                    <div key={news.id} className="group cursor-pointer">
                      <div className="text-xs text-gray-400 mb-1">{news.date}</div>
                      <div className="font-bold text-gray-800 group-hover:text-red-600 transition-colors line-clamp-2">{news.title}</div>
                      <div className="w-full h-[1px] bg-gray-50 mt-4 group-last:hidden" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* GUEST/SME/KA 视角：门户式活动展示 */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                    <Calendar className="text-red-600" size={28} /> 市场活动
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">发现理光为您精心准备的数字化转型研讨会与区域沙龙</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded-full">总部直办</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full">区域联动</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...hqActivities, ...regionalActivities].map((act) => (
                  <div key={act.id} className={`group relative p-6 rounded-[32px] border transition-all hover:shadow-2xl hover:-translate-y-1 ${
                    act.scope === 'HQ' ? 'bg-white border-gray-100' : 'bg-blue-50/30 border-blue-100/50'
                  }`}>
                    <div className="flex justify-between items-start mb-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                        act.scope === 'HQ' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                      }`}>
                        {act.scope === 'HQ' ? 'HQ Event' : act.city}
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
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                        (registrations[act.id] || act.status) === '已预约' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {registrations[act.id] || act.status}
                      </span>
                      {!(registrations[act.id] || act.status === '已预约') ? (
                        <button 
                          onClick={() => handleRegister(act.id)}
                          className="flex items-center gap-1 text-xs font-black text-red-600 group-hover:gap-2 transition-all"
                        >
                          立即报名 <ArrowRight size={14} />
                        </button>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-bold text-green-600">
                          <CheckCircle2 size={14} /> 已预约成功
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 右侧新闻流 */}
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
        )}
      </section>

      {/* FDASH: 后台聚项仪表盘 · 全站管理 / 企业视角示意 */}
      {identity === UserRole.SME && (
        <section className="pt-10 border-t border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <BarChart3 className="text-red-600" size={26} /> 我的企业看板（FDASH · SME 示意）
                <span className="ml-2 text-sm text-gray-500 font-normal">(SME: 本企业管理员，看自己公司数据)</span>
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                站在中小企业管理员视角，汇总本企业的设备、工单、活动与建议数据
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-[10px] font-bold tracking-widest uppercase">
                SME View
              </span>
              <span className="text-[11px] text-gray-400">
                对应功能表：FDASH / 后台 / 聚项仪表盘（本企业视角）
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Printer size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  设备与状态
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">18</div>
              <div className="text-xs text-gray-500 mt-1">本企业绑定的理光设备数量</div>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="text-green-600 flex items-center gap-1">
                  <ShieldCheck size={14} /> 正常 16
                </span>
                <span className="text-orange-600 flex items-center gap-1">
                  <AlertTriangle size={14} /> 预警 2
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Wrench size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  工单与服务
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">5</div>
              <div className="text-xs text-gray-500 mt-1">本月提交的报修/保养工单</div>
              <div className="mt-3 text-[11px] text-gray-500">
                · 处理中：<span className="font-semibold text-gray-900">2</span><br />
                · 已完成：<span className="font-semibold text-gray-900">3</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Bell size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  建议与投诉
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">3</div>
              <div className="text-xs text-gray-500 mt-1">本企业近 30 天提交的建议/投诉</div>
              <div className="mt-3 text-[11px] text-gray-500">
                · 平均响应时间：<span className="font-semibold text-gray-900">1.6 小时</span><br />
                · 已解决比例：<span className="text-green-600 font-semibold">100%</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                  <PieChart size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  活动与积分
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">82%</div>
              <div className="text-xs text-gray-500 mt-1">团队参与活动的比例（至少报名 1 场）</div>
              <div className="mt-3 text-[11px] text-gray-500">
                · 本月累计积分：<span className="font-semibold text-gray-900">+1,260</span><br />
                · 高活跃使用者：<span className="font-semibold text-gray-900">7 人</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-gray-400">
            说明：此处为 SME 企业自己的轻量看板，聚焦本企业的设备健康、服务质量、建议反馈与活动参与度，
            对应功能表 FDASH 的“后台聚项仪表盘”，但维度限定在“本企业”，与 KA/Partner 的“全站管理视角”区分开。
          </div>
        </section>
      )}

      {(identity === UserRole.KA || identity === UserRole.PARTNER) && (
        <section className="pt-10 border-t border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <BarChart3 className="text-red-600" size={26} /> FDASH 后台 · 聚项仪表盘（全站管理示意）
                <span className="ml-2 text-sm text-gray-500 font-normal">(KA/Partner: 全站管理视角，看全站点数据)</span>
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                汇总注册&登录、设备监控、活动报名与建议投诉等关键指标，支撑总部“全站管理”
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-[10px] font-bold tracking-widest uppercase">
                Admin View Only
              </span>
              <span className="text-[11px] text-gray-400">
                对应功能表：FDASH / 后台 / 聚项仪表盘 / 全站管理（P0）
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Users size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  SYS01 登录&注册
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">1,286</div>
              <div className="text-xs text-gray-500 mt-1">今日登录企业账号（KA/SME）</div>
              <div className="mt-3 text-[11px] text-green-600 flex items-center gap-1">
                <TrendingUp size={14} /> 较昨日 +18%
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Printer size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  FMP03 设备监控
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">3,842</div>
              <div className="text-xs text-gray-500 mt-1">在线设备数（@Remote 回传）</div>
              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="text-green-600 flex items-center gap-1">
                  <ShieldCheck size={14} /> 正常 3,712
                </span>
                <span className="text-orange-600 flex items-center gap-1">
                  <AlertTriangle size={14} /> 预警 130
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Bell size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  FMP04 建议&投诉
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">27</div>
              <div className="text-xs text-gray-500 mt-1">待处理建议/投诉（跨 KA/SME 聚合）</div>
              <div className="mt-3 text-[11px] text-gray-500">
                · 平均响应时间：<span className="font-semibold text-gray-900">2.1 小时</span><br />
                · SLA 绿色：<span className="text-green-600 font-semibold">89%</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                  <PieChart size={20} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  FHM05 活动&积分
                </span>
              </div>
              <div className="text-3xl font-black text-gray-900">63%</div>
              <div className="text-xs text-gray-500 mt-1">活动报名转化率（从首页点击到成功报名）</div>
              <div className="mt-3 text-[11px] text-gray-500">
                · 今日新增积分发放：<span className="font-semibold text-gray-900">+12,430</span><br />
                · 高活跃企业（近 7 天）：<span className="font-semibold text-gray-900">214 家</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-gray-400">
            说明：以上为演示数据，用于体现后台如何将 SYS01/SYS02（注册&登录）、FMP03（设备监控）、FMP04/FMP05（建议与通知）、FHM05（活动与积分）
            聚合到一个 FDASH 运营仪表盘中，帮助总部进行“全站管理”与策略调整。
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
