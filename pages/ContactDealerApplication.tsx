import React, { useState } from 'react';

const ContactDealerApplication: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    companyName: '',
    creditCode: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    city: '',
    focusIndustry: '',
    currentBrands: '',
    expectedVolume: '',
    remark: ''
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">联系理光的申请表</h1>
        <p className="text-sm text-gray-600">
          本页用于示意潜在经销伙伴在线提交合作意向。正式环境中可接入渠道管理系统，由理光渠道团队统一审核与分配跟进。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">公司全称</div>
              <input
                value={form.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：XX 办公设备有限公司"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">统一社会信用代码</div>
              <input
                value={form.creditCode}
                onChange={(e) => handleChange('creditCode', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="18 位代码"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
              <input
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：上海 / 深圳"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
              <input
                value={form.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：张三"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系电话</div>
              <input
                value={form.contactPhone}
                onChange={(e) => handleChange('contactPhone', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="手机或座机号码"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">联系邮箱（选填）</div>
              <input
                value={form.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="用于接收审核通知的邮箱"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">主营行业</div>
              <input
                value={form.focusIndustry}
                onChange={(e) => handleChange('focusIndustry', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：政企 / 教育 / 医疗 / 商贸"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">现有代理品牌（选填）</div>
              <input
                value={form.currentBrands}
                onChange={(e) => handleChange('currentBrands', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：打印、文印、IT 相关品牌"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">预期年销售规模（选填）</div>
              <input
                value={form.expectedVolume}
                onChange={(e) => handleChange('expectedVolume', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：≥ 300 万"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">备注（选填）</div>
              <textarea
                value={form.remark}
                onChange={(e) => handleChange('remark', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                placeholder="补充说明，例如目标区域、重点客户线索、与理光合作诉求等"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
            <div className="text-[11px] text-gray-400">
              提交后由理光渠道团队进行资质初步审核，并通过电话或邮件进一步沟通合作模式与节奏（示意）。
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              提交申请
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
            <div className="text-xs font-bold text-white/70">渠道合作说明</div>
            <div className="text-sm">
              理光通常会结合区域覆盖、行业经验与服务能力评估合作伙伴。提交申请后，渠道经理会根据您所在区域与业务方向安排进一步洽谈。
            </div>
          </div>
          <div className="bg-gray-50 rounded-3xl border border-dashed border-gray-200 p-6 space-y-3">
            <div className="text-xs font-bold text-gray-500">示意联系方式</div>
            <div className="text-sm text-gray-700 space-y-1">
              <p>理光渠道合作热线：400-000-0000（示意）</p>
              <p>渠道合作邮箱：channel@ricoh-china.com（示意）</p>
            </div>
          </div>
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3">
              已模拟提交二级经销商申请，稍后可在正式环境中对接真实审批流程。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactDealerApplication;

