import React, { useState } from 'react';
import { NEWS_DATA, ACTIVITIES_DATA } from '../constants';
import { ArrowRight, Calendar, MapPin, Tag, X } from 'lucide-react';
import { Activity, NewsItem, User, UserRole } from '../types';
import { useLocation, Link } from 'react-router-dom';
import ActivityModal from '../src/components/ActivityModal';

interface NewsActivitiesProps {
  user: User;
}

const NEWS_THUMBNAILS: Record<string, string> = {
  FHM05_1:
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
  FHM05_2:
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop'
};

const DEFAULT_NEWS_THUMB =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop';

const ACTIVITY_THUMBNAILS: Record<string, string> = {
  ACT_HQ_01:
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
  ACT_HQ_02:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
  ACT_REG_01:
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
  ACT_REG_02:
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop',
  ACT_REG_03:
    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop'
};

const DEFAULT_ACTIVITY_THUMB =
  'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop';

const NEWS_CONTENTS: Record<string, string> = {
  FHM05_1:
    '理光发布全新 IM C 系列智能彩色复合机，重点提升了输出速度、能效以及智能化体验。新机型在图像处理、能耗控制、设备安全方面引入更多AI驱动能力，支持云端平台远程管理与策略下发，帮助企业在混合办公场景下实现更高效的文印协同。',
  FHM05_2:
    '2026 理光合作伙伴峰会在沪圆满落幕，现场围绕数字化转型、渠道服务能力建设展开深入交流。与会伙伴分享了行业实践、客户案例与服务创新思路，理光也发布了新阶段渠道支持政策，将与伙伴共同推进更具竞争力的解决方案交付能力。'
};

