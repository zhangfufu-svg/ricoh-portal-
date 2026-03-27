import React, { useState } from 'react';
import { NEWS_DATA, ACTIVITIES_DATA } from '../constants';
import { ArrowRight, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { Activity, NewsItem, User, UserRole } from '../types';
import { Link } from 'react-router-dom';
import ActivityModal from '../src/components/ActivityModal';

interface NewsActivitiesProps {
  user: User;
}

const NewsActivities: React.FC<NewsActivitiesProps> = ({ user }) => {
  const userRole = user?.role;
  const isCustomer = userRole === UserRole.CUSTOMER;
  const isNB = userRole === UserRole.NB;
  const isDealer = userRole === UserRole.DISTRIBUTOR || userRole === UserRole.PARTNER_SI;
  const showRegionalFilter = userRole !== UserRole.VISITOR;
  const [allowActivityRegister, setAllowActivityRegister] = useState(true);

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

  const regionalActivities = ACTIVITIES_DATA.filter(a => a.scope === 'REGIONAL');
  const localRegionalActivities = regionalActivities.filter(a => a.city === user.city);
  const visibleActivities = (() => {
    if (activityFilter === 'REGIONAL_LOCAL') return localRegionalActivities;
    return ACTIVITIES_DATA;
  })();
  const featuredActivities = (() => {
    const items = ACTIVITIES_DATA.slice(0, 4);
    if (items.length < 2) return items;
    return [items[1], items[0], ...items.slice(2)];
  })();
  const getDisplayStatus = (act: Activity) => registrations[act.id] || act.status;
  const isRegistered = (act: Activity) => {
    const status = getDisplayStatus(act);
    return status === '已预约' || status === '已参加';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <section className="pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 items-start">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">理光新闻</h3>
            </div>
            <div className="space-y-8 pt-4">
              {NEWS_DATA.map((news: NewsItem) => (
                <div key={news.id} className="group cursor-pointer border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      {news.category}
                    </span>
                    <span className="text-[10px] font-medium text-gray-300 ml-auto">
                      {news.date}
                    </span>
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
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="text-red-600" size={22} /> 市场活动
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  查看活动详情与通知更新，了解理光最新市场与行业动向。
                </p>
              </div>
            </div>
            <div className="space-y-4 pt-4">
              {ACTIVITIES_DATA.map((act) => {
                const statusLabel = '活动通知';
                return (
                  <div
                    key={act.id}
                    onClick={() => {
                      setAllowActivityRegister(false);
                      setActiveActivity(act);
                    }}
                    className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-red-200 hover:shadow-md transition-all cursor-pointer"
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
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-50 text-gray-600 whitespace-nowrap">
                          {statusLabel}
                        </span>
                        <span className="text-[11px] font-bold text-ricoh-red flex items-center gap-1 whitespace-nowrap mt-auto">
                          查看详情 <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="text-blue-600" size={22} /> 展厅预约
              </h3>
              <p className="text-sm text-gray-500 mt-1">亲临理光线下数字化展厅，体验前沿办公技术与创新方案。</p>
            </div>
            {showRegionalFilter && (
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleActivities.map((act) => {
              const statusLabel = '活动通知';
              return (
                <div
                  key={act.id}
                  onClick={() => {
                    setAllowActivityRegister(true);
                    setActiveActivity(act);
                  }}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer flex flex-row h-36"
                >
                  <div className="w-48 bg-gray-100 overflow-hidden relative shrink-0">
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
                  <div className="p-5 flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 mb-1.5">
                        {act.date} · {act.location}
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {act.title}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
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
        </div>
      </section>
      <ActivityModal
        activity={activeActivity}
        onClose={() => setActiveActivity(null)}
        onRegister={(id) => handleRegister(id)}
        isRegistered={activeActivity ? isRegistered(activeActivity) : false}
        userRole={userRole || UserRole.VISITOR}
        allowRegister={allowActivityRegister}
      />
    </div>
  );
};

export default NewsActivities;
