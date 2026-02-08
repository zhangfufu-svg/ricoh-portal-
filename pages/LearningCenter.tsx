import React, { useMemo, useState } from 'react';
import { COURSES_DATA } from '../constants';
import { PlayCircle, Clock, BarChart3, Award, CheckCircle2 } from 'lucide-react';

const LearningCenter: React.FC = () => {
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);

  const activeCourse = useMemo(() => {
    if (!activeCourseId) return null;
    return COURSES_DATA.find((c) => c.id === activeCourseId) || null;
  }, [activeCourseId]);

  const courseDetails = useMemo(() => {
    const videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
    return {
      C001: {
        overview: '从设备上电、联网到基础驱动安装，覆盖 IM C 系列首装必备流程，帮助新工程师快速完成交付。',
        objectives: ['掌握基础网络配置与连通性验证', '完成驱动安装与打印测试', '完成扫描到邮箱/文件夹的基础配置'],
        chapters: ['开箱检查与安装环境确认', '联网与地址规划', '驱动安装与打印测试', '扫描工作流与权限配置'],
        videoUrl,
      },
      C002: {
        overview: '以常见的“扫描归档/分发”场景为例，讲解如何搭建稳定可复用的扫描工作流，提升团队协作效率。',
        objectives: ['理解扫描模板与工作流的关系', '掌握常见失败原因排查', '完成多目的地分发设置'],
        chapters: ['工作流概览', '模板与地址簿配置', '常见错误与排障', '最佳实践与权限'],
        videoUrl,
      },
      C003: {
        overview: '面向维护与运维人员，讲解 Streamline NX 的核心架构、常见维护项与升级注意事项。',
        objectives: ['理解组件关系与部署模式', '掌握日志定位与问题归因', '了解升级前后检查清单'],
        chapters: ['架构与组件', '日常维护项', '日志与告警', '升级与回滚策略'],
        videoUrl,
      },
    } as Record<
      string,
      { overview: string; objectives: string[]; chapters: string[]; videoUrl: string }
    >;
  }, []);

  if (activeCourse) {
    const detail = courseDetails[activeCourse.id];
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveCourseId(null)}
                className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:border-red-200 hover:text-red-600 transition-colors"
              >
                返回课程列表
              </button>
              <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] font-black">
                视频学习
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mt-4">{activeCourse.title}</h1>
            <div className="flex items-center gap-4 text-xs text-gray-400 mt-2">
              <span className="flex items-center gap-1"><Clock size={14} /> {activeCourse.duration}</span>
              <span className="flex items-center gap-1"><BarChart3 size={14} /> {activeCourse.level}</span>
              <span className="text-gray-500 font-bold">当前进度 {activeCourse.progress}%</span>
            </div>
          </div>
          <button
            onClick={() => alert('学习记录/考试入口演示：真实环境会对接 LMS 平台。')}
            className="px-5 py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-black hover:bg-black transition-colors"
          >
            查看学习记录
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="relative aspect-video bg-black">
                <video src={detail?.videoUrl} controls className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">课程简介</div>
                  <div className="text-sm text-gray-700 mt-2 leading-relaxed">{detail?.overview}</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="text-xs font-black text-gray-500 mb-3">学习目标</div>
                    <ul className="space-y-2 text-gray-700">
                      {(detail?.objectives || []).map((x) => (
                        <li key={x} className="flex items-start gap-2">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                          <span className="text-sm">{x}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="text-xs font-black text-gray-500 mb-3">课程目录</div>
                    <ol className="space-y-2 text-gray-700">
                      {(detail?.chapters || []).map((x, idx) => (
                        <li key={x} className="flex items-start gap-2">
                          <span className="mt-0.5 w-5 h-5 rounded-lg bg-white border border-gray-200 text-[11px] font-black flex items-center justify-center text-gray-700 shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-sm">{x}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest">学习操作</div>
              <button
                onClick={() => alert('已记录学习进度（演示）。')}
                className="w-full py-3 rounded-2xl bg-red-600 text-white text-xs font-black hover:bg-red-700 transition-colors"
              >
                记录本次学习进度
              </button>
              <button
                onClick={() => alert('章节测验入口演示：真实环境会展示题库与得分。')}
                className="w-full py-3 rounded-2xl bg-white border border-gray-200 text-gray-700 text-xs font-black hover:border-red-200 hover:text-red-600 transition-colors"
              >
                进入章节测验
              </button>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-600 leading-relaxed">
                本页用于演示“去学习/视频学习”跳转交互。真实项目可对接 LMS，接入课程目录、进度回传与证书发放。
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div id="dealer-academy">
          <h1 className="text-3xl font-bold mb-2">学习中心</h1>
          <p className="text-gray-500">提升专业技能，获取理光认证资质</p>
        </div>
        <div id="technical-cert" className="flex gap-4">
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
          <div
            key={course.id}
            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
            onClick={() => setActiveCourseId(course.id)}
          >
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
              
              <button
                className="w-full mt-6 py-2.5 border border-red-600 text-red-600 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveCourseId(course.id);
                }}
              >
                {course.progress > 0 ? '继续学习' : '去学习'}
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
