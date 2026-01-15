import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Briefcase, FileText, Download, Award, Search, Plus, Filter, ChevronRight, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { PARTNER_LEADS } from '../constants';
import { UserRole } from '../types';

interface PartnerZoneProps {
  userRole: UserRole;
}

const PartnerZone: React.FC<PartnerZoneProps> = ({ userRole }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const zoneName = userRole === UserRole.PARTNER_SI ? '合作伙伴专区' : '经销商专区';
  const zoneBadgeLabel = userRole === UserRole.PARTNER_SI ? '合作伙伴标识' : '经销商标识';
  const zoneBadgeValue = userRole === UserRole.PARTNER_SI ? '金牌合作伙伴' : '金牌经销商';
  const [activeTab, setActiveTab] = useState<'leads' | 'materials' | 'tools' | 'training' | 'support'>(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'leads' || tab === 'materials' || tab === 'tools' || tab === 'training' || tab === 'support') {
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
    if (tab === 'leads' || tab === 'materials' || tab === 'tools' || tab === 'training' || tab === 'support') {
      setActiveTab(tab);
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
              欢迎回来！在这里您可以管理项目商机、获取竞标物料、使用销售工具并参加认证培训。
            </p>
            <div className="mt-4 inline-flex flex-wrap gap-2 text-[10px] font-bold text-red-100/80">
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">商机报备</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">竞标物料</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">销售工具</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">认证培训</span>
              <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">合作伙伴支持</span>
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
          { id: 'training', name: '认证培训', icon: <Award size={18} /> },
          ...(userRole === UserRole.DISTRIBUTOR ? [] : [{ id: 'support', name: '合作伙伴支持', icon: <CheckCircle size={18} /> }]),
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
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="text-xs text-amber-800 font-bold">
                <div className="mb-1">商机报备演示</div>
                <div className="text-[11px] text-amber-700/80 font-medium">
                  在线录入项目后，前端模拟“查重与规则校验”，对应总部销售后台的自动入库和价格保护流程。
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-amber-700/90">
                <AlertCircle size={14} className="shrink-0" />
                <span>当前环境不接真实 CRM，仅演示前端提交流程与上级审核效果。</span>
              </div>
            </div>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-gray-500 tracking-wider">报备规则说明（示意）</p>
                  <span className="text-[10px] font-bold text-gray-400">流程说明</span>
                </div>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li>· 报备范围：政务、已签约客户、重点行业项目。</li>
                  <li>· 保护周期：提交后 90 天内享受价格保护。</li>
                  <li>· 冲突处理：若同一客户已存在在途项目，由上级销售统一协调。</li>
                  <li>· 此处仅展示前端流程，后台规则由总部系统负责校验。</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
                <div className="absolute -right-8 -bottom-10 w-40 h-40 bg-white/5 rounded-full" />
                <p className="text-xs font-bold text-white/60 tracking-wider mb-3">上级报备流程演示</p>
                <div className="space-y-4 relative z-10">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-ricoh-red mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">渠道商在线提交项目</p>
                      <p className="text-[11px] text-white/70">在本页面点击“新增报备项目”，录入客户与金额等信息。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/25 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">系统自动查重与规则校验</p>
                      <p className="text-[11px] text-white/70">演示环境以提示方式模拟后台查重，不依赖真实接口。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/25 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">上级审核与价格确认</p>
                      <p className="text-[11px] text-white/70">总部销售在内部系统确认是否给予价格保护与支持折扣。</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/25 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">结果回传本页面</p>
                      <p className="text-[11px] text-white/70">报备状态更新为“待审核 / 已报备 / 冲突”等标签，方便渠道随时查看。</p>
                    </div>
                  </div>
                  <p className="mt-2 text-[10px] text-white/60">
                    不再依赖后台截图图片，改用流程示意保证任何环境下都能清晰展示逻辑。
                  </p>
                </div>
              </div>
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

        {activeTab === 'support' && (
          <div className="p-8">
            <div className="flex items-center justify-between gap-6 mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">合作伙伴支持</h3>
                <p className="text-xs text-gray-500">
                  提供市场共建、技术共创、方案资源与专属服务窗口等支持内容，并可在线提交合作伙伴申请。
                </p>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <button
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-bold hover:bg-black"
                  onClick={() => setShowRecruitForm(true)}
                >
                  在线提交合作伙伴申请 <ChevronRight size={14} />
                </button>
                <button
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowInquiryForm(true)}
                >
                  意向合作方快速问询
                </button>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white">
              <p className="text-sm font-bold mb-2">合作伙伴支持内容</p>
              <p className="text-xs text-white/80 mb-5">
                通过统一的支持与赋能入口，帮助合作伙伴快速获取资源、对接专家与推进交付。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-bold mb-1">市场共建支持</p>
                  <p className="text-white/70">联合展会、行业沙龙、市场物料与内容共创。</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-bold mb-1">技术与方案共创</p>
                  <p className="text-white/70">联合 PoC、方案打包、关键项目技术协同。</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-bold mb-1">资源与品牌权益</p>
                  <p className="text-white/70">案例共建、官网/物料联合露出与资源推荐。</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-bold mb-1">专属服务窗口</p>
                  <p className="text-white/70">专属对接人与支持邮箱/热线，快速响应。</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-6 md:hidden">
                <button
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-[11px] font-bold hover:bg-white/15"
                  onClick={() => setShowRecruitForm(true)}
                >
                  在线提交合作伙伴申请 <ChevronRight size={14} />
                </button>
                <button
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/25 text-[11px] font-bold hover:bg-white/5"
                  onClick={() => setShowInquiryForm(true)}
                >
                  意向合作方快速问询
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'training' && (
          <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">认证培训与在线课程</h3>
              <div className="text-sm font-bold text-gray-500">已获得证书: <span className="text-red-600">2</span></div>
            </div>
            <div className="space-y-4">
              {[
                { name: '理光 IM C 系列技术支持认证 (高级)', status: '已获得', date: '2025-11-20' },
                { name: '数字化工作流软件实施专家', status: '已获得', date: '2025-12-15' },
                { name: '2026 年度合作伙伴销售资格考试', status: '进行中', date: '截止 2026-02-01' },
              ].map(course => (
                <div key={course.name} className="flex items-center justify-between p-5 border border-gray-100 rounded-xl hover:bg-gray-50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg">
                      <Award size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{course.name}</div>
                      <div className="text-xs text-gray-400">有效期/截止: {course.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-sm font-bold ${course.status === '已获得' ? 'text-green-600' : 'text-blue-600'}`}>{course.status}</span>
                    <button
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-black transition-all"
                      onClick={() => navigate('/partner/learning')}
                    >
                      {course.status === '已获得' ? '查看证书' : '进入在线课程'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-1">在线课程模块示意</p>
                <p className="text-xs text-gray-600">
                  本区域对应“在线课程”功能，可从总部 LMS 平台同步课程目录与学习记录，伙伴在此一键进入视频课程或在线考试。
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-1">学习进度追踪</p>
                <p className="text-xs text-gray-600">
                  后台可按账号统计学习完成率，并与认证资格和激励政策挂钩，用于评估团队能力。
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-1">课程示例</p>
                <p className="text-xs text-gray-600">如“A3 智能复合机方案销售技巧”“行业解决方案场景演示”等。</p>
              </div>
            </div>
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
