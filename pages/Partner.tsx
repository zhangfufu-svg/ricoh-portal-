import React, { useState } from 'react';
import { Download, Award, Briefcase, FileCheck, FileText, ChevronRight, GraduationCap, Users, Package, PlayCircle, CheckCircle } from 'lucide-react';

const Partner: React.FC = () => {
  const OpportunityForm: React.FC = () => {
    const [company, setCompany] = useState('');
    const [amount, setAmount] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const submit = () => {
      if (!company.trim() || !amount.trim()) { alert('请完整填写客户名称与金额'); return; }
      setSubmitted(true);
      setTimeout(() => {
        setCompany('');
        setAmount('');
        setSubmitted(false);
      }, 3000);
    };

    if (submitted) {
        return (
            <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
                <CheckCircle size={48} className="text-green-500 mb-4" />
                <h3 className="text-lg font-bold text-gray-900">报备提交成功</h3>
                <p className="text-sm text-gray-500">正在进行查重审核，结果将发送至您的邮箱。</p>
            </div>
        );
    }

    return (
      <form className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">客户名称</label>
          <input value={company} onChange={e=>setCompany(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red focus:ring-0 outline-none transition-colors" placeholder="输入公司全称" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">预计项目金额 (RMB)</label>
          <input value={amount} onChange={e=>setAmount(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red focus:ring-0 outline-none transition-colors" placeholder="¥ 0.00" />
        </div>
        <button type="button" onClick={submit} className="w-full bg-ricoh-red text-white py-3 rounded font-bold hover:bg-red-700 transition-colors uppercase tracking-wide text-sm">提交报备申请</button>
      </form>
    );
  };

  const RecruitmentForm: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);
    if (submitted) return (
        <div className="flex flex-col items-center justify-center py-6 text-center animate-fade-in bg-green-50 rounded-lg">
            <CheckCircle size={32} className="text-green-500 mb-2" />
            <p className="text-sm font-bold text-green-800">申请已提交</p>
            <p className="text-xs text-green-600">渠道经理将在3个工作日内联系您。</p>
        </div>
    );
    return (
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">申请公司</label>
            <input className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none" placeholder="公司全称" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">联系人</label>
                <input className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none" placeholder="姓名" required />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">电话</label>
                <input className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none" placeholder="手机号" required />
            </div>
        </div>
        <button type="submit" className="w-full bg-ricoh-dark text-white py-2 rounded font-bold text-sm hover:bg-gray-800 transition-colors">提交合作伙伴申请</button>
      </form>
    );
  };

  const EventMaterialForm: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);
    if (submitted)
      return (
        <div className="flex flex-col items-center justify-center py-6 text-center animate-fade-in bg-blue-50 rounded-lg">
          <Package size={32} className="text-blue-500 mb-2" />
          <p className="text-sm font-bold text-blue-800">物料申请已受理</p>
          <p className="text-xs text-blue-600">单号: MT-20241208-01</p>
        </div>
      );
    return (
      <form
        className="space-y-4"
        onSubmit={(e) => {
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
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">经销商 LOGO 物料</label>
          <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none">
            <option>门店海报 + 易拉宝（自动合成经销商 LOGO）</option>
            <option>线上活动 KV Banner（含经销商 LOGO）</option>
            <option>社交媒体配图模板（可替换门店信息）</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">所需线下物料</label>
          <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none">
            <option>产品宣传折页 (100份)</option>
            <option>易拉宝展架 (2个)</option>
            <option>理光定制小礼品 (50份)</option>
            <option>现场演示样机 (需审批)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">活动说明（选填）</label>
          <textarea
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded text-sm focus:border-ricoh-red outline-none"
            rows={3}
            placeholder="简要描述活动主题、地点及目标客户，便于市场团队审批。"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-ricoh-red text-white py-2 rounded font-bold text-sm hover:bg-red-700 transition-colors"
        >
          申请活动支持
        </button>
      </form>
    );
  };

  return (
    <div className="space-y-10 animate-fade-in pb-10">
        {/* Partner Header - Corporate Style */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-10 md:p-12 rounded-lg shadow-sm relative overflow-hidden">
            <div className="relative z-10 max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                    <span className="h-px w-8 bg-ricoh-red"></span>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-300">Partner Zone</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4 font-sans">经销商/合作伙伴专区</h1>
                <p className="text-gray-400 text-lg mb-8 max-w-xl">理光授权经销商专属工具与资源中心。共创价值，共享成功。</p>
                
                <div className="flex flex-wrap gap-6">
                    <div className="bg-white/10 p-4 rounded min-w-[140px] border-l-2 border-ricoh-red backdrop-blur-sm">
                        <div className="text-2xl font-bold">金牌代理</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">当前级别</div>
                    </div>
                     <div className="bg-white/10 p-4 rounded min-w-[140px] border-l-2 border-gray-500 backdrop-blur-sm">
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">活跃商机</div>
                    </div>
                </div>
            </div>
            
            {/* Abstract Background Element */}
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
                <Award size={300} />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* F-PT-01: Opportunity Registration */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-4">
                    <div className="bg-ricoh-red/10 p-3 rounded-full text-ricoh-red">
                        <Briefcase size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">商机报备</h2>
                        <p className="text-xs text-gray-500">录入新项目以申请价格保护</p>
                    </div>
                </div>
                <OpportunityForm />
            </div>

            {/* F-PT-02: Bidding Tools */}
             <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 flex flex-col">
                <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-4">
                    <div className="bg-gray-100 p-3 rounded-full text-gray-700">
                        <FileCheck size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">竞标工具箱</h2>
                        <p className="text-xs text-gray-500">官方授权文件与模板下载</p>
                    </div>
                </div>
                
                <div className="space-y-4 flex-1">
                     {[
                         {name: '理光 IM 系列规格书 (2024)', size: '2.4 MB', type: 'PDF'},
                         {name: 'ISO 14001 环境管理体系证书', size: '1.1 MB', type: 'IMG'},
                         {name: '政府采购投标模板 v3', size: '5.6 MB', type: 'DOC'},
                     ].map((file, i) => (
                         <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer group transition-all">
                             <div className="flex items-center gap-4">
                                <div className="text-gray-400 group-hover:text-ricoh-red transition-colors"><FileText size={20}/></div>
                                <div>
                                    <div className="text-sm font-bold text-gray-800">{file.name}</div>
                                    <div className="text-[10px] text-gray-400 mt-1">{file.type} • {file.size}</div>
                                </div>
                             </div>
                             <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 group-hover:bg-ricoh-red group-hover:text-white transition-all">
                                 <Download size={14} />
                             </div>
                         </div>
                     ))}
                </div>
                <button className="w-full mt-8 flex items-center justify-center gap-2 border border-gray-300 text-gray-600 py-3 rounded font-bold text-sm hover:border-gray-400 hover:text-gray-900 transition-colors uppercase">
                    查看所有资源 <ChevronRight size={14}/>
                </button>
            </div>

            {/* F-PT-03: Dealer Academy */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-4">
                    <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">学院</h2>
                        <p className="text-xs text-gray-500">在线培训课程与认证考试</p>
                    </div>
                </div>
                <div className="space-y-4">
                    {[
                        { title: '理光 A3 复合机销售技巧进阶', duration: '45 min', progress: 0 },
                        { title: 'Streamline NX 软件部署实战', duration: '120 min', progress: 30 },
                        { title: '2025 渠道政策解读', duration: '20 min', progress: 100 }
                    ].map((course, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
                             <div className="relative w-24 h-16 bg-gray-200 rounded overflow-hidden shrink-0">
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-all">
                                    <PlayCircle size={24} className="text-white opacity-80" />
                                </div>
                             </div>
                             <div className="flex-1">
                                <h4 className="text-sm font-bold text-gray-800 leading-tight mb-1 group-hover:text-ricoh-red transition-colors">{course.title}</h4>
                                <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>{course.duration}</span>
                                    {course.progress === 100 ? (
                                        <span className="text-green-600 font-bold flex items-center gap-1"><CheckCircle size={10} /> 已完成</span>
                                    ) : (
                                        <span>进度: {course.progress}%</span>
                                    )}
                                </div>
                                <div className="w-full bg-gray-100 h-1 mt-2 rounded-full overflow-hidden">
                                    <div className="bg-ricoh-red h-full" style={{width: `${course.progress}%`}}></div>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
                 <button className="w-full mt-6 text-center text-sm font-bold text-ricoh-red hover:text-red-700 transition-colors">
                    进入学习中心 &rarr;
                 </button>
            </div>

            {/* F-PT-04 & F-PT-05: Recruitment & O2O */}
            <div className="space-y-8">
                {/* Recruitment */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-purple-50 p-3 rounded-full text-purple-600">
                            <Users size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">经销商招募</h2>
                            <p className="text-xs text-gray-500">提交合作伙伴申请</p>
                        </div>
                    </div>
                    <RecruitmentForm />
                </div>

                {/* Event Materials */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-orange-50 p-3 rounded-full text-orange-600">
                            <Package size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">O2O 活动支持</h2>
                            <p className="text-xs text-gray-500">申请市场活动物料</p>
                        </div>
                    </div>
                    <EventMaterialForm />
                </div>
            </div>
        </div>
    </div>
  );
};

export default Partner;
