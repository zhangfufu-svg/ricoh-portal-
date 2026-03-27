import React, { useMemo, useState } from 'react';
import { COURSES_DATA } from '../constants';
import { PlayCircle, Clock, BarChart3, Award, CheckCircle2 } from 'lucide-react';

type LevelName = '初级' | '中级' | '高级';

const LEVEL_SEQUENCE: LevelName[] = ['初级', '中级', '高级'];

const LEVEL_REQUIREMENTS: Record<LevelName, { requiredMinutes: number; requiredCredits: number }> = {
  初级: { requiredMinutes: 30, requiredCredits: 40 },
  中级: { requiredMinutes: 40, requiredCredits: 60 },
  高级: { requiredMinutes: 60, requiredCredits: 100 }
};

const COURSE_CREDITS: Record<string, number> = {
  C001: 40,
  C002: 60,
  C003: 100
};

const LearningCenter: React.FC = () => {
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [studyMinutes, setStudyMinutes] = useState<Record<string, number>>({
    C001: 30,
    C002: 20,
    C003: 0
  });
  const [quizPassed, setQuizPassed] = useState<Record<string, boolean>>({});
  const [earnedCredits, setEarnedCredits] = useState(0);

  const parseMinutes = (duration: string) => {
    const matched = duration.match(/\d+/);
    return matched ? Number(matched[0]) : 0;
  };

  const coursesByLevel = useMemo(() => {
    const grouped: Record<LevelName, typeof COURSES_DATA> = {
      初级: [],
      中级: [],
      高级: []
    };
    COURSES_DATA.forEach((course) => {
      const level = (course.level as LevelName) || '初级';
      if (grouped[level]) grouped[level].push(course);
    });
    return grouped;
  }, []);

  const levelDone = useMemo(() => {
    const result: Record<LevelName, boolean> = { 初级: false, 中级: false, 高级: false };
    LEVEL_SEQUENCE.forEach((level) => {
      const courses = coursesByLevel[level];
      const allPassed = courses.length > 0 && courses.every((course) => quizPassed[course.id]);
      const levelCredits = courses.reduce((sum, course) => (quizPassed[course.id] ? sum + (COURSE_CREDITS[course.id] || 0) : sum), 0);
      result[level] = allPassed && levelCredits >= LEVEL_REQUIREMENTS[level].requiredCredits;
    });
    return result;
  }, [coursesByLevel, quizPassed]);

  const isLevelUnlocked = (level: LevelName) => {
    if (level === '初级') return true;
    if (level === '中级') return levelDone['初级'];
    return levelDone['中级'];
  };

  const activeCourse = useMemo(() => {
    if (!activeCourseId) return null;
    return COURSES_DATA.find((c) => c.id === activeCourseId) || null;
  }, [activeCourseId]);

  const courseDetails = useMemo(() => {
    const videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
    return {
      C001: {
        overview: '覆盖设备基础安装与配置流程，完成新手上手所需核心技能。',
        objectives: ['完成基础网络配置', '完成打印与扫描联调', '掌握安装验收要点'],
        chapters: ['安装环境检查', '网络配置', '打印联调', '扫描联调'],
        videoUrl
      },
      C002: {
        overview: '围绕扫描归档与分发流程，建立标准化中级实施能力。',
        objectives: ['掌握模板策略', '完成多目标分发配置', '掌握故障排查路径'],
        chapters: ['模板设计', '地址簿与权限', '异常排查', '上线最佳实践'],
        videoUrl
      },
      C003: {
        overview: '聚焦高级维护与平台治理，满足复杂项目交付与运维需求。',
        objectives: ['掌握平台维护策略', '掌握日志分析', '掌握升级与回滚流程'],
        chapters: ['架构治理', '维护基线', '日志与告警', '升级与回滚'],
        videoUrl
      }
    } as Record<string, { overview: string; objectives: string[]; chapters: string[]; videoUrl: string }>;
  }, []);

  if (activeCourse) {
    const detail = courseDetails[activeCourse.id];
    const courseLevel = (activeCourse.level as LevelName) || '初级';
    const totalMinutes = parseMinutes(activeCourse.duration);
    const learned = studyMinutes[activeCourse.id] || 0;
    const requiredMinutes = Math.min(totalMinutes, LEVEL_REQUIREMENTS[courseLevel].requiredMinutes);
    const canTakeQuiz = isLevelUnlocked(courseLevel) && learned >= requiredMinutes;
    const passed = !!quizPassed[activeCourse.id];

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
                {courseLevel}课程
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900 mt-4">{activeCourse.title}</h1>
            <div className="flex items-center gap-4 text-xs text-gray-400 mt-2">
              <span className="flex items-center gap-1"><Clock size={14} /> {activeCourse.duration}</span>
              <span className="flex items-center gap-1"><BarChart3 size={14} /> {activeCourse.level}</span>
              <span className="text-gray-500 font-bold">已学习 {learned}/{totalMinutes} 分钟</span>
            </div>
          </div>
          <div className="text-xs font-bold text-gray-500">
            章节测验门槛：学习满 {requiredMinutes} 分钟
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="relative aspect-video bg-black">
                <video src={detail?.videoUrl} controls className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <div className="text-sm text-gray-700 leading-relaxed">{detail?.overview}</div>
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
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest">学习与测验</div>
              <button
                onClick={() =>
                  setStudyMinutes((prev) => ({
                    ...prev,
                    [activeCourse.id]: Math.min(totalMinutes, (prev[activeCourse.id] || 0) + 15)
                  }))
                }
                className="w-full py-3 rounded-2xl bg-red-600 text-white text-xs font-black hover:bg-red-700 transition-colors"
              >
                记录学习 +15 分钟
              </button>
              <button
                onClick={() => {
                  if (!canTakeQuiz || passed) return;
                  setQuizPassed((prev) => ({ ...prev, [activeCourse.id]: true }));
                  setEarnedCredits((prev) => prev + (COURSE_CREDITS[activeCourse.id] || 0));
                }}
                disabled={!canTakeQuiz || passed}
                className={`w-full py-3 rounded-2xl text-xs font-black transition-colors ${
                  !canTakeQuiz || passed
                    ? 'bg-gray-200 text-gray-400 cursor-default'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-red-200 hover:text-red-600'
                }`}
              >
                {passed ? '章节测验已通过' : '通过章节测验（模拟）'}
              </button>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-600 leading-relaxed">
                规则：必须先完成本等级学习并通过测验，才能继续下一级课程与考试。每门课程测验通过后发放对应学分。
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
          <p className="text-gray-500">初级→中级→高级顺序学习，达标后可获得对应等级证书</p>
        </div>
        <div id="technical-cert" className="flex gap-4">
          <div className="bg-red-50 p-4 rounded-xl flex items-center gap-3">
            <Award className="text-red-600" size={32} />
            <div>
              <div className="text-xs text-red-600 font-bold uppercase">当前证书进度</div>
              <div className="font-bold">
                {levelDone['高级'] ? '高级证书已获得' : levelDone['中级'] ? '中级证书已获得' : levelDone['初级'] ? '初级证书已获得' : '待获取初级证书'}
              </div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="text-blue-600" size={32} />
            <div>
              <div className="text-xs text-blue-600 font-bold uppercase">累计学分</div>
              <div className="font-bold">{earnedCredits}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {LEVEL_SEQUENCE.map((level) => (
          <div key={level} className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-gray-900">{level}等级</div>
              <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${levelDone[level] ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {levelDone[level] ? '证书已达标' : isLevelUnlocked(level) ? '学习中' : '未解锁'}
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              学习时长≥{LEVEL_REQUIREMENTS[level].requiredMinutes}分钟，学分≥{LEVEL_REQUIREMENTS[level].requiredCredits}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES_DATA.map((course) => {
          const level = (course.level as LevelName) || '初级';
          const unlocked = isLevelUnlocked(level);
          const total = parseMinutes(course.duration);
          const learned = studyMinutes[course.id] || 0;
          const progress = total > 0 ? Math.round((learned / total) * 100) : 0;

          return (
            <div
              key={course.id}
              className={`bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all ${
                unlocked ? 'hover:shadow-xl group cursor-pointer' : 'opacity-60 cursor-not-allowed'
              }`}
              onClick={() => {
                if (!unlocked) return;
                setActiveCourseId(course.id);
              }}
            >
              <div className="relative aspect-video">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                {unlocked ? (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="text-white" size={48} />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-bold">
                    需先通过上一级证书
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                  <span className="flex items-center gap-1"><BarChart3 size={14} /> {course.level}</span>
                </div>
                <h3 className="font-bold text-lg mb-4 line-clamp-1">{course.title}</h3>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">学习进度</span>
                    <span className="text-red-600 font-bold">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-600 transition-all duration-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <button
                  className={`w-full mt-6 py-2.5 rounded-xl font-bold transition-all ${
                    unlocked
                      ? 'border border-red-600 text-red-600 hover:bg-red-600 hover:text-white'
                      : 'border border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!unlocked) return;
                    setActiveCourseId(course.id);
                  }}
                >
                  {unlocked ? '去学习' : '未解锁'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LearningCenter;
