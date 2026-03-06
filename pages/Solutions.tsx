import React, { useEffect, useState } from 'react';
import { SOLUTIONS_DATA, PRODUCTS, MANAGED_PRINT_SOLUTIONS } from '../constants';
import { Check, ChevronRight, Sliders, Download, FileText, Image as ImageIcon, Video, Star, MapPin, X, MessageSquare, Phone, Calendar, ArrowRight, Filter } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserRole, Product } from '../types';

import InquiryForm from '../components/InquiryForm';

interface SolutionCase {
  id: string;
  title: string;
  industry: string;
  date: string;
  summary: string;
  tags: string[];
  isOs: boolean;
}

const CASES_DATA: SolutionCase[] = [
  {
    id: 'CASE_MFG_01',
    title: '华东制造集团智慧工厂文印集中管控',
    industry: '制造业',
    date: '2025-12-18',
    summary: '理光为华东某制造集团搭建统一文印与监控平台，实现多工厂文档流转可视化，生产报表自动下发，月度输出成本下降约 25%。',
    tags: ['集中管控', '成本优化'],
    isOs: true
  },
  {
    id: 'CASE_FIN_01',
    title: '大型银行合规影像归档与电子凭证中心',
    industry: '金融业',
    date: '2025-11-02',
    summary: '理光与某大型银行合作构建集中影像与电子凭证平台，围绕开户与对公等业务结合安全打印和留痕审计，满足严格的监管合规要求。',
    tags: ['合规', '影像管理'],
    isOs: true
  },
  {
    id: 'CASE_EDU_01',
    title: '华南高校自助云打印与考试资料管控',
    industry: '教育行业',
    date: '2025-09-10',
    summary: '理光为华南某高校部署自助云打印终端与身份认证模块，既支持学生自助打印，又通过加密队列输出考试资料，大幅减少人工值守压力。',
    tags: ['自助打印', '安全输出'],
    isOs: false
  },
  {
    id: 'CASE_GENERAL_01',
    title: '专业服务机构混合办公打印与合同流转优化',
    industry: '通用行业',
    date: '2025-07-28',
    summary: '理光协同全国多分支的专业服务机构搭建混合办公文档平台，使合同从起草到归档全程电子化，显著减少纸质往返与等待时间。',
    tags: ['混合办公', '合同流转'],
    isOs: true
  }
];

const buildWizardBundles = (mode: 'OP' | 'OS', selection: any): Product[] => {
  const printer = PRODUCTS.find(p => p.category === 'PRINTER');
  const consumable = PRODUCTS.find(p => p.category === 'CONSUMABLE');
  const rentals = PRODUCTS.filter(p => p.category === 'RENTAL');
  const software = PRODUCTS.find(p => p.category === 'SOFTWARE');
  const bundles: Product[] = [];
  if (mode === 'OP') {
    if (selection.color === '彩色 + 黑白' && printer) {
      bundles.push(printer);
    }
    if (selection.volume === '> 5,000 页' && consumable) {
      bundles.push(consumable);
    }
    if (selection.volume !== '> 5,000 页' && rentals[0]) {
      bundles.push(rentals[0]);
    }
  } else {
    if (software) {
      bundles.push(software);
    }
    if (rentals[0]) {
      bundles.push(rentals[0]);
    }
  }
  return bundles;
};

interface SolutionsProps {
  userRole?: UserRole;
  view?: 'wizard' | 'industry' | 'cases' | 'os';
}

const digitalServicesHero = new URL('../image.png', import.meta.url).href;

