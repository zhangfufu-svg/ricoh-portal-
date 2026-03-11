import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, Search, FileText, AlertCircle, Phone, Tag, ChevronRight, CheckCircle2, User, Users, Wrench, HelpCircle, Settings, PlayCircle, Recycle } from 'lucide-react';
import { UserRole } from '../types';
import { PRODUCT_VIDEOS } from '../constants';

const antiFakeQr = new URL('../public/brand/ricoh-service-qr.png', import.meta.url).href;

interface ServiceProps {
  userRole: UserRole;
}

const Service: React.FC<ServiceProps> = ({ userRole }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [serial, setSerial] = useState('');
  const [verificationResult, setVerificationResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [contractDetail, setContractDetail] = useState<{
    name: string;
    id: string;
    period: string;
    type: string;
  } | null>(null);
  const [invoiceDetail, setInvoiceDetail] = useState<{
    title: string;
    id: string;
    amount: string;
    date: string;
    contractName: string;
    status: string;
  } | null>(null);
  const partnerManagers: Array<{ id: string; name: string; region: string; leader: string }> = [
    { id: 'MGR_EAST_001', name: '王磊', region: '华东', leader: '赵强 (渠道大区总监)' },
    { id: 'MGR_SOUTH_002', name: '陈静', region: '华南', leader: '李楠 (渠道大区总监)' },
    { id: 'MGR_NORTH_003', name: '周航', region: '华北', leader: '孙杰 (渠道大区总监)' },
  ];

  type PartnerRecruitType = '经销商招募' | '生态合作伙伴';
  type PartnerRecruitStatus = '待审核' | '已分配' | '跟进中' | '已签约' | '已驳回';

  const formatYmd = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}${m}${day}`;
  };

  const createRecruitId = () => {
    const date = formatYmd(new Date());
    const suffix = Math.floor(100 + Math.random() * 900).toString();
    return `RC-${date}-${suffix}`;
  };

  const isRecruitIdValid = (id: string) => /^RC-\d{8}-\d{3}$/.test(id);

  const [recruitDraftId, setRecruitDraftId] = useState<string>(() => createRecruitId());
  const [recruitSubmitting, setRecruitSubmitting] = useState(false);
  const [recruitStatusFilter, setRecruitStatusFilter] = useState<'ALL' | PartnerRecruitStatus>('ALL');
  const [recruitForm, setRecruitForm] = useState<{
    type: PartnerRecruitType;
    companyName: string;
    creditCode: string;
    contactName: string;
    contactPhone: string;
    city: string;
    managerId: string;
    parentPartnerCode: string;
    parentPartnerName: string;
    ownerTeam: string;
    ownerPerson: string;
    expectedVolume: string;
    focusDirection: string;
    focusProducts: string;
    remark: string;
  }>({
    type: '经销商招募',
    companyName: '',
    creditCode: '',
    contactName: '',
    contactPhone: '',
    city: '',
    managerId: '',
    parentPartnerCode: '',
    parentPartnerName: '',
    ownerTeam: '',
    ownerPerson: '',
    expectedVolume: '',
    focusDirection: '办公设备经销',
    focusProducts: '',
    remark: '',
  });

  // RiNet Login State
  const [showRiNetLogin, setShowRiNetLogin] = useState(false);
  const [riNetUsername, setRiNetUsername] = useState('');
  const [riNetPassword, setRiNetPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleRiNetLogin = async () => {
    if (!riNetUsername || !riNetPassword) {
        alert('请输入账号和密码');
        return;
    }

    setIsLoggingIn(true);

    // 模拟技术团队接入接口的过程
    // TODO: 技术团队请在此处替换为真实的 API 调用
    // API Example: POST /api/rinet/login
    console.group('RiNet 登录接口调用演示');
    console.log('API URL:', 'https://api.ricoh.com.cn/integration/rinet/login');
    console.log('Request Payload:', {
        username: riNetUsername,
        password: '***', // 安全起见不打印明文密码
        timestamp: new Date().toISOString()
    });

    // 模拟网络请求延迟 (1.5秒)
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (riNetUsername === 'c00036' && riNetPassword === 'abcd1234') {
        console.log('Response: 200 OK', { token: 'mock-token-xyz-123', redirectUrl: 'https://rinet-ricoh.com/#/' });
        console.groupEnd();
        
        // 登录成功，执行跳转
        // 实际场景中可能需要携带 Token 跳转，例如: https://rinet-ricoh.com/#/?token=...
        window.open('https://rinet-ricoh.com/#/', '_blank');
        
        setShowRiNetLogin(false);
        setRiNetUsername('');
        setRiNetPassword('');
    } else {
        console.error('Response: 401 Unauthorized');
        console.groupEnd();
        alert('账号或密码错误 (演示账号: c00036 / 密码: abcd1234)');
    }
    
    setIsLoggingIn(false);
  };
  const [recruitRecords, setRecruitRecords] = useState<
    Array<{
      id: string;
      type: PartnerRecruitType;
      companyName: string;
      city: string;
      managerId: string;
      parentPartnerCode: string;
      parentPartnerName: string;
      ownerTeam: string;
      ownerPerson: string;
      status: PartnerRecruitStatus;
      createdAt: string;
    }>
  >([
    {
      id: 'RC-20260106-218',
      type: '经销商招募',
      companyName: '上海某某办公设备有限公司',
      city: '上海',
      managerId: 'MGR_EAST_001',
      parentPartnerCode: 'P-001-EAST',
      parentPartnerName: '上海理光核心授权中心',
      ownerTeam: '华东渠道一组',
      ownerPerson: '王磊',
      status: '跟进中',
      createdAt: '2026-01-06',
    },
    {
      id: 'RC-20251228-904',
      type: '生态合作伙伴',
      companyName: '深圳某某系统集成有限公司',
      city: '深圳',
      managerId: 'MGR_SOUTH_002',
      parentPartnerCode: 'P-021-SOUTH',
      parentPartnerName: '深圳理光授权中心',
      ownerTeam: '华南生态合作组',
      ownerPerson: '陈静',
      status: '已分配',
      createdAt: '2025-12-28',
    },
  ]);

  // Warranty State
  const [warrantySubmitted, setWarrantySubmitted] = useState(false);
  const [warrantyForm, setWarrantyForm] = useState({
    companyName: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    city: '',
    deviceModel: '',
    serialNumber: '',
    purchaseDate: '',
    issueDescription: '',
    address: '',
    preferredTime: ''
  });

  // Recycle State
  const [recycleSubmitted, setRecycleSubmitted] = useState(false);
  const [recycleForm, setRecycleForm] = useState({
    companyName: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    city: '',
    modelList: '',
    deviceTypes: '',
    quantity: '',
    hasDataClearing: '',
    preferredTime: '',
    address: '',
    remark: ''
  });

  const handleWarrantyChange = (field: keyof typeof warrantyForm, value: string) => {
    setWarrantyForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleWarrantySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWarrantySubmitted(true);
  };

  const handleRecycleChange = (field: keyof typeof recycleForm, value: string) => {
    setRecycleForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleRecycleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRecycleSubmitted(true);
  };

  const recruitStatusBadge: Record<PartnerRecruitStatus, string> = {
    待审核: 'bg-gray-100 text-gray-700',
    已分配: 'bg-blue-100 text-blue-700',
    跟进中: 'bg-amber-100 text-amber-700',
    已签约: 'bg-green-100 text-green-700',
    已驳回: 'bg-red-100 text-red-700',
  };

  const recruitStatusOptions: PartnerRecruitStatus[] = ['待审核', '已分配', '跟进中', '已签约', '已驳回'];

  const visibleRecruitRecords = recruitStatusFilter === 'ALL'
    ? recruitRecords
    : recruitRecords.filter((r) => r.status === recruitStatusFilter);

  const handleRecruitSubmit = () => {
    if (!recruitDraftId.trim()) {
      alert('请填写报备编号。');
      return;
    }
    if (!isRecruitIdValid(recruitDraftId.trim())) {
      alert('报备编号格式错误（示例：RC-20260112-123）。');
      return;
    }
    if (recruitRecords.some((r) => r.id === recruitDraftId.trim())) {
      alert('报备编号已存在，请更换编号后再提交。');
      return;
    }
    if (
      !recruitForm.companyName.trim() ||
      !recruitForm.contactName.trim() ||
      !recruitForm.contactPhone.trim() ||
      !recruitForm.managerId ||
      !recruitForm.parentPartnerCode.trim() ||
      !recruitForm.parentPartnerName.trim()
    ) {
      alert('请补全：报备编号、合作方公司名称、联系人、电话、负责人、归属上级编号与名称。');
      return;
    }
    if (recruitSubmitting) return;
    setRecruitSubmitting(true);
    const manager = partnerManagers.find((m) => m.id === recruitForm.managerId);
    const createdAt = new Date().toISOString().slice(0, 10);
    const nextRecord = {
      id: recruitDraftId.trim(),
      type: recruitForm.type,
      companyName: recruitForm.companyName.trim(),
      city: recruitForm.city.trim() || (manager?.region || ''),
      managerId: recruitForm.managerId,
      parentPartnerCode: recruitForm.parentPartnerCode.trim(),
      parentPartnerName: recruitForm.parentPartnerName.trim(),
      ownerTeam: recruitForm.ownerTeam.trim() || `${manager?.region || '区域'}渠道组`,
      ownerPerson: recruitForm.ownerPerson.trim() || (manager?.name || ''),
      status: '待审核' as const,
      createdAt,
    };
    window.setTimeout(() => {
      setRecruitRecords((prev) => [nextRecord, ...prev]);
      setRecruitSubmitting(false);
      setRecruitDraftId(createRecruitId());
      setRecruitForm({
        type: '经销商招募',
        companyName: '',
        creditCode: '',
        contactName: '',
        contactPhone: '',
        city: '',
        managerId: '',
        parentPartnerCode: '',
        parentPartnerName: '',
        ownerTeam: '',
        ownerPerson: '',
        expectedVolume: '',
        focusDirection: '办公设备经销',
        focusProducts: '',
        remark: '',
      });
      alert('已提交报备（演示）：进入“待审核”，等待上级分配与查重。');
    }, 650);
  };

  // F-SV-01: Anti-fake check simulation
  const handleCheck = () => {
    if (serial.length > 5) {
        setVerificationResult('valid');
    } else {
        setVerificationResult('invalid');
    }
  };
  const pathname = location.pathname;
  let section: 'device' | 'contract' | 'partner' | 'videos' | 'warranty' | 'recycle' = 'device';
  if (pathname.startsWith('/service/contract')) {
    section = 'contract';
  } else if (pathname.startsWith('/service/partner')) {
    section = 'partner';
  } else if (pathname.startsWith('/service/videos')) {
    section = 'videos';
  } else if (location.hash === '#warranty') {
    section = 'warranty';
  } else if (location.hash === '#recycle') {
    section = 'recycle';
  }

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [location.hash]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'status_query') {
      setShowRiNetLogin(true);
    }
  }, [location.search]);

  const productVideos = PRODUCT_VIDEOS;

  const videoId = pathname.startsWith('/service/videos/')
    ? decodeURIComponent(pathname.replace('/service/videos/', '').split('/')[0] || '')
    : '';
  const activeProductVideo = videoId ? productVideos.find((v) => v.id === videoId) : null;

  const isCustomer = userRole === UserRole.CUSTOMER;
  const isNB = userRole === UserRole.NB;
  const isDealer = userRole === UserRole.DISTRIBUTOR || userRole === UserRole.PARTNER_SI;
  const isPartner = userRole === UserRole.PARTNER_SI;

  return (
    <div className="space-y-10 animate-fade-in pb-20">

        <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl px-8 py-10 text-white flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">RICOH SERVICE CENTER</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">理光企业服务与支持中心</h1>
            <p className="text-sm md:text-base text-gray-300 mb-6">
              聚焦自助服务，提供防伪验证入口。
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Link
                to="/service#anti-fake-qr"
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors ${
                  section === 'device'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 hover:bg-white text-white hover:text-gray-900'
                }`}
              >
                <ShieldCheck size={16} className="text-ricoh-red" />
                <span>防伪验证</span>
              </Link>
              <button
                onClick={() => setShowRiNetLogin(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors bg-white/10 hover:bg-white text-white hover:text-gray-900"
              >
                <Wrench size={16} className="text-ricoh-red" />
                <span>状态查询</span>
              </button>
              <Link
                to="/service#warranty"
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors ${
                  section === 'warranty'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 hover:bg-white text-white hover:text-gray-900'
                }`}
              >
                <FileText size={16} className="text-ricoh-red" />
                <span>报修申请表</span>
              </Link>
              <Link
                to="/service#recycle"
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors ${
                  section === 'recycle'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 hover:bg-white text-white hover:text-gray-900'
                }`}
              >
                <Recycle size={16} className="text-ricoh-red" />
                <span>回收与ESG</span>
              </Link>
            </div>
          </div>
        </section>

        {section === 'device' && (
        <section id="device-warranty">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col md:flex-row gap-8">
            <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="text-ricoh-red" /> 
                    正品查验
                </h2>
                <div className="mb-4 flex flex-col items-center justify-center gap-3 text-[11px] text-gray-600">
                  <div
                    id="anti-fake-qr"
                    className="flex flex-col items-center justify-center gap-3"
                  >
                    <img
                      src={antiFakeQr}
                      alt="理光防伪鉴定服务小程序二维码"
                      className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover"
                    />
                    <p className="text-xs md:text-sm text-gray-600">
                      使用微信扫一扫识别二维码，进入“理光防伪鉴定服务”小程序完成防伪验证。
                    </p>
                  </div>
                </div>
            </div>
        </div>
        </section>
        )}

        {section === 'videos' && (
          <section id="product-videos">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
              {activeProductVideo ? (
                <>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">产品视频</div>
                      <h2 className="text-2xl font-bold text-gray-900 mt-1">{activeProductVideo.title}</h2>
                      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-gray-600">
                        <span className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                          {activeProductVideo.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                          时长：{activeProductVideo.duration}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                          适用：{activeProductVideo.audience}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/service/videos')}
                        className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-black hover:bg-gray-200"
                      >
                        返回列表
                      </button>
                      <button
                        onClick={() => alert(`演示：开始播放 ${activeProductVideo.title}`)}
                        className="px-5 py-2 rounded-xl bg-green-600 text-white text-xs font-black hover:bg-green-700"
                      >
                        播放演示
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-3">
                      <div className="text-sm font-black text-gray-900">视频简介</div>
                      <div className="text-sm text-gray-600 leading-relaxed">{activeProductVideo.summary}</div>
                    </div>
                    <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-3">
                      <div className="text-sm font-black text-gray-900">内容要点</div>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {activeProductVideo.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">产品视频</div>
                      <h2 className="text-2xl font-bold text-gray-900 mt-1">产品视频中心</h2>
                      <p className="text-sm text-gray-500 mt-2">
                        选择一个视频查看介绍页（演示），并可点击播放查看模拟效果。
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {productVideos.map((v) => (
                      <div key={v.id} className="border border-gray-100 rounded-2xl p-5 bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                            <PlayCircle size={20} />
                          </div>
                          <div className="text-[11px] font-bold text-gray-500">
                            {v.category} · {v.duration}
                          </div>
                        </div>
                        <div className="text-sm font-black text-gray-900">{v.title}</div>
                        <div className="text-xs text-gray-500 mt-2 line-clamp-3">
                          {v.summary}
                        </div>
                        <button
                          onClick={() => navigate(`/service/videos/${v.id}`)}
                          className="mt-4 inline-flex items-center gap-1 px-3 py-1.5 bg-gray-900 hover:bg-black text-white rounded-full text-[11px] font-bold"
                        >
                          查看介绍 <ChevronRight size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {section === 'contract' && (
        <section id="contract-billing">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">合同与发票中心</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        专门用来查合同、看发票、申请增值服务的区域。先选合同，再看对应付款记录。
                    </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <span className="px-3 py-1 bg-gray-100 rounded-full font-semibold">适用场景：审计对账</span>
                    <span className="px-3 py-1 bg-gray-100 rounded-full font-semibold">适用场景：报销报账</span>
                    <span className="px-3 py-1 bg-gray-100 rounded-full font-semibold">适用场景：资产盘点</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50/60">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                                <FileText size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">合同总览</h3>
                                <p className="text-xs text-gray-500">快速查看当前在执行的服务合同和到期时间。</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/eshop?view=management&tab=contracts')}
                            className="text-xs font-bold text-blue-600 hover:underline"
                        >
                            查看全部合同
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs md:text-sm">
                            <thead className="bg-white text-gray-500">
                                <tr>
                                    <th className="px-3 py-2 text-left font-bold">合同名称</th>
                                    <th className="px-3 py-2 text-left font-bold">服务期限</th>
                                    <th className="px-3 py-2 text-left font-bold">状态</th>
                                    <th className="px-3 py-2 text-left font-bold">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                <tr className="hover:bg-gray-50">
                                    <td className="px-3 py-3 text-gray-900 font-medium">全保维修协议 2024-2026</td>
                                    <td className="px-3 py-3 text-gray-500">2024-01-01 ~ 2026-12-31</td>
                                    <td className="px-3 py-3">
                                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold">生效中</span>
                                    </td>
                                    <td className="px-3 py-3">
                                        <button
                                            onClick={() =>
                                                setContractDetail({
                                                    name: '全保维修协议 2024-2026',
                                                    id: 'CN-2026-001',
                                                    period: '2024-01-01 ~ 2026-12-31',
                                                    type: '服务维保合同'
                                                })
                                            }
                                            className="text-xs text-ricoh-red font-bold hover:underline"
                                        >
                                            查看 / 下载
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-3 py-3 text-gray-900 font-medium">设备租赁服务协议 2023-2025</td>
                                    <td className="px-3 py-3 text-gray-500">2023-03-01 ~ 2025-02-28</td>
                                    <td className="px-3 py-3">
                                        <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-[10px] font-bold">即将到期</span>
                                    </td>
                                    <td className="px-3 py-3">
                                        <button
                                            onClick={() => navigate('/eshop?view=management&tab=contracts')}
                                            className="text-xs text-ricoh-red font-bold hover:underline"
                                        >
                                            续约咨询
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50/60">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-orange-50 p-2 rounded-lg text-orange-600">
                                <Tag size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">发票记录</h3>
                                <p className="text-xs text-gray-500">按时间查看历史开票，支持下载电子版。</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/eshop?view=management&tab=invoices')}
                            className="text-xs font-bold text-orange-600 hover:underline"
                        >
                            申请开票
                        </button>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between px-3 py-3 rounded-lg bg-white border border-gray-100 text-sm">
                            <div>
                                <p className="text-gray-900 font-medium">¥ 4,500.00</p>
                                <p className="text-[11px] text-gray-500">2026-01-05 · 合同：全保维修协议</p>
                            </div>
                            <button
                                onClick={() =>
                                    setInvoiceDetail({
                                        title: '全保维修协议服务费',
                                        id: 'INV-202601-001',
                                        amount: '¥ 4,500.00',
                                        date: '2026-01-05',
                                        contractName: '全保维修协议 2024-2026',
                                        status: '已开具'
                                    })
                                }
                                className="text-xs font-bold text-ricoh-red hover:underline"
                            >
                                下载发票
                            </button>
                        </div>
                        <div className="flex items-center justify-between px-3 py-3 rounded-lg bg-white border border-gray-100 text-sm">
                            <div>
                                <p className="text-gray-900 font-medium">¥ 2,300.00</p>
                                <p className="text-[11px] text-gray-500">2025-11-20 · 合同：租赁服务协议</p>
                            </div>
                            <button
                                onClick={() =>
                                    setInvoiceDetail({
                                        title: '设备租赁服务费',
                                        id: 'INV-202511-005',
                                        amount: '¥ 2,300.00',
                                        date: '2025-11-20',
                                        contractName: '设备租赁服务协议 2023-2025',
                                        status: '已开具'
                                    })
                                }
                                className="text-xs font-bold text-ricoh-red hover:underline"
                            >
                                下载发票
                            </button>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-2">
                            商城商品的订单发票与物流进度，可在
                            <button
                                onClick={() => navigate('/eshop?view=management&tab=invoices')}
                                className="ml-1 text-orange-600 font-bold hover:underline"
                            >
                                交易管理中心
                            </button>
                            中统一查看和申请。
                        </p>
                    </div>
                </div>
            </div>

        </div>
        </section>
        )}

        {section === 'partner' && (
          <section id="partner-recruitment">
            {isDealer ? (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <Users className="text-ricoh-red" size={24} /> 经销商招募
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      发起经销商招募流程，填写候选方信息并提交审批。
                    </p>
                  </div>
                </div>

                <div className="max-w-5xl mx-auto">
                  <div className="border border-gray-100 rounded-2xl p-8 bg-gray-50/60 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">提交申请</div>
                      <div className="text-lg font-bold text-gray-900 mt-1">{isPartner ? '新建生态合作伙伴申请' : '新建经销商招募申请'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-[10px] font-black text-gray-500">编号</div>
                      <input
                        value={recruitDraftId}
                        onChange={(e) => setRecruitDraftId(e.target.value)}
                        className="w-[150px] px-3 py-1 rounded-full bg-white border border-gray-200 text-[10px] font-black text-gray-700 focus:outline-none focus:border-red-600"
                        placeholder="RC-20260112-123"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-bold text-gray-500 mb-1">合作类型</div>
                        <select
                          value={recruitForm.type}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, type: e.target.value as PartnerRecruitType }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                        >
                          <option value="经销商招募">经销商招募</option>
                          <option value="生态合作伙伴">生态合作伙伴</option>
                        </select>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">负责人（渠道经理）</div>
                        <select
                          value={recruitForm.managerId}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, managerId: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                        >
                          <option value="">请选择负责人</option>
                          {partnerManagers.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.region} · {m.name} ({m.id})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">归属上级编号（谁手下）</div>
                        <input
                          value={recruitForm.parentPartnerCode}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, parentPartnerCode: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：P-001-EAST"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">归属上级名称</div>
                        <input
                          value={recruitForm.parentPartnerName}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, parentPartnerName: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：上海理光核心授权中心"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">归属团队（谁负责的团队）</div>
                        <input
                          value={recruitForm.ownerTeam}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, ownerTeam: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：华东渠道一组"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">归属负责人（谁负责的）</div>
                        <input
                          value={recruitForm.ownerPerson}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, ownerPerson: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：王磊"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">合作方公司名称</div>
                        <input
                          value={recruitForm.companyName}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, companyName: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：XX办公设备有限公司 / XX系统集成有限公司"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系人</div>
                        <input
                          value={recruitForm.contactName}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, contactName: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：张三"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系电话</div>
                        <input
                          value={recruitForm.contactPhone}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, contactPhone: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：13800138000"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
                        <input
                          value={recruitForm.city}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, city: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：上海 / 深圳"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">统一社会信用代码（选填）</div>
                        <input
                          value={recruitForm.creditCode}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, creditCode: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="18 位代码"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">关注业务方向</div>
                        <select
                          value={recruitForm.focusDirection}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, focusDirection: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                        >
                          <option value="办公设备经销">办公设备经销</option>
                          <option value="系统集成/政企">系统集成/政企</option>
                          <option value="软件生态/ISV">软件生态/ISV</option>
                          <option value="售后服务协作">售后服务协作</option>
                        </select>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">预期年规模（选填）</div>
                        <input
                          value={recruitForm.expectedVolume}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, expectedVolume: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：≥ 300 万"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">关注产品/方案（选填）</div>
                        <input
                          value={recruitForm.focusProducts}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, focusProducts: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                          placeholder="例如：IM C 系列、云打印、行业解决方案等"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">备注（选填）</div>
                        <textarea
                          value={recruitForm.remark}
                          onChange={(e) => setRecruitForm((p) => ({ ...p, remark: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                          placeholder="补充说明，例如来源渠道、重点客户线索、对接节奏等"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
                      <div className="text-[11px] text-gray-400">
                        提交后：进入待审核 → 查重/分配负责人 → 跟进 → 签约或驳回（演示流程）。
                      </div>
                      <button
                        onClick={handleRecruitSubmit}
                        disabled={recruitSubmitting}
                        className="px-6 py-3 rounded-2xl bg-red-600 text-white text-sm font-black hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {recruitSubmitting ? '提交中...' : '提交申请'}
                      </button>
                    </div>
                  </div>


                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10 text-center">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 mx-auto flex items-center justify-center text-gray-700">
                  <Users size={26} />
                </div>
                <div className="text-lg font-black text-gray-900 mt-4">该板块仅对经销商角色开放</div>
                <div className="text-sm text-gray-500 mt-2">当前“服务与支持”页面对访客与大客户开放，本区仅供经销商内部招募使用。</div>
                <button
                  onClick={() => navigate('/service#device-warranty')}
                  className="mt-6 px-6 py-3 rounded-2xl bg-gray-900 text-white text-sm font-black hover:bg-black transition-colors"
                >
                  返回服务中心
                </button>
              </div>
            )}
          </section>
        )}

        {section === 'warranty' && (
          <section id="warranty-request">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
                <div className="space-y-3">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FileText className="text-ricoh-red" />
                        报修申请表
                    </h2>
                    <p className="text-sm text-gray-500">
                    用于示意在保设备的维修与支持申请。正式环境中可接入理光服务系统，生成服务工单并派单到对应服务网点。
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form
                    onSubmit={handleWarrantySubmit}
                    className="lg:col-span-2 bg-gray-50/50 rounded-2xl border border-gray-100 p-6 space-y-6"
                    >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">公司名称</div>
                        <input
                            value={warrantyForm.companyName}
                            onChange={(e) => handleWarrantyChange('companyName', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：XX 集团有限公司"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
                        <input
                            value={warrantyForm.contactName}
                            onChange={(e) => handleWarrantyChange('contactName', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：设备管理员"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系电话</div>
                        <input
                            value={warrantyForm.contactPhone}
                            onChange={(e) => handleWarrantyChange('contactPhone', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="手机或座机号码"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系邮箱（选填）</div>
                        <input
                            value={warrantyForm.contactEmail}
                            onChange={(e) => handleWarrantyChange('contactEmail', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="用于接收工单信息的邮箱"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
                        <input
                            value={warrantyForm.city}
                            onChange={(e) => handleWarrantyChange('city', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：上海 / 成都"
                        />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">设备型号</div>
                        <input
                            value={warrantyForm.deviceModel}
                            onChange={(e) => handleWarrantyChange('deviceModel', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：IM C3000"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">序列号</div>
                        <input
                            value={warrantyForm.serialNumber}
                            onChange={(e) => handleWarrantyChange('serialNumber', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="可在设备铭牌或系统信息中查看"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">购买日期（选填）</div>
                        <input
                            value={warrantyForm.purchaseDate}
                            onChange={(e) => handleWarrantyChange('purchaseDate', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：2025-06-01"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">现场服务地址</div>
                        <input
                            value={warrantyForm.address}
                            onChange={(e) => handleWarrantyChange('address', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="详细到楼层、房间号等"
                        />
                        </div>
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">故障现象描述</div>
                        <textarea
                            value={warrantyForm.issueDescription}
                            onChange={(e) => handleWarrantyChange('issueDescription', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                            placeholder="例如：频繁卡纸、打印颜色异常、无法开机等，同时可说明是否影响业务紧急程度"
                        />
                        </div>
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">期望上门时间（选填）</div>
                        <input
                            value={warrantyForm.preferredTime}
                            onChange={(e) => handleWarrantyChange('preferredTime', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：工作日 9:00-12:00，或其它说明"
                        />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
                        <div className="text-[11px] text-gray-400">
                        提交后可在正式环境中生成服务工单编号，并通过短信或邮件同步进度（示意）。
                        </div>
                        <button
                        type="submit"
                        className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700 whitespace-nowrap"
                        >
                        提交报修申请
                        </button>
                    </div>
                    </form>

                    <div className="space-y-4">
                    <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
                        <div className="text-xs font-bold text-white/70">保修服务说明</div>
                        <div className="text-sm leading-relaxed">
                        建议提前准备好设备型号、序列号和购机发票信息，以便服务中心快速确认保修状态并安排技术人员。
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-6 space-y-3">
                        <div className="text-xs font-bold text-gray-500">示意联系方式</div>
                        <div className="text-sm text-gray-700 space-y-1">
                        <p>服务支持热线：400-222-2222（示意）</p>
                        <p>服务邮箱：service@ricoh-china.com（示意）</p>
                        </div>
                    </div>
                    {warrantySubmitted && (
                        <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3 animate-fade-in">
                        已模拟提交报修申请，实际环境中可继续串联工单查询与进度通知。
                        </div>
                    )}
                    </div>
                </div>
            </div>
          </section>
        )}

        {section === 'recycle' && (
          <section id="recycle-request">
             <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
                <div className="space-y-3">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Recycle className="text-ricoh-red" />
                        回收申请表
                    </h2>
                    <p className="text-sm text-gray-500">
                    用于示意企业将存量老旧设备或耗材交由理光统一回收。正式环境中可与绿色办公与 ESG 模块联动，形成回收记录。
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form
                    onSubmit={handleRecycleSubmit}
                    className="lg:col-span-2 bg-gray-50/50 rounded-2xl border border-gray-100 p-6 space-y-6"
                    >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">公司名称</div>
                        <input
                            value={recycleForm.companyName}
                            onChange={(e) => handleRecycleChange('companyName', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：XX 制造有限公司"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
                        <input
                            value={recycleForm.contactName}
                            onChange={(e) => handleRecycleChange('contactName', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：行政负责人"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系电话</div>
                        <input
                            value={recycleForm.contactPhone}
                            onChange={(e) => handleRecycleChange('contactPhone', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="手机或座机号码"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">联系邮箱（选填）</div>
                        <input
                            value={recycleForm.contactEmail}
                            onChange={(e) => handleRecycleChange('contactEmail', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="用于接收回收方案与凭证的邮箱"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
                        <input
                            value={recycleForm.city}
                            onChange={(e) => handleRecycleChange('city', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：南京 / 重庆"
                        />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">拟回收设备或耗材类型</div>
                        <textarea
                            value={recycleForm.deviceTypes}
                            onChange={(e) => handleRecycleChange('deviceTypes', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600 min-h-[72px]"
                            placeholder="例如：旧复合机若干台、空墨粉瓶若干箱等"
                        />
                        </div>
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">拟回收设备具体型号</div>
                        <textarea
                            value={recycleForm.modelList}
                            onChange={(e) => handleRecycleChange('modelList', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600 min-h-[72px]"
                            placeholder="例如：IM C2000 ×2 台、IM 350 ×3 台等"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">大致数量</div>
                        <input
                            value={recycleForm.quantity}
                            onChange={(e) => handleRecycleChange('quantity', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：设备 5 台，墨粉瓶 20 个"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">是否涉及数据清除</div>
                        <input
                            value={recycleForm.hasDataClearing}
                            onChange={(e) => handleRecycleChange('hasDataClearing', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：需要硬盘数据清除证明"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">上门回收地址</div>
                        <input
                            value={recycleForm.address}
                            onChange={(e) => handleRecycleChange('address', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="详细到园区、楼层等"
                        />
                        </div>
                        <div>
                        <div className="text-xs font-bold text-gray-500 mb-1">期望回收时间（选填）</div>
                        <input
                            value={recycleForm.preferredTime}
                            onChange={(e) => handleRecycleChange('preferredTime', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600"
                            placeholder="例如：本月内工作日上门"
                        />
                        </div>
                        <div className="md:col-span-2">
                        <div className="text-xs font-bold text-gray-500 mb-1">备注（选填）</div>
                        <textarea
                            value={recycleForm.remark}
                            onChange={(e) => handleRecycleChange('remark', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                            placeholder="可补充对回收凭证、环保要求或与换新方案联动的期望"
                        />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
                        <div className="text-[11px] text-gray-400">
                        提交后，理光或授权服务伙伴可结合您所在城市与回收量给出初步方案与时间安排（示意）。
                        </div>
                        <button
                        type="submit"
                        className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700 whitespace-nowrap"
                        >
                        提交回收申请
                        </button>
                    </div>
                    </form>

                    <div className="space-y-4">
                    <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
                        <div className="text-xs font-bold text-white/70">绿色办公与回收说明</div>
                        <div className="text-sm leading-relaxed">
                        通过统一回收入口，可以将回收量与企业 ESG 报告中的减碳数据挂钩，后续也方便与新设备采购或活动优惠联动。
                        </div>
                    </div>
                    <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-6 space-y-3">
                        <div className="text-xs font-bold text-gray-500">示意联系方式</div>
                        <div className="text-sm text-gray-700 space-y-1">
                        <p>回收与 ESG 支持热线：400-333-3333（示意）</p>
                        <p>回收邮箱：recycle@ricoh-china.com（示意）</p>
                        </div>
                    </div>
                    {recycleSubmitted && (
                        <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3 animate-fade-in">
                        已模拟提交回收申请，实际环境中可与“绿色办公行动”活动页面联动展示回收进展。
                        </div>
                    )}
                    </div>
                </div>
             </div>
          </section>
        )}

        {contractDetail && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
                <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">合同详情预览</h3>
                            <p className="text-xs text-gray-500 mt-1">用于演示服务类合同在门户中的展示方式。</p>
                        </div>
                        <button
                            onClick={() => setContractDetail(null)}
                            className="text-xs text-gray-400 hover:text-gray-700 font-bold"
                        >
                            关闭
                        </button>
                    </div>
                    <div className="text-sm space-y-2">
                        <p>
                            <span className="text-gray-500 w-20 inline-block">合同名称</span>
                            <span className="font-bold text-gray-900">{contractDetail.name}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">合同编号</span>
                            <span className="font-mono text-gray-900 text-xs">{contractDetail.id}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">服务期限</span>
                            <span className="text-gray-900">{contractDetail.period}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">合同类型</span>
                            <span className="text-gray-900">{contractDetail.type}</span>
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs text-gray-600 space-y-1">
                        <p>· 覆盖设备：IM C2000 / MP 2555 等在保设备。</p>
                        <p>· 服务内容：年度巡检、耗材更换、远程诊断与现场维修。</p>
                        <p>· 计费方式：按年预付服务费，含标准备件。</p>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <button
                            onClick={() => {
                                setContractDetail(null);
                                navigate('/eshop?view=management&tab=contracts');
                            }}
                            className="text-xs font-bold text-gray-600 hover:text-ricoh-red"
                        >
                            在交易管理中心中查看该合同
                        </button>
                        <div className="flex gap-2">
                            <button
                                onClick={() => alert('模拟下载合同 PDF 文件...')}
                                className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                            >
                                下载 PDF
                            </button>
                            <button
                                onClick={() => alert('模拟发起线上续约流程...')}
                                className="px-4 py-2 rounded-lg bg-gray-900 text-white text-xs font-bold hover:bg-ricoh-red"
                            >
                                发起续约意向
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {invoiceDetail && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
                <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">电子发票预览</h3>
                            <p className="text-xs text-gray-500 mt-1">演示一张服务类发票的大致信息结构。</p>
                        </div>
                        <button
                            onClick={() => setInvoiceDetail(null)}
                            className="text-xs text-gray-400 hover:text-gray-700 font-bold"
                        >
                            关闭
                        </button>
                    </div>
                    <div className="text-sm space-y-2">
                        <p>
                            <span className="text-gray-500 w-20 inline-block">发票抬头</span>
                            <span className="text-gray-900">上海某某数字化科技有限公司</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">发票金额</span>
                            <span className="font-bold text-gray-900">{invoiceDetail.amount}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">开票内容</span>
                            <span className="text-gray-900">{invoiceDetail.title}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">关联合同</span>
                            <span className="text-gray-900">{invoiceDetail.contractName}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">开票日期</span>
                            <span className="text-gray-900">{invoiceDetail.date}</span>
                        </p>
                        <p>
                            <span className="text-gray-500 w-20 inline-block">发票编号</span>
                            <span className="font-mono text-xs text-gray-900">{invoiceDetail.id}</span>
                        </p>
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs text-gray-600 space-y-1">
                        <p>· 本示例为 PDF 电子发票，可用于报销与入账。</p>
                        <p>· 真正接入后，可在此处展示税务二维码、校验码等信息。</p>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <button
                            onClick={() => {
                                setInvoiceDetail(null);
                                navigate('/eshop?view=management&tab=invoices');
                            }}
                            className="text-xs font-bold text-gray-600 hover:text-ricoh-red"
                        >
                            在交易管理中心中查看全部发票记录
                        </button>
                        <div className="flex gap-2">
                            <button
                                onClick={() => alert('模拟下载发票 PDF 文件...')}
                                className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                            >
                                下载 PDF
                            </button>
                            <button
                                onClick={() => alert('模拟通过邮件发送发票链接...')}
                                className="px-4 py-2 rounded-lg bg-gray-900 text-white text-xs font-bold hover:bg-ricoh-red"
                            >
                                发送至财务邮箱
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {showRiNetLogin && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl relative animate-scale-in">
                    <button 
                        onClick={() => setShowRiNetLogin(false)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-bold text-gray-900">RiNet 维修查询登录</h3>
                        <p className="text-xs text-gray-500 mt-2">请输入您的维修账号以查询记录</p>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">账号</label>
                            <input 
                                type="text" 
                                value={riNetUsername}
                                onChange={(e) => setRiNetUsername(e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-ricoh-red text-sm"
                                placeholder="请输入账号"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">密码</label>
                            <input 
                                type="password" 
                                value={riNetPassword}
                                onChange={(e) => setRiNetPassword(e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-ricoh-red text-sm"
                                placeholder="请输入密码"
                            />
                        </div>
                        <button 
                            onClick={handleRiNetLogin}
                            disabled={isLoggingIn}
                            className="w-full py-3 bg-ricoh-red text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-colors mt-2 disabled:opacity-70 disabled:cursor-wait flex items-center justify-center gap-2"
                        >
                            {isLoggingIn ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    正在登录...
                                </>
                            ) : (
                                '登录查询'
                            )}
                        </button>
                        <div className="text-[10px] text-gray-400 text-center">
                            演示账号: c00036 / 密码: abcd1234
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Service;
