import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, UserRole } from '../types';
import { MY_DEVICES, ORDERS_DATA } from '../constants';
import { BarChart } from 'recharts';
import { Printer, AlertTriangle, CheckCircle, Camera, Edit2, Save, X, Award, FileText, Truck, Bell, MessageSquare, Clock, Settings } from 'lucide-react';

interface ProfileProps {
    user: User;
}

type ProfileTabId = 'devices' | 'orders';

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<ProfileTabId>(user.role === UserRole.DISTRIBUTOR ? 'orders' : 'devices');
  const [isEditing, setIsEditing] = useState(false);
  const [showPointsPanel, setShowPointsPanel] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [points, setPoints] = useState(2480);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [feedbackForm, setFeedbackForm] = useState({
    type: '建议',
    contact: '',
    content: ''
  });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [loyaltyHint, setLoyaltyHint] = useState<string | null>(null);
  const [lastLogin] = useState('2025-12-20');
  const [showBuybackDialog, setShowBuybackDialog] = useState(false);
  const [buybackDevice, setBuybackDevice] = useState<(typeof MY_DEVICES)[number] | null>(null);
  type ShippingAddress = {
    id: string;
    consignee: string;
    phone: string;
    detail: string;
    isDefault: boolean;
    tag?: string;
  };
  const ADDRESS_KEY = 'rc_shipping_addresses';
  const [addressBook, setAddressBook] = useState<ShippingAddress[]>([]);
  const [addressDraft, setAddressDraft] = useState<{ consignee: string; phone: string; detail: string }>({
    consignee: '',
    phone: '',
    detail: ''
  });
  const [addressError, setAddressError] = useState('');
  const [profileData, setProfileData] = useState({
      name: user.name,
      company: user.company,
      email: user.email || 'alfred@example.com',
      phone: '13800138000',
      address: '上海市黄浦区南京东路123号'
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const rawTab = params.get('tab');
    if (rawTab === 'devices' || rawTab === 'orders') {
      setActiveTab(rawTab);
    } else if (rawTab === 'workorders') {
      setActiveTab('orders');
    }
  }, [location.search]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      const stored = window.localStorage.getItem(ADDRESS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setAddressBook(parsed);
          return;
        }
      }
    } catch {
    }
    setAddressBook([
      {
        id: 'addr-default',
        consignee: '陈大卫',
        phone: '13500000000',
        detail: '上海市黄浦区中山东一路18号 外滩中心 25楼 数字化办公部',
        isDefault: true,
        tag: '总部'
      },
      {
        id: 'addr-branch',
        consignee: '王晓梅',
        phone: '13900000000',
        detail: '苏州市工业园区独墅湖高教区 XX 路 88 号 办公中心',
        isDefault: false,
        tag: '分公司'
      }
    ]);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(ADDRESS_KEY, JSON.stringify(addressBook));
    } catch {
    }
  }, [addressBook]);

  useEffect(() => {
    setProfileData(prev => ({
      ...prev,
      name: user.name,
      company: user.company,
      email: user.email || prev.email
    }));
  }, [user]);

  const handleLoyaltyAction = (taskKey: string, delta: number, description: string) => {
    setCompletedTasks(prevTasks => {
      if (prevTasks.includes(taskKey)) {
        setLoyaltyHint('本次演示中该操作仅可完成一次，已无法重复获取积分。');
        return prevTasks;
      }
      setPoints(prev => prev + delta);
      setLoyaltyHint(`已完成${description}，本次演示为您增加 ${delta} 积分。`);
      return [...prevTasks, taskKey];
    });
  };

  const getRoleName = (role: string) => {
    switch(role) {
      case UserRole.NB: return '二级经销商';
      case UserRole.CUSTOMER: return '大客户';
      case UserRole.DISTRIBUTOR: return '一级经销商';
      case UserRole.PARTNER_SI: return '系统集成商';
      case UserRole.SALES: return '销售';
      case UserRole.VISITOR:
      default:
        return '访客';
    }
  };

  const personalizedRecommendations: Partial<Record<UserRole, Array<{ id: string; title: string; desc: string; icon: React.ReactNode }>>> = {
    [UserRole.NB]: [
      { id: 'R1', title: '新客户办公入门包', desc: '热门机型 + 安装配置支持', icon: <Printer className="text-blue-600" /> },
      { id: 'R2', title: '自助报修入口', desc: '提交报修并查看处理进度', icon: <Settings className="text-green-600" /> },
    ],
    [UserRole.CUSTOMER]: [
      { id: 'R1', title: '行业解决方案专区', desc: '快速定位可落地方案', icon: <BarChart className="text-purple-600" /> },
      { id: 'R2', title: '产品服务支持', desc: '报修、知识库与远程支持入口', icon: <Printer className="text-red-600" /> },
    ],
    [UserRole.DISTRIBUTOR]: [
      { id: 'R1', title: '商机报备系统', desc: '快速提交报备并跟踪状态', icon: <Award className="text-yellow-600" /> },
      { id: 'R2', title: '学院', desc: '学习课程与考证入口', icon: <BarChart className="text-blue-600" /> },
    ],
    [UserRole.PARTNER_SI]: [
      { id: 'R1', title: '商机报备系统', desc: '快速提交报备并跟踪状态', icon: <Award className="text-yellow-600" /> },
      { id: 'R2', title: '学院', desc: '学习课程与考证入口', icon: <BarChart className="text-blue-600" /> },
    ]
  };

  const isCustomer = user.role === UserRole.CUSTOMER;
  const isNB = user.role === UserRole.NB;
  const isDistributor = user.role === UserRole.DISTRIBUTOR;
  const isPartner = user.role === UserRole.PARTNER_SI;
  const isDealer = isDistributor || isPartner;

  const totalDevices = MY_DEVICES.length;
  const normalDevices = MY_DEVICES.filter(dev => dev.status === '正常').length;
  const warningDevices = MY_DEVICES.filter(dev => dev.status !== '正常').length;
  const accountUUID = user.id;

  const loyaltyTier =
    points >= 5000 ? '钻石' :
    points >= 2000 ? '金牌' :
    points >= 500 ? '银牌' :
    '成长中';

  let nextTierLabel = '';
  let nextTierGap: number | null = null;

  if (points < 500) {
    nextTierLabel = '银牌';
    nextTierGap = 500 - points;
  } else if (points < 2000) {
    nextTierLabel = '金牌';
    nextTierGap = 2000 - points;
  } else if (points < 5000) {
    nextTierLabel = '钻石';
    nextTierGap = 5000 - points;
  } else {
    nextTierGap = null;
  }

  const nextTierProgress = (() => {
    if (nextTierGap === null) {
      return 100;
    }
    const currentBase =
      points >= 5000 ? 5000 :
      points >= 2000 ? 2000 :
      points >= 500 ? 500 :
      0;
    const target =
      points >= 5000 ? 5000 :
      points >= 2000 ? 5000 :
      points >= 500 ? 2000 :
      500;
    if (target === currentBase) {
      return 100;
    }
    const value = Math.max(0, Math.min(1, (points - currentBase) / (target - currentBase)));
    return Math.round(value * 100);
  })();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
        <div id="account-info" className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col lg:flex-row items-start lg:items-center gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-bl-full -mr-8 -mt-8" />
            
            <div className="relative shrink-0 group">
                <img 
                    src={user.avatar} 
                    alt="Profile" 
                    className="w-32 h-32 rounded-full border-4 border-gray-50 object-cover shadow-sm transition-opacity group-hover:opacity-80" 
                />
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white drop-shadow-md" />
                </button>
                <div
                    className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 rounded-full border-4 border-white shadow-sm flex items-center justify-center"
                    title={user.role === UserRole.DISTRIBUTOR ? '金牌经销商' : user.role === UserRole.PARTNER_SI ? '金牌合作伙伴' : '金牌用户'}
                >
                    <Award size={18} className="text-white" />
                </div>
            </div>
            
            <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        {isEditing ? (
                            <div className="flex gap-2 items-center">
                                <input 
                                    className="text-3xl font-bold text-gray-900 border-b-2 border-red-600 focus:outline-none"
                                    value={profileData.name}
                                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                                />
                                <button onClick={() => setIsEditing(false)} className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"><Save size={16} /></button>
                                <button onClick={() => setIsEditing(false)} className="p-2 bg-gray-400 text-white rounded-full hover:bg-gray-500 transition-colors"><X size={16} /></button>
                            </div>
                        ) : (
                            <div className="flex gap-3 items-center">
                                <h1 className="text-3xl font-bold text-gray-900">{profileData.name}</h1>
                                <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-red-600 transition-colors"><Edit2 size={18} /></button>
                            </div>
                        )}
                        <p className="text-lg text-gray-500 flex items-center gap-2 mt-1">
                            {profileData.company} 
                            <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-xs font-bold uppercase tracking-wide border border-red-100">{getRoleName(user.role)}</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center justify-end gap-2 mb-1">
                          <button
                            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-red-600 transition-colors"
                            onClick={() => setShowSettingsPanel(true)}
                          >
                            <Settings size={14} />
                            账户设置
                          </button>
                          <div className="px-2 py-0.5 rounded-full bg-yellow-50 border border-yellow-200 text-[10px] font-bold text-yellow-700">
                            {isDealer ? '金牌经销商' : '金牌等级'}
                          </div>
                          {!isDealer && (
                            <div className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-bold text-blue-700">
                              云办公达人 Badge
                            </div>
                          )}
                        </div>
                        {!isDealer && (
                          <>
                            <div className="text-2xl font-black text-red-600">{points.toLocaleString()}</div>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">理光积分</div>
                            <button
                              className="text-[10px] text-red-600 font-bold mt-1 hover:underline"
                              onClick={() => setShowPointsPanel(true)}
                            >
                              查看积分获取与激活规则
                            </button>
                          </>
                        )}
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-100">
                    <div>
                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">注册邮箱</div>
                        {isEditing ? (
                          <input
                            className="text-sm font-medium text-gray-800 border-b border-red-200 focus:outline-none focus:border-red-500 bg-transparent"
                            value={profileData.email}
                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          />
                        ) : (
                          <div className="text-sm font-medium text-gray-800">{profileData.email}</div>
                        )}
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">联系电话</div>
                        {isEditing ? (
                          <input
                            className="text-sm font-medium text-gray-800 border-b border-red-200 focus:outline-none focus:border-red-500 bg-transparent"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          />
                        ) : (
                          <div className="text-sm font-medium text-gray-800">{profileData.phone}</div>
                        )}
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400 uppercase mb-1">联系地址</div>
                        {isEditing ? (
                          <input
                            className="text-sm font-medium text-gray-800 border-b border-red-200 focus:outline-none focus:border-red-500 bg-transparent w-full"
                            value={profileData.address}
                            onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                          />
                        ) : (
                          <div className="text-sm font-medium text-gray-800">{profileData.address}</div>
                        )}
                    </div>
                </div>

                {!isDealer && (
                  <>
                  <section id="loyalty-points" className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="text-xs font-bold text-gray-500 mb-1">
                            我的积分 · 客户忠诚度计划
                          </div>
                          <div className="text-sm text-gray-500">
                            通过登录、完善资料、参与活动，持续累积成长值。
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[11px] text-gray-400 mb-1">当前积分</div>
                          <div className="text-2xl font-black text-red-600 leading-none">
                            {points.toLocaleString()}
                          </div>
                          <div className="mt-1 inline-flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100">
                              等级：{loyaltyTier}
                            </span>
                            {nextTierGap !== null && nextTierGap > 0 && (
                              <span className="text-[10px] text-gray-400">
                                再获得 {nextTierGap} 分可升级至 {nextTierLabel}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[11px] text-gray-400">
                          <span>距离下一等级</span>
                          <span>{nextTierProgress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-600 transition-all"
                            style={{ width: `${nextTierProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                      <div className="text-xs font-bold text-gray-500 mb-1">可能的用户权益</div>
                      <ul className="space-y-1.5 text-xs text-gray-600">
                        <li>· 积分商城兑换周边或电子券（示意）</li>
                        <li>· 活动报名优先权与专属席位</li>
                        <li>· 高等级用户享受专属客户成功顾问</li>
                        <li>· 设备续保、耗材采购的特别优惠入口</li>
                      </ul>
                      <button
                        type="button"
                        onClick={() => setShowPointsPanel(true)}
                        className="mt-1 inline-flex items-center justify-center px-4 py-2 rounded-full text-[11px] font-bold bg-red-600 text-white hover:bg-red-700 transition-colors w-full"
                      >
                        查看积分成长规则与获取方式
                      </button>
                    </div>
                  </section>
                  <section id="shipping-address-book" className="mt-6 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">
                          邮寄地址簿
                        </div>
                        <div className="text-sm text-gray-500">
                          维护纸质发票邮寄地址，后续在发票申请时即可一键选择。
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                      {addressBook.map(addr => (
                        <div
                          key={addr.id}
                          className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50/60"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-bold text-gray-900">
                                {addr.consignee}
                              </span>
                              <span className="text-xs text-gray-500">
                                {addr.phone}
                              </span>
                              {addr.isDefault && (
                                <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100">
                                  默认
                                </span>
                              )}
                              {addr.tag && (
                                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold border border-gray-200">
                                  {addr.tag}
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-gray-600">
                              {addr.detail}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {!addr.isDefault && (
                              <button
                                type="button"
                                onClick={() =>
                                  setAddressBook(prev =>
                                    prev.map(a => ({
                                      ...a,
                                      isDefault: a.id === addr.id
                                    }))
                                  )
                                }
                                className="px-3 py-1 rounded-full border border-gray-200 text-[11px] font-bold text-gray-600 hover:border-ricoh-red hover:text-ricoh-red transition-colors bg-white"
                              >
                                设为默认
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm('确定删除该邮寄地址吗？')) {
                                  setAddressBook(prev => prev.filter(a => a.id !== addr.id));
                                }
                              }}
                              className="px-3 py-1 rounded-full border border-gray-200 text-[11px] font-bold text-gray-500 hover:border-ricoh-red hover:text-ricoh-red transition-colors bg-white"
                            >
                              删除
                            </button>
                          </div>
                        </div>
                      ))}
                      {addressBook.length === 0 && (
                        <div className="text-xs text-gray-400">
                          暂无邮寄地址，请在下方添加一个。
                        </div>
                      )}
                    </div>
                    <div className="pt-4 border-t border-dashed border-gray-200 space-y-3 mt-4">
                      {addressError && (
                        <div className="text-[11px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                          {addressError}
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <div className="text-[11px] text-gray-600 mb-1">收件人</div>
                          <input
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                            value={addressDraft.consignee}
                            onChange={e =>
                              setAddressDraft(prev => ({
                                ...prev,
                                consignee: e.target.value
                              }))
                            }
                            placeholder="姓名"
                          />
                        </div>
                        <div>
                          <div className="text-[11px] text-gray-600 mb-1">联系电话</div>
                          <input
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                            value={addressDraft.phone}
                            onChange={e =>
                              setAddressDraft(prev => ({
                                ...prev,
                                phone: e.target.value
                              }))
                            }
                            placeholder="用于物流联系"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-gray-600 mb-1">邮寄地址</div>
                        <textarea
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red min-h-[64px]"
                          value={addressDraft.detail}
                          onChange={e =>
                            setAddressDraft(prev => ({
                              ...prev,
                              detail: e.target.value
                            }))
                          }
                          placeholder="省市区 + 街道 + 楼宇/门牌号"
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            const missing: string[] = [];
                            if (!addressDraft.consignee.trim()) missing.push('收件人');
                            if (!addressDraft.phone.trim()) missing.push('联系电话');
                            if (!addressDraft.detail.trim()) missing.push('邮寄地址');
                            if (missing.length) {
                              setAddressError(`请完整填写：${missing.join('、')}`);
                              return;
                            }
                            setAddressError('');
                            setAddressBook(prev => {
                              const list = prev.length ? prev : [];
                              const addr: ShippingAddress = {
                                id: `addr-${Date.now()}`,
                                consignee: addressDraft.consignee.trim(),
                                phone: addressDraft.phone.trim(),
                                detail: addressDraft.detail.trim(),
                                isDefault: list.length === 0,
                                tag: list.length === 0 ? '默认' : undefined
                              };
                              return [...list, addr];
                            });
                            setAddressDraft({ consignee: '', phone: '', detail: '' });
                          }}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-bold bg-ricoh-red text-white hover:bg-red-700 transition-colors"
                        >
                          添加邮寄地址
                        </button>
                      </div>
                    </div>
                  </section>
                  </>
                )}
            </div>
        </div>

        <div className="flex border-b border-gray-200">
            {[
                { id: 'devices' as ProfileTabId, name: '设备仪表盘', icon: <Printer size={18} /> },
                ...(isDealer ? [] : [
                  { id: 'orders' as ProfileTabId, name: '订单记录', icon: <Truck size={18} /> }
                ]),
            ].map((tab: { id: ProfileTabId; name: string; icon: React.ReactNode }) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all border-b-2 ${
                        activeTab === tab.id
                            ? 'border-red-600 text-red-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                    }`}
                >
                    {tab.icon}
                    {tab.name}
                </button>
            ))}
        </div>

        <div className="animate-fade-in">
            {activeTab === 'devices' && (
                <div id="devices-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-5">
                            <div className="flex items-center justify-between">
                              <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                  <Printer className="text-red-600" /> 设备仪表盘
                                </h2>
                                <p className="text-xs text-gray-500 mt-1">
                                  当前账号 UUID 下的设备列表，仅展示已绑定设备
                                </p>
                                <p className="text-[11px] text-gray-400 mt-1 font-mono">
                                  账号 UUID: {accountUUID}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-[10px] font-bold rounded">
                                  已绑定: {totalDevices} 台
                                </span>
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded">
                                  正常: {normalDevices} 台
                                </span>
                                <span className="px-2 py-1 bg-red-100 text-red-700 text-[10px] font-bold rounded">
                                  预警: {warningDevices} 台
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {MY_DEVICES.map(dev => (
                                    <div key={dev.id} className="p-5 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md transition-all">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{dev.name}</h3>
                                                <p className="text-xs text-gray-400 font-mono mt-0.5">S/N: {dev.sn}</p>
                                            </div>
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                                dev.status === '正常' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700 animate-pulse'
                                            }`}>
                                                {dev.status}
                                            </span>
                                        </div>
                                        
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-gray-500">黑色墨粉 (K)</span>
                                                <span className="font-bold">{dev.toner.black}%</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                <div className={`h-full transition-all duration-1000 ${dev.toner.black < 10 ? 'bg-red-600' : 'bg-black'}`} style={{width: `${dev.toner.black}%`}} />
                                            </div>
                                        </div>
                                        
                                        {dev.alerts.length > 0 && (
                                            <div className="mt-4 p-2 bg-red-50 rounded-lg flex items-center gap-2 text-xs text-red-600 font-medium">
                                                <AlertTriangle size={14} /> {dev.alerts[0]}
                                            </div>
                                        )}

                                        <div className="mt-4 flex items-center justify-between gap-3">
                                          {isDealer ? (
                                            <button
                                              onClick={() => {
                                                setBuybackDevice(dev);
                                                setShowBuybackDialog(true);
                                              }}
                                              className="flex-1 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                                            >
                                              申请回购（客户）
                                            </button>
                                          ) : (
                                            <>
                                              <button
                                                onClick={() => {
                                                  setBuybackDevice(dev);
                                                  setShowBuybackDialog(true);
                                                }}
                                                className="flex-1 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                                              >
                                                申请回购
                                              </button>
                                              <button
                                                onClick={() => navigate(`/eshop?q=${encodeURIComponent(dev.name)}%20墨粉`)}
                                                className="flex-1 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:border-red-200 hover:text-red-600 transition-colors"
                                              >
                                                去商城补货
                                              </button>
                                            </>
                                          )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            )}

            {activeTab === 'orders' && (
                <div id="orders-section" className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                    <h2 className="text-2xl font-bold mb-6">{isDealer ? '渠道订单' : '我的订单'}</h2>
                    <div className="space-y-4">
                        {ORDERS_DATA.map(order => (
                            <div key={order.id} className="flex items-center justify-between p-6 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                                        <FileText size={32} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-lg">{order.items.join(', ')}</div>
                                        <div className="text-sm text-gray-400 mt-1">订单号: {order.id} | {order.date}</div>
                                        <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                            <Truck size={14} /> 物流单号: {order.tracking}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right space-y-2">
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold ${order.status === '已交付' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                        {order.status}
                                    </div>
                                    <button
                                      onClick={() => navigate(`/eshop?view=management&tab=logistics&tracking=${encodeURIComponent(order.tracking)}`)}
                                      className="text-sm font-bold text-red-600 hover:underline block w-full text-right"
                                    >
                                      查看物流
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            
        </div>
        {!isDealer && showPointsPanel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => {
                setShowPointsPanel(false);
                setLoyaltyHint(null);
              }}
            />
            <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 space-y-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">积分与激活体系示意</h3>
                <button
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                  onClick={() => {
                    setShowPointsPanel(false);
                    setLoyaltyHint(null);
                  }}
                >
                  关闭
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="font-bold text-gray-500">积分获取途径与入口</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-gray-900 text-xs">每日登录签到</div>
                        <div className="text-[11px] text-gray-500">登录后在个人中心积分区点击签到入口。</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLoyaltyAction('checkin', 10, '每日登录签到')}
                        disabled={completedTasks.includes('checkin')}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold ${
                          completedTasks.includes('checkin')
                            ? 'bg-gray-200 text-gray-400 cursor-default'
                            : 'bg-red-600 text-white hover:bg-red-700'
                        }`}
                      >
                        {completedTasks.includes('checkin') ? '今日已签到' : '模拟签到 +10 分'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-gray-900 text-xs">完善企业资料</div>
                        <div className="text-[11px] text-gray-500">在账号信息区域补充公司、地址等基础信息。</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLoyaltyAction('profile-complete', 20, '完善企业资料')}
                        disabled={completedTasks.includes('profile-complete')}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold ${
                          completedTasks.includes('profile-complete')
                            ? 'bg-gray-200 text-gray-400 cursor-default'
                            : 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                        }`}
                      >
                        {completedTasks.includes('profile-complete') ? '已完成资料完善' : '模拟资料完善 +20 分'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-gray-900 text-xs">报名并参加官方活动</div>
                        <div className="text-[11px] text-gray-500">在活动详情页完成报名并签到入场。</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLoyaltyAction('event-join', 50, '报名并参加活动')}
                        disabled={completedTasks.includes('event-join')}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold ${
                          completedTasks.includes('event-join')
                            ? 'bg-gray-200 text-gray-400 cursor-default'
                            : 'bg-orange-500 text-white hover:bg-orange-600'
                        }`}
                      >
                        {completedTasks.includes('event-join') ? '本次活动已记分' : '模拟活动签到 +50 分'}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="font-bold text-gray-500 mb-2">等级与特效</div>
                  <ul className="space-y-1">
                    <li>· 银牌：累计 ≥ 500 分，银色头像环</li>
                    <li>· 金牌：累计 ≥ 2,000 分，金色头像环 + Badge</li>
                    <li>· 钻石：累计 ≥ 5,000 分，专属页面动效</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 md:col-span-2">
                  <div className="font-bold text-gray-500 mb-2">激活体系 (系统触发示意)</div>
                  <p>
                    如用户连续 30 天未登录，则系统根据 CRM 中预留的手机/邮箱自动触发一次激活提醒（短信/邮件），引导其回访 Portal 并领取小额积分奖励。
                  </p>
                  <p className="mt-2 text-[11px] text-gray-400">
                    当前演示用户最近一次登录时间为 {lastLogin}，仅用于前端展示说明，不会真实发送任何通知。
                  </p>
                </div>
                {loyaltyHint && (
                  <div className="md:col-span-2 text-[11px] text-green-700 bg-green-50 border border-green-100 rounded-xl px-3 py-2">
                    {loyaltyHint}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {showSettingsPanel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowSettingsPanel(false)}
            />
            <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    账户设置
                  </div>
                  <div className="text-lg font-bold text-gray-900 mt-1">
                    通知、安全与身份配置示意
                  </div>
                </div>
                <button
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                  onClick={() => setShowSettingsPanel(false)}
                >
                  关闭
                </button>
              </div>
              <p className="text-xs text-gray-500">
                基本资料（姓名、邮箱、电话、地址）可在头像下方直接点击编辑，
                下方区域用于集中展示安全设置、通知偏好与身份标签的示意。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="font-bold text-gray-500">安全设置</div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gray-900">修改密码</div>
                        <div className="text-[11px] text-gray-500">定期修改密码有助于账户安全</div>
                      </div>
                      <button className="text-[11px] font-bold text-red-600 hover:underline">
                        去修改
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gray-900">手机绑定</div>
                        <div className="text-[11px] text-gray-500">已绑定：138****8000</div>
                      </div>
                      <button className="text-[11px] font-bold text-red-600 hover:underline">
                        更换
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="font-bold text-gray-500">通知偏好</div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gray-900">邮件通知</div>
                        <div className="text-[11px] text-gray-500">接收订单和设备预警邮件</div>
                      </div>
                      <div className="w-12 h-6 bg-red-600 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-gray-900">短信通知</div>
                        <div className="text-[11px] text-gray-500">用于关键预警与登录提醒</div>
                      </div>
                      <div className="w-12 h-6 bg-gray-300 rounded-full relative cursor-pointer">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div id="role-settings" className="p-4 rounded-xl bg-gray-50 border border-gray-100 md:col-span-2 space-y-3">
                  <div className="font-bold text-gray-500">身份与业务标签概览</div>
                  <div className="flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                      {getRoleName(user.role)}
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-600 border border-red-100">
                        权限包
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-500">
                      可访问模块：在线商城、服务支持、个人中心
                      {user.role === UserRole.DISTRIBUTOR && '、经销商专区（含下游渠道管理）'}
                      {(user.role === UserRole.PARTNER_SI || user.role === UserRole.NB) && '、合作伙伴专区（含方案与技术资料）'}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] mt-2">
                    <span className="px-3 py-1 rounded-full bg-gray-900 text-white font-bold">行业：通用企业</span>
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-bold">规模：中小型团队</span>
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-bold">
                      所在城市：{user.city || '未填写'}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">
                    以上设置与标签用于说明账户权限与推荐逻辑，真实环境下将与后台用户中心与 CRM 集成。
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        {user.role !== UserRole.VISITOR && showFeedbackForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => {
                setShowFeedbackForm(false);
                setFeedbackSubmitted(false);
              }}
            />
            <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    提交建议 / 投诉
                  </div>
                  <div className="text-lg font-bold text-gray-900 mt-1">
                    {isCustomer ? '企业级服务与文印体验反馈' : isNB ? '新客户使用体验反馈' : '帮助我们优化理光客户门户体验'}
                  </div>
                </div>
                <button
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                  onClick={() => {
                    setShowFeedbackForm(false);
                    setFeedbackSubmitted(false);
                  }}
                >
                  关闭
                </button>
              </div>
              {feedbackSubmitted && (
                <div className="text-xs text-green-700 bg-green-50 border border-green-100 rounded-xl px-3 py-2">
                  已成功提交，本次演示为您发放 5 积分，感谢反馈。
                </div>
              )}
              <form
                className="space-y-4 text-xs text-gray-700"
                onSubmit={e => {
                  e.preventDefault();
                  if (!feedbackForm.content.trim()) {
                    return;
                  }
                  if (!completedTasks.includes('feedback')) {
                    setPoints(points + 5);
                    setCompletedTasks([...completedTasks, 'feedback']);
                  }
                  setFeedbackSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <div className="mb-1 font-bold text-gray-500">反馈类型</div>
                    <select
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500"
                      value={feedbackForm.type}
                      onChange={e => setFeedbackForm({ ...feedbackForm, type: e.target.value })}
                    >
                      {isCustomer && (
                        <>
                          <option value="平台与功能建议">平台与功能建议</option>
                          <option value="服务与交付体验">服务与交付体验</option>
                          <option value="合规与安全">合规与安全相关反馈</option>
                        </>
                      )}
                      {isNB && (
                        <>
                          <option value="页面与流程体验">页面与流程体验</option>
                          <option value="功能需求">希望新增的功能</option>
                          <option value="售后与支持">售后与支持</option>
                        </>
                      )}
                      {!isCustomer && !isNB && (
                        <>
                          <option value="建议">产品/功能建议</option>
                          <option value="投诉">服务投诉</option>
                          <option value="其他">其他</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div>
                    <div className="mb-1 font-bold text-gray-500">联系方式（选填）</div>
                    <input
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-red-500"
                      placeholder="邮箱或手机号，便于跟进"
                      value={feedbackForm.contact}
                      onChange={e => setFeedbackForm({ ...feedbackForm, contact: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 font-bold text-gray-500">反馈内容</div>
                  <textarea
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs h-28 resize-none focus:outline-none focus:ring-1 focus:ring-red-500"
                    placeholder="请简要描述您遇到的问题或改进建议…"
                    value={feedbackForm.content}
                    onChange={e => setFeedbackForm({ ...feedbackForm, content: e.target.value })}
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <p className="text-[11px] text-gray-400">
                    提交成功后将在本次演示中获得 5 积分，不会发送真实工单。
                  </p>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                  >
                    提交反馈
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {showBuybackDialog && buybackDevice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => {
                setShowBuybackDialog(false);
                setBuybackDevice(null);
              }}
            />
            <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    设备回购申请
                  </div>
                  <div className="text-lg font-bold text-gray-900 mt-1">
                    {buybackDevice.name}
                  </div>
                  <div className="text-[11px] text-gray-500 font-mono mt-1">
                    S/N: {buybackDevice.sn}
                  </div>
                </div>
                <button
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                  onClick={() => {
                    setShowBuybackDialog(false);
                    setBuybackDevice(null);
                  }}
                >
                  关闭
                </button>
              </div>
              <div className="space-y-3 text-xs text-gray-700">
                <div>
                  <div className="mb-1 font-bold text-gray-500">期望回购时间</div>
                  <input
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    placeholder="例如：本月内 / 1 周内上门评估"
                  />
                </div>
                <div>
                  <div className="mb-1 font-bold text-gray-500">补充说明（选填）</div>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                    placeholder="简单说明设备使用年限、当前状况或回购原因，便于渠道或理光评估。"
                  />
                </div>
                <p className="text-[11px] text-gray-400">
                  本示例仅为回购意向收集界面，真实环境下会将您的请求提交给负责的渠道伙伴或理光销售代表，并在个人中心显示进度。
                </p>
              </div>
              <div className="flex justify-end gap-3 pt-1">
                <button
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  onClick={() => {
                    setShowBuybackDialog(false);
                    setBuybackDevice(null);
                  }}
                >
                  取消
                </button>
                <button
                  className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
                  onClick={() => {
                    alert('已提交设备回购申请（演示），后续由渠道或理光跟进。');
                    setShowBuybackDialog(false);
                    setBuybackDevice(null);
                  }}
                >
                  提交回购申请（示意）
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default Profile;
