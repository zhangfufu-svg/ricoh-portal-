import React from 'react';
import { NEWS_DATA, ACTIVITIES_DATA } from '../constants';
import { Calendar, MapPin, Tag, ChevronRight } from 'lucide-react';
import { UserRole } from '../types';

interface NewsActivitiesProps {
  userRole?: UserRole;
}

const NewsActivities: React.FC<NewsActivitiesProps> = ({ userRole }) => {
  const isKA = userRole === UserRole.KA;
  const isSME = userRole === UserRole.SME;
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">新闻与市场活动</h1>
      <p className="text-sm text-gray-500 mb-8">
        {isKA && '聚焦大客户文印管理、数字化转型与行业峰会的精选内容'}
        {isSME && '围绕中小企业云办公实践、成长案例与线上培训的活动推荐'}
        {!isKA && !isSME && '了解理光在中国的最新产品动态与市场活动'}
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
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
            <Calendar className="text-red-600" /> 热门活动
          </h2>
          {ACTIVITIES_DATA.map(act => (
            <div key={act.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  act.status === '报名中' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {act.status}
                </span>
                <span className="text-xs text-gray-400">{act.type}</span>
              </div>
              <h3 className="font-bold mb-3">{act.title}</h3>
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={14} /> {act.date}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} /> {act.location}
                </div>
              </div>
              <button className={`w-full py-2 rounded-lg font-medium transition-colors ${
                act.status === '报名中' 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}>
                {act.status === '报名中' ? '立即报名' : '已预约'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsActivities;