const NewsActivities: React.FC<NewsActivitiesProps> = ({ user }) => {
  const location = useLocation();
  const userRole = user?.role;
  const isCustomer = userRole === UserRole.CUSTOMER;
  const isNB = userRole === UserRole.NB;
  const isDealer = userRole === UserRole.DISTRIBUTOR || userRole === UserRole.PARTNER_SI;
  const showRegionalFilter = userRole !== UserRole.VISITOR;

  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);
  const [registrations, setRegistrations] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('user_registrations');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleRegister = (id: string) => {
    const newRegs = { ...registrations, [id]: '已预约' };
    setRegistrations(newRegs);
    localStorage.setItem('user_registrations', JSON.stringify(newRegs));
  };

  const [activityFilter, setActivityFilter] = useState<'ALL' | 'REGIONAL_LOCAL'>('ALL');
  React.useEffect(() => {
    if (user?.city && userRole !== UserRole.VISITOR) {
      setActivityFilter('REGIONAL_LOCAL');
    }
  }, [userRole, user?.city]);

  React.useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [location.hash]);
  const regionalActivities = ACTIVITIES_DATA.filter(a => a.scope === 'REGIONAL');
  const localRegionalActivities = regionalActivities.filter(a => a.city === user.city);
  const visibleActivities = (() => {
    if (activityFilter === 'REGIONAL_LOCAL') return localRegionalActivities;
    return ACTIVITIES_DATA;
  })();
  const getDisplayStatus = (act: Activity) => registrations[act.id] || act.status;
  const isRegistered = (act: Activity) => {
    const status = getDisplayStatus(act);
    return status === '已预约' || status === '已参加';
  };

  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">新闻与市场活动</h1>
      <p className="text-sm text-gray-500 mb-8">
        {isCustomer && '聚焦行业解决方案、服务升级与签约客户专属活动'}
        {isNB && '围绕新客户促销、租赁套餐与上手培训的活动推荐'}
        {!isCustomer && !isNB && '了解理光在中国的最新产品动态与市场活动'}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* News Section */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
            <Tag className="text-red-600" /> 最新动态
          </h2>
          {NEWS_DATA.map(news => {
            const thumb = NEWS_THUMBNAILS[news.id] || DEFAULT_NEWS_THUMB;
            return (
              <div
                key={news.id}
                onClick={() => setActiveNews(news)}
                className="group rounded-2xl overflow-hidden bg-gray-900 border border-gray-900/80 shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative h-40 md:h-48">
                  <img
                    src={thumb}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/5" />
                  <div className="absolute inset-x-5 bottom-5 space-y-2">
                    <div className="flex items-center gap-2 text-[11px] text-gray-200">
                      <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/20">
                        {news.category}
                      </span>
                      <span className="ml-auto text-xs text-gray-200/90">{news.date}</span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug line-clamp-2 group-hover:text-amber-300">
                      {news.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 bg-gray-950/80 text-xs text-gray-300 leading-relaxed line-clamp-3">
                  {news.summary}
                </div>
              </div>
            );
          })}
        </div>

        {/* Activities Section */}
        <div
          id="market-activities"
          className="space-y-6"
          style={{ scrollMarginTop: '72px' }}
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Calendar className="text-red-600" /> 热门活动
            </h2>
            {showRegionalFilter && (
              <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-full border border-gray-100">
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
                  区域联动 · {user.city || '本地'}
                </button>
              </div>
            )}
          </div>
          {visibleActivities.map(act => {
            const status = getDisplayStatus(act);
            const registered = isRegistered(act);
            const thumb = ACTIVITY_THUMBNAILS[act.id] || DEFAULT_ACTIVITY_THUMB;

            return (
              <div
                key={act.id}
                onClick={() => setActiveActivity(act)}
                className="group relative rounded-[32px] overflow-hidden border border-gray-900/70 bg-gray-900 text-white cursor-pointer hover:-translate-y-1 hover:shadow-2xl transition-all"
              >
                <div className="relative h-44 md:h-52">
                  <img
                    src={thumb}
                    alt={act.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
                  <div className="absolute top-4 left-5 right-5 flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                        act.scope === 'HQ' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                      }`}
                    >
                      {act.scope === 'HQ' ? '总部直办' : `区域联动 · ${act.city || '本地'}`}
                    </span>
                    <span className="ml-auto text-[11px] text-gray-200 flex items-center gap-1">
                      <Calendar size={14} className="text-amber-300" />
                      <span>{act.date}</span>
                    </span>
                  </div>
                  <div className="absolute bottom-4 inset-x-5 space-y-2">
                    <h3 className="text-lg md:text-xl font-bold leading-snug line-clamp-2 group-hover:text-amber-300">
                      {act.title}
                    </h3>
                    <div className="flex items-center gap-3 text-[11px] text-gray-200">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} className="text-amber-300" />
                        <span className="truncate max-w-[160px]">{act.location}</span>
                      </span>
                      <span
                        className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          registered ? 'bg-green-500/90 text-white' : 'bg-white/10 text-gray-100 border border-white/20'
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3 bg-gray-950/80 flex items-center justify-between text-[11px] text-gray-200">
                  <span className="flex items-center gap-1">
                    <ArrowRight size={14} />
                    <span>{registered ? '已报名，点击查看活动详情' : '点击查看活动详情与报名信息'}</span>
                  </span>
                </div>
              </div>
            );
          })}

          {showRegionalFilter && activityFilter === 'REGIONAL_LOCAL' && localRegionalActivities.length === 0 && (
            <div className="bg-blue-50/30 border border-blue-100/50 rounded-xl p-5 text-sm text-gray-700">
              暂无 {user.city} 区域联动活动，可切换回“全部”查看总部活动
            </div>
          )}
        </div>
      </div>

      {activeNews && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden relative">
            <button
              onClick={() => setActiveNews(null)}
              className="absolute top-4 right-4 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-colors z-10"
            >
              <X size={20} className="text-gray-500" />
            </button>
            <div className="relative h-40 md:h-56">
              <img
                src={NEWS_THUMBNAILS[activeNews.id] || DEFAULT_NEWS_THUMB}
                alt={activeNews.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/20">
                    {activeNews.category}
                  </span>
                  <span className="ml-auto">{activeNews.date}</span>
                </div>
                <h2 className="mt-2 text-2xl md:text-3xl font-black tracking-tight">
                  {activeNews.title}
                </h2>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="text-sm text-gray-600 leading-relaxed space-y-4">
                <p>{NEWS_CONTENTS[activeNews.id] || activeNews.summary}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <ActivityModal
        activity={activeActivity}
        onClose={() => setActiveActivity(null)}
        onRegister={(id) => handleRegister(id)}
        isRegistered={activeActivity ? isRegistered(activeActivity) : false}
        userRole={userRole || UserRole.VISITOR}
      />
    </div>
  );
};

export default NewsActivities;
