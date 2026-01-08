import React from 'react';
import { COURSES_DATA } from '../constants';
import { PlayCircle, Clock, BarChart3, Award, CheckCircle2 } from 'lucide-react';

const LearningCenter: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold mb-2">学习中心</h1>
          <p className="text-gray-500">提升专业技能，获取理光认证资质</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-red-50 p-4 rounded-xl flex items-center gap-3">
            <Award className="text-red-600" size={32} />
            <div>
              <div className="text-xs text-red-600 font-bold uppercase">当前认证</div>
              <div className="font-bold">中级维修工程师</div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="text-blue-600" size={32} />
            <div>
              <div className="text-xs text-blue-600 font-bold uppercase">已获学分</div>
              <div className="font-bold">128 / 200</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES_DATA.map(course => (
          <div key={course.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="relative aspect-video">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="text-white" size={48} />
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                <span className="flex items-center gap-1"><BarChart3 size={14} /> {course.level}</span>
              </div>
              <h3 className="font-bold text-lg mb-4 group-hover:text-red-600 transition-colors line-clamp-1">{course.title}</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">学习进度</span>
                  <span className="text-red-600 font-bold">{course.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-600 transition-all duration-1000" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
              
              <button className="w-full mt-6 py-2.5 border border-red-600 text-red-600 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all">
                {course.progress > 0 ? '继续学习' : '开始学习'}
              </button>
            </div>
          </div>
        ))}
        
        {/* Mocking a locked course */}
        <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-8 flex flex-col items-center justify-center text-center opacity-60">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
            <Award className="text-gray-400" size={32} />
          </div>
          <h3 className="font-bold text-gray-500 mb-2">高级系统架构师认证</h3>
          <p className="text-xs text-gray-400 max-w-[200px]">完成中级课程后解锁此系列进阶内容</p>
        </div>
      </div>
    </div>
  );
};

export default LearningCenter;
