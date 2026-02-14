import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS, SOLUTIONS_DATA, MANAGED_PRINT_SOLUTIONS, BW_MFP_PRODUCTS } from '../constants';
import { Sliders, Check, Download, FileText, Image as ImageIcon, Video, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

interface ScenarioBundleBase {
  id: string;
  scenario: string;
  title: string;
  desc: string;
  highlight: string;
  productId: string;
  featureTags?: string[];
}

interface ScenarioBundle extends Omit<ScenarioBundleBase, 'productId'> {
  product: Product;
}

const SCENARIO_BUNDLE_CONFIGS: ScenarioBundleBase[] = [
  {
    id: 'hybrid-office',
    scenario: '混合式办公空间',
    title: '混合式办公空间入门组合套餐',
    desc: '适合正在推进混合办公、希望先从一个部门或楼层试点的企业。',
    highlight: '包含智能复合机租赁与基础服务，支持灵活按月投入。',
    productId: 'FES01_9',
    featureTags: ['智能运维', '信息隐私', '低能耗']
  },
  {
    id: 'high-volume-print',
    scenario: '高印量办公与成本管控',
    title: '高印量彩色输出组合套餐',
    desc: '面向频繁打印报价、合同与宣传物料的销售与市场团队。',
    highlight: '兼顾输出速度与单页成本，可作为主力彩色设备。',
    productId: 'FES01_2',
    featureTags: ['高速打印', '高稳定性', '高性价比/低TCO', '异形打印']
  },
  {
    id: 'starter-team',
    scenario: '初创/小团队起步',
    title: '入门级租赁组合套餐',
    desc: '适合预算有限、但希望拥有稳定打印输出的小团队或分支机构。',
    highlight: '以较低月租获得设备与基础维护服务，便于试运行。',
    productId: 'FES01_13',
    featureTags: ['高性价比/低TCO', '高稳定性', '低能耗']
  }
];

const SCENARIO_BUNDLES: ScenarioBundle[] = SCENARIO_BUNDLE_CONFIGS.map((cfg) => {
  const product = PRODUCTS.find(p => p.id === cfg.productId) || PRODUCTS[0];
  return {
    id: cfg.id,
    scenario: cfg.scenario,
    title: cfg.title,
    desc: cfg.desc,
    highlight: cfg.highlight,
    product,
    featureTags: cfg.featureTags || []
  };
});

interface CustomerWikiProps {
  initialView?: 'selection' | 'products' | 'guides';
}

const OP_WIZARD_STEPS = [
  {
    key: 'industry',
    title: '您所在的行业',
    description: '请选择您所在的行业（单选）',
    columns: 3,
    options: [
      '金融行业',
      '制造行业',
      '教育行业',
      '物流行业',
      '政府机关',
      '广告设计',
      '文印印刷',
      '贸易销售',
      'IT及互联网',
      '酒店旅游',
      '其他行业',
      '超市行业',
      '建筑行业'
    ]
  },
  {
    key: 'volume',
    title: '企业规模与印量',
    description: '请选择企业规模与月打印量（单选）',
    columns: 3,
    options: [
      { label: '小型企业 · < 1,000 页', value: '< 1,000 页' },
      { label: '中型企业 · 1,000 - 5,000 页', value: '1,000 - 5,000 页' },
      { label: '大型企业 · > 5,000 页', value: '> 5,000 页' }
    ]
  },
  {
    key: 'media',
    title: '您要打印的介质',
    description: '请选择主要打印的介质类型（单选）',
    columns: 3,
    options: ['普通办公文档', '宣传彩页/照片', '厚纸/标签', '信封/异形介质', '混合类型']
  },
  {
    key: 'function',
    title: '您需要的功能',
    description: '请选择设备的主要功能（单选）',
    columns: 3,
    options: [
      { label: '仅打印', value: '仅打印' },
      { label: '多功能 (打印/扫描/复印)', value: '多功能 (打印/扫描/复印)' },
      { label: '专业生产型', value: '专业生产型' }
    ]
  }
];

const OS_WIZARD_STEPS = [
  {
    key: 'workflow',
    title: '您的数字化诉求',
    description: '请选择当前优先解决的数字化工作流需求（单选）',
    columns: 3,
    options: ['文档管理', '安全打印', '移动办公']
  },
  {
    key: 'industry',
    title: '所属行业',
    description: '请选择所属行业（单选）',
    columns: 3,
    options: ['制造业', '医疗卫生', '专业服务']
  }
];

const buildWizardBundles = (mode: 'OP' | 'OS', selection: any): Product[] => {
  const printer = PRODUCTS.find((p) => p.category === 'PRINTER');
  const consumable = PRODUCTS.find((p) => p.category === 'CONSUMABLE');
  const rentals = PRODUCTS.filter((p) => p.category === 'RENTAL');
  const software = PRODUCTS.find((p) => p.category === 'SOFTWARE');

  const bundles: Product[] = [];

  if (mode === 'OP') {
    if (printer) bundles.push(printer);
    if (selection.volume === '> 5,000 页' && consumable) bundles.push(consumable);
    if ((!selection.volume || selection.volume === '< 1,000 页') && rentals[0]) bundles.push(rentals[0]);
  } else {
    if (software) bundles.push(software);
    if (rentals[0]) bundles.push(rentals[0]);
  }

  return bundles;
};

const buildProductSpecBlocks = (product: Product): { title: string; items: string[] }[] => {
  const blocks: { title: string; items: string[] }[] = [];

  if (product.category === 'PRINTER') {
    const isC3000 = product.name.includes('C3000');
    const isC2000 = product.name.includes('C2000');
    blocks.push({
      title: '核心规格',
      items: [
        isC3000 ? '· 30 页/分钟彩色/黑白输出' : isC2000 ? '· 20 页/分钟彩色/黑白输出' : '· 支持 A3 幅面彩色/黑白输出',
        '· 标配打印/复印/扫描功能，可选传真模块',
        '· 1200×1200 dpi 输出质量，支持多种介质类型'
      ]
    });
    blocks.push({
      title: '推荐使用场景',
      items: [
        '· 适合作为部门级主力设备，覆盖日常办公输出',
        '· 支持安全打印与用户认证，满足合规要求',
        '· 搭配云打印/扫描工作流实现数字化办公'
      ]
    });
  } else if (product.category === 'SOFTWARE') {
    blocks.push({
      title: '功能亮点',
      items: [
        '· 集中管理多台设备的打印权限与配额',
        '· 提供打印审计报表，支持按部门/项目统计',
        '· 支持与企业现有 AD/LDAP 目录集成'
      ]
    });
    blocks.push({
      title: '适用对象',
      items: [
        '· 拥有多分支机构或多楼层办公室的企业',
        '· 需要统一安全策略与输出合规审计的组织',
        '· 准备逐步推进云打印与无服务器打印的客户'
      ]
    });
  } else if (product.category === 'CONSUMABLE' || product.category === 'TONER') {
    blocks.push({
      title: '耗材参数',
      items: [
        '· 针对 IM C 系列机型优化的原装耗材',
        '· 设计印量适合中到高频打印场景',
        '· 采用低熔点碳粉以降低能耗'
      ]
    });
    blocks.push({
      title: '使用建议',
      items: [
        '· 建议提前在 20% 余量时备货，避免业务中断',
        '· 与设备保养计划结合，统一规划年度耗材预算',
        '· 建议不要混用第三方耗材，以保障输出质量'
      ]
    });
  } else if (product.category === 'RENTAL') {
    blocks.push({
      title: '租赁方案要点',
      items: [
        '· 月租包含设备使用权与基础上门维护服务',
        '· 可按合同约定包含一定张数的黑白/彩色印量',
        '· 支持按月或按季度结算，便于费用分摊'
      ]
    });
    blocks.push({
      title: '适合客户',
      items: [
        '· 预算有限但希望快速上手数字化办公的团队',
        '· 正在评估新机型与工作流方案的试点部门',
        '· 希望以 OPEX 方式平滑 IT 投入的企业'
      ]
    });
  } else {
    blocks.push({
      title: '产品概要',
      items: [
        '· 适配多种理光主力机型，便于统一采购',
        '· 具体规格可参考产品说明书与配置单',
        '· 正式环境中可对接 PIM 展示完整参数'
      ]
    });
  }

  if (product.specs) {
    const specLines = Object.entries(product.specs).map(([k, v]) => `· ${k}: ${v}`);
    blocks.unshift({ title: '示例规格字段', items: specLines });
  }

  return blocks;
};

const CustomerWiki: React.FC<CustomerWikiProps> = ({ initialView }) => {
  const view = initialView ?? 'selection';

  const [mode, setMode] = useState<'OP' | 'OS'>('OP');
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<any>({});
  const [showResult, setShowResult] = useState(false);
  const [showBrochures, setShowBrochures] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    office: true,
    production: false,
    visual: false,
    document: false
  });
  const [selectedFeatureTags, setSelectedFeatureTags] = useState<string[]>([]);

  const navigate = useNavigate();

  const osResultImage =
    SOLUTIONS_DATA.find((s) => s.category === '通用')?.image || SOLUTIONS_DATA[0]?.image || '';

  const brochureTemplates = [
    { id: 'T1', name: 'IM C2000 产品彩页', type: 'PDF', size: '2.4MB', icon: <FileText size={18} /> },
    { id: 'T2', name: '数字化转型白皮书', type: 'PDF', size: '5.1MB', icon: <FileText size={18} /> },
    { id: 'T3', name: '行业应用案例集', type: 'PPT', size: '12.8MB', icon: <ImageIcon size={18} /> },
    { id: 'T4', name: '设备操作演示视频', type: 'MP4', size: '45.2MB', icon: <Video size={18} /> }
  ];

  const resetSelection = () => {
    setSelection({});
    setStep(0);
    setShowResult(false);
    setShowBrochures(false);
    setSelectedFeatureTags([]);
  };

  const handleSelect = (field: string, value: string) => {
    setSelection((prev: any) => ({ ...prev, [field]: value }));
  };

  const stepsConfig = mode === 'OP' ? OP_WIZARD_STEPS : OS_WIZARD_STEPS;
  const maxStepIndex = stepsConfig.length - 1;

  const handleConfirmStep = () => {
    if (step < maxStepIndex) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const wizardBundles = React.useMemo(
    () => (showResult ? buildWizardBundles(mode, selection) : []),
    [mode, selection, showResult]
  );

  const printerProducts = PRODUCTS.filter((p) => p.category === 'PRINTER' && !p.name.includes('复合机'));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {(view === 'selection' || !initialView) && (
        <section id="selection-guide" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mt-3 text-3xl font-bold text-gray-900">专属于您的选型向导</h1>
            <p className="text-gray-500 mt-3 text-sm leading-relaxed">
              结合您的业务场景与日常使用习惯，分步选择关键参数，系统将为您匹配更贴近真实需求的设备与服务组合。
            </p>
            <div className="mt-6 inline-flex bg-gray-50 rounded-lg overflow-hidden p-1 mx-auto">
              <button
                onClick={() => {
                  setMode('OP');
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
                  resetSelection();
                }}
                className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${
                  mode === 'OS' ? 'bg-white text-ricoh-red shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                OS 数字化服务
              </button>
            </div>
          </div>

          <div
            id="wizard-selection"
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
              {!showResult && (
                <div className="px-10 pt-6 pb-4 bg-white border-b border-gray-100">
                  <div className="flex items-center justify-between gap-4">
                    {stepsConfig.map((s, index) => (
                      <div key={s.key} className="flex-1 flex items-center">
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                            index === step ? 'bg-ricoh-red text-white' : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {index + 1}
                        </div>
                        <span
                          className={`ml-2 text-xs font-semibold ${
                            index === step ? 'text-ricoh-red' : 'text-gray-500'
                          }`}
                        >
                          {s.title}
                        </span>
                        {index < stepsConfig.length - 1 && <div className="flex-1 h-px mx-2 bg-gray-200" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-8">
                {!showResult ? (
                  <div className="max-w-3xl mx-auto">
                    {stepsConfig[step] && (
                      <>
                        <h3 className="text-xl font-bold mb-2 text-left">{stepsConfig[step].title}</h3>
                        <p className="text-gray-500 text-sm mb-6">{stepsConfig[step].description}</p>
                        <div
                          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${
                            stepsConfig[step].columns || 3
                          } gap-4`}
                        >
                          {stepsConfig[step].options.map((opt: any) => {
                            const optionValue = typeof opt === 'string' ? opt : opt.value;
                            const optionLabel = typeof opt === 'string' ? opt : opt.label;
                            const active = selection[stepsConfig[step].key] === optionValue;
                            return (
                              <button
                                key={optionLabel}
                                type="button"
                                onClick={() => handleSelect(stepsConfig[step].key, optionValue)}
                                className={`flex items-center justify-between px-5 py-3 rounded-md border text-sm font-medium ${
                                  active
                                    ? 'border-ricoh-red bg-red-50 text-ricoh-red'
                                    : 'border-gray-200 text-gray-700 hover:border-ricoh-red hover:bg-red-50'
                                } transition-all`}
                              >
                                <span>{optionLabel}</span>
                                <span
                                  className={`w-4 h-4 rounded-sm border ${
                                    active ? 'bg-ricoh-red border-ricoh-red' : 'border-gray-300'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                      <span className="text-green-600 font-bold text-sm uppercase tracking-wide">最佳匹配方案</span>
                      <h3 className="text-2xl font-bold text-gray-900 mt-2">
                        {mode === 'OP' ? 'Ricoh IM C2000 智能复合机' : 'Ricoh Streamline NX 数字化工作流'}
                      </h3>
                      {mode === 'OP' ? (
                        <>
                          <p className="text-gray-600 mt-4">
                            基于您选择的行业、企业规模与打印需求，为您推荐的示例组合。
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
                        <button
                          onClick={() => navigate('/contact/product')}
                          className="bg-ricoh-red text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md"
                        >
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
                    </div>
                    <div className="flex-1 flex justify-center">
                      <img
                        src={mode === 'OP' ? PRODUCTS[0].image : osResultImage}
                        alt="Recommended"
                        className="rounded-lg shadow-xl border border-gray-100 max-w-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {!showResult && (
                <div className="px-8 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={resetSelection}
                    className="px-8 py-2 rounded-full bg-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-300 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmStep}
                    className="px-8 py-2 rounded-full bg-ricoh-red text-white text-sm font-semibold hover:bg-red-700 transition-colors"
                  >
                    确认
                  </button>
                </div>
              )}

              {showBrochures && showResult && (
                <div className="bg-gray-50 p-8 border-t border-gray-200">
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

          {!showResult && (
            <div className="space-y-4 mt-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-gray-900">还没开始选？先看看这些典型业务场景套餐</h2>
                <Link
                  to="/eshop#products-grid"
                  className="hidden md:inline-flex items-center text-[12px] font-bold text-ricoh-red hover:underline"
                >
                  在商城查看更多套餐
                </Link>
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {['高速打印', '低能耗', '高性价比/低TCO', '高稳定性', '信息隐私', '智能运维', '异形打印'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setSelectedFeatureTags((prev) =>
                          prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
                        );
                      }}
                      className={`px-3 py-1 rounded-full border font-semibold transition-all ${
                        selectedFeatureTags.includes(tag)
                          ? 'bg-ricoh-red text-white border-ricoh-red'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-ricoh-red hover:text-ricoh-red'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                  {selectedFeatureTags.length > 0 && (
                    <button
                      onClick={() => setSelectedFeatureTags([])}
                      className="px-3 py-1 rounded-full border bg-gray-50 text-gray-600 border-gray-200 font-semibold"
                    >
                      清除筛选
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-6">
                {SCENARIO_BUNDLES.filter((bundle) =>
                  selectedFeatureTags.length === 0
                    ? true
                    : bundle.featureTags?.some((tag) => selectedFeatureTags.includes(tag))
                ).map((bundle) => (
                  <div
                    key={bundle.id}
                    className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-stretch"
                  >
                    <div className="md:w-2/5 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[11px] font-semibold text-red-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <span>{bundle.scenario}</span>
                      </div>
                      <h2 className="text-lg md:text-xl font-bold text-gray-900">{bundle.title}</h2>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{bundle.desc}</p>
                      <p className="text-[11px] font-semibold text-ricoh-red">{bundle.highlight}</p>
                    </div>
                    <div className="md:w-3/5 flex flex-col justify-between gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="border border-gray-100 rounded-2xl p-4 bg-gray-50">
                          <div className="text-[10px] text-gray-500 mb-1">
                            {bundle.product.category === 'PRINTER'
                              ? '主力设备'
                              : bundle.product.category === 'RENTAL'
                              ? '租赁套餐'
                              : bundle.product.category === 'SOFTWARE'
                              ? '软件/云服务'
                              : '耗材/其他'}
                          </div>
                          <div className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">
                            {bundle.product.name}
                          </div>
                          <div className="text-xs text-gray-600 mb-3 line-clamp-3">{bundle.product.description}</div>
                          <div className="flex items-baseline justify-between">
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase">参考价格</div>
                              <div className="text-lg font-bold text-gray-900">
                                ¥{bundle.product.price.toLocaleString()}
                              </div>
                            </div>
                            {bundle.product.tags && bundle.product.tags.length > 0 && (
                              <div className="px-2 py-1 rounded-full bg-white text-[10px] font-semibold text-gray-700">
                                {bundle.product.tags[0]}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => {
                            (window as any).__addToCart?.(bundle.product);
                          }}
                          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-ricoh-red transition-colors"
                        >
                          一键加入购物车
                        </button>
                        <Link
                          to="/eshop#products-grid"
                          className="text-xs font-bold text-ricoh-red hover:underline md:hidden"
                        >
                          在商城查看更多套餐
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {(view === 'products' || !initialView) && (
        <section id="product-list" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6">
            <aside className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 md:p-5 text-xs md:text-sm text-gray-700 space-y-4">
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategories((prev) => ({ ...prev, office: !prev.office }))
                  }
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-4 h-4 text-gray-700">
                      <FileText size={14} />
                    </span>
                    <span className="font-bold text-gray-900">办公型智慧文印产品</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedCategories.office ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedCategories.office && (
                  <div className="mt-2 ml-6 space-y-2 text-[11px] md:text-xs">
                    <div className="font-semibold text-gray-900">数码复合机/多功能一体机</div>
                    <div className="ml-3 space-y-1">
                      <div className="text-gray-800">彩色数码复合机/多功能一体机</div>
                      <div className="text-ricoh-red font-semibold">
                        黑白数码复合机/多功能一体机
                      </div>
                    </div>
                    <div className="pt-2 space-y-1">
                      <div className="text-gray-800">打印机</div>
                      <div className="text-gray-800">数码印刷机</div>
                      <div className="text-gray-800">复新机</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategories((prev) => ({ ...prev, production: !prev.production }))
                  }
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-4 h-4 text-gray-700">
                      <Download size={14} />
                    </span>
                    <span className="font-bold text-gray-900">生产型数字印刷产品</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedCategories.production ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedCategories.production && (
                  <div className="mt-2 ml-6 space-y-1 text-[11px] md:text-xs">
                    <div className="space-y-1">
                      <div className="text-gray-800">单张纸生产型数字印刷系统</div>
                      <div className="text-gray-400">彩色生产型数字印刷系统</div>
                      <div className="text-gray-400">黑白生产型数字印刷系统</div>
                      <div className="text-gray-800">高速喷墨印刷系统</div>
                      <div className="text-gray-800">工程机</div>
                      <div className="text-gray-800">数码直喷印花机</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategories((prev) => ({ ...prev, visual: !prev.visual }))
                  }
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-4 h-4 text-gray-700">
                      <ImageIcon size={14} />
                    </span>
                    <span className="font-bold text-gray-900">视觉沟通产品</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedCategories.visual ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedCategories.visual && (
                  <div className="mt-2 ml-6 space-y-3 text-[11px] md:text-xs">
                    <div className="space-y-1">
                      <div className="font-semibold text-gray-900">投影机</div>
                      <div className="ml-3 space-y-1">
                        <div className="text-gray-800">商务家用系列</div>
                        <div className="text-gray-800">短焦超短焦系列</div>
                        <div className="text-gray-800">高端商务系列</div>
                        <div className="text-gray-800">高端工程系列</div>
                        <div className="text-gray-800">掌上投影系列</div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-gray-800">交互电子液晶显示器</div>
                      <div className="text-gray-800">视频会议系统</div>
                      <div className="text-gray-800">商显产品</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategories((prev) => ({ ...prev, document: !prev.document }))
                  }
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-4 h-4 text-gray-700">
                      <FileText size={14} />
                    </span>
                    <span className="font-bold text-gray-900">文档解决方案</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedCategories.document ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedCategories.document && (
                  <div className="mt-2 ml-6 space-y-1 text-[11px] md:text-xs">
                    <div className="text-gray-800">企业打印管理解决方案</div>
                    <div className="text-gray-800">扫描与归档解决方案</div>
                    <div className="text-gray-800">合同与合规管理解决方案</div>
                  </div>
                )}
              </div>
            </aside>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {BW_MFP_PRODUCTS.map((product, index) => (
                <div
                  key={product.id}
                  className={`bg-white rounded-3xl border shadow-sm overflow-hidden flex flex-col ${
                    index === 0 ? 'border-ricoh-red' : 'border-gray-100'
                  }`}
                >
                  <div className="border-b border-gray-100 p-4 md:p-5">
                    <div className="aspect-[4/3] rounded-2xl bg-gray-50 flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <span className="text-[11px] text-gray-400 font-semibold">
                          打印机产品图片占位（示意）
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col px-4 md:px-5 pt-3 pb-4 md:pb-5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <div className="text-sm md:text-base font-bold text-gray-900">{product.name}</div>
                        <div className="text-[11px] md:text-xs text-gray-500 mt-0.5">{product.subtitle}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(`/customer-wiki/products/${product.id}`)}
                        className="inline-flex items-center justify-center"
                      >
                        <ChevronRight className="w-4 h-4 text-gray-400 mt-1" />
                      </button>
                    </div>
                    {product.isNew && (
                      <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-ricoh-red text-white text-[10px] font-semibold mt-2 mb-1">
                        NEW
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-[11px] text-gray-600 mt-2 mb-3">
                      {product.functions.map((fn) => (
                        <span key={fn} className="px-2 py-0.5 rounded-full bg-gray-50">
                          {fn}
                        </span>
                      ))}
                    </div>
                    <ul className="text-[11px] md:text-xs text-gray-700 space-y-1.5 mb-4">
                      {product.bullets.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(view === 'guides' || !initialView) && (
        <section id="user-guides" className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">用户指南 · 使用 TIPS 列表</h2>
            <p className="text-sm text-gray-500 mb-6">
              按列表整理日常高频的理光设备使用小贴士，方便终端用户快速查阅与自助排查。
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                id: 'power-and-warmup',
                title: '开关机与预热',
                scene: '首次上电 / 每日开机',
                tips: [
                  '· 建议使用原装电源线，避免与大功率设备共用插排。',
                  '· 早高峰前 10–15 分钟提前开机，让设备完成自检与预热。',
                  '· 长时间不使用时可开启“节能模式”，而不是频繁断电。'
                ]
              },
              {
                id: 'copy-print',
                title: '复印 / 打印效果优化',
                scene: '日常办公输出',
                tips: [
                  '· 复印身份证、票据时优先使用“特殊原稿”或“身份证复印”模式，避免偏暗。',
                  '· 连续多页文档建议开启双面打印与分页装订，减少手工整理时间。',
                  '· 出现背景发灰时，可适当降低浓度或执行一次“显影器/转印带”维护。'
                ]
              },
              {
                id: 'scan-workflow',
                title: '扫描到邮箱 / 文件夹',
                scene: '电子化归档',
                tips: [
                  '· 建议预先在地址簿中登记常用收件人和共享文件夹，提高日常操作效率。',
                  '· 扫描合同类文档时可选择 PDF/A 或不可编辑 PDF，避免内容被意外修改。',
                  '· 大批量扫描时，可按项目或部门建独立文件夹，便于后续检索与权限管理。'
                ]
              },
              {
                id: 'paper-and-media',
                title: '纸张与介质选择',
                scene: '更换纸张 / 打印厚纸',
                tips: [
                  '· 根据托盘标识放入对应尺寸与克重的纸张，避免卡纸和走皱。',
                  '· 使用厚纸、标签纸或信封时，务必在驱动与面板上同步选择正确介质类型。',
                  '· 不建议使用受潮或卷曲严重的纸张，必要时先在干燥环境中平整放置。'
                ]
              },
              {
                id: 'jam-and-clean',
                title: '卡纸处理与日常清洁',
                scene: '出现卡纸 / 图像缺陷',
                tips: [
                  '· 处理卡纸前先确认设备已完全停机，并按照屏幕引导逐步打开相应部位。',
                  '· 取纸时双手握住纸边平行抽出，避免用力过猛撕裂纸张残留在机内。',
                  '· 定期用干燥软布清洁稿台玻璃与输稿器滚轮，可明显减少黑线与污点。'
                ]
              },
              {
                id: 'consumables',
                title: '耗材与备件使用',
                scene: '更换碳粉 / 鼓组件',
                tips: [
                  '· 建议在碳粉余量低于 20% 时备货，而不是等设备停止打印后再采购。',
                  '· 更换耗材时避免剧烈晃动，以免碳粉泄漏污染设备内部。',
                  '· 优先使用理光原装耗材与认证配件，保障输出质量并避免保修争议。'
                ]
              }
            ].map((tip) => (
              <div
                key={tip.id}
                className="bg-white rounded-2xl border border-gray-100 p-6 md:p-7 shadow-sm hover:border-red-100 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <div className="text-sm md:text-base font-bold text-gray-900">{tip.title}</div>
                    <div className="text-[11px] md:text-xs text-gray-500 mt-1">{tip.scene}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-gray-50 text-[10px] font-semibold text-gray-500">
                    使用 TIPS
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs md:text-sm text-gray-700 leading-relaxed">
                  {tip.tips.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CustomerWiki;
