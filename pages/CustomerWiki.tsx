import React, { useMemo, useState } from 'react';
import { Product } from '../types';
import { PRODUCTS, SOLUTIONS_DATA, MANAGED_PRINT_SOLUTIONS, BW_MFP_PRODUCTS, CatalogueProduct, PRODUCT_VIDEOS, RICOH_CERTIFICATIONS } from '../constants';
import {
  Sliders,
  Check,
  Download,
  FileText,
  Image as ImageIcon,
  Video,
  ChevronRight,
  X,
  Plus,
  RefreshCcw,
  Layers,
  PlayCircle,
  Award
} from 'lucide-react';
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

interface ScenarioRecommendation {
  id: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  industry: string;
  devices: {
    id: string;
    name: string;
    description: string;
  }[];
  services: {
    id: string;
    name: string;
    description: string;
    link?: string;
  }[];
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
    scenario: '初创/小团队起步阶段',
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

const SCENARIO_RECOMMENDATIONS: ScenarioRecommendation[] = [
  {
    id: 'bank-compliance-archive',
    badge: '高合规影像归档场景推荐',
    title: '大型银行合规影像归档与电子凭证中心',
    description:
      '面向总行及分行海量票据、合同与业务影像资料，打通采集、审核、归档与调阅流程，实现电子凭证集中管理与合规留痕。',
    tags: ['合规', '影像管理'],
    industry: '金融业',
    devices: [
      {
        id: 'bank-archive-devices',
        name: '理光合规影像归档设备组合',
        description:
          '在柜面和后台部署多台具备高速双面扫描能力的智能复合机，支持身份证、票据等多种原件高效采集。'
      }
    ],
    services: [
      {
        id: 'streamline-nx-management-bank',
        name: 'RICOH Streamline NX 设备管理方案',
        description:
          '集中管理网点设备的打印与扫描策略，提供细粒度审计报表，满足金融行业合规检查要求。',
        link: '/solutions/industry#managed-print-solutions'
      },
      {
        id: 'streamline-nx-secure-print',
        name: 'RICOH Streamline NX 安全打印方案',
        description:
          '通过用户认证与安全打印队列，降低敏感凭证误取、漏取风险，强化凭证输出环节安全。'
      }
    ]
  },
  {
    id: 'manufacturing-central-print',
    badge: '制造业业务场景推荐',
    title: '华东制造集团智慧工厂文印集中管控',
    description:
      '针对多工厂、多产线的现场文印需求，将分散设备纳入统一平台，实现集中计费、策略管控与成本优化。',
    tags: ['集中管控', '成本优化'],
    industry: '制造业',
    devices: [
      {
        id: 'im-c3000-office-bundle',
        name: '理光 IM C3000 智慧办公出图组合',
        description:
          '部署于厂区办公室与管理中心的彩色多功能设备，适合日常报告、流程文件与图纸输出。'
      },
      {
        id: 'im-c3000-high-volume',
        name: '理光 IM C3000 高速彩色多功能机',
        description:
          '面向高印量生产文档和工艺说明，兼顾输出速度、耐久性与彩色表现。'
      },
      {
        id: 'im-c2000-branches',
        name: '理光 IM C2000/C2500 机型组合',
        description:
          '适合车间与分厂的基础文印点位，覆盖日常打印与复印需求，同时便于集中管理。'
      }
    ],
    services: [
      {
        id: 'streamline-nx-mps',
        name: 'RICOH Streamline NX 设备管理方案',
        description:
          '集中监控设备状态与使用量，帮助工厂优化设备布局、运维计划与耗材补给。',
        link: '/solutions/industry#managed-print-solutions'
      },
      {
        id: 'doctraker-is-v3-manufacturing',
        name: 'DocTraker IS V3 作业影像追溯安全方案',
        description:
          '对关键工艺文档输出进行影像留痕，支持审计追踪，减少图纸与工艺信息泄露风险。',
        link: '/solutions/industry#managed-print-solutions'
      }
    ]
  }
];

interface CustomerWikiProps {
  initialView?: 'selection' | 'products' | 'guides' | 'scenarios' | 'videos' | 'qualifications';
}

const OP_WIZARD_STEPS = [
  {
    key: 'budget',
    title: '您的采购预算是？',
    description: '请选择采购预算范围（单选）',
    columns: 3,
    options: [
      '4,000元以下',
      '4,000-10,000元',
      '10,001-40,000元',
      '40,001-80,000元',
      '80,000-200,000元',
      '200,000元以上'
    ]
  },
  {
    key: 'volume',
    title: '平均月印量是？',
    description: '请选择最大月印量范围（单选）',
    columns: 3,
    options: [
      '最大月印量2K张以下',
      '最大月印量2K-3K张',
      '最大月印量3K-5K张',
      '最大月印量5K-10K张',
      '最大月印量10K-20K张',
      '最大月印量20K张以上'
    ]
  },
  {
    key: 'baseFunction',
    title: '基本功能要哪些？',
    description: '可多选，选择常用输出与连接能力',
    columns: 3,
    multi: true,
    options: [
      '仅需黑白打印',
      '需要彩色打印',
      '需要可选或标配送稿器，可支持连续扫描',
      '希望支持手机等智能终端的打印扫描',
      '需要网络打印功能（标配或选购）',
      '需要支持无线网络',
      '有传真',
      '有装订需求',
      '需要支持大容量供纸',
      '需要支持文印管控软件',
      '空间有限，需要桌面放置',
      '支持文印管控软件（支持解决方案）'
    ]
  },
  {
    key: 'scanSpecial',
    title: '扫描 & 特殊打印需求',
    description: '可多选，选择扫描与特殊介质需求',
    columns: 3,
    multi: true,
    options: [
      '长纸打印',
      '300克（含）以上厚纸连续打印需求',
      '例如试卷或通知等，单页内容的多份印刷',
      '需要支持彩色扫描',
      '连续高速扫描（100页/分钟以上）',
      '收据、支票等小尺寸纸型扫描'
    ]
  },
  {
    key: 'extra',
    title: '您需要哪些附加功能？',
    description: '可多选，选择节能与安全等能力',
    columns: 3,
    multi: true,
    options: [
      '需要满足节能的能效产品',
      '满足碳中和采购要求的产品',
      '需要有身份验证、满足高度信息安全的产品',
      '需要有10.1英寸大操作面板的产品',
      '需要有智能化操作界面的产品'
    ]
  },
  {
    key: 'companyScale',
    title: '您的企业规模',
    description: '请选择企业规模（单选）',
    columns: 2,
    options: ['大型单体企业（总部/单处所）', '小型企业/成长型企业']
  },
  {
    key: 'industry',
    title: '您所处的行业',
    description: '请选择所属行业（单选）',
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
      '其他行业'
    ]
  }
];

