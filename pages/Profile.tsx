import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';
import { MY_DEVICES, ORDERS_DATA } from '../constants';
import { BarChart } from 'recharts';
import { Printer, AlertTriangle, CheckCircle, Camera, Edit2, Save, X, Award, FileText, Truck, Bell, MessageSquare, Clock, Settings } from 'lucide-react';

interface ProfileProps {
    user: User;
}

type ProfileTabId = 'devices' | 'orders' | 'workorders' | 'messages';

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const navigate = useNavigate();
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
  const [lastLogin] = useState('2025-12-20');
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
    setProfileData(prev => ({
      ...prev,
      name: user.name,
      company: user.company,
      email: user.email || prev.email
    }));
  }, [user]);

  const [messages] = useState([
    { id: 1, title: '【预警】设备墨粉不足', content: '您的 IM C2000 (SN: 123456) 黑色墨粉余量低于 10%，请及时购买。', time: '1小时前', unread: true, type: 'alert' },
    { id: 2, title: '订单已发货', content: '您的订单 #ORD-8821 已从上海仓库发出，预计明天送达。', time: '5小时前', unread: true, type: 'order' },
    { id: 3, title: '理光 2026 新品发布会邀请', content: '诚挚邀请您参加 2026 年理光智能数字化新品线上发布会。', time: '昨天', unread: false, type: 'info' },
  ]);

  const workOrders: Array<{
    id: string;
    deviceName: string;
    sn: string;
    issue: string;
    createdAt: string;
    status: '待受理' | '已受理' | '处理中' | '已完成';
  }> = [
    {
      id: 'WO-20260105-001',
      deviceName: '理光 IM C2000',
      sn: 'W889210001',
      issue: '卡纸频发，提示 SC300，需要上门检查走纸组件',
      createdAt: '2026-01-05',
      status: '处理中',
    },
    {
      id: 'WO-20251228-002',
      deviceName: '理光 IM 4000',
      sn: 'G112320005',
      issue: '黑色墨粉补货后需工程师上门更换',
      createdAt: '2025-12-28',
      status: '已完成',
    },
    {
      id: 'WO-20251222-003',
      deviceName: '理光 IM C2000',
      sn: 'W889210001',
      issue: '扫码登录异常，需远程协助排查网络与固件版本',
      createdAt: '2025-12-22',
      status: '已受理',
    },
  ];

  const workOrderStatusBadge: Record<
    '待受理' | '已受理' | '处理中' | '已完成',
    { badge: string }
  > = {
    待受理: { badge: 'bg-gray-100 text-gray-700' },
    已受理: { badge: 'bg-blue-100 text-blue-700' },
    处理中: { badge: 'bg-amber-100 text-amber-700' },
    已完成: { badge: 'bg-green-100 text-green-700' },
  };

  const getRoleName = (role: string) => {
    switch(role) {
      case UserRole.NB: return '新客户';
      case UserRole.CUSTOMER: return '已签约客户';
      case UserRole.DISTRIBUTOR: return '经销商/代理商';
      case UserRole.PARTNER_SI: return '合作伙伴';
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

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col lg:flex-row items-start lg:items-center gap-8 relative overflow-hidden">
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
                <section className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { id: 'checkin', title: '每日签到', desc: '+10 积分', action: '去签到' },
                    { id: 'download', title: '下载资料', desc: '+5 积分', action: '去下载' },
                    { id: 'register', title: '报名活动', desc: '+50 积分', action: '去报名' },
                    { id: 'feedback', title: '消费记录', desc: '查看明细', action: '去查看' },
                  ].map(task => {
                    const done = completedTasks.includes(task.id);
                    return (
                      <button
                        key={task.id}
                        onClick={() => {
                          if (task.id === 'feedback') {
                            setActiveTab('orders');
                          }
                          if (!done && task.id !== 'feedback') {
                            const delta =
                              task.id === 'checkin' ? 10 :
                              task.id === 'download' ? 5 :
                              task.id === 'register' ? 50 :
                              0;
                            if (delta > 0) {
                              setPoints(points + delta);
                              setCompletedTasks([...completedTasks, task.id]);
                            }
                          }
                          if (task.id === 'download') {
                            navigate('/service/knowledge#knowledge-center');
                          }
                          if (task.id === 'register') {
                            navigate('/home/news');
                          }
                        }}
                        className={`text-left p-4 rounded-2xl border text-sm transition-all ${
                          done
                            ? 'border-green-200 bg-green-50 text-green-700'
                            : 'border-gray-100 bg-gray-50 hover:bg-red-50 hover:border-red-100 hover:text-red-700'
                        }`}
                      >
                        <div className="font-bold mb-1">{task.title}</div>
                        <div className="text-xs opacity-80 mb-2">{task.desc}</div>
                        <div className="text-[11px] font-bold">
                          {done ? '已完成，积分已发放（演示）' : task.action}
                        </div>
                      </button>
                    );
                  })}
                </section>
                )}
            </div>
        </div>

        <div className="flex border-b border-gray-200">
            {[
                { id: 'devices' as const, name: isDealer ? '客户设备与预警' : '我的设备与预警', icon: <Printer size={18} /> },
                ...(isDealer ? [] : [
                  { id: 'orders' as const, name: '订单记录', icon: <Truck size={18} /> },
                  { id: 'workorders' as const, name: '工单记录', icon: <AlertTriangle size={18} /> }
                ]),
                { id: 'messages' as const, name: isDealer ? '渠道通知' : '消息通知', icon: <Bell size={18} /> },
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
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Printer className="text-red-600" /> {isDealer ? '客户设备与预警 (@Remote)' : '我的设备与预警 (@Remote)'}
                                </h2>
                                <div className="flex gap-2">
                                   <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded">在线: 1</span>
                                   <span className="px-2 py-1 bg-red-100 text-red-700 text-[10px] font-bold rounded">警告: 1</span>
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
                                              onClick={() => {}}
                                              className="flex-1 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
                                            >
                                              申请回购（客户）
                                            </button>
                                          ) : (
                                            <>
                                              <button
                                                onClick={() => navigate(`/eshop?q=${encodeURIComponent(dev.name)}`)}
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

                        {/* Recent Activity Mini List */}
                        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Clock className="text-red-600" /> {isDealer ? '渠道动态' : '最近动态'}
                            </h2>
                            <div className="space-y-4">
                                <div className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600 shrink-0"><MessageSquare size={18} /></div>
                                    <div>
                                        <div className="text-sm font-bold">{isDealer ? '客户工单已受理，等待工程师排期' : '您提交的报修工单已受理'}</div>
                                        <div className="text-xs text-gray-400 mt-1">{isDealer ? '建议同步客户现场联系人与设备位置，提升一次修复率。' : '理光工程师预计于明日 10:00 上门'}</div>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                    <div className="bg-green-50 p-2 rounded-lg text-green-600 shrink-0"><CheckCircle size={18} /></div>
                                    <div>
                                        <div className="text-sm font-bold">{isDealer ? '渠道订单已签收，库存可售状态更新' : '订单 #ORD-8821 已完成'}</div>
                                        <div className="text-xs text-gray-400 mt-1">{isDealer ? '可进入“渠道订单”查看物流与到货明细。' : '感谢您的购买，欢迎对本次服务进行评价'}</div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="space-y-8">
                        {isDealer ? (
                          <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-lg text-white">
                            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                              <FileText className="text-red-500" /> {isPartner ? '合作伙伴专区' : '经销商专区'}
                            </h2>
                            <div className="space-y-3">
                              {[
                                { title: '商机报备', desc: '提交项目并跟踪审核进度', action: () => navigate('/partner?tab=leads') },
                                { title: '竞标物料', desc: '下载规格书、资质与模板', action: () => navigate('/partner?tab=materials') },
                                { title: '认证培训', desc: '学习课程与考证入口', action: () => navigate('/partner/learning') },
                                { title: '招募与生态', desc: '填写编号、负责人和归属关系', action: () => navigate('/service/partner#partner-recruitment') },
                              ].map((it) => (
                                <button
                                  key={it.title}
                                  onClick={it.action}
                                  className="w-full text-left p-4 bg-white/10 rounded-xl border border-white/10 hover:bg-white/15 transition-all"
                                >
                                  <div className="font-bold text-sm">{it.title}</div>
                                  <div className="text-[11px] text-white/70 mt-1">{it.desc}</div>
                                </button>
                              ))}
                            </div>
                          </section>
                        ) : (
                          <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-lg text-white">
                              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                                  <FileText className="text-red-500" /> 电子合同管理
                              </h2>
                              <div className="space-y-4">
                                  <div className="p-4 bg-white/10 rounded-xl border border-white/10 hover:bg-white/20 transition-all cursor-pointer">
                                      <div className="text-xs text-gray-400 mb-1">待签署 (1)</div>
                                      <div className="font-bold text-sm">2026年设备维保续约合同</div>
                                      <div className="mt-3 flex justify-between items-center">
                                          <span className="text-[10px] bg-red-600 px-2 py-0.5 rounded uppercase font-bold">急需处理</span>
                                          <span className="text-xs text-red-400 font-bold hover:underline">立即签署</span>
                                      </div>
                                  </div>
                              </div>
                              <button className="w-full mt-6 py-3 bg-red-600 rounded-xl font-bold text-sm hover:bg-red-700 transition-all">
                                  查看所有合同
                              </button>
                          </section>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'orders' && (
                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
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

            {activeTab === 'workorders' && (
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <AlertTriangle className="text-red-600" /> {isDealer ? '客户工单' : '我的工单记录'}
                  </h2>
                  <button
                    onClick={() => navigate('/service/repair#repair-center')}
                    className="text-xs font-bold text-gray-400 hover:text-red-600 transition-colors"
                  >
                    {isDealer ? '去服务与支持协同处理' : '去服务与支持提交新工单'}
                  </button>
                </div>
                <div className="space-y-4">
                  {workOrders.map((wo) => (
                    <div
                      key={wo.id}
                      className="p-6 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                          <AlertTriangle size={22} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <div className="font-black text-gray-900">{wo.deviceName}</div>
                            <span className="text-[11px] font-mono text-gray-400">SN: {wo.sn}</span>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black ${workOrderStatusBadge[wo.status].badge}`}>
                              {wo.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-700 mt-2">{wo.issue}</div>
                          <div className="text-xs text-gray-400 font-bold mt-2">工单号: {wo.id} · 提交: {wo.createdAt}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 justify-end">
                        <button
                          onClick={() => alert(`工单 ${wo.id} 详情页演示：\n\n设备：${wo.deviceName}\n问题：${wo.issue}\n状态：${wo.status}`)}
                          className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:border-red-200 hover:text-red-600 transition-colors"
                        >
                          查看详情
                        </button>
                        <button
                          onClick={() => navigate('/service/repair#repair-center')}
                          className="px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-bold hover:bg-black transition-colors"
                        >
                          联系工程师
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Bell className="text-red-600" /> 消息通知
                        </h2>
                        <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold">
                            {messages.filter(m => m.unread).length} 条未读
                        </span>
                    </div>
                    <div className="space-y-3">
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`flex gap-4 p-4 rounded-2xl border transition-colors ${
                                    msg.unread
                                        ? 'border-red-100 bg-red-50/40'
                                        : 'border-gray-100 bg-white hover:bg-gray-50'
                                }`}
                            >
                                <div className="shrink-0">
                                    {msg.type === 'alert' && (
                                        <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                                            <AlertTriangle size={18} />
                                        </div>
                                    )}
                                    {msg.type === 'order' && (
                                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <Truck size={18} />
                                        </div>
                                    )}
                                    {msg.type === 'info' && (
                                        <div className="w-9 h-9 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center">
                                            <MessageSquare size={18} />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm font-bold text-gray-900">{msg.title}</div>
                                        <span className="text-[11px] text-gray-400">{msg.time}</span>
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">{msg.content}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
        {!isDealer && showPointsPanel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowPointsPanel(false)}
            />
            <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 space-y-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">积分与激活体系示意</h3>
                <button
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPointsPanel(false)}
                >
                  关闭
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="font-bold text-gray-500 mb-2">积分获取途径</div>
                  <ul className="space-y-1">
                    <li>· 每日登录签到 +10 分</li>
                    <li>· 下载产品资料/案例 +5 分</li>
                    <li>· 报名并参加官方活动 +50 分</li>
                  </ul>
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
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 md:col-span-2 space-y-3">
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
                      {user.role === UserRole.DISTRIBUTOR && '、经销商专区'}
                      {user.role === UserRole.PARTNER_SI && '、合作伙伴专区'}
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
        {!isDealer && showFeedbackForm && (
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
    </div>
  );
};

export default Profile;