const Solutions: React.FC<SolutionsProps> = ({ userRole, view = 'wizard' }) => {
  const IMG_FALLBACK = 'data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f3f4f6%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22system-ui,sans-serif%22 font-weight=%22bold%22 font-size=%2224%22 fill=%22%239ca3af%22%3ERICOH%3C/text%3E%3C/svg%3E';
  const location = useLocation();
  const navigate = useNavigate();
  const solutionCategories = React.useMemo(() => {
    return Array.from(new Set(SOLUTIONS_DATA.map(s => s.category))).filter(Boolean);
  }, []);
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<any>({});
  const [showResult, setShowResult] = useState(false);
  const [mode, setMode] = useState<'OP' | 'OS'>(view === 'os' ? 'OS' : 'OP');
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
  const isWizardView = view === 'wizard';
  const isIndustryView = view === 'industry';
  const isCasesView = view === 'cases';
  const isOsView = view === 'os';
  const [activeIndustryTag, setActiveIndustryTag] = useState<string>('全部行业');
  const wizardBundles = React.useMemo(
    () => (showResult ? buildWizardBundles(mode, selection) : []),
    [mode, selection, showResult]
  );

  const handleSolutionCategoryChange = (next: string) => {
    setActiveSolutionCategory(next);
    if (next === 'ALL') localStorage.removeItem(solutionsIndustryPreferenceKey);
    else localStorage.setItem(solutionsIndustryPreferenceKey, next);
  };

  useEffect(() => {
    if (!isWizardView && !isOsView) {
      return;
    }
    const params = new URLSearchParams(location.search);
    const m = params.get('mode');
    if (m === 'OS') setMode('OS');
    else setMode('OP');
  }, [location.search, isWizardView, isOsView]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('booking') === 'showroom') {
      setIsBookingOpen(true);
    }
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

  const [caseIndustry, setCaseIndustry] = useState('全部');
  const [caseTag, setCaseTag] = useState('全部');

  const filteredCases = CASES_DATA.filter(c => {
    const matchIndustry = caseIndustry === '全部' || c.industry === caseIndustry;
    const matchTag = caseTag === '全部' || c.tags.includes(caseTag);
    return matchIndustry && matchTag;
  });

  const allCaseTags = Array.from(new Set(CASES_DATA.flatMap(c => c.tags)));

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
      <div className="text-center max-w-2xl mx-auto">
        {isWizardView && (
          <>
            <h1 className="text-3xl font-bold text-gray-900">寻找您的理想解决方案</h1>
            <p className="text-gray-500 mt-3">
              无论您需要办公打印硬件还是数字化服务，我们的智能向导都能帮您找到最适合业务需求的产品。
            </p>
            <div className="mt-6 inline-flex bg-gray-100 rounded-lg overflow-hidden p-1">
              <button
                onClick={() => {
                  setMode('OP');
                  navigate('/solutions');
                  resetSelection();
                }}
                className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${
                  mode === 'OP' ? 'bg-white text-ricoh-red shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                OP 办公打印
              </button>
              <button
                onClick={() => {
                  setMode('OS');
                  navigate('/solutions?mode=OS');
                  resetSelection();
                }}
                className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${
                  mode === 'OS' ? 'bg-white text-ricoh-red shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                OS 数字化服务
              </button>
            </div>
          </>
        )}
        {isIndustryView && (
          <h1 className="text-3xl font-bold text-gray-900">行业解决方案</h1>
        )}
        {isCasesView && (
          <h1 className="text-3xl font-bold text-gray-900">成功案例库</h1>
        )}
        {isOsView && (
          <h1 className="text-3xl font-bold text-gray-900">OS 数字化服务中心</h1>
        )}
      </div>

      {isWizardView && (
        <div
          id="industry-entry"
          style={{ scrollMarginTop: '72px' }}
        >
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders size={20} className="text-ricoh-red" />
                <h2 className="font-semibold text-gray-800">
                  {mode === 'OP' ? 'OP 办公打印选型向导' : 'OS 数字化服务选型向导'}
                </h2>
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
                          <button
                            key={opt}
                            onClick={() => handleSelect('volume', opt)}
                            className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700"
                          >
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
                          <button
                            key={opt}
                            onClick={() => handleSelect('color', opt)}
                            className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700"
                          >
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
                          <button
                            key={opt}
                            onClick={() => handleSelect('function', opt)}
                            className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700"
                          >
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
                          <button
                            key={opt}
                            onClick={() => handleSelect('workflow', opt)}
                            className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700"
                          >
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
                          <button
                            key={opt}
                            onClick={() => handleSelect('industry', opt)}
                            className="p-4 rounded-xl border-2 border-gray-100 hover:border-ricoh-red hover:bg-red-50 transition-all text-sm font-medium text-gray-700"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-8 flex justify-center gap-2">
                    {(mode === 'OP' ? [0, 1, 2] : [0, 1]).map((i) => (
                      <div
                        key={i}
                        className={`h-2 w-2 rounded-full ${i === step ? 'bg-ricoh-red' : 'bg-gray-200'}`}
                      />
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
                        <p className="text-gray-600 mt-4">
                          基于您对 <span className="font-semibold">{selection.volume}</span> 和{' '}
                          <span className="font-semibold">{selection.color}</span> 的办公打印需求推荐。
                        </p>
                        <ul className="mt-4 space-y-2">
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 20 页/分钟 高速输出
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 10.1英寸 智能操作面板
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 支持 RICOH Smart Device Connector
                          </li>
                        </ul>
                      </>
                    ) : (
                      <>
                        <h3 className="text-2xl font-bold text-gray-900 mt-2">Ricoh Streamline NX 数字化工作流</h3>
                        <p className="text-gray-600 mt-4">
                          针对您的 <span className="font-semibold">{selection.workflow}</span> 需求与{' '}
                          <span className="font-semibold">{selection.industry}</span> 行业特点定制的数字化服务。
                        </p>
                        <ul className="mt-4 space-y-2">
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 全流程文档自动化管理
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 统一的安全打印与成本管控策略
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-500" /> 深度集成行业应用接口
                          </li>
                        </ul>
                      </>
                    )}
                    <div className="mt-8 flex flex-wrap gap-4">
                      <button className="bg-ricoh-red text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md">
                        立即咨询
                      </button>
                      <button
                        onClick={() => setShowBrochures(!showBrochures)}
                        className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2"
                      >
                        <Download size={18} /> 下载彩页模板
                      </button>
                      <button
                        onClick={resetSelection}
                        className="text-gray-500 font-medium hover:text-gray-800 px-4 py-2"
                      >
                        重新选择
                      </button>
                    </div>
                    {wizardBundles.length > 0 && (
                      <div className="mt-8 border-t border-gray-100 pt-6">
                        <p className="text-sm font-bold text-gray-900 mb-3">
                          已为您匹配以下组合套餐，可直接加入购物车：
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {wizardBundles.map((p) => (
                            <div
                              key={p.name + p.category}
                              className="border border-gray-100 rounded-2xl p-4 bg-gray-50 flex flex-col justify-between"
                            >
                              <div>
                                <div className="text-[10px] text-gray-500 mb-1">
                                  {p.category === 'PRINTER'
                                    ? '主力设备'
                                    : p.category === 'RENTAL'
                                    ? '租赁套餐'
                                    : p.category === 'SOFTWARE'
                                    ? '软件/云服务'
                                    : '耗材/配套产品'}
                                </div>
                                <div className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">{p.name}</div>
                                <div className="text-xs text-gray-600 mb-3 line-clamp-3">{p.description}</div>
                                <div className="text-lg font-bold text-gray-900">
                                  ¥{p.price.toLocaleString()}
                                </div>
                              </div>
                              <button
                                onClick={() => {
                                  (window as any).__addToCart?.(p);
                                }}
                                className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-ricoh-red transition-colors"
                              >
                                加入购物车
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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
            {showBrochures && showResult && (
              <div className="bg-gray-50 p-8 border-t border-gray-200 animate-slide-up">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Download className="text-ricoh-red" size={20} /> 可下载资源列表
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {brochureTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg text-gray-500 group-hover:text-ricoh-red transition-colors">
                          {template.icon}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{template.name}</p>
                          <p className="text-[10px] text-gray-400 uppercase">
                            {template.type} · {template.size}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => alert('正在准备下载：' + template.name)}
                        className="p-2 text-gray-400 hover:text-ricoh-red transition-colors"
                      >
                        <Download size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isIndustryView && (
        <div
          id="industry-solutions"
          style={{ scrollMarginTop: '72px' }}
        >
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveIndustryTag('全部行业')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                activeIndustryTag === '全部行业'
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              全部行业
            </button>
            {['制造业', '金融', '教育', '通用行业'].map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveIndustryTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  activeIndustryTag === tag
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MANAGED_PRINT_SOLUTIONS.filter((s) => {
              const industryMatch =
                activeIndustryTag === '全部行业'
                  ? true
                  : (s.industries || []).includes(activeIndustryTag);
              return industryMatch;
            }).map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-ricoh-red transition-colors shadow-sm hover:shadow-md cursor-pointer"
                onClick={() => {
                  navigate(`/solutions/managed-print/${s.id}`);
                }}
              >
                {s.image && (
                  <div className="h-44 bg-gray-50 overflow-hidden flex items-center justify-center">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                <div className="px-5 pt-4 pb-4 flex flex-col h-full">
                  <div className="mb-2">
                    <div className="text-sm font-bold text-gray-900">{s.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.type}</div>
                  </div>
                  <p className="text-xs text-gray-600 mb-4">
                    {s.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <button
                      className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-ricoh-red text-white text-sm font-bold hover:bg-red-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/contact/product');
                      }}
                    >
                      联系我们获取售前咨询
                    </button>
                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isWizardView && (
        <div
          id="industry-solutions"
          style={{ scrollMarginTop: '72px' }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">行业解决方案与最佳实践</h2>
            <button
              onClick={() => navigate('/solutions/cases')}
              className="text-ricoh-red font-bold text-sm hover:underline"
            >
              查看所有案例
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSolutions.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="mb-2">
                  <div className="text-sm font-bold text-gray-900">{s.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.category} 行业</div>
                </div>
                <p className="text-xs text-gray-600 line-clamp-3">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {isCasesView && (
        <div
          id="solution-cases"
          style={{ scrollMarginTop: '72px' }}
          className="space-y-6"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start justify-between bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div className="space-y-4 flex-1 w-full">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <Filter size={18} className="text-ricoh-red" />
                <span>筛选案例</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCaseIndustry('全部')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                    caseIndustry === '全部'
                      ? 'bg-ricoh-red text-white border-ricoh-red'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  全部行业
                </button>
                {['制造业', '金融业', '教育行业', '通用行业'].map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setCaseIndustry(ind)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                      caseIndustry === ind
                        ? 'bg-ricoh-red text-white border-ricoh-red'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4 flex-1 w-full md:border-l md:border-gray-200 md:pl-6">
              <div className="text-sm font-bold text-gray-900">热门标签</div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCaseTag('全部')}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    caseTag === '全部'
                      ? 'bg-gray-800 text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  全部
                </button>
                {allCaseTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setCaseTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      caseTag === tag
                        ? 'bg-gray-800 text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              共找到 {filteredCases.length} 个成功案例
            </h2>
            <span className="text-xs font-bold text-gray-400">按时间倒序展示</span>
          </div>

          <div className="space-y-4">
            {filteredCases.length > 0 ? (
              filteredCases.map((c) => (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                  onClick={() => navigate(`/solutions/cases/${c.id}`)}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700">
                      {c.industry}
                    </span>
                    {c.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-50 text-ricoh-red"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto text-xs text-gray-400">{c.date}</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-ricoh-red transition-colors">
                      {c.title}
                    </h3>
                    <ChevronRight className="text-gray-300 group-hover:text-ricoh-red transition-colors" size={20} />
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{c.summary}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-500 font-medium">未找到匹配的案例</p>
                <button
                  onClick={() => {
                    setCaseIndustry('全部');
                    setCaseTag('全部');
                  }}
                  className="mt-4 text-sm text-ricoh-red font-bold hover:underline"
                >
                  清除筛选条件
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {isOsView && (
        <div
          id="os-center"
          style={{ scrollMarginTop: '72px' }}
          className="space-y-16"
        >
          <section className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">数字化服务</h2>
            <div className="w-full rounded-2xl overflow-hidden bg-gray-200">
              <div className="relative w-full h-52 md:h-72 lg:h-80">
                <img
                  src={digitalServicesHero}
                  alt="Ricoh digital services skyline"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          <section className="bg-gray-50 rounded-2xl px-6 md:px-10 py-10 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">我们的四大专业范畴</h3>
              </div>
              <div className="md:col-span-2 text-sm text-gray-700 leading-relaxed space-y-3">
                <p>
                  我们的任务相当简单——成为您数字转型之旅的可靠伙伴。
                  理光追求未来的发展，并迎接愈加复杂多变的市场变革。我们作为真正的国际科技公司，深耕透过创意、协作以及无缝科技连接建立的混合式办公空间，能改善工作与生活，理光联同客户的需求，提供涵盖客户业务身各领域的创新解决方案、产品及服务。
                </p>
                <p>
                  我们协助大家保持愉快工作，所有人都能照顾身处在正确的信息及科技。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  id: 'space',
                  title: '混合式办公空间',
                  desc: '我们的混合式办公空间方案帮助您打造数字化办公环境，让员工体验灵活高效的办公与沟通方式。',
                  image:
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
                  link: '/solutions/os/hybrid-workplace'
                },
                {
                  id: 'process',
                  title: '业务流程自动化',
                  desc: '我们通过业务流程自动化，帮助企业减少重复性工作，提高效率，释放员工时间投入更高价值的任务。',
                  image:
                    'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop'
                },
                {
                  id: 'cloud',
                  title: '云端和 IT 基础设施',
                  desc: '我们帮助您构建安全可靠的云端与 IT 基础设施，并提供一站式托管服务，帮助企业业务稳定运行。',
                  image:
                    'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'
                },
                {
                  id: 'security',
                  title: '网络安全',
                  desc: '我们提供对网络信的保护与防护方案，让数据流转无忧。',
                  image:
                    'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'
                }
              ].map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
                >
                  <div className="h-40 bg-gray-100 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600 flex-1">{item.desc}</p>
                    <button
                      className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-bold bg-ricoh-red text-white hover:bg-red-700 transition-colors"
                      onClick={() => {
                        if (item.link) {
                          navigate(item.link);
                        }
                      }}
                    >
                      点击了解更多
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <p className="text-sm text-gray-700 leading-relaxed">
              理光确保持客户带来积极和的转变，以促进员工参与、推动创新、改善安全及带动可持续发展。我们带领客户走过旅程的每一步，确保他们顺利过渡至真正的数字化办公空间。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-2">
                <div className="text-sm font-bold text-gray-900">咨询及设计</div>
                <p className="text-xs text-gray-600">
                  我们与客户通力合作，了解他们的业务目标及障碍。
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-2">
                <div className="text-sm font-bold text-gray-900">精心部署</div>
                <p className="text-xs text-gray-600">
                  我们建立及成功实施合适的解决方案，务求应用尽善尽美。
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-2">
                <div className="text-sm font-bold text-gray-900">管理服务</div>
                <p className="text-xs text-gray-600">
                  我们致力建立信任基础，确保稳健的合作关系及日后的成功发展。
                </p>
              </div>
            </div>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              我们的方法包括结合经常被忽视的可整合人工参与的半自动化方式，以提供简单实用的建议。这些方式对于任何技术价值投资都是不可或缺的。这使企业能够最大限度地提高对技术和人员的投资，同时建立混合式办公空间以满足当前和未来的劳动力需求。
            </p>
          </section>
        </div>
      )}

      <div className="hidden">
        <InquiryForm />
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