const buildWizardBundles = (selection: any): Product[] => {
  const printer = PRODUCTS.find((p) => p.category === 'PRINTER');
  const consumable = PRODUCTS.find((p) => p.category === 'CONSUMABLE');
  const rentals = PRODUCTS.filter((p) => p.category === 'RENTAL');

  const bundles: Product[] = [];
  if (printer) bundles.push(printer);
  if (selection.volume === '> 5,000 页' && consumable) bundles.push(consumable);
  if ((!selection.volume || selection.volume === '< 1,000 页') && rentals[0]) bundles.push(rentals[0]);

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

  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<any>({});
  const [showResult, setShowResult] = useState(false);
  const [showAllRecommendations, setShowAllRecommendations] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    office: true,
    production: false,
    visual: false,
    document: false
  });
  const [selectedFeatureTags, setSelectedFeatureTags] = useState<string[]>([]);
  const [scenarioFilter, setScenarioFilter] = useState<string>('全部');
  const [compareList, setCompareList] = useState<CatalogueProduct[]>([]);
  const [showCompareBoard, setShowCompareBoard] = useState(false);
  const [videoCategory, setVideoCategory] = useState<string>('全部');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const navigate = useNavigate();


  const handleToggleCompare = (product: CatalogueProduct) => {
    const exists = compareList.find((p) => p.id === product.id);
    if (exists) {
      setCompareList(compareList.filter((p) => p.id !== product.id));
      return;
    }
    if (compareList.length === 0) {
      setCompareList([product]);
      return;
    }
    const base = compareList[0];
    if (base.category !== product.category) {
      alert('只能选择同一类别的产品进行对比');
      return;
    }
    if (compareList.length >= 3) {
      alert('最多同时对比 3 款产品');
      return;
    }
    setCompareList([...compareList, product]);
  };

  const resetSelection = () => {
    setSelection({});
    setStep(0);
    setShowResult(false);
    setSelectedFeatureTags([]);
  };

  const handleSelect = (field: string, value: string, isMulti?: boolean) => {
    if (isMulti) {
      setSelection((prev: any) => {
        const current = Array.isArray(prev[field]) ? prev[field] : [];
        const exists = current.includes(value);
        const next = exists ? current.filter((v: string) => v !== value) : [...current, value];
        return { ...prev, [field]: next };
      });
      return;
    }
    setSelection((prev: any) => ({ ...prev, [field]: value }));
  };

  const stepsConfig = OP_WIZARD_STEPS;
  const maxStepIndex = stepsConfig.length - 1;

  const handleConfirmStep = () => {
    if (step < maxStepIndex) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const wizardBundles = React.useMemo(
    () => (showResult ? buildWizardBundles(selection) : []),
    [selection, showResult]
  );

  const printerProducts = PRODUCTS.filter((p) => p.category === 'PRINTER');
  const recommendedProduct = printerProducts[0] ?? PRODUCTS[0];
  const allAlternativeProducts = printerProducts.slice(1);
  const visibleAlternativeProducts = showAllRecommendations
    ? allAlternativeProducts
    : allAlternativeProducts.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      {view === 'selection' && (
        <section id="selection-guide" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mt-3 text-3xl font-bold text-gray-900">专属于您的选型向导</h1>
            <p className="text-gray-500 mt-3 text-sm leading-relaxed">
              结合您的业务场景与日常使用习惯，分步选择关键参数，系统将为您匹配更贴近真实需求的设备与服务组合。
            </p>
            <div className="mt-6 inline-flex bg-gray-50 rounded-lg px-4 py-2 text-xs font-semibold text-gray-500">
              智能选型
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
                  <h2 className="font-semibold text-gray-800">智能选型向导</h2>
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
                            const currentValue = selection[stepsConfig[step].key];
                            const active = Array.isArray(currentValue)
                              ? currentValue.includes(optionValue)
                              : currentValue === optionValue;
                            return (
                              <button
                                key={optionLabel}
                                type="button"
                                onClick={() => handleSelect(stepsConfig[step].key, optionValue, stepsConfig[step].multi)}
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
                  <div className="flex flex-col gap-8">
                    <div className="flex-1">
                      <span className="text-green-600 font-bold text-sm uppercase tracking-wide">最佳匹配方案</span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">理光推荐机型</h3>
                      <div className="mt-4 rounded-2xl border border-ricoh-red/30 bg-red-50/40 p-5">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="w-full md:w-40 flex-shrink-0">
                            <img
                              src={recommendedProduct?.image}
                              alt={recommendedProduct?.name}
                              className="w-full h-28 object-cover rounded-lg border border-red-100 bg-white"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-white bg-ricoh-red px-2 py-0.5 rounded-full">
                                最佳推荐
                              </span>
                              <div className="text-lg font-bold text-gray-900">{recommendedProduct?.name}</div>
                            </div>
                            <p className="text-sm text-gray-600 mt-2">{recommendedProduct?.description}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {(recommendedProduct?.tags ?? []).map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs font-semibold text-ricoh-red bg-white border border-red-200 px-2.5 py-1 rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="mt-4">
                              <Link
                                to="/eshop?category=PRINTER#products-grid"
                                className="inline-flex items-center text-sm font-semibold text-ricoh-red hover:text-red-700"
                              >
                                查看产品详情 <ChevronRight size={16} />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-base font-bold text-gray-900">
                            备选机型（{allAlternativeProducts.length} 台）
                          </h4>
                          <span className="text-xs text-gray-400">备选</span>
                        </div>
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {visibleAlternativeProducts.map((product) => (
                            <div key={product.id} className="rounded-xl border border-gray-200 bg-white p-4">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-24 object-cover rounded-lg border border-gray-100"
                              />
                              <div className="text-sm font-bold text-gray-900 mt-3">{product.name}</div>
                              <p className="text-xs text-gray-600 mt-2 line-clamp-2">{product.description}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {(product.tags ?? []).map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-[11px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              <div className="mt-3">
                                <Link
                                  to="/eshop?category=PRINTER#products-grid"
                                  className="text-xs font-semibold text-ricoh-red hover:text-red-700"
                                >
                                  查看详情
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                        {allAlternativeProducts.length > 3 && (
                          <div className="mt-4 flex justify-center">
                            <button
                              type="button"
                              onClick={() => setShowAllRecommendations((prev) => !prev)}
                              className="text-xs font-semibold text-ricoh-red hover:text-red-700"
                            >
                              {showAllRecommendations ? '收起' : '查看更多'}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="mt-8 flex flex-wrap gap-4">
                        <button
                          onClick={resetSelection}
                          className="text-gray-500 font-medium hover:text-gray-800 px-4 py-2"
                        >
                          重新选择
                        </button>
                      </div>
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
              <div id="scenario-bundles" className="space-y-6">
                {SCENARIO_BUNDLES.filter((bundle) =>
                  selectedFeatureTags.length === 0
                    ? true
                    : bundle.featureTags?.some((tag) => selectedFeatureTags.includes(tag))
                ).map((bundle, index) => {
                  const solution = MANAGED_PRINT_SOLUTIONS[index % MANAGED_PRINT_SOLUTIONS.length];
                  const solutionLink = solution?.id
                    ? `/solutions/managed-print/${solution.id}`
                    : '/solutions/industry#managed-print-solutions';
                  return (
                  <div
                    key={bundle.id}
                    className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-stretch"
                  >
                    <div className="md:w-1/2">
                      <div className="h-full rounded-2xl border border-gray-100 bg-gray-50 p-5 flex flex-col gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[11px] font-semibold text-red-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span>{bundle.scenario}</span>
                        </div>
                        <h2 className="text-lg md:text-xl font-bold text-gray-900">{bundle.title}</h2>
                        <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{bundle.desc}</p>
                        <p className="text-[11px] font-semibold text-ricoh-red">{bundle.highlight}</p>
                        <div className="grid grid-cols-1 gap-4 pt-1">
                          <div className="border border-gray-100 rounded-2xl p-4 bg-white flex flex-col gap-3">
                            <div className="text-[10px] text-gray-500">
                              {bundle.product.category === 'PRINTER'
                                ? '主力设备'
                                : bundle.product.category === 'RENTAL'
                                ? '租赁套餐'
                                : bundle.product.category === 'SOFTWARE'
                                ? '软件/云服务'
                                : '耗材/其他'}
                            </div>
                            <div className="text-sm font-bold text-gray-900 line-clamp-2">{bundle.product.name}</div>
                            <div className="text-xs text-gray-600 line-clamp-3">{bundle.product.description}</div>
                            {bundle.product.tags &&
                              bundle.product.tags.length > 0 &&
                              bundle.product.tags[0] !== 'OS' && (
                              <div className="inline-flex px-2 py-1 rounded-full bg-white text-[10px] font-semibold text-gray-700">
                                {bundle.product.tags[0]}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="pt-1 flex flex-wrap items-center gap-2">
                          <Link
                            to="/contact/product"
                            className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-gray-200 text-[11px] font-semibold text-gray-700 hover:border-ricoh-red hover:text-ricoh-red transition-colors"
                          >
                            联系理光
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-1/2">
                      <div className="border border-gray-100 rounded-2xl p-4 bg-gray-50 flex flex-col gap-3 h-full">
                        <div className="w-full h-28 rounded-xl overflow-hidden border border-gray-100 bg-white">
                          <img
                            src={solution?.image ?? bundle.product.image}
                            alt={solution?.name ?? '理光解决方案'}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-[10px] text-gray-500">软件/云服务</div>
                        <div className="text-sm font-bold text-gray-900 line-clamp-2">
                          {solution?.name ?? '理光解决方案'}
                        </div>
                        <div className="text-xs text-gray-600 line-clamp-3">
                          {solution?.description ?? '提供稳定的打印管理与安全输出能力。'}
                        </div>
                        {solution?.type && (
                          <div className="inline-flex px-2 py-1 rounded-full bg-white text-[10px] font-semibold text-gray-700">
                            {solution.type}
                          </div>
                        )}
                        <Link
                          to={solutionLink}
                          className="inline-flex items-center text-xs font-semibold text-ricoh-red hover:text-red-700"
                        >
                          查看解决方案 <ChevronRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {view === 'scenarios' && (
        <section className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              典型业务场景推荐
            </h1>
            <p className="text-sm md:text-base text-gray-500 max-w-3xl">
              针对不同行业与业务诉求，预先梳理典型的文印与文档场景，
              为您匹配合适的设备组合与服务方案，作为项目沟通与方案设计的参考。
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
            {['全部', '制造业', '金融业', '教育行业', '混合办公', '集中管控', '成本优化'].map((tag) => (
              <button
                key={tag}
                onClick={() => setScenarioFilter(tag)}
                className={`px-3 py-1 rounded-full border font-semibold transition-all ${
                  scenarioFilter === tag
                    ? 'bg-ricoh-red text-white border-ricoh-red'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-ricoh-red hover:text-ricoh-red'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {SCENARIO_RECOMMENDATIONS.filter((scenario) => {
              if (scenarioFilter === '全部') return true;
              if (scenario.industry.includes(scenarioFilter)) return true;
              return scenario.tags.includes(scenarioFilter);
            }).map((scenario) => (
              <article
                key={scenario.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6"
              >
                <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[11px] font-semibold text-red-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>{scenario.badge}</span>
                    </div>
                    <h2 className="text-lg md:text-xl font-bold text-gray-900">
                      {scenario.title}
                    </h2>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-2xl">
                      {scenario.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {scenario.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-gray-50 text-gray-600 text-[10px] font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right text-xs md:text-sm text-gray-500">
                    <div>所属行业</div>
                    <div className="mt-1 inline-flex items-center px-3 py-1 rounded-full bg-gray-50 text-gray-800 font-semibold">
                      {scenario.industry}
                    </div>
                  </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                      <span className="w-2 h-2 rounded-full bg-ricoh-red" />
                      适合的设备
                    </div>
                    <div className="space-y-3">
                      {scenario.devices.map((device) => (
                        <div
                          key={device.id}
                          className="bg-white rounded-2xl border border-gray-100 px-4 py-3 flex flex-col gap-1"
                        >
                          <div className="text-xs font-bold text-gray-900">
                            {device.name}
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-2">
                            {device.description}
                          </div>
                          <button
                            className="mt-1 text-[11px] font-bold text-ricoh-red hover:underline self-start"
                            onClick={() => navigate('/eshop#products-grid')}
                          >
                            查看设备详情
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                      <span className="w-2 h-2 rounded-full bg-ricoh-red" />
                      适合的服务方案
                    </div>
                    <div className="space-y-3">
                      {scenario.services.map((service) => (
                        <div
                          key={service.id}
                          className="bg-white rounded-2xl border border-gray-100 px-4 py-3 flex flex-col gap-1"
                        >
                          <div className="text-xs font-bold text-gray-900">
                            {service.name}
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-2">
                            {service.description}
                          </div>
                          <button
                            className="mt-1 text-[11px] font-bold text-ricoh-red hover:underline self-start"
                            onClick={() =>
                              navigate(service.link || '/solutions/industry#managed-print-solutions')
                            }
                          >
                            查看方案详情
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
                    <div className="mt-auto flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(product)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                          compareList.find((p) => p.id === product.id)
                            ? 'border-ricoh-red text-ricoh-red bg-red-50'
                            : 'border-gray-200 text-gray-600 hover:border-ricoh-red hover:text-ricoh-red'
                        }`}
                      >
                        加入对比
                      </button>
                    </div>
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

      {view === 'qualifications' && (
        <section id="qualifications" className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              理光企业资质与认证
            </h1>
            <p className="text-sm md:text-base text-gray-500 max-w-3xl">
              理光始终致力于提供高品质的产品与服务，并积极履行社会责任。以下是理光获得的主要企业资质与认证证书。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RICOH_CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-32 bg-gray-50 rounded-lg shrink-0 overflow-hidden border border-gray-200">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                      target.parentElement!.innerHTML = '<span class="text-gray-300"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg></span>';
                    }}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-bold text-gray-900">{cert.title}</h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">
                      {cert.year}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                      {cert.issuer}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pt-1">
                    {cert.description}
                  </p>
                  <button className="text-xs font-bold text-ricoh-red hover:underline flex items-center gap-1 mt-2">
                    <Download size={14} />
                    下载证书副本
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {view === 'videos' && (
        <section id="video-library" className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              视频中心
            </h1>
            <p className="text-sm md:text-base text-gray-500 max-w-3xl">
              汇集产品演示、操作指南与维护教程，通过视频快速了解理光设备与解决方案。
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
            {['全部', '产品概览', '解决方案演示', '维护要点'].map((tag) => (
              <button
                key={tag}
                onClick={() => setVideoCategory(tag)}
                className={`px-3 py-1 rounded-full border font-semibold transition-all ${
                  videoCategory === tag
                    ? 'bg-ricoh-red text-white border-ricoh-red'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-ricoh-red hover:text-ricoh-red'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_VIDEOS.filter((v) =>
              videoCategory === '全部' ? true : v.category === videoCategory
            ).map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                onClick={() => setPlayingVideoId(video.id)}
              >
                <div className="relative aspect-video bg-gray-900 flex items-center justify-center group-hover:opacity-90 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-white/80 group-hover:text-white group-hover:scale-110 transition-all" />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-medium">
                    {video.duration}
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] text-ricoh-red font-bold uppercase tracking-wider">
                      <span>{video.category}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-ricoh-red transition-colors">
                      {video.title}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {video.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-50">
                    {video.highlights.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="px-2 py-0.5 rounded-full bg-gray-50 text-gray-500 text-[10px]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {playingVideoId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
            <button
              onClick={() => setPlayingVideoId(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center space-y-4">
                <p className="text-lg font-bold">此处播放视频 ID: {playingVideoId}</p>
                <p className="text-sm text-gray-400">（演示模式：实际项目中此处嵌入视频播放器）</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {compareList.length > 0 && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-3xl p-4 flex items-center gap-6">
            <div className="flex -space-x-4">
              {compareList.map((p) => (
                <div
                  key={p.id}
                  className="w-14 h-14 bg-white rounded-2xl p-2 border border-gray-100 shadow-sm relative group"
                >
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                      无图
                    </div>
                  )}
                  <button
                    onClick={() => setCompareList((prev) => prev.filter((x) => x.id !== p.id))}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {compareList.length < 3 && (
                <div className="w-14 h-14 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-300">
                  <Plus size={20} />
                </div>
              )}
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="flex items-center gap-3">
              <span className="text-sm font-black text-gray-900">{compareList.length}/3 已选对比</span>
              <button
                disabled={compareList.length < 2}
                onClick={() => setShowCompareBoard(true)}
                className="px-6 py-2.5 bg-ricoh-red text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-200"
              >
                开始参数对比
              </button>
              <button
                onClick={() => setCompareList([])}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <RefreshCcw size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {showCompareBoard && (
        <div className="fixed inset-0 z-[80] bg-gray-900/95 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-ricoh-red rounded-2xl flex items-center justify-center text-white">
                  <Layers size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white tracking-tight">产品对比</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    横向对比同一类别的多款设备，帮您快速做决策。
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCompareBoard(false)}
                className="w-11 h-11 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all"
              >
                <X size={22} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-px bg-white/10 rounded-[2.5rem] overflow-hidden border border-white/10">
              <div className="bg-white/5 p-8 space-y-10">
                <div className="h-40 flex items-end">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">对比要点</p>
                </div>
                {['设备类别', '主要功能', '推荐卖点'].map((label, idx) => (
                  <div
                    key={label}
                    className="pt-8 border-t border-white/10 h-[88px] flex items-center"
                  >
                    <div>
                      <p className="text-sm font-black text-white">{label}</p>
                      <p className="text-[10px] text-white/40 font-bold mt-1 uppercase">
                        {idx === 0 ? 'Category' : idx === 1 ? 'Functions' : 'Highlights'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {compareList.map((p) => (
                <div
                  key={p.id}
                  className="bg-white/5 p-8 space-y-10 group hover:bg-white/[0.08] transition-colors"
                >
                  <div className="h-40 flex flex-col items-center text-center">
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-28 h-28 object-contain mb-4 group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    <h4 className="text-lg font-black text-white line-clamp-1">{p.name}</h4>
                    <p className="text-[11px] text-white/60 mt-1 line-clamp-1">{p.subtitle}</p>
                    <p className="text-[10px] text-ricoh-red font-black mt-1 uppercase tracking-wider">
                      {p.category}
                    </p>
                  </div>

                  <div className="pt-8 border-t border-white/10 h-[88px] flex items-center">
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-2">
                      {p.subtitle || p.category}
                    </p>
                  </div>
                  <div className="pt-8 border-t border-white/10 h-[88px] flex items-center">
                    <div className="flex flex-wrap gap-2">
                      {p.functions.map((fn) => (
                        <span
                          key={fn}
                          className="px-2 py-1 rounded-full bg-white/10 text-[11px] text-white/80"
                        >
                          {fn}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-8 border-t border-white/10 h-[88px] flex items-center">
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-3">
                      {p.bullets.join('；')}
                    </p>
                  </div>
                </div>
              ))}

              {[...Array(3 - compareList.length)].map((_, index) => (
                <div
                  key={index}
                  className="bg-white/5 p-8 flex flex-col items-center justify-center"
                >
                  <div className="w-20 h-20 border-2 border-dashed border-white/10 rounded-3xl flex items-center justify-center text-white/10 mb-4">
                    <Plus size={32} />
                  </div>
                  <p className="text-xs text-white/20 font-black">添加产品对比</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setShowCompareBoard(false)}
                className="px-10 py-4 bg-white/10 text-white rounded-2xl text-sm font-black hover:bg-white/20 transition-all border border-white/10"
              >
                返回产品列表
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerWiki;
