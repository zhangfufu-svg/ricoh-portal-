import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Briefcase, FileText, Download, Award, Search, Plus, Filter, ChevronRight, Clock, CheckCircle, AlertCircle, Package } from 'lucide-react';
import { PARTNER_LEADS } from '../constants';
import { UserRole } from '../types';

interface PartnerZoneProps {
  userRole: UserRole;
}

const O2OActivitySupport: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
            <CheckCircle size={20} />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold text-green-800">已提交 O2O 活动支持申请</div>
            <div className="text-xs text-green-700">
              演示环境中不会真实创建工单，正式环境可对接市场系统审批与物料下发流程。
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="border border-gray-100 rounded-2xl bg-gray-50/60 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
              <Package size={20} />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.18em]">O2O Campaign</div>
              <h3 className="text-lg font-bold text-gray-900 mt-1">经销商 O2O 活动支持申请</h3>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            适用于一级/二级经销商与系统集成商发起线下路演、沙龙、门店活动等场景，前端演示经销商 LOGO 物料生成与活动支持申请流程。
          </p>
        </div>

        <form
          className="space-y-4"
          onSubmit={e => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">活动日期</label>
              <input
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
                type="date"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">预计人数</label>
              <input
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
                placeholder="0"
                type="number"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">经销商联系人</label>
              <input
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
                placeholder="姓名"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">联系电话</label>
              <input
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
                placeholder="手机或座机号码"
                type="tel"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">经销商 LOGO 物料</label>
              <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none">
                <option>门店海报 + 易拉宝（自动合成经销商 LOGO）</option>
                <option>线上活动 KV Banner（含经销商 LOGO）</option>
                <option>社交媒体配图模板（可替换门店信息）</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">线下物料</label>
              <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none">
                <option>产品宣传折页 (100份)</option>
                <option>易拉宝展架 (2个)</option>
                <option>理光定制小礼品 (50份)</option>
                <option>现场演示样机 (需审批)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">活动说明（选填）</label>
            <textarea
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
              rows={3}
              placeholder="简要描述活动主题、地点及目标客户，便于市场团队审批。"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
            <div className="text-[11px] text-gray-400">
              提交后：由市场团队审批，确认支持内容与物料配置，正式环境可对接自动生成经销商 LOGO 版物料。
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-ricoh-red text-white text-sm font-black hover:bg-red-700 transition-colors"
            >
              提交 O2O 活动支持申请
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <div className="border border-dashed border-gray-200 rounded-2xl p-4 bg-gray-50/60 text-xs text-gray-600 space-y-2">
          <div className="font-bold text-gray-800 text-sm">适用角色</div>
          <p>· 一级/二级经销商，可发起门店促销、行业沙龙、客户交流会等活动支持申请。</p>
          <p>· 系统集成商，可在解决方案路演、联合发布会中申请品牌物料与市场共建支持。</p>
        </div>
        <div className="border border-gray-100 rounded-2xl p-4 text-xs text-gray-600 space-y-1">
          <div className="font-bold text-gray-800 text-sm mb-1">演示说明</div>
          <p>当前为前端原型演示，未接入真实审批与物料生成系统。</p>
          <p>正式环境可对接市场自动化平台，实现模板合成、审批流转与发货跟踪。</p>
        </div>
      </div>
    </div>
  );
};

