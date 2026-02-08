import React, { useState } from 'react';
import { Send, CheckCircle, Paperclip, ShieldCheck, RefreshCw } from 'lucide-react';

const InquiryForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ 
    type: 'Product', 
    name: '', 
    contact: '', 
    message: '',
    industry: '',
    captcha: '',
    province: '',
    city: '',
    position: ''
  });
  const [captchaCode, setCaptchaCode] = useState('R8K2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hasBasicInfo = !!form.name.trim() && !!form.contact.trim();
    const hasRoutingInfo = !!form.type && !!form.industry && !!form.province && !!form.city;

    if (hasBasicInfo && hasRoutingInfo && form.captcha.toUpperCase() === captchaCode) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } else if (form.captcha.toUpperCase() !== captchaCode) {
      alert('验证码错误，请重新输入');
      setForm({...form, captcha: ''});
    } else {
      alert('请完整填写带 * 的必填信息，便于系统准确分配线索');
    }
  };

  const refreshCaptcha = () => {
    const codes = ['A3B4', 'X9Y1', 'R8K2', 'P5Q0', 'M2N7'];
    setCaptchaCode(codes[Math.floor(Math.random() * codes.length)]);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 p-8 rounded-xl border border-green-200 text-center animate-fade-in h-full flex flex-col items-center justify-center">
        <div className="inline-flex p-4 bg-green-100 rounded-full text-green-600 mb-4">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">提交成功</h3>
        <p className="text-green-700 mb-2">您的咨询已收到，我们的专家将尽快与您取得联系。</p>
        <p className="text-xs text-green-700 max-w-md">
          系统已根据您选择的 {form.province || '所属区域'} 和咨询类型，将线索自动分配给对应区域的销售/服务团队，便于后续统一跟进与统计。
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">需求及咨询</h2>
        <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">P2 需求收集</span>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">咨询类型 *</label>
            <select 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              value={form.type}
              onChange={e => setForm({...form, type: e.target.value})}
            >
              <option value="Product">产品咨询</option>
              <option value="Service">数字化服务</option>
              <option value="Partnership">商务合作</option>
              <option value="Support">售后支持</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">所属行业 *</label>
            <select 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              value={form.industry}
              onChange={e => setForm({...form, industry: e.target.value})}
            >
              <option value="">请选择您的行业</option>
              <option value="Manufacturing">制造业</option>
              <option value="Finance">金融业</option>
              <option value="Education">教育业</option>
              <option value="Healthcare">医疗卫生</option>
              <option value="Other">其他</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">所在省份 *</label>
            <select
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              value={form.province}
              onChange={e => setForm({...form, province: e.target.value})}
            >
              <option value="">请选择省份</option>
              <option value="上海">上海</option>
              <option value="北京">北京</option>
              <option value="广东">广东</option>
              <option value="江苏">江苏</option>
              <option value="浙江">浙江</option>
              <option value="其他">其他省份</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">所在城市 *</label>
            <input
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              placeholder="例如 上海、北京 等"
              value={form.city}
              onChange={e => setForm({...form, city: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">联系人姓名 *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              placeholder="怎么称呼您"
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">联系电话/邮箱 *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              placeholder="方便联系的方式"
              value={form.contact}
              onChange={e => setForm({...form, contact: e.target.value})}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">您的职位/角色</label>
            <input
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red"
              placeholder="例如 IT 管理员、采购经理、总务负责人 等"
              value={form.position}
              onChange={e => setForm({...form, position: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">详细描述</label>
          <textarea 
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-ricoh-red h-24 resize-none"
            placeholder="请描述您的具体需求，如机型、预算、实施时间等..."
            value={form.message}
            onChange={e => setForm({...form, message: e.target.value})}
          />
        </div>

        {/* Attachment Upload Mock */}
        <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">附件上传 (可选)</label>
            <div className="flex items-center gap-4">
                <button type="button" className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-200 rounded-lg text-gray-500 hover:border-ricoh-red hover:text-ricoh-red transition-all text-sm font-medium">
                    <Paperclip size={16} /> 选择文件
                </button>
                <span className="text-xs text-gray-400">支持 PDF, DOCX, JPG (最大 10MB)</span>
            </div>
        </div>

        {/* Captcha Mock */}
        <div className="pt-2">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
                <ShieldCheck size={14} className="text-green-600"/> 验证码
            </label>
            <div className="flex items-center gap-4">
                <input 
                    required
                    maxLength={4}
                    className="w-24 px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm font-mono focus:outline-none focus:border-ricoh-red"
                    placeholder="验证码"
                    value={form.captcha}
                    onChange={e => setForm({...form, captcha: e.target.value})}
                />
                <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded font-mono font-bold tracking-widest text-ricoh-red select-none">
                    {captchaCode}
                    <button type="button" onClick={refreshCaptcha} className="text-gray-400 hover:text-gray-600">
                        <RefreshCw size={14} />
                    </button>
                </div>
            </div>
        </div>

        <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-ricoh-red transition-colors flex items-center justify-center gap-2 mt-4 shadow-lg">
          <Send size={18} /> 提交需求
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
