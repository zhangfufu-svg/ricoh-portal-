import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import GeminiAssistant from './components/GeminiAssistant';
import RoleSwitcher from './components/RoleSwitcher';
import { User, UserRole, Product } from './types';
import { initGemini } from './services/geminiService';

// Pages
import Home from './pages/Home';
import Solutions from './pages/Solutions';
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
}

interface OnboardingProps {
  onComplete: (data: RegistrationData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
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
    role: UserRole.NB,
    agreePrivacy: false,
    agreeDataShare: false
  });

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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-10 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-2xl md:text-3xl font-bold text-gray-900">
              企业安全注册与隐私合规启用
            </div>
            <div className="mt-2 text-xs md:text-sm text-gray-500">
              先完成企业实名认证与隐私条款确认，再进入理光中国客户门户首页
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs md:text-sm">
          <div className="flex-1 flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700'}`}>
              1
            </div>
            <div>
              <div className="font-semibold">企业安全注册</div>
                <div className="text-[11px] text-gray-500">
                对接工商数据，上传证照，区分新客户 / 已签约客户身份
                </div>
            </div>
          </div>
          <div className="h-px w-10 bg-gray-200" />
          <div className="flex-1 flex items-center gap-2 opacity-90">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700'}`}>
              2
            </div>
            <div>
              <div className="font-semibold">隐私条款与账号启用</div>
              <div className="text-[11px] text-gray-500">
                告知隐私条款，记录勾选与启用时间，进入门户
              </div>
            </div>
          </div>
        </div>

        {step === 1 && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-1">
                  企业名称
                </div>
                <input
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  value={form.companyName}
                  onChange={e => setForm(prev => ({ ...prev, companyName: e.target.value }))}
                  placeholder="请输入工商登记的企业全称"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-1">
                  统一社会信用代码
                </div>
                <input
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  value={form.socialCreditCode}
                  onChange={e => setForm(prev => ({ ...prev, socialCreditCode: e.target.value.toUpperCase() }))}
                  placeholder="示例：9131XXXXXXXXXXXXXX"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-1">
                  营业执照（示意上传）
                </div>
                <label className="w-full flex items-center justify-between rounded-xl border border-dashed border-gray-300 px-3 py-2 text-xs text-gray-500 hover:border-red-400 hover:text-red-600 cursor-pointer">
                  <span>{form.licenseFileName || '点击上传营业执照扫描件（仅用于演示）'}</span>
                  <span className="px-2 py-1 rounded-lg bg-gray-100 text-gray-700 text-[11px]">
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
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-1">
                  企业管理员 / 联系人姓名
                </div>
                <input
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  value={form.contactName}
                  onChange={e => setForm(prev => ({ ...prev, contactName: e.target.value }))}
                  placeholder="请输入姓名"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-semibold text-gray-600 mb-1">
                    手机号
                  </div>
                  <input
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={form.contactPhone}
                    onChange={e => setForm(prev => ({ ...prev, contactPhone: e.target.value }))}
                    placeholder="用于接收验证码与激活通知"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-600 mb-1">
                    邮箱
                  </div>
                  <input
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={form.contactEmail}
                    onChange={e => setForm(prev => ({ ...prev, contactEmail: e.target.value }))}
                    placeholder="例如 it-admin@company.com"
                  />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-2">
                  客户类型（用于区分 新客户 / 已签约客户 / 经销商 / 合作伙伴）
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      form.role === UserRole.NB
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 bg-gray-50 hover:border-red-300 hover:text-red-700'
                    }`}
                    onClick={() => setForm(prev => ({ ...prev, role: UserRole.NB }))}
                  >
                    <div className="font-semibold">注册客户</div>
                    <div className="text-[11px] text-gray-500">
                      浏览促销与租赁套餐 · 在线下单
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      form.role === UserRole.DISTRIBUTOR
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 bg-gray-50 hover:border-red-300 hover:text-red-700'
                    }`}
                    onClick={() => setForm(prev => ({ ...prev, role: UserRole.DISTRIBUTOR }))}
                  >
                    <div className="font-semibold">经销商/代理商</div>
                    <div className="text-[11px] text-gray-500">
                      商机报备 · 学院 · 物料下载
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      form.role === UserRole.PARTNER_SI
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 bg-gray-50 hover:border-red-300 hover:text-red-700'
                    }`}
                    onClick={() => setForm(prev => ({ ...prev, role: UserRole.PARTNER_SI }))}
                  >
                    <div className="font-semibold">合作伙伴</div>
                    <div className="text-[11px] text-gray-500">
                      系统集成商 · 报名成为理光集成商
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div className="space-y-3 text-[11px] md:text-xs leading-relaxed text-gray-600 bg-gray-50 border border-gray-100 rounded-2xl p-4 md:p-5">
              <div className="text-xs md:text-sm font-semibold text-gray-800 mb-1">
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

            <div className="space-y-4">
              <div className="space-y-2 text-xs text-gray-700">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-3.5 w-3.5 rounded border-gray-300 text-red-600 focus:ring-red-500"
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
                    className="mt-0.5 h-3.5 w-3.5 rounded border-gray-300 text-red-600 focus:ring-red-500"
                    checked={form.agreeDataShare}
                    onChange={e => setForm(prev => ({ ...prev, agreeDataShare: e.target.checked }))}
                  />
                  <span>
                    我同意将本企业账号下的设备及订单数据，在理光内部用于服务质量改进与统计分析。
                  </span>
                </label>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-3 text-[11px] text-amber-800 space-y-1">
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
                  className="text-xs font-semibold text-gray-500 hover:text-gray-800"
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
          </div>
        )}

        {error && step === 1 && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="flex items-center justify-end pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold bg-red-600 text-white hover:bg-red-700 shadow-sm"
            >
              下一步：隐私条款与启用
            </button>
          </div>
        )}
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

  // Only require registration for non-CUSTOMER roles
  const shouldShowOnboarding = !isRegistered && currentUser.role !== UserRole.CUSTOMER;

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

  const handleRoleChange = (role: UserRole, companyNameOverride?: string) => {
    localStorage.setItem('user_identity', role);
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

  return (
    <Router>
      {!isLoggedIn ? (
        (forceShowRegister || shouldShowOnboarding) ? (
          <Onboarding onComplete={(data) => {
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
          }} />
        ) : (
          <Login 
            onLogin={() => setIsLoggedIn(true)} 
            onSwitchToRegister={() => setForceShowRegister(true)}
          />
        )
      ) : (
        <>
          <Layout user={currentUser} onLogout={handleLogout} cartCount={cartItems.reduce((s, it) => s + it.qty, 0)}>
            <Routes>
              <Route path="/" element={<Home user={currentUser} />} />
              <Route
                path="/home/news"
                element={<NewsActivities user={currentUser} />}
              />
              
              <Route path="/solutions" element={<Solutions userRole={currentUser.role} />} />
              <Route path="/solutions/dealers" element={<DealerLocator />} />
              
              <Route path="/eshop" element={<EShop user={currentUser} onAddToCart={handleAddToCart} />} />
              <Route path="/eshop/cart" element={<Cart items={cartItems} onRemove={handleRemoveFromCart} onClear={handleClearCart} onUpdateQty={handleUpdateQty} onAddToCart={handleAddToCart} />} />
              
              <Route
                path="/service"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可访问服务中心，查看报修记录与合同等内容。" />
                    : <Service userRole={currentUser.role} />
                }
              />
              <Route
                path="/service/repair"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可提交报修并查看处理进度。" />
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
                  currentUser.role === UserRole.PARTNER_SI || currentUser.role === UserRole.DISTRIBUTOR
                    ? <PartnerZone userRole={currentUser.role} />
                    : <Navigate to="/" replace />
                }
              />
              <Route
                path="/partner/learning"
                element={
                  currentUser.role === UserRole.PARTNER_SI || currentUser.role === UserRole.DISTRIBUTOR
                    ? <LearningCenter />
                    : <Navigate to="/" replace />
                }
              />
              
              <Route
                path="/profile"
                element={
                  currentUser.role === UserRole.VISITOR
                    ? <RequireLogin message="登录后可访问个人中心，管理设备、订单与消息等信息。" />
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
          <GeminiAssistant userRole={currentUser.role} />
          <RoleSwitcher currentRole={currentUser.role} onChange={role => handleRoleChange(role)} />
        </>
      )}
    </Router>
  );
};

export default App;
