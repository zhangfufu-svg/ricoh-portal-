import React, { useState } from 'react';
import { NEWS_DATA, ACTIVITIES_DATA } from '../constants';
import { ArrowRight, Calendar, CheckCircle2, ChevronRight, MapPin, Tag } from 'lucide-react';
import { Activity, User, UserRole } from '../types';
import { useLocation } from 'react-router-dom';
import ActivityModal from '../src/components/ActivityModal';

interface NewsActivitiesProps {
  user: User;
}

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
          {NEWS_DATA.map(news => (
            <div key={news.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded">
                  {news.category}
                </span>
                <span className="text-sm text-gray-500">{news.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 hover:text-red-600 cursor-pointer">{news.title}</h3>
              <p className="text-gray-600 mb-4">{news.summary}</p>
              <button className="text-red-600 font-medium flex items-center gap-1 text-sm hover:underline">
                阅读全文 <ChevronRight size={16} />
              </button>
            </div>
          ))}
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
                          : 'text-red-600 hover:gap-2'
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

          {showRegionalFilter && activityFilter === 'REGIONAL_LOCAL' && localRegionalActivities.length === 0 && (
            <div className="bg-blue-50/30 border border-blue-100/50 rounded-xl p-5 text-sm text-gray-700">
              暂无 {user.city} 区域联动活动，可切换回“全部”查看总部活动
            </div>
          )}
        </div>
      </div>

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
