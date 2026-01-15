import React, { useEffect, useState } from 'react';
import { SOLUTIONS_DATA, PRODUCTS } from '../constants';
import { Check, ChevronRight, Sliders, Download, FileText, Image as ImageIcon, Video, Star, MapPin, X, MessageSquare, Phone, Calendar } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

import DealerLocator from '../components/DealerLocator';
import InquiryForm from '../components/InquiryForm';

interface SolutionsProps {
  userRole?: UserRole;
}

const Solutions: React.FC<SolutionsProps> = ({ userRole }) => {
  const IMG_FALLBACK = 'data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f3f4f6%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22system-ui,sans-serif%22 font-weight=%22bold%22 font-size=%2224%22 fill=%22%239ca3af%22%3ERICOH%3C/text%3E%3C/svg%3E';
  const location = useLocation();
  const navigate = useNavigate();
  const solutionCategories = React.useMemo(() => {
    return Array.from(new Set(SOLUTIONS_DATA.map(s => s.category))).filter(Boolean);
  }, []);
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<any>({});
  const [showResult, setShowResult] = useState(false);
  const [mode, setMode] = useState<'OP' | 'OS'>('OP');
  const solutionsIndustryPreferenceKey = 'solutions_success_cases_category';
  const [activeSolutionCategory, setActiveSolutionCategory] = useState<string>(() => {
    const saved = localStorage.getItem(solutionsIndustryPreferenceKey);
    if (saved && solutionCategories.includes(saved)) return saved;
    return 'ALL';
  });
  const [showBrochures, setShowBrochures] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<'form' | 'success'>('form');
  const [showSmsTip, setShowSmsTip] = useState(false);
  const reservationCode = 'RC-2026-001';
  const wechatQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent('RICOH-WECHAT-OFFICIAL-ACCOUNT')}`;
  const filteredSolutions = activeSolutionCategory === 'ALL'
    ? SOLUTIONS_DATA
    : SOLUTIONS_DATA.filter(s => s.category === activeSolutionCategory);
  const osResultImage =
    SOLUTIONS_DATA.find(s => s.category === '通用')?.image || SOLUTIONS_DATA[0]?.image || IMG_FALLBACK;
  const isVisitor = !userRole || userRole === UserRole.VISITOR;
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  const handleSolutionCategoryChange = (next: string) => {
    setActiveSolutionCategory(next);
    if (next === 'ALL') localStorage.removeItem(solutionsIndustryPreferenceKey);
    else localStorage.setItem(solutionsIndustryPreferenceKey, next);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const m = params.get('mode');
    if (m === 'OS') setMode('OS');
    else setMode('OP');
  }, [location.search]);

  useEffect(() => {
    if (!location.hash) {
      return;
    }
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [location.hash]);

  useEffect(() => {
    if (!showSmsTip) return;
    const timer = setTimeout(() => setShowSmsTip(false), 6000);
    return () => clearTimeout(timer);
  }, [showSmsTip]);

  const handleSelect = (key: string, value: string) => {
    setSelection({ ...selection, [key]: value });
    const lastStep = mode === 'OP' ? 2 : 1;
    if (step < lastStep) setStep(step + 1);
    else setShowResult(true);
  };

  const resetSelection = () => {
    setStep(0);
    setSelection({});
    setShowResult(false);
  };

  const brochureTemplates = [
    { id: 'T1', name: 'IM C2000 产品彩页', type: 'PDF', size: '2.4MB', icon: <FileText size={18} /> },
    { id: 'T2', name: '数字化转型白皮书', type: 'PDF', size: '5.1MB', icon: <FileText size={18} /> },
    { id: 'T3', name: '行业应用案例集', type: 'PPT', size: '12.8MB', icon: <ImageIcon size={18} /> },
    { id: 'T4', name: '设备操作演示视频', type: 'MP4', size: '45.2MB', icon: <Video size={18} /> },
  ];

  const showroomCities = [
    { city: '上海', address: '静安区陕西北路', type: '旗舰展厅' },
    { city: '北京', address: '朝阳区建国门外大街', type: '创新中心' },
    { city: '广州', address: '天河区珠江新城', type: '数字化中心' },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">寻找您的理想解决方案</h1>
        <p className="text-gray-500 mt-3">无论您需要办公打印硬件还是数字化服务，我们的智能向导都能帮您找到最适合业务需求的产品。</p>
        <div className="mt-6 inline-flex bg-gray-100 rounded-lg overflow-hidden p-1">
          <button
            onClick={() => { setMode('OP'); navigate('/solutions'); resetSelection(); }}
            className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${mode === 'OP' ? 'bg-white text-ricoh-red shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
          >
            OP 办公打印
          </button>
          <button
            onClick={() => { setMode('OS'); navigate('/solutions?mode=OS'); resetSelection(); }}
            className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${mode === 'OS' ? 'bg-white text-ricoh-red shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
          >
            OS 数字化服务
          </button>
        </div>
      </div>

      {/* F-SL-01: Smart Selection Wizard + 行业案例整体入口 */}
      <div
        id="industry-entry"
        style={{ scrollMarginTop: '72px' }}
      >
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Sliders size={20} className="text-ricoh-red"/>
                <h2 className="font-semibold text-gray-800">{mode === 'OP' ? 'OP 办公打印选型向导' : 'OS 数字化服务选型向导'}</h2>
            </div>
            <span className="text-xs font-bold text-gray-400 bg-gray-200 px-2 py-1 rounded">智能选型引擎</span>
        </div>
        
        <div className="p-8">
            {!showResult ? (
                <div className="max-w-xl mx-auto">
                    {mode === 'OP' && step === 0 && (
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-center">您的月打印量大约是多少？</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {['< 1,000 页', '1,000 - 5,000 页', '> 5,000 页'].map((opt) => (
                                    <button key={opt} onClick={() => handleSelect('volume', opt)} className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {mode === 'OP' && step === 1 && (
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-center">您是否需要彩色打印？</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['仅黑白', '彩色 + 黑白'].map((opt) => (
                                    <button key={opt} onClick={() => handleSelect('color', opt)} className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                     {mode === 'OP' && step === 2 && (
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-center">您需要的主要功能是什么？</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {['仅打印', '多功能 (打印/扫描/复印)', '专业生产型'].map((opt) => (
                                    <button key={opt} onClick={() => handleSelect('function', opt)} className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {mode === 'OS' && step === 0 && (
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-center">您主要的工作流需求是什么？</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {['文档管理', '安全打印', '移动办公'].map((opt) => (
                                    <button key={opt} onClick={() => handleSelect('workflow', opt)} className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {mode === 'OS' && step === 1 && (
                        <div>
                            <h3 className="text-xl font-bold mb-6 text-center">所属行业</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {['制造业', '医疗卫生', '专业服务'].map((opt) => (
                                    <button key={opt} onClick={() => handleSelect('industry', opt)} className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div className="mt-8 flex justify-center gap-2">
                        {(mode === 'OP' ? [0,1,2] : [0,1]).map(i => (
                            <div key={i} className={`h-2 w-2 rounded-full ${i === step ? 'bg-ricoh-red' : 'bg-gray-200'}`}></div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col md:flex-row gap-8 items-center animate-fade-in">
                    <div className="flex-1">
                        <span className="text-green-600 font-bold text-sm uppercase tracking-wide">最佳匹配方案</span>
                        {mode === 'OP' ? (
                          <>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">Ricoh IM C2000 智能复合机</h3>
                            <p className="text-gray-600 mt-4">基于您对 <span className="font-semibold">{selection.volume}</span> 和 <span className="font-semibold">{selection.color}</span> 的办公打印需求推荐。</p>
                            <ul className="mt-4 space-y-2">
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 20 页/分钟 高速输出</li>
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 10.1英寸 智能操作面板</li>
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 支持 RICOH Smart Device Connector</li>
                            </ul>
                          </>
                        ) : (
                          <>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">Ricoh Streamline NX 数字化工作流</h3>
                            <p className="text-gray-600 mt-4">针对您的 <span className="font-semibold">{selection.workflow}</span> 需求与 <span className="font-semibold">{selection.industry}</span> 行业特点定制的数字化服务。</p>
                            <ul className="mt-4 space-y-2">
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 全流程文档自动化管理</li>
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 统一的安全打印与成本管控策略</li>
                                <li className="flex items-center gap-2 text-sm text-gray-700"><Check size={16} className="text-green-500" /> 深度集成行业应用接口</li>
                            </ul>
                          </>
                        )}
                        <div className="mt-8 flex flex-wrap gap-4">
                            <button className="bg-ricoh-red text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md">立即咨询</button>
                            <button onClick={() => setShowBrochures(!showBrochures)} className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                                <Download size={18} /> 下载彩页模板
                            </button>
                            <button onClick={resetSelection} className="text-gray-500 font-medium hover:text-gray-800 px-4 py-2">重新选择</button>
                        </div>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <img 
                            src={mode === 'OP' ? PRODUCTS[0].image : osResultImage} 
                            alt="Recommended" 
                            className="rounded-lg shadow-xl border border-gray-100 max-w-xs" 
                            onError={(e) => {
                                const target = e.currentTarget;
                                if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
        
        {/* F-SL-01.2: Brochure Templates Modal-like section */}
        {showBrochures && showResult && (
            <div className="bg-gray-50 p-8 border-t border-gray-200 animate-slide-up">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Download className="text-ricoh-red" size={20} /> 可下载资源列表
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {brochureTemplates.map(template => (
                        <div key={template.id} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between hover:shadow-md transition-all group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded-lg text-gray-500 group-hover:text-ricoh-red transition-colors">
                                    {template.icon}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">{template.name}</p>
                                    <p className="text-[10px] text-gray-400 uppercase">{template.type} · {template.size}</p>
                                </div>
                            </div>
                            <button onClick={() => alert('正在准备下载：' + template.name)} className="p-2 text-gray-400 hover:text-ricoh-red transition-colors">
                                <Download size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>
      </div>

      {/* 行业解决方案与成功案例 */}
      <div
        id="industry-solutions"
        style={{ scrollMarginTop: '72px' }}
      >
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">行业成功案例与最佳实践</h2>
            <button className="text-ricoh-red font-bold text-sm hover:underline">查看所有案例</button>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => handleSolutionCategoryChange('ALL')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              activeSolutionCategory === 'ALL'
                ? 'bg-ricoh-red text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          {solutionCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleSolutionCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                activeSolutionCategory === cat
                  ? 'bg-ricoh-red text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSolutions.map((s) => (
            <div key={s.title} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img 
                    src={s.image} 
                    alt={s.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                    }}
                />
                <div className="absolute top-4 left-4 bg-ricoh-red text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                  {s.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-ricoh-red transition-colors">{s.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">探索该行业的数字化工作场所最佳实践，包含详细的技术架构与收益分析。</p>
                <div className="flex items-center text-ricoh-red font-bold text-sm">
                  了解更多 <ChevronRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl text-white">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-10 space-y-6">
            <div className="inline-block bg-ricoh-red px-3 py-1 rounded text-xs font-bold tracking-wider uppercase">O2O 展厅预约</div>
            <h2 className="text-3xl font-bold">预约理光展厅参观</h2>
            <p className="text-gray-400">
              亲身体验理光最新的办公打印技术与数字化转型方案。我们提供线下实地参观及云端数字化展厅预约。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {showroomCities.map(item => (
                    <div key={item.city} className="bg-white/10 p-4 rounded-xl border border-white/10 hover:bg-white/20 transition-all cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-bold">{item.city}</span>
                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        </div>
                        <p className="text-[10px] text-gray-400 mb-2">{item.type}</p>
                        <p className="text-[10px] text-gray-500 flex items-center gap-1"><MapPin size={10} /> {item.address}</p>
                    </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-6">
              <button
                onClick={() => {
                  setIsBookingOpen(true);
                  setBookingStep('form');
                }}
                className="bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all flex items-center gap-2"
              >
                预约线下参观 <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="flex-1 min-h-[400px] relative">
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop" 
              alt="Showroom" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Dealer Locator & Inquiry */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-bold text-gray-900">查找授权经销商</h2>
                <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">经销商地图展示</span>
            </div>
            {/* F-SL-05: Access Control Mock */}
            <div className="relative group">
                <DealerLocator />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] group-hover:backdrop-blur-none transition-all flex items-center justify-center pointer-events-none">
                    <div className="bg-gray-900/80 text-white px-4 py-2 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        需登录查看详细联系方式与位置
                    </div>
                </div>
            </div>
        </div>
        <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-bold text-gray-900">在线咨询与报价</h2>
                <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">表单提交</span>
            </div>
            <InquiryForm />
        </div>
      </div>
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl px-4">
          <div className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-ricoh-red text-white flex items-center justify-center">
                    <Calendar size={20} />
                  </div>
                  <div>
                  <div className="text-xs font-bold text-gray-400 tracking-widest uppercase">O2O</div>
                  <div className="text-lg font-bold text-gray-900">理光线下展厅预约流程</div>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsBookingOpen(false);
                  setBookingStep('form');
                  setShowSmsTip(false);
                }}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-8">
              {bookingStep === 'form' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ricoh-red/10 text-xs font-bold text-ricoh-red">
                        <span>STEP 1</span>
                        <span>填写预约信息</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-bold text-gray-900">选择展厅与时间</h3>
                      <p className="mt-2 text-sm text-gray-500">
                        请选择您希望参观的城市展厅和方便到访的日期，我们会为您预留专属参观时段。
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-gray-500 ml-1">展厅城市</div>
                        <div className="grid grid-cols-1 gap-3">
                          {showroomCities.map((item) => (
                            <button
                              key={item.city}
                              className="w-full text-left p-4 rounded-2xl border-2 border-gray-100 bg-gray-50 hover:border-ricoh-red hover:bg-red-50 transition-all"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-bold text-gray-900">{item.city}</span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 font-bold">
                                  {item.type}
                                </span>
                              </div>
                              <div className="text-[11px] text-gray-500 flex items-center gap-1">
                                <MapPin size={12} />
                                <span>{item.address}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-4 bg-gray-50 rounded-3xl p-6">
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-gray-500 ml-1">预约日期</div>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="date"
                            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-gray-500 ml-1">联系人手机号</div>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="tel"
                            placeholder="请输入 11 位手机号"
                            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                          />
                        </div>
                      </div>
                      <div className="rounded-2xl bg-yellow-50 px-4 py-3 text-xs text-yellow-800 font-medium flex gap-2">
                        <MessageSquare size={16} className="mt-0.5 text-yellow-600" />
                        <span>提交后将以短信形式下发预约编号和到店指引，请保持手机畅通。</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (isVisitor) {
                          setShowLoginDialog(true);
                          return;
                        }
                        setBookingStep('success');
                        setShowSmsTip(true);
                      }}
                      className="w-full mt-2 py-4 rounded-2xl bg-ricoh-red text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-red-700 shadow-lg shadow-red-500/30 active:scale-95 transition-all"
                    >
                      确认预约并发送短信
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}
              {bookingStep === 'success' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-green-500 text-white flex items-center justify-center shadow-lg shrink-0">
                        <Check size={28} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-400 tracking-widest uppercase">STEP 2-3</div>
                        <h3 className="mt-2 text-3xl font-bold text-gray-900">预约已成功提交</h3>
                        <p className="mt-3 text-sm text-gray-500">
                          您的展厅预约申请已受理。请先扫码关注公众号，后续预约确认、变更与到店提醒将通过公众号消息推送，同时短信也会下发到您预留手机号。
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="text-sm font-bold text-gray-900">到店签到与参观路径</div>
                      <div className="space-y-3">
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-ricoh-red text-white flex items-center justify-center text-xs font-bold">
                            1
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">关注公众号并接收通知</div>
                            <div className="text-sm text-gray-500">扫码关注后，将收到预约确认与到店提醒消息。</div>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-ricoh-red text-white flex items-center justify-center text-xs font-bold">
                            2
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">到达展厅前台</div>
                            <div className="text-sm text-gray-500">建议提前 10 分钟抵达，告知“理光展厅预约”。</div>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-ricoh-red text-white flex items-center justify-center text-xs font-bold">
                            3
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">出示预约编号完成签到</div>
                            <div className="text-sm text-gray-500">向工作人员出示本页预约编号或公众号预约消息，完成签到后由顾问带领参观并现场演示。</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-5 bg-gray-50 rounded-3xl p-8">
                    <div className="w-full text-center space-y-2">
                      <div className="text-xs font-bold text-gray-400 tracking-widest uppercase">WECHAT OFFICIAL ACCOUNT</div>
                      <div className="text-sm font-bold text-gray-900">扫码关注公众号获取预约通知</div>
                      <div className="text-xs text-gray-500">预约确认、到店提醒将通过公众号消息推送</div>
                    </div>
                    <div className="w-64 h-64 rounded-3xl bg-white border border-gray-200 flex items-center justify-center shadow-inner">
                      <img
                        src={wechatQrUrl}
                        alt="公众号二维码"
                        className="w-52 h-52"
                      />
                    </div>
                    <div className="w-full rounded-2xl bg-white border border-gray-200 px-5 py-4 text-center space-y-1">
                      <div className="text-xs font-bold text-gray-400 tracking-widest uppercase">RESERVATION NO.</div>
                      <div className="font-mono text-xl font-bold text-ricoh-red">{reservationCode}</div>
                      <div className="text-xs text-gray-500">到店时出示预约编号或公众号预约消息即可签到</div>
                    </div>
                    <button
                      onClick={() => {
                        setIsBookingOpen(false);
                        setBookingStep('form');
                        setShowSmsTip(false);
                      }}
                      className="mt-2 w-full py-3 rounded-2xl border border-gray-300 text-sm font-bold text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
                    >
                      我已了解，关闭窗口
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          {showSmsTip && (
            <div className="fixed top-6 right-6 z-50 w-80 rounded-3xl bg-white/95 backdrop-blur shadow-2xl px-5 py-4 border-l-4 border-green-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
                  <MessageSquare size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900">【理光预约中心】短信通知</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Just Now</div>
                </div>
              </div>
              <div className="text-xs text-gray-600 leading-relaxed">
                您的展厅预约已成功，编号 {reservationCode}。到店时请出示预约编号或公众号预约消息完成签到。
              </div>
            </div>
          )}
          {showLoginDialog && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
              <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl">
                <h3 className="text-lg font-bold text-gray-900 mb-2">请先登录</h3>
                <p className="text-sm text-gray-600 mb-6">
                  当前为访客身份，登录后即可预约展厅参观并收到确认信息。
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => setShowLoginDialog(false)}
                    className="px-4 py-2 text-sm font-semibold text-gray-600"
                  >
                    以后再说
                  </button>
                  <button
                    onClick={() => {
                      setShowLoginDialog(false);
                      setIsBookingOpen(false);
                      navigate('/profile');
                    }}
                    className="px-5 py-2 text-sm font-bold text-white bg-ricoh-red rounded-lg hover:bg-red-700"
                  >
                    去登录
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Solutions;
