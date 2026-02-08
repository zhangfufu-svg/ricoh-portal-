import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Globe2, CalendarDays } from 'lucide-react';

const EcoPartnerSupport: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 pt-10 pb-16 space-y-10">
        <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10 shadow-sm relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-ricoh-red" />
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-gray-300">
                  Eco Partner
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold">生态合作伙伴支持计划</h1>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                面向云服务商、软件厂商、ISV 与行业方案伙伴，共同打造覆盖文印、内容管理与数字化办公的联合解决方案，
                通过产品集成与联合营销，为终端客户提供一体化价值。
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                  联合解决方案
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                  产品与平台集成
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                  联合市场活动
                </span>
              </div>
            </div>
            <div className="space-y-3 text-xs text-gray-200">
              <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-ricoh-red">
                  <Users size={18} />
                </div>
                <div>
                  <div className="font-bold">面向多类型生态伙伴</div>
                  <div className="text-[11px] text-gray-300">
                    SaaS / PaaS 平台、行业 ISV、系统集成商等。
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-ricoh-red">
                  <Globe2 size={18} />
                </div>
                <div>
                  <div className="font-bold">覆盖线上线下应用场景</div>
                  <div className="text-[11px] text-gray-300">
                    门店、园区、园区办公、行业专用文档流转场景等。
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute right-[-40px] bottom-[-40px] w-72 h-72 bg-ricoh-red/10 rounded-full blur-3xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-ricoh-red/10 text-ricoh-red">
                  <Sparkles size={18} />
                </span>
                <h2 className="text-base md:text-lg font-bold text-gray-900">我们在寻找怎样的生态伙伴</h2>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                希望与理光一起，为企业与机构客户打造端到端数字化体验的伙伴，无论是提供云平台、业务系统，
                还是行业场景解决方案，都可以与理光的智能设备与服务形成互补。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-700">
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">软件与平台伙伴</p>
                  <p>文档管理、协同办公、业务流程、内容安全等领域的 SaaS / 平台厂商。</p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">行业方案伙伴</p>
                  <p>在政企、金融、制造、教育等行业具备成熟解决方案与交付能力的 ISV / SI。</p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">服务与集成伙伴</p>
                  <p>在系统集成、云迁移、运维服务方面拥有实践经验的合作伙伴。</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <h3 className="text-sm font-bold text-gray-900">合作方向与价值</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-700">
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">联合解决方案</p>
                  <p>围绕数字化办公、文档流转、设备接入等方向，共同打包标准化联合方案。</p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">产品与技术集成</p>
                  <p>通过接口、SDK 与云服务，将理光设备能力与伙伴业务系统深度打通。</p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-gray-900">联合市场与活动</p>
                  <p>在重点行业、区域与场景中开展联合路演、发布会与客户体验活动。</p>
                </div>
              </div>

              <div className="mt-4 border border-dashed border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4">
                <div className="flex-1 text-xs text-gray-600">
                  <p className="font-bold text-gray-900 mb-1">示意图区域</p>
                  <p>
                    可放置生态合作架构图、典型方案拓扑、联合品牌 Banner 等视觉内容，让客户一眼看到合作价值与角色分工。
                  </p>
                </div>
                <div className="w-full md:w-56 h-32 rounded-2xl bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center text-[11px] text-gray-400">
                  这里可放示意图片/方案结构图
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.18em]">
                    Events
                  </div>
                  <div className="text-sm font-bold text-gray-900 mt-1">生态活动与路演</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-ricoh-red/10 flex items-center justify-center text-ricoh-red">
                  <CalendarDays size={18} />
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                通过多种形式的生态活动，与合作伙伴一起向客户展示联合方案与成功案例，拓展更多商机。
              </p>
              <div className="space-y-3 text-xs text-gray-700">
                <div className="border border-gray-100 rounded-xl p-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-gray-900">生态联合发布会</p>
                    <p className="text-[11px] text-gray-500">聚焦新品方案与联合能力亮相。</p>
                  </div>
                  <Link
                    to="/news-activities"
                    className="inline-flex items-center text-[11px] text-ricoh-red hover:text-red-700"
                  >
                    活动详情
                    <ArrowRight size={12} className="ml-1" />
                  </Link>
                </div>
                <div className="border border-gray-100 rounded-xl p-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-gray-900">行业生态体验日</p>
                    <p className="text-[11px] text-gray-500">邀请客户现场体验联合解决方案。</p>
                  </div>
                  <Link
                    to="/contact/activity-registration"
                    className="inline-flex items-center text-[11px] text-ricoh-red hover:text-red-700"
                  >
                    报名入口
                    <ArrowRight size={12} className="ml-1" />
                  </Link>
                </div>
                <div className="border border-gray-100 rounded-xl p-3 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-gray-900">线上技术沙龙</p>
                    <p className="text-[11px] text-gray-500">分享集成经验与最佳实践，面向技术负责人。</p>
                  </div>
                  <Link
                    to="/news-activities"
                    className="inline-flex items-center text-[11px] text-ricoh-red hover:text-red-700"
                  >
                    查看排期
                    <ArrowRight size={12} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 text-white rounded-2xl p-5 space-y-3">
              <div className="text-xs font-bold text-gray-300 uppercase tracking-[0.18em]">
                Next Step
              </div>
              <p className="text-xs text-gray-100 leading-relaxed">
                有兴趣与理光探讨生态合作的伙伴，可以先准备公司简介、核心产品与典型客户案例，便于后续双方快速了解彼此优势。
              </p>
              <p className="text-xs text-gray-100 leading-relaxed">
                通过顶部导航中的「联系理光」或本页活动入口提交信息后，将由相关团队进行后续沟通与对接。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcoPartnerSupport;
