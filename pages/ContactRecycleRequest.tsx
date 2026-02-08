import React, { useState } from 'react';

const ContactRecycleRequest: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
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
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">回收申请表</h1>
        <p className="text-sm text-gray-600">
          用于示意企业将存量老旧设备或耗材交由理光统一回收。正式环境中可与绿色办公与 ESG 模块联动，形成回收记录。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">公司名称</div>
              <input
                value={form.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：XX 制造有限公司"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
              <input
                value={form.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：行政负责人"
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
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系邮箱（选填）</div>
              <input
                value={form.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="用于接收回收方案与凭证的邮箱"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
              <input
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：南京 / 重庆"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">拟回收设备或耗材类型</div>
              <textarea
                value={form.deviceTypes}
                onChange={(e) => handleChange('deviceTypes', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[72px]"
                placeholder="例如：旧复合机若干台、空墨粉瓶若干箱等"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">拟回收设备具体型号</div>
              <textarea
                value={form.modelList}
                onChange={(e) => handleChange('modelList', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[72px]"
                placeholder="例如：IM C2000 ×2 台、IM 350 ×3 台等"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">大致数量</div>
              <input
                value={form.quantity}
                onChange={(e) => handleChange('quantity', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：设备 5 台，墨粉瓶 20 个"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">是否涉及数据清除</div>
              <input
                value={form.hasDataClearing}
                onChange={(e) => handleChange('hasDataClearing', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：需要硬盘数据清除证明"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">上门回收地址</div>
              <input
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="详细到园区、楼层等"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">期望回收时间（选填）</div>
              <input
                value={form.preferredTime}
                onChange={(e) => handleChange('preferredTime', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：本月内工作日上门"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">备注（选填）</div>
              <textarea
                value={form.remark}
                onChange={(e) => handleChange('remark', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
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
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              提交回收申请
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
            <div className="text-xs font-bold text-white/70">绿色办公与回收说明</div>
            <div className="text-sm">
              通过统一回收入口，可以将回收量与企业 ESG 报告中的减碳数据挂钩，后续也方便与新设备采购或活动优惠联动。
            </div>
          </div>
          <div className="bg-gray-50 rounded-3xl border border-dashed border-gray-200 p-6 space-y-3">
            <div className="text-xs font-bold text-gray-500">示意联系方式</div>
            <div className="text-sm text-gray-700 space-y-1">
              <p>回收与 ESG 支持热线：400-333-3333（示意）</p>
              <p>回收邮箱：recycle@ricoh-china.com（示意）</p>
            </div>
          </div>
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3">
              已模拟提交回收申请，实际环境中可与“绿色办公行动”活动页面联动展示回收进展。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactRecycleRequest;
