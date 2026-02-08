import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, Search, FileText, AlertCircle, Phone, Tag, ChevronRight, CheckCircle2, User, Users, Wrench, HelpCircle, Settings, PlayCircle } from 'lucide-react';
import SCCodeLookup from '../components/SCCodeLookup';
import { UserRole } from '../types';

interface ServiceProps {
  userRole: UserRole;
}

const Service: React.FC<ServiceProps> = ({ userRole }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [serial, setSerial] = useState('');
  const [verificationResult, setVerificationResult] = useState<'idle' | 'valid' | 'invalid'>('idle');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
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
  let section: 'device' | 'contract' | 'knowledge' | 'partner' | 'videos' =
    (userRole === UserRole.DISTRIBUTOR || userRole === UserRole.PARTNER_SI) ? 'partner' : 'device';
  if (pathname.startsWith('/service/contract')) {
    section = 'contract';
  } else if (pathname.startsWith('/service/knowledge')) {
    section = 'knowledge';
  } else if (pathname.startsWith('/service/partner')) {
    section = 'partner';
  } else if (pathname.startsWith('/service/videos')) {
    section = 'videos';
  }

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [location.hash]);

  const productVideos = [
    {
      id: 'imc-series-overview',
      title: 'IM C 系列产品概览：选型与关键卖点',
      duration: '04:10',
      category: '产品概览',
      audience: '新客户/已签约客户/合作伙伴',
      summary: '覆盖 IM C 系列核心参数差异、典型场景与选型建议，帮助快速理解定位与卖点。',
      highlights: ['核心参数差异与场景建议', '常见配置组合与扩展选项', '部署要点与运维建议'],
    },
    {
      id: 'smart-workflow-demo',
      title: '智能工作流演示：扫描到云端与权限控制',
      duration: '03:35',
      category: '解决方案演示',
      audience: '已签约客户/合作伙伴',
      summary: '模拟演示从扫描、OCR、权限管控到归档的完整链路，适配政企与大型组织流程。',
      highlights: ['扫描到云端与归档', '权限与审计追踪', '端到端流程示例'],
    },
    {
      id: 'maintenance-basics',
      title: '基础维护：耗材更换与日常保养要点',
      duration: '05:05',
      category: '维护要点',
      audience: '新客户/合作伙伴',
      summary: '聚焦耗材更换、常规清洁与常见故障预防，降低停机与重复报修概率。',
      highlights: ['耗材更换关键步骤', '日常清洁与预防', '常见故障快速排查'],
    },
  ];

  const videoId = pathname.startsWith('/service/videos/')
    ? decodeURIComponent(pathname.replace('/service/videos/', '').split('/')[0] || '')
    : '';
  const activeProductVideo = videoId ? productVideos.find((v) => v.id === videoId) : null;

  const faqs = [
    { q: '设备显示 SC 代码如何处理？', a: '请先尝试关闭主电源开关，等待 10 秒后重新开启。若报错依旧，请通过“SC代码查询”确认故障含义或直接报修。' },
    { q: '如何更换碳粉粉瓶？', a: '打开设备前盖，旋转粉瓶解锁并拉出，插入新粉瓶后顺时针旋转锁定即可。详细步骤见“自助保养”视频。' },
    { q: '打印件出现黑线怎么办？', a: '通常是扫描头玻璃或转印带脏污，请使用无尘布擦拭玻璃边缘，或联系工程师清洁。' },
    { q: '如何连接手机打印？', a: '下载“RICOH Smart Device Connector”APP，通过 NFC 或扫描屏幕上的二维码即可连接。' }
  ];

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
              聚焦自助服务，覆盖防伪验证、保修查询与自主排障。
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Link
                to="/service#device-warranty"
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors ${
                  section === 'device'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 hover:bg-white'
                }`}
              >
                <ShieldCheck size={16} className="text-ricoh-red" />
                <span>自助服务</span>
              </Link>
              <Link
                to="/service/knowledge#knowledge-center"
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors ${
                  section === 'knowledge'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 hover:bg-white'
                }`}
              >
                <HelpCircle size={16} />
                <span>自主排障</span>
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
                    正品查验与保修
                </h2>
                <div className="mb-4 grid grid-cols-2 gap-3 text-[11px] text-gray-600">
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 flex flex-col gap-1">
                    <span className="font-bold text-gray-900">防伪验证</span>
                    <span className="text-gray-500">核验设备或耗材序列号真伪，避免使用非原厂产品。</span>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 flex flex-col gap-1">
                    <span className="font-bold text-gray-900">保修查询</span>
                    <span className="text-gray-500">查询保修起止日期与状态，为维保与续保提供依据。</span>
                  </div>
                </div>
                <p className="text-gray-500 mb-6">输入您的设备或耗材序列号，验证真伪并查询保修状态。</p>
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            value={serial}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {setSerial(e.target.value); setVerificationResult('idle')}}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                            placeholder="例如：SN-12345678"
                        />
                    </div>
                    <button 
                        onClick={handleCheck}
                        className="bg-ricoh-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800"
                    >
                        查询
                    </button>
                </div>
                {verificationResult === 'valid' && (
                    <div className="mt-6 p-5 bg-green-50 border border-green-100 rounded-xl">
                        <div className="flex items-start gap-4">
                            <div className="bg-green-600 p-2 rounded-full text-white">
                                <CheckCircle2 size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-green-800 text-lg mb-1">查验通过：正品理光设备</h4>
                                    <button className="text-xs bg-white text-green-700 border border-green-200 px-3 py-1 rounded-full font-bold hover:bg-green-100 transition-colors">查看电子证书</button>
                                </div>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-green-700 mt-4">
                                    <p><span className="opacity-70">产品型号:</span> IM C2000</p>
                                    <p><span className="opacity-70">生产日期:</span> 2023-11-15</p>
                                    <p><span className="opacity-70">保修状态:</span> <span className="font-bold bg-green-200 px-2 py-0.5 rounded text-[10px] ml-1">在保修期内</span></p>
                                    <p><span className="opacity-70">到期日期:</span> 2025-11-14</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {verificationResult === 'invalid' && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl text-sm flex items-center gap-3">
                        <AlertCircle className="text-red-600" size={20} /> 
                        <div>
                            <p className="font-bold">查验失败</p>
                            <p className="opacity-80">无法识别该序列号，请核对后重试或联系客服。</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
        </section>
        )}

        {section === 'knowledge' && (
        <section id="knowledge-center">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-8">
            <div className="border border-gray-100 rounded-xl p-6 bg-gray-50/60">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                            <HelpCircle size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">故障自助排查</h3>
                            <p className="text-xs text-gray-500">通过错误代码和常见问题，快速判断是自己能解决还是需要报修。</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <SCCodeLookup />
                    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
                                常见问题汇总
                            </span>
                            <button className="text-[11px] text-blue-600 font-bold hover:underline">
                                查看全部 FAQ
                            </button>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {faqs.map((faq, i) => (
                                <div key={i} className="group">
                                    <button 
                                        onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                        className="w-full px-5 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    >
                                        <span className="text-sm font-medium text-gray-700">{faq.q}</span>
                                        <ChevronRight size={16} className={`text-gray-400 transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                                    </button>
                                    {activeFaq === i && (
                                        <div className="px-5 pb-3 text-sm text-gray-500 bg-gray-50 animate-fade-in">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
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
    </div>
  );
};

export default Service;
