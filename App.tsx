import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Monitor, ShoppingCart, Users, Building2, Handshake, Layers } from 'lucide-react';
import Layout from './components/Layout';
import GeminiAssistant from './components/GeminiAssistant';
import RoleSwitcher from './components/RoleSwitcher';
import { User, UserRole, Product } from './types';
import { initGemini } from './services/geminiService';

import Home from './pages/Home';
import Solutions from './pages/Solutions';
import ManagedPrintSolutionDetail from './pages/ManagedPrintSolutionDetail';
import SolutionCaseDetail from './pages/SolutionCaseDetail';
import HybridWorkplace from './pages/HybridWorkplace';
import EShop from './pages/EShop';
import Service from './pages/Service';
import PartnerZone from './pages/PartnerZone';
import Profile from './pages/Profile';
import Search from './pages/Search';
import Cart from './pages/Cart';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Sitemap from './pages/Sitemap';
import NewsActivities from './pages/NewsActivities';
import DealerLocator from './pages/DealerLocator';
import LearningCenter from './pages/LearningCenter';
import CustomerWiki from './pages/CustomerWiki';
import EshopMarketingDetail from './pages/EshopMarketingDetail';
import EshopProductPromoDetail from './pages/EshopProductPromoDetail';
import ContactDealerApplication from './pages/ContactDealerApplication';
import ContactProductInquiry from './pages/ContactProductInquiry';
import ContactWarrantyRequest from './pages/ContactWarrantyRequest';
import ContactRecycleRequest from './pages/ContactRecycleRequest';
import CustomerWikiProductDetail from './pages/CustomerWikiProductDetail';
import ActivityRegistration from './pages/ActivityRegistration';
import EcoPartnerSupport from './pages/EcoPartnerSupport';
import ProductComparePage from './pages/ProductComparePage';
import Login from './components/Login';

interface RequireLoginProps {
  message: string;
}

const RequireLogin: React.FC<RequireLoginProps> = ({ message }) => {
  const navigate = useNavigate();

  useEffect(() => {
    alert(message);
  }, [message]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">请先登录</h1>
      <p className="text-sm text-gray-500 mb-6">{message}</p>
      <button
        onClick={() => navigate('/')}
        className="px-6 py-2 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors"
      >
        去登录 / 注册
      </button>
    </div>
  );
};

type FrontendRole =
  | 'VISITOR'
  | 'REGISTERED_USER'
  | 'UNVERIFIED_NB'
  | 'DEALER_SI'
  | 'INTERNAL_SALES';

const deriveFrontendRole = (role: UserRole, isRegistered: boolean): FrontendRole => {
  if (role === UserRole.VISITOR) return 'VISITOR';
  if (role === UserRole.SALES) return 'INTERNAL_SALES';
  if (role === UserRole.CUSTOMER) return 'REGISTERED_USER';
  if (role === UserRole.NB && !isRegistered) return 'UNVERIFIED_NB';
  if (
    role === UserRole.NB ||
    role === UserRole.DISTRIBUTOR ||
    role === UserRole.PARTNER_SI
  ) {
    return 'DEALER_SI';
  }
  return 'REGISTERED_USER';
};

const MOCK_USERS: Record<UserRole, User> = {
  [UserRole.NB]: {
    id: 'u1',
    name: '陈大卫',
    company: '速长科技初创企业',
    role: UserRole.NB,
    city: '上海',
    email: 'david.chen@startup-speed.com',
    avatar: 'https://ui-avatars.com/api/?name=David+Chen&background=0D8ABC&color=fff&size=200'
  },
  [UserRole.CUSTOMER]: {
    id: 'u2',
    name: '吴莎拉',
    company: '环球科技集团',
    role: UserRole.CUSTOMER,
    city: '北京',
    email: 'sarah.wu@global-tech.com',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Wu&background=E91E63&color=fff&size=200'
  },
  [UserRole.DISTRIBUTOR]: {
    id: 'u3',
    name: '张迈克',
    company: '上海办公解决方案有限公司',
    role: UserRole.DISTRIBUTOR,
    city: '深圳',
    email: 'mike.zhang@sh-office-sol.com',
    avatar: 'https://ui-avatars.com/api/?name=Mike+Zhang&background=FF9800&color=fff&size=200'
  },
  [UserRole.PARTNER_SI]: {
    id: 'u4',
    name: '黄艾琳',
    company: '星云生态合作伙伴',
    role: UserRole.PARTNER_SI,
    city: '上海',
    email: 'eileen.huang@nebula-si.com',
    avatar: 'https://ui-avatars.com/api/?name=Eileen+Huang&background=9C27B0&color=fff&size=200'
  },
  [UserRole.SALES]: {
    id: 'u5',
    name: '李 Sales',
    company: '理光中国销售团队',
    role: UserRole.SALES,
    city: '上海',
    email: 'sales.cn@ricoh.com',
    avatar: 'https://ui-avatars.com/api/?name=Sales&background=4CAF50&color=fff&size=200'
  },
  [UserRole.VISITOR]: {
    id: 'u0',
    name: '访客',
    company: '未登录企业',
    role: UserRole.VISITOR,
    city: '上海',
    email: '',
    avatar: 'https://ui-avatars.com/api/?name=Visitor&background=9E9E9E&color=fff&size=200'
  }
};