const PartnerZone: React.FC<PartnerZoneProps> = ({ userRole }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const zoneName = userRole === UserRole.PARTNER_SI ? '合作伙伴专区' : '经销商专区';
  const zoneBadgeLabel = userRole === UserRole.PARTNER_SI ? '合作伙伴标识' : '经销商标识';
  const zoneBadgeValue = userRole === UserRole.PARTNER_SI ? '金牌合作伙伴' : '金牌经销商';
  const [activeTab, setActiveTab] = useState<'leads' | 'materials' | 'tools' | 'o2o'>(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'leads' || tab === 'materials' || tab === 'tools' || tab === 'o2o') {
      return tab;
    }
    return 'leads';
  });
  const [leads, setLeads] = useState(PARTNER_LEADS);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [newLeadProject, setNewLeadProject] = useState('');
  const [newLeadClient, setNewLeadClient] = useState('');
  const [newLeadAmount, setNewLeadAmount] = useState('');
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [showRecruitForm, setShowRecruitForm] = useState(false);
  const [recruitCompany, setRecruitCompany] = useState('');
  const [recruitContact, setRecruitContact] = useState('');
  const [recruitPhone, setRecruitPhone] = useState('');
  const [recruitRegion, setRecruitRegion] = useState('');
  const [recruitBusiness, setRecruitBusiness] = useState('');
  const [recruitVolume, setRecruitVolume] = useState('');
  const [recruitSubmitting, setRecruitSubmitting] = useState(false);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryCompany, setInquiryCompany] = useState('');
  const [inquiryContact, setInquiryContact] = useState('');
  const [inquiryTopic, setInquiryTopic] = useState('');
  const [inquirySubmitting, setInquirySubmitting] = useState(false);

  const handleLeadSubmit = () => {
    if (!newLeadProject.trim() || !newLeadClient.trim() || !newLeadAmount.trim()) {
      alert('请完整填写项目名称、客户名称和预计金额');
      return;
    }
    setLeadSubmitting(true);
    setTimeout(() => {
      const now = new Date();
      const month = `${now.getMonth() + 1}`.padStart(2, '0');
      const day = `${now.getDate()}`.padStart(2, '0');
      const date = `${now.getFullYear()}-${month}-${day}`;
      setLeads(prev => [
        ...prev,
        {
          id: `LEAD_demo_${prev.length + 1}`,
          projectName: newLeadProject.trim(),
          clientName: newLeadClient.trim(),
          status: '待审核',
          date
        }
      ]);
      setLeadSubmitting(false);
      setShowLeadForm(false);
      setNewLeadProject('');
      setNewLeadClient('');
      setNewLeadAmount('');
      alert('演示：报备已提交，系统将执行查重与规则校验。');
    }, 500);
  };

  const handleRecruitSubmit = () => {
    if (!recruitCompany.trim() || !recruitContact.trim() || !recruitPhone.trim() || !recruitRegion.trim()) {
      alert('请至少填写公司名称、联系人、联系电话和主要区域');
      return;
    }
    setRecruitSubmitting(true);
    setTimeout(() => {
      setRecruitSubmitting(false);
      setShowRecruitForm(false);
      setRecruitCompany('');
      setRecruitContact('');
      setRecruitPhone('');
      setRecruitRegion('');
      setRecruitBusiness('');
      setRecruitVolume('');
      alert('演示：您的合作伙伴申请已提交，后续将由渠道团队联系您。');
    }, 600);
  };

  const handleInquirySubmit = () => {
    if (!inquiryName.trim() || !inquiryContact.trim() || !inquiryTopic.trim()) {
      alert('请至少填写姓名、联系方式和合作意向概述');
      return;
    }
    setInquirySubmitting(true);
    setTimeout(() => {
      setInquirySubmitting(false);
      setShowInquiryForm(false);
      setInquiryName('');
      setInquiryCompany('');
      setInquiryContact('');
      setInquiryTopic('');
      alert('演示：您的合作问询已提交，我们会尽快与您取得联系。');
    }, 600);
  };

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'leads' || tab === 'materials' || tab === 'tools' || tab === 'o2o') {
      setActiveTab(tab as 'leads' | 'materials' | 'tools' | 'o2o');
    }
  }, [location.search]);

  React.useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [location.hash]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div
        id="partner-zone"
        className="bg-gradient-to-r from-red-600 to-red-700 p-8 rounded-2xl shadow-lg text-white relative overflow-hidden"
        style={{ scrollMarginTop: '72px' }}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{zoneName}</h1>
            <p className="text-red-100 max-w-2xl">
              欢迎回来！在这里您可以管理项目商机、获取竞标物料、使用销售工具并发起 O2O 活动支持。正式环境中，第三方经销商 / 合作伙伴账号需由理光内部审核开通后，才能访问此处的竞标物料、渠道政策和销售工具，本演示环境默认视为已通过审核。
            </p>
            <div className="mt-4 inline-flex flex-wrap gap-2 text-[10px] font-bold text-red-100/80">
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">商机报备</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">竞标物料</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">销售工具</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">O2O 活动支持</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <p className="text-xs text-red-100 mb-1 opacity-70">{zoneBadgeLabel}</p>
              <p className="text-2xl font-bold">{zoneBadgeValue}</p>
            </div>
          </div>
        </div>
        <Briefcase className="absolute right-8 bottom-[-20px] w-48 h-48 text-white/10" />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide">
        {[
          { id: 'leads', name: '商机报备', icon: <Plus size={18} /> },
          { id: 'materials', name: '竞标物料', icon: <Download size={18} /> },
          { id: 'tools', name: '销售工具', icon: <Filter size={18} /> },
          { id: 'o2o', name: 'O2O 活动支持', icon: <Package size={18} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-8 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${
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

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {activeTab === 'leads' && (
          <div
            id="partner-leads"
            className="p-6 space-y-6"
            style={{ scrollMarginTop: '72px' }}
          >
            <div className="flex justify-between items-center mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="搜索报备项目..." 
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-red-600 w-64"
                />
              </div>
              <button
                onClick={() => setShowLeadForm(true)}
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-red-700 transition-all flex items-center gap-2"
              >
                <Plus size={16} /> 新增报备项目
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="px-6 py-4">项目名称</th>
                    <th className="px-6 py-4">客户名称</th>
                    <th className="px-6 py-4">报备日期</th>
                    <th className="px-6 py-4">状态</th>
                    <th className="px-6 py-4 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900">{lead.projectName}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.clientName}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase flex items-center gap-1 w-fit ${
                          lead.status === '已报备' ? 'bg-green-100 text-green-700' : 
                          lead.status === '冲突' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {lead.status === '已报备' ? <CheckCircle size={10} /> : <Clock size={10} />}
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-red-600 hover:underline text-sm font-bold">查看详情</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="p-8 text-center py-20">
            <Download className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">竞标物料库</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              我们为您准备了理光全系列产品的标书参数、资质证书及行业案例 PPT。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {['标书参数', '资质证书', '案例 PPT'].map(item => (
                <div key={item} className="p-6 border border-gray-100 rounded-2xl hover:border-red-100 hover:shadow-md transition-all group cursor-pointer">
                  <FileText className="mx-auto text-gray-400 group-hover:text-red-600 mb-4" size={32} />
                  <div className="font-bold text-gray-800">{item}</div>
                  <div className="text-xs text-gray-400 mt-2">最新更新: 2026-01-01</div>
                </div>
              ))}
            </div>
            <div className="mt-10 max-w-3xl mx-auto text-xs text-gray-500">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 mb-3">
                <AlertCircle size={14} className="text-gray-400" />
                <span className="font-bold">物料与模板下载演示</span>
              </div>
              <p>
                本区域模拟从总部素材库获取标书、资质与案例文件，点击卡片即可触发“下载”交互。演示环境不真实暴露内部文档，仅突出入口位置和操作流程。
              </p>
            </div>
          </div>
        )}

        {activeTab === 'tools' && (
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">竞标小工具与销售助手</h3>
              <span className="text-[11px] text-gray-400 font-bold">包含竞标报价、ROI 估算与竞品对比等工具入口</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                    <Filter size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">竞标小工具 · ROI 估算</h4>
                    <p className="text-xs text-gray-500">帮助快速评估方案 ROI，用于投标报价策略制定。</p>
                  </div>
                </div>
                <button
                  className="w-full py-3 bg-white border border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50"
                  onClick={() => alert('此处为“竞标小工具·ROI 估算”入口，演示环境仅以弹窗提示，真实系统中可输入采购成本、运维成本等参数生成投标建议。')}
                >
                  打开竞标小工具
                </button>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">产品对比工具</h4>
                    <p className="text-xs text-gray-500">一键生成理光与竞品的参数对比表，支持导出。</p>
                  </div>
                </div>
                <button
                  className="w-full py-3 bg-white border border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50"
                  onClick={() => alert('此处为产品对比工具入口，真实环境中会根据选型结果生成可下载的对比表。')}
                >
                  开始对比
                </button>
              </div>
              <div className="bg-gray-900 text-white p-6 rounded-2xl border border-gray-900 flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/10 text-white rounded-xl">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">渠道报价小助手</h4>
                    <p className="text-xs text-white/80">根据伙伴级别与项目类型给出参考折扣区间。</p>
                  </div>
                </div>
                <button
                  className="w-full py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-bold hover:bg-white/15"
                  onClick={() => alert('演示“渠道报价小助手”入口，未来可接入总部价格政策引擎，按伙伴等级和项目属性给出参考折扣区间。')}
                >
                  模拟生成报价建议
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'o2o' && (
          <div
            id="partner-o2o-support"
            className="p-8 space-y-6"
            style={{ scrollMarginTop: '72px' }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">O2O 活动支持</h3>
                <p className="text-xs text-gray-500">
                  为经销商与系统集成商提供经销商 LOGO 物料生成与市场活动支持申请的演示入口。
                </p>
              </div>
            </div>
            <O2OActivitySupport />
          </div>
        )}

      </div>

      {showLeadForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              if (!leadSubmitting) setShowLeadForm(false);
            }}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">演示</p>
                <h3 className="text-lg font-bold text-gray-900 mt-1">新增商机报备</h3>
              </div>
              <button
                className="text-xs font-bold text-gray-400 hover:text-gray-600"
                onClick={() => {
                  if (!leadSubmitting) setShowLeadForm(false);
                }}
              >
                关闭
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">项目名称</p>
                <input
                  value={newLeadProject}
                  onChange={e => setNewLeadProject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="例如：某市智慧政务大厅升级项目"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">客户名称</p>
                <input
                  value={newLeadClient}
                  onChange={e => setNewLeadClient(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="例如：XX市政务局"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">预计项目金额 (RMB)</p>
                <input
                  value={newLeadAmount}
                  onChange={e => setNewLeadAmount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="例如：1200000"
                />
              </div>
              <p className="text-[11px] text-gray-400">
                本表单仅用于演示，提交后会在上方列表中新增一条“待审核”记录，模拟报备成功并等待上级查重与审批的效果。
              </p>
            </div>
            <button
              className="w-full py-3 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleLeadSubmit}
              disabled={leadSubmitting}
            >
              {leadSubmitting ? '提交中...' : '提交报备申请'}
            </button>
          </div>
        </div>
      )}
      {showRecruitForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              if (!recruitSubmitting) setShowRecruitForm(false);
            }}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">演示</p>
                <h3 className="text-lg font-bold text-gray-900 mt-1">在线提交合作伙伴申请</h3>
              </div>
              <button
                className="text-xs font-bold text-gray-400 hover:text-gray-600"
                onClick={() => {
                  if (!recruitSubmitting) setShowRecruitForm(false);
                }}
              >
                关闭
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">公司全称</p>
                <input
                  value={recruitCompany}
                  onChange={e => setRecruitCompany(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="例如：XX 科技有限公司"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">联系人姓名</p>
                  <input
                    value={recruitContact}
                    onChange={e => setRecruitContact(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="例如：张三"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">联系电话</p>
                  <input
                    value={recruitPhone}
                    onChange={e => setRecruitPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="手机或座机号码"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">主要意向区域</p>
                  <input
                    value={recruitRegion}
                    onChange={e => setRecruitRegion(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="例如：华东地区/某省某市"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">主要业务类型</p>
                  <input
                    value={recruitBusiness}
                    onChange={e => setRecruitBusiness(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="例如：办公设备经销/系统集成等"
                  />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">预计年采购规模 (选填)</p>
                <input
                  value={recruitVolume}
                  onChange={e => setRecruitVolume(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="例如：≥ 300 万元"
                />
              </div>
              <p className="text-[11px] text-gray-400">
                本表单用于演示“在线提交合作伙伴申请资料”的入口逻辑，不会真实写入任何后台系统。
              </p>
            </div>
            <button
              className="w-full py-3 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleRecruitSubmit}
              disabled={recruitSubmitting}
            >
              {recruitSubmitting ? '提交中...' : '提交申请'}
            </button>
          </div>
        </div>
      )}
      {showInquiryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              if (!inquirySubmitting) setShowInquiryForm(false);
            }}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">演示</p>
                <h3 className="text-lg font-bold text-gray-900 mt-1">意向合作方问询</h3>
              </div>
              <button
                className="text-xs font-bold text-gray-400 hover:text-gray-600"
                onClick={() => {
                  if (!inquirySubmitting) setShowInquiryForm(false);
                }}
              >
                关闭
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">您的姓名</p>
                  <input
                    value={inquiryName}
                    onChange={e => setInquiryName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="例如：李四"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-1">公司/组织名称 (选填)</p>
                  <input
                    value={inquiryCompany}
                    onChange={e => setInquiryCompany(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                    placeholder="例如：XX 信息技术有限公司"
                  />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">联系方式</p>
                <input
                  value={inquiryContact}
                  onChange={e => setInquiryContact(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="邮箱或手机号，便于我们回访"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 mb-1">合作意向/问题概述</p>
                <textarea
                  value={inquiryTopic}
                  onChange={e => setInquiryTopic(e.target.value)}
                  className="w-full px-4 py-2.5 min-h-[96px] rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                  placeholder="简单说明您关注的合作模式、行业场景或想咨询的问题。"
                />
              </div>
              <p className="text-[11px] text-gray-400">
                此处对应“意向合作方提交问询”功能，用于演示为潜在生态伙伴提供统一咨询入口，提交后将由专人回访对接。
              </p>
            </div>
            <button
              className="w-full py-3 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleInquirySubmit}
              disabled={inquirySubmitting}
            >
              {inquirySubmitting ? '提交中...' : '提交问询'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerZone;
