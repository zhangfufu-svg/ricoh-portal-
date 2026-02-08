import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MARKETING_CAMPAIGNS } from '../constants';

const ActivityRegistration: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const campaignId = searchParams.get('campaign') || '';

  const campaign = useMemo(
    () => MARKETING_CAMPAIGNS.find((c) => c.id.toLowerCase() === campaignId.toLowerCase()),
    [campaignId]
  );

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    companyName: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    city: '',
    participantCount: '',
    preferredChannel: '',
    note: ''
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const title = campaign
    ? `${campaign.title.replace(/·.*/, '').trim()} 活动报名表`
    : '市场活动报名表';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">{title}</h1>
        <p className="text-sm text-gray-600">
          本页用于示意企业报名参加理光市场活动。提交信息后，活动小组可根据报名信息确认名额、沟通时间地点并发送详细行程说明。
        </p>
        {campaign && (
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-gray-600">
            {campaign.period && (
              <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">
                活动时间：{campaign.period}
              </span>
            )}
            {campaign.audience && (
              <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">
                适用对象：{campaign.audience}
              </span>
            )}
          </div>
        )}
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
                placeholder="例如：XX 科技有限公司"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">联系人姓名</div>
              <input
                value={form.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：市场负责人 / 采购负责人"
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
                placeholder="用于接收活动确认与行程信息的邮箱"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">所在城市</div>
              <input
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：上海 / 北京"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">计划参与人数</div>
              <input
                value={form.participantCount}
                onChange={(e) => handleChange('participantCount', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：2 人 / 3-5 人"
              />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">偏好沟通方式（选填）</div>
              <input
                value={form.preferredChannel}
                onChange={(e) => handleChange('preferredChannel', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600"
                placeholder="例如：电话+邮件 / 线上会议 / 线下到店等"
              />
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-gray-500 mb-1">备注（选填）</div>
              <textarea
                value={form.note}
                onChange={(e) => handleChange('note', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-red-600 min-h-[96px]"
                placeholder="可补充希望了解的议题、是否需要上门拜访、是否携带演示设备等"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
            <div className="text-[11px] text-gray-400">
              提交后，活动小组将在工作时间内核实信息并与您确认具体场次与时间（示意）。
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              提交报名信息
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="bg-gray-900 text-white rounded-3xl p-6 space-y-3">
            <div className="text-xs font-bold text-white/70">活动地点与联系方式（示意）</div>
            <div className="text-sm space-y-1">
              <p>活动城市：以上海为主，其他城市场次可在正式环境中配置。</p>
              <p>示意地址：上海市浦东新区示例路 100 号 理光体验中心。</p>
              <p>活动咨询电话：400-555-5555（示意）。</p>
            </div>
          </div>
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 text-xs rounded-2xl px-4 py-3">
              已模拟提交活动报名信息，正式环境中可接入统一预约中心或 CRM 线索表单。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityRegistration;
