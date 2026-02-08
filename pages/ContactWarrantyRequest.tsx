import React, { useState } from 'react';

const ContactWarrantyRequest: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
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
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">保修申请表</h1>
        <p className="text-sm text-gray-600">
          用于示意在保设备的维修与支持申请。正式环境中可接入理光服务系统，生成服务工单并派单到对应服务网点。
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
                placeholder="例如：XX 集团有限公司"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
              <input
                value={form.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：设备管理员"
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
                placeholder="用于接收工单信息的邮箱"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
              <input
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：上海 / 成都"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">设备型号</div>
              <input
                value={form.deviceModel}
                onChange={(e) => handleChange('deviceModel', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：IM C3000"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">序列号</div>
              <input
                value={form.serialNumber}
                onChange={(e) => handleChange('serialNumber', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="可在设备铭牌或系统信息中查看"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">购买日期（选填）</div>
              <input
                value={form.purchaseDate}
                onChange={(e) => handleChange('purchaseDate', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：2025-06-01"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">现场服务地址</div>
              <input
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="详细到楼层、房间号等"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">故障现象描述</div>
              <textarea
                value={form.issueDescription}
                onChange={(e) => handleChange('issueDescription', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                placeholder="例如：频繁卡纸、打印颜色异常、无法开机等，同时可说明是否影响业务紧急程度"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">期望上门时间（选填）</div>
              <input
                value={form.preferredTime}
                onChange={(e) => handleChange('preferredTime', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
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
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              提交保修申请
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
            <div className="text-xs font-bold text-white/70">保修服务说明</div>
            <div className="text-sm">
              建议提前准备好设备型号、序列号和购机发票信息，以便服务中心快速确认保修状态并安排技术人员。
            </div>
          </div>
          <div className="bg-gray-50 rounded-3xl border border-dashed border-gray-200 p-6 space-y-3">
            <div className="text-xs font-bold text-gray-500">示意联系方式</div>
            <div className="text-sm text-gray-700 space-y-1">
              <p>服务支持热线：400-222-2222（示意）</p>
              <p>服务邮箱：service@ricoh-china.com（示意）</p>
            </div>
          </div>
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3">
              已模拟提交保修申请，实际环境中可继续串联工单查询与进度通知。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactWarrantyRequest;