interface RegistrationData {
  companyName: string;
  socialCreditCode: string;
  licenseFileName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  role: UserRole;
  agreePrivacy: boolean;
  agreeDataShare: boolean;
  primaryDealerName?: string;
  primaryDealerCode?: string;
  isSecondaryDealer?: boolean;
  secondaryDealerNote?: string;
}

interface OnboardingProps {
  onComplete: (data: RegistrationData) => void;
  initialRole?: UserRole;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, initialRole }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<RegistrationData>({
    companyName: '',
    socialCreditCode: '',
    licenseFileName: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    role: initialRole ?? UserRole.NB,
    agreePrivacy: false,
    agreeDataShare: false,
    primaryDealerName: '',
    primaryDealerCode: '',
    isSecondaryDealer: false,
    secondaryDealerNote: ''
  });
  const roleLocked = !!initialRole;

  const onboardingTitle = () => {
    if (form.role === UserRole.NB) return '为普通客户开通理光客户门户';
    if (form.role === UserRole.DISTRIBUTOR) return '为二级经销商开通渠道门户账号';
    if (form.role === UserRole.PARTNER_SI) return '以系统集成商身份加入理光生态';
    return '创建理光中国客户门户账号';
  };

  const onboardingSubtitle = () => {
    if (form.role === UserRole.NB) {
      return '在线查看自家设备、工单与发票，并按需采购或续约相关服务。';
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return '在一个入口查看上游渠道政策、下游订单与活动物料，统一管理二级经销业务。';
    }
    if (form.role === UserRole.PARTNER_SI) {
      return '集中获取技术资料、参考架构与联合解决方案线索，便于与理光团队协同交付项目。';
    }
    return '一个账号覆盖商城、服务、设备、合同信息与合作伙伴专区。';
  };

  const onboardingAudience = () => {
    if (form.role === UserRole.NB) {
      return '适用对象：普通企业客户的管理员、采购负责人、IT 管理员等。';
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return '适用对象：理光授权二级经销商的销售代表、渠道经理与运营人员。';
    }
    if (form.role === UserRole.PARTNER_SI) {
      return '适用对象：系统集成商、解决方案合作伙伴及生态技术伙伴的项目负责人。';
    }
    return '适用对象：企业客户管理员、二级经销商负责人及合作伙伴负责人。';
  };

  const onboardingReasons = () => {
    if (form.role === UserRole.NB) {
      return [
        '把企业名下的设备、合同和工单放到同一个入口里统一查看。',
        '减少邮件和电话往返，让服务进度一目了然。',
        '为不同部门开通账号和权限，集中管控体验。'
      ];
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return [
        '第一时间获取上游渠道政策与价格变更信息。',
        '在线报备商机并跟踪状态，减少线下沟通成本。',
        '在同一平台管理培训、物料和下游客户商机线索。'
      ];
    }
    if (form.role === UserRole.PARTNER_SI) {
      return [
        '集中查阅技术资料和参考架构，缩短方案准备时间。',
        '与理光售前一起协同跟进重点项目和解决方案机会。',
        '在同一门户内管理联合 PoC、交付与后续运维记录。'
      ];
    }
    return [
      '统一访问商城、服务、设备与合同等关键信息。',
      '在线获取支持而无需反复查找联系人或邮件。',
      '为后续的租赁方案、活动报名和协同合作打基础。'
    ];
  };

  const rolePortalIntro = () => {
    if (form.role === UserRole.NB) {
      return '企业设备与服务一站总览。';
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return '渠道政策与商机统一入口。';
    }
    if (form.role === UserRole.PARTNER_SI) {
      return '方案共创与项目协同入口。';
    }
    return '理光客户门户一站式入口。';
  };

  const roleFeatureBlocks = () => {
    if (form.role === UserRole.NB) {
      return [
        {
          icon: Monitor,
          title: '设备与服务总览',
          desc: '统一查看设备、合同与服务状态，减少碎片化系统切换。'
        },
        {
          icon: ShoppingCart,
          title: '在线选购续约',
          desc: '在同一入口完成配件采购与服务续约。'
        },
        {
          icon: Users,
          title: '多角色协同',
          desc: '为管理员、采购、IT 分配不同权限。'
        }
      ];
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return [
        {
          icon: Monitor,
          title: '渠道政策直达',
          desc: '第一时间获取价格政策与营销活动信息。'
        },
        {
          icon: ShoppingCart,
          title: '商机报备入口',
          desc: '在线录入与跟踪项目报备进度。'
        },
        {
          icon: Users,
          title: '团队赋能',
          desc: '统一访问培训学院与销售物料。'
        }
      ];
    }
    if (form.role === UserRole.PARTNER_SI) {
      return [
        {
          icon: Monitor,
          title: '技术资料中心',
          desc: '集中查看参考架构与接口文档。'
        },
        {
          icon: Handshake,
          title: '方案共创',
          desc: '与理光售前共同跟进重点项目。'
        },
        {
          icon: Layers,
          title: '项目全流程',
          desc: '从 PoC 到交付与运维都在同一门户中沉淀。'
        }
      ];
    }
    return [
      {
        icon: Monitor,
        title: '门户总览',
        desc: '统一访问商城、服务与合作伙伴专区。'
      },
      {
        icon: ShoppingCart,
        title: '一站式采购',
        desc: '简化设备与服务采购流程。'
      },
      {
        icon: Users,
        title: '协同工作',
        desc: '为不同角色开放合适权限。'
      }
    ];
  };

  const rolePortalImage = () => {
    if (form.role === UserRole.DISTRIBUTOR) return '/products/streamline.jpg';
    if (form.role === UserRole.PARTNER_SI) return '/products/globalscan.jpg';
    return '/products/imc2000.jpg';
  };

  const currentRoleLabel = () => {
    if (form.role === UserRole.NB) return '普通客户（平台注册账号）';
    if (form.role === UserRole.DISTRIBUTOR) return '经销商（平台注册账号）';
    if (form.role === UserRole.PARTNER_SI) return '系统集成商（平台注册账号）';
    return '访客';
  };

  const currentRoleTips = () => {
    if (form.role === UserRole.NB) {
      return ['面向普通企业客户的管理员、采购或 IT 负责人。'];
    }
    if (form.role === UserRole.DISTRIBUTOR) {
      return ['面向理光授权二级经销商及渠道管理人员。'];
    }
    if (form.role === UserRole.PARTNER_SI) {
      return ['面向系统集成商与解决方案合作伙伴。'];
    }
    return ['仅用于快速浏览公开内容。'];
  };

  const validateStep1 = () => {
    const missing: string[] = [];
    if (!form.companyName.trim()) missing.push('企业名称');
    if (!form.socialCreditCode.trim()) missing.push('统一社会信用代码');
    if (!form.licenseFileName.trim()) missing.push('营业执照');
    if (!form.contactName.trim()) missing.push('联系人姓名');
    if (!form.contactPhone.trim()) missing.push('联系人手机');
    if (!form.contactEmail.trim()) missing.push('联系人邮箱');
    if (!form.role) missing.push('客户类型');
    if (missing.length) {
      setError(`请完整填写：${missing.join('、')}`);
      return false;
    }
    setError('');
    return true;
  };

  const validateStep2 = () => {
    if (!form.agreePrivacy) {
      setError('需勾选并同意隐私条款后才能进入首页');
      return false;
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    setStep(2);
  };

  const handleSubmit = () => {
    if (!validateStep2()) return;
    setSubmitting(true);
    try {
      onComplete(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4 text-slate-900">
      <div className="w-full max-w-6xl mx-auto pt-16 pb-12">
        <div className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Ricoh Customer Portal · Registration
            </div>
            <div className="mt-2 text-2xl md:text-3xl font-bold text-slate-900">
              {onboardingTitle()}
            </div>
            <div className="mt-1 text-xs md:text-sm text-slate-600">
              {onboardingSubtitle()}
            </div>
            <div className="mt-1 text-[11px] md:text-xs text-slate-500">
              {onboardingAudience()}
            </div>
            <div className="mt-2">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-medium text-sky-700">
                {currentRoleLabel()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[11px] md:text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${step === 1 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                1
              </div>
              <span>填写企业与联系人信息</span>
            </div>
            <span className="h-px w-8 bg-slate-300" />
            <div className="flex items-center gap-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${step === 2 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                2
              </div>
              <span>确认隐私条款并启用账号</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-1 gap-8 items-start">
          {step === 1 && (
            <>
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm">
                <div>
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    企业名称
                  </div>
                  <input
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={form.companyName}
                    onChange={e => setForm(prev => ({ ...prev, companyName: e.target.value }))}
                    placeholder="请输入工商登记的企业全称"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    统一社会信用代码
                  </div>
                  <input
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={form.socialCreditCode}
                    onChange={e => setForm(prev => ({ ...prev, socialCreditCode: e.target.value.toUpperCase() }))}
                    placeholder="示例：9131XXXXXXXXXXXXXX"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    营业执照（示意上传）
                  </div>
                  <label className="w-full flex items-center justify-between rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs text-slate-600 hover:border-red-400 hover:text-red-500 cursor-pointer bg-slate-50">
                    <span className="truncate">{form.licenseFileName || '点击上传营业执照扫描件（仅用于演示）'}</span>
                    <span className="px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-[11px]">
                      选择文件
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={e =>
                        setForm(prev => ({
                          ...prev,
                          licenseFileName: e.target.files && e.target.files[0] ? e.target.files[0].name : prev.licenseFileName
                        }))
                      }
                    />
                  </label>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800 mb-1">
                    企业管理员 / 联系人姓名
                  </div>
                  <input
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={form.contactName}
                    onChange={e => setForm(prev => ({ ...prev, contactName: e.target.value }))}
                    placeholder="请输入姓名"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-800 mb-1">
                      手机号
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      value={form.contactPhone}
                      onChange={e => setForm(prev => ({ ...prev, contactPhone: e.target.value }))}
                      placeholder="用于接收验证码与激活通知"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 mb-1">
                      邮箱
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      value={form.contactEmail}
                      onChange={e => setForm(prev => ({ ...prev, contactEmail: e.target.value }))}
                      placeholder="例如 it-admin@company.com"
                    />
                  </div>
                </div>
                <div>
                  {roleLocked ? (
                    <>
                      <div className="text-xs font-semibold text-slate-800 mb-1">
                        当前注册身份
                      </div>
                      <div className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] text-red-700 font-semibold">
                        {currentRoleLabel()}
                      </div>
                      <div className="mt-2 text-[11px] text-slate-500">
                        身份已在上一步选择，当前表单仅需填写贵司和联系人的基础信息。
                      </div>
                      {form.role === UserRole.DISTRIBUTOR && (
                        <div className="mt-3 space-y-3 border-t border-dashed border-slate-200 pt-3">
                          <div className="text-xs font-semibold text-slate-800">
                            经销商补充信息（选填）
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <div className="text-xs font-semibold text-slate-800 mb-1">
                                一级经销商名称
                              </div>
                              <input
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                value={form.primaryDealerName ?? ''}
                                onChange={e =>
                                  setForm(prev => ({
                                    ...prev,
                                    primaryDealerName: e.target.value
                                  }))
                                }
                                placeholder="请输入贵司作为一级经销商登记的名称"
                              />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-slate-800 mb-1">
                                一级经销商编号 / 代码
                              </div>
                              <input
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                value={form.primaryDealerCode ?? ''}
                                onChange={e =>
                                  setForm(prev => ({
                                    ...prev,
                                    primaryDealerCode: e.target.value.toUpperCase()
                                  }))
                                }
                                placeholder="示例：RC-DEALER-001"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="text-xs font-semibold text-slate-800 mb-2">
                        客户类型（用于区分 普通客户 / 经销商 / 系统集成商）
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <button
                          type="button"
                          className={`rounded-lg border px-3 py-2 text-left transition ${
                            form.role === UserRole.NB
                              ? 'border-red-500 bg-red-50 text-red-700'
                              : 'border-slate-300 bg-white hover:border-red-400 hover:text-red-600'
                          }`}
                          onClick={() => setForm(prev => ({ ...prev, role: UserRole.NB }))}
                        >
                          <div className="font-semibold">普通客户</div>
                          <div className="text-[11px] text-slate-500">
                            浏览促销与租赁套餐 · 在线下单
                          </div>
                        </button>
                        <button
                          type="button"
                          className={`rounded-lg border px-3 py-2 text-left transition ${
                            form.role === UserRole.DISTRIBUTOR
                              ? 'border-red-500 bg-red-50 text-red-700'
                              : 'border-slate-300 bg-white hover:border-red-400 hover:text-red-600'
                          }`}
                          onClick={() => setForm(prev => ({ ...prev, role: UserRole.DISTRIBUTOR }))}
                        >
                          <div className="font-semibold">经销商</div>
                          <div className="text-[11px] text-slate-500">
                            商机报备 · 学院 · 物料下载
                          </div>
                        </button>
                        <button
                          type="button"
                          className={`rounded-lg border px-3 py-2 text-left transition ${
                            form.role === UserRole.PARTNER_SI
                              ? 'border-red-500 bg-red-50 text-red-700'
                              : 'border-slate-300 bg-white hover:border-red-400 hover:text-red-600'
                          }`}
                          onClick={() => setForm(prev => ({ ...prev, role: UserRole.PARTNER_SI }))}
                        >
                          <div className="font-semibold">系统集成商</div>
                          <div className="text-[11px] text-slate-500">
                            系统集成商 · 报名成为理光集成商
                          </div>
                        </button>
                      </div>
                      {form.role === UserRole.DISTRIBUTOR && (
                        <div className="mt-3 space-y-3 border-t border-dashed border-slate-200 pt-3">
                          <div className="text-xs font-semibold text-slate-800">
                            经销商补充信息
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                            <button
                              type="button"
                              className={`rounded-lg border px-3 py-2 text-left transition ${
                                !form.isSecondaryDealer
                                  ? 'border-red-500 bg-red-50 text-red-700'
                                  : 'border-slate-300 bg-white hover:border-red-400 hover:text-red-600'
                              }`}
                              onClick={() =>
                                setForm(prev => ({
                                  ...prev,
                                  isSecondaryDealer: false
                                }))
                              }
                            >
                              <div className="font-semibold">填写一级经销商信息</div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                适用于已获得理光授权的一级经销商或其直属团队。
                              </div>
                            </button>
                            <button
                              type="button"
                              className={`rounded-lg border px-3 py-2 text-left transition ${
                                form.isSecondaryDealer
                                  ? 'border-red-500 bg-red-50 text-red-700'
                                  : 'border-slate-300 bg-white hover:border-red-400 hover:text-red-600'
                              }`}
                              onClick={() =>
                                setForm(prev => ({
                                  ...prev,
                                  isSecondaryDealer: true
                                }))
                              }
                            >
                              <div className="font-semibold">申请成为二级经销商</div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                无上游一级经销商编号时，可作为拟签约二级经销商提交。
                              </div>
                            </button>
                          </div>
                          {!form.isSecondaryDealer && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div>
                                <div className="text-xs font-semibold text-slate-800 mb-1">
                                  一级经销商名称
                                </div>
                                <input
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                  value={form.primaryDealerName ?? ''}
                                  onChange={e =>
                                    setForm(prev => ({
                                      ...prev,
                                      primaryDealerName: e.target.value
                                    }))
                                  }
                                  placeholder="请输入贵司作为一级经销商登记的名称"
                                />
                              </div>
                              <div>
                                <div className="text-xs font-semibold text-slate-800 mb-1">
                                  一级经销商编号 / 代码
                                </div>
                                <input
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                                  value={form.primaryDealerCode ?? ''}
                                  onChange={e =>
                                    setForm(prev => ({
                                      ...prev,
                                      primaryDealerCode: e.target.value.toUpperCase()
                                    }))
                                  }
                                  placeholder="示例：RC-DEALER-001"
                                />
                              </div>
                            </div>
                          )}
                          {form.isSecondaryDealer && (
                            <div>
                              <div className="text-xs font-semibold text-slate-800 mb-1">
                                申请成为二级经销商的补充说明（选填）
                              </div>
                              <textarea
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 min-h-[72px]"
                                value={form.secondaryDealerNote ?? ''}
                                onChange={e =>
                                  setForm(prev => ({
                                    ...prev,
                                    secondaryDealerNote: e.target.value
                                  }))
                                }
                                placeholder="例如：主要服务区域、重点行业、现有客户基础等信息，便于理光渠道团队评估。（演示环境中不会实际提交）"
                              />
                            </div>
                          )}
                        </div>
                      )}
                      <div className="mt-2 text-[11px] text-slate-500 space-y-1">
                        <div>
                          第三方经销商/合作伙伴注册提交后，实际环境中需由理光内部审核通过，才可访问竞标物料、销售工具等内部资料；本演示环境默认视为已通过审核。
                        </div>
                        <div>
                          企业内部销售与 MKT Admin 通常通过总部账号体系统一开通，本演示中可通过左下角“当前视角”切换为“大客户”“一级经销商”等角色进行体验。
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold bg-red-600 text-white hover:bg-red-700 shadow-sm"
                  >
                    下一步：隐私条款与启用
                  </button>
                </div>
                {error && (
                  <div className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                    {error}
                  </div>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm space-y-3 text-[11px] md:text-xs leading-relaxed text-slate-700">
                <div className="text-xs md:text-sm font-semibold text-slate-900 mb-1">
                  理光中国个人信息保护政策（摘要示意）
                </div>
                <p>
                  为了向贵司提供设备监控、工单服务、在线商城等数字化服务，本门户将处理企业联系人姓名、联系方式、设备信息与使用记录等数据。理光承诺按照《个人信息保护法》等法规要求进行收集、使用与存储。
                </p>
                <p>
                  企业管理员可在后台管理本企业账号与权限，查看关联设备与订单信息。理光仅在提供服务、履行合同、符合法律义务或获得授权的前提下，对上述数据进行处理。
                </p>
                <p>
                  完整版本请参见页面底部的
                  <a href="#/privacy" className="text-red-600 underline ml-1">
                    《隐私政策》
                  </a>
                  ，下方勾选将被视为贵司已阅读并同意该政策。
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm space-y-4 text-slate-800">
                <div className="space-y-2 text-xs">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-3.5 w-3.5 rounded border-slate-400 bg-white text-red-600 focus:ring-red-500"
                      checked={form.agreePrivacy}
                      onChange={e => setForm(prev => ({ ...prev, agreePrivacy: e.target.checked }))}
                    />
                    <span>
                      我已阅读并充分理解
                      <span className="text-red-600">《理光中国个人信息保护政策》</span>
                      ，并代表本企业同意理光按该政策处理本企业及联系人个人信息。
                    </span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-3.5 w-3.5 rounded border-slate-400 bg-white text-red-600 focus:ring-red-500"
                      checked={form.agreeDataShare}
                      onChange={e => setForm(prev => ({ ...prev, agreeDataShare: e.target.checked }))}
                    />
                    <span>
                      我同意将本企业账号下的设备及订单数据，在理光内部用于服务质量改进与统计分析。
                    </span>
                  </label>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-3 text-[11px] text-amber-900 space-y-1">
                  <div className="font-semibold">
                    启用提醒示意（对应“长期未登录触发短信/邮件激活”）
                  </div>
                  <div>
                    完成勾选后系统会记录启用时间，若 90 天未登录，将自动向上方联系人发送短信 / 邮件提醒，提示重新激活门户账号。
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                    onClick={() => {
                      setError('');
                      setStep(1);
                    }}
                    disabled={submitting}
                  >
                    返回修改注册信息
                  </button>
                  <div className="flex items-center gap-3">
                    {error && (
                      <div className="text-[11px] text-red-600 max-w-[220px] text-right">
                        {error}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
                    >
                      {submitting ? '提交中…' : '同意并进入首页'}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface RoleLandingProps {
  onSelect: (role: UserRole) => void;
  onCancel: () => void;
}

const RoleLanding: React.FC<RoleLandingProps> = ({ onSelect, onCancel }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 flex items-center justify-center px-4 text-slate-900">
      <div className="w-full max-w-6xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Ricoh Customer Portal
            </div>
            <h1 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              请选择您的角色，开启专属门户体验
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              不同身份将看到不同的首页、功能与内容，请先确认您在理光生态中的角色。
            </p>
          </div>
          <button
            type="button"
            className="text-xs text-slate-500 hover:text-slate-800 underline md:mb-1"
            onClick={onCancel}
          >
            返回登录
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div
            className="group rounded-2xl border border-slate-200 bg-white p-5 cursor-pointer hover:border-red-500 hover:shadow-md transition"
            onClick={() => onSelect(UserRole.NB)}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-sky-600">
                <Building2 size={18} />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-sky-500">
                  Customer
                </div>
                <div className="text-lg font-semibold text-slate-900">
                  普通客户
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-1.5">
              <p>适用于准备与理光合作或已签约的企业管理员与采购负责人。</p>
              <p>可查看专属价格、促销与租赁套餐，在线管理设备与服务。</p>
            </div>
            <div className="mt-4 text-[11px] text-slate-500">
              点击进入，以“企业客户”身份创建门户账号。
            </div>
          </div>
          <div
            className="group rounded-2xl border border-slate-200 bg-white p-5 cursor-pointer hover:border-red-500 hover:shadow-md transition"
            onClick={() => onSelect(UserRole.DISTRIBUTOR)}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-amber-600">
                <Handshake size={18} />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-amber-500">
                  Dealer
                </div>
                <div className="text-lg font-semibold text-slate-900">
                  经销商
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-1.5">
              <p>适用于理光授权二级经销商及代理商的销售与管理团队。</p>
              <p>可访问渠道政策、商机报备、培训学院与物料下载等专区。</p>
            </div>
            <div className="mt-4 text-[11px] text-slate-500">
              点击进入，以“经销商”身份提交开户申请。
            </div>
          </div>
          <div
            className="group rounded-2xl border border-slate-200 bg-white p-5 cursor-pointer hover:border-red-500 hover:shadow-md transition"
            onClick={() => onSelect(UserRole.PARTNER_SI)}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-emerald-600">
                <Layers size={18} />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-emerald-500">
                  SI Partner
                </div>
                <div className="text-lg font-semibold text-slate-900">
                  系统集成商
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-1.5">
              <p>适用于系统集成商、解决方案合作伙伴与生态技术伙伴。</p>
              <p>可报名成为理光集成商，获取技术资料、联合方案与售前支持。</p>
            </div>
            <div className="mt-4 text-[11px] text-slate-500">
              点击进入，以“合作伙伴”身份登记并提交审核信息。
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-500">
          如您代表最终使用企业，请选择“注册客户”；如您负责渠道销售或集成，请选择相应渠道 / 合作伙伴入口。
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const savedRole = localStorage.getItem('user_identity') as UserRole;
      if (savedRole && !Object.values(UserRole).includes(savedRole)) {
        console.warn('Detected invalid role in storage, clearing...', savedRole);
        localStorage.removeItem('user_identity');
        return MOCK_USERS[UserRole.CUSTOMER];
      }
    } catch (e) {
      console.error('Identity restoration failed:', e);
    }
    const savedRole = localStorage.getItem('user_identity') as UserRole;
    return (savedRole && MOCK_USERS[savedRole]) ? MOCK_USERS[savedRole] : MOCK_USERS[UserRole.CUSTOMER];
  });
  const [isRegistered, setIsRegistered] = useState<boolean>(() => {
    try {
      return localStorage.getItem('rc_onboarded') === '1';
    } catch {
      return false;
    }
  });
  const [cartItems, setCartItems] = useState<{ product: Product; qty: number }[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [forceShowRegister, setForceShowRegister] = useState(false);
  const [showRoleLanding, setShowRoleLanding] = useState(false);
  const [preselectedRole, setPreselectedRole] = useState<UserRole | null>(null);

  useEffect(() => {
    initGemini();
    try {
      const raw = localStorage.getItem('rc_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const validItems = parsed.filter(item => item && item.product && item.product.id);
          setCartItems(validItems);
        }
      } else {
        import('./constants').then(({ PRODUCTS }) => {
          if (PRODUCTS && PRODUCTS.length >= 2) {
            setCartItems([
              { product: PRODUCTS[0], qty: 1 },
              { product: PRODUCTS[1], qty: 2 }
            ]);
          }
        });
      }
    } catch (e) {
      console.error('Cart initialization failed:', e);
      setCartItems([]);
    }
    (window as any).__addToCart = (p: Product) => handleAddToCart(p);
  }, []);

  const handleRoleChange = (
    role: UserRole,
    companyNameOverride?: string,
    options?: { registeredOverride?: boolean }
  ) => {
    localStorage.setItem('user_identity', role);
    if (options && typeof options.registeredOverride === 'boolean') {
      setIsRegistered(options.registeredOverride);
      try {
        localStorage.setItem('rc_onboarded', options.registeredOverride ? '1' : '0');
      } catch {}
    }
    const baseUser = MOCK_USERS[role] || MOCK_USERS[UserRole.VISITOR];
    setCurrentUser(
      companyNameOverride && role !== UserRole.VISITOR
        ? { ...baseUser, company: companyNameOverride }
        : baseUser
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setForceShowRegister(false);
  };

  useEffect(() => {
    try {
      localStorage.setItem('rc_cart', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const idx = prev.findIndex(it => it.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { product: next[idx].product, qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, qty: 1 }];
    });
    alert('已加入购物车');
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(it => it.product.id !== id));
  };

  const handleClearCart = () => setCartItems([]);

  const handleUpdateQty = (id: string, qty: number) => {
    setCartItems(prev => {
      const next = prev.map(it => it.product.id === id ? { ...it, qty } : it);
      return next.filter(it => it.qty > 0);
    });
  };

  const frontendRole = deriveFrontendRole(currentUser.role, isRegistered);

  return (
    <Router>
      <>
        {!isLoggedIn ? (
          forceShowRegister ? (
            showRoleLanding ? (
              <RoleLanding
                onSelect={(role) => {
                  setPreselectedRole(role);
                  setShowRoleLanding(false);
                }}
                onCancel={() => {
                  setShowRoleLanding(false);
                  setForceShowRegister(false);
                }}
              />
            ) : (
              <Onboarding
                initialRole={preselectedRole ?? undefined}
                onComplete={(data) => {
                  try {
                    localStorage.setItem('rc_onboarded', '1');
                    localStorage.setItem('rc_registration', JSON.stringify(data));
                    localStorage.setItem('rc_privacy_accepted_at', new Date().toISOString());
                    localStorage.setItem('rc_privacy_agree_share', data.agreeDataShare ? '1' : '0');
                  } catch {}
                  setIsRegistered(true);
                  handleRoleChange(data.role, data.companyName);
                  setIsLoggedIn(true);
                  setForceShowRegister(false);
                  setShowRoleLanding(false);
                  setPreselectedRole(null);
                }}
              />
            )
          ) : (
            <Login 
              onLogin={() => setIsLoggedIn(true)} 
              onSwitchToRegister={() => {
                setPreselectedRole(UserRole.NB);
                setForceShowRegister(true);
                setShowRoleLanding(true);
              }}
            />
          )
        ) : (
          <>
            <Layout
              user={currentUser}
              onLogout={handleLogout}
              cartCount={cartItems.reduce((s, it) => s + it.qty, 0)}
              frontRole={frontendRole}
            >
              <Routes>
              <Route path="/" element={<Home user={currentUser} />} />
              <Route
                path="/home/news"
                element={<NewsActivities user={currentUser} />}
              />
              
              <Route path="/solutions" element={<Solutions userRole={currentUser.role} view="industry" />} />
              <Route path="/solutions/industry" element={<Solutions userRole={currentUser.role} view="industry" />} />
              <Route path="/solutions/cases" element={<Solutions userRole={currentUser.role} view="cases" />} />
              <Route path="/solutions/os-center" element={<Solutions userRole={currentUser.role} view="os" />} />
              <Route path="/solutions/os/hybrid-workplace" element={<HybridWorkplace />} />
              <Route path="/solutions/managed-print/:id" element={<ManagedPrintSolutionDetail />} />
              <Route path="/solutions/cases/:id" element={<SolutionCaseDetail />} />
              <Route path="/solutions/dealers" element={<DealerLocator />} />
              <Route path="/solutions/product-compare" element={<ProductComparePage />} />
              <Route path="/eshop" element={<EShop user={currentUser} onAddToCart={handleAddToCart} />} />
              <Route path="/eshop/products" element={<EShop user={currentUser} onAddToCart={handleAddToCart} />} />
              <Route path="/marketing/:id" element={<EshopMarketingDetail />} />
              <Route path="/eshop/marketing/:id" element={<EshopMarketingDetail />} />
              <Route path="/eshop/promo/:id" element={<EshopProductPromoDetail />} />
              <Route path="/eshop/cart" element={<Cart items={cartItems} onRemove={handleRemoveFromCart} onClear={handleClearCart} onUpdateQty={handleUpdateQty} onAddToCart={handleAddToCart} />} />
              <Route path="/customer-wiki" element={<CustomerWiki />} />
              <Route path="/customer-wiki/selection" element={<CustomerWiki initialView="selection" />} />
              <Route path="/customer-wiki/scenarios" element={<CustomerWiki initialView="scenarios" />} />
              <Route path="/customer-wiki/products" element={<CustomerWiki initialView="products" />} />
              <Route path="/customer-wiki/products/:id" element={<CustomerWikiProductDetail />} />
              <Route path="/customer-wiki/guides" element={<CustomerWiki initialView="guides" />} />
              <Route path="/customer-wiki/videos" element={<CustomerWiki initialView="videos" />} />
              <Route path="/customer-wiki/qualifications" element={<CustomerWiki initialView="qualifications" />} />
              <Route path="/contact/dealer" element={<ContactDealerApplication />} />
              <Route path="/contact/product" element={<ContactProductInquiry />} />
              <Route path="/contact/warranty" element={<ContactWarrantyRequest />} />
              <Route path="/contact/recycle" element={<ContactRecycleRequest />} />
              <Route path="/contact/activity-registration" element={<ActivityRegistration />} />
              <Route path="/partner/eco-partner" element={<EcoPartnerSupport />} />

              <Route
                path="/service"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可访问服务中心，查看报修记录与合同等内容。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/contract"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可查看合同与发票等服务信息。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/knowledge"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可访问服务知识库与操作指引。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/partner"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可查看服务协同与合作支持内容。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/videos"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可观看产品与服务视频教程。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/videos/:id"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可观看产品与服务视频教程。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              
              <Route
                path="/partner"
                element={
                  frontendRole === 'DEALER_SI'
                    ? <PartnerZone userRole={currentUser.role} />
                    : <Navigate to="/" replace />
                }
              />
              <Route
                path="/partner/learning"
                element={
                  frontendRole === 'DEALER_SI'
                    ? <LearningCenter />
                    : <Navigate to="/" replace />
                }
              />
              
              <Route
                path="/profile"
                element={
                  frontendRole === 'VISITOR'
                    ? (
                      <RequireLogin message="登录后可访问个人中心，管理设备、订单与消息等信息。" />
                    )
                    : frontendRole === 'INTERNAL_SALES'
                      ? (
                        <RequireLogin message="内部销售视角下暂不开放个人中心入口，请切换其他角色体验。" />
                      )
                      : <Profile user={currentUser} />
                }
              />
              
              <Route path="/search" element={<Search />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <RoleSwitcher
            currentRole={currentUser.role}
            onChange={(role, opts) => handleRoleChange(role, undefined, opts)}
          />
          </>
        )}
        {isLoggedIn && <GeminiAssistant userRole={currentUser.role} />}
      </>
    </Router>
  );
};

export default App;
