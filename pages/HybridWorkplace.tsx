import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const HybridWorkplace: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-12 space-y-10">
      <section className="space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">混合式办公空间</h1>
        <div className="relative w-full rounded-2xl overflow-hidden bg-gray-200">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
            alt="混合式办公空间"
            className="w-full h-56 md:h-72 lg:h-80 object-cover"
          />
          <div className="absolute inset-y-0 left-0 w-full md:w-1/2 flex items-center">
            <div className="bg-black/55 md:bg-black/65 text-white px-6 md:px-10 py-6 md:py-10 space-y-4 max-w-md">
              <div className="inline-flex items-center gap-2 text-sm font-bold">
                <span className="w-2.5 h-6 bg-red-600 rounded-sm" />
                <span>混合式办公空间</span>
              </div>
              <p className="text-sm md:text-base text-gray-100 leading-relaxed">
                我们的混合式办公空间方案帮助您管理并升级办公环境，让员工体验灵活多样的办公与沟通方式。
              </p>
              <button
                onClick={() => navigate('/contact/product')}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-sm font-bold"
              >
                联系我们获取售前咨询
              </button>
            </div>
          </div>
        </div>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed max-w-4xl">
          混合工作模式本质上就是新增的数字空间，以支持办公室和远程工作的员工及全新工作方式。我们认为，工作内容比工作地点重要。
          我们设计、调整并推出数字工作间，让您的团队身处何地都能有效协作及善用时间。
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 text-center">
          混合式办公空间与协同应用场景
        </h2>
        <div className="w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=1600&auto=format&fit=crop"
            alt="混合式办公空间协同应用场景示意"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="bg-gray-50 rounded-2xl px-6 md:px-10 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-2">静音舱</h3>
            <p className="text-sm text-gray-600 flex-1">
              理光静音舱采用模块化设计，为开放式办公环境提供安静专注空间，支持保密通话与线上会议。
            </p>
            <button className="mt-4 text-sm font-bold text-red-600 hover:text-red-700">
              了解更多
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-2">办公空间管理服务</h3>
            <p className="text-sm text-gray-600 flex-1">
              通过物联网与数据分析，帮助您规划与优化办公空间使用，提高会议室与工位利用率。
            </p>
            <button className="mt-4 text-sm font-bold text-red-600 hover:text-red-700">
              了解更多
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-2">智能设备及托管服务</h3>
            <p className="text-sm text-gray-600 flex-1">
              融合打印、多功能一体机、会议系统与感知设备，以托管服务方式提供持续运营支持。
            </p>
            <button className="mt-4 text-sm font-bold text-red-600 hover:text-red-700">
              了解更多
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">连接与协作</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            我们提供最好的协作科技，以随时随地在任何平台上提供出色的用户体验和安全协作。理光会议解决方案可让您在任何地方进行联机与协作，从而保持员工的参与度。
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 text-red-600" size={16} />
              <span>统一通信</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 text-red-600" size={16} />
              <span>会议室解决方案</span>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden bg-gray-100">
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop"
            alt="连接与协作"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        <div className="rounded-2xl overflow-hidden bg-gray-100 order-2 md:order-1">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
            alt="办公空间管理"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-4 order-1 md:order-2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">办公空间管理</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            我们看到许多企业的工作间希望充分发挥工作的巨大潜力。我们的办公空间管理方案旨在优化您的工作空间。
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            {[
              '办公空间咨询',
              '空间管理',
              '预约办公桌',
              '预约会议室',
              '访客管理',
              '电子看板',
              '智能设施管理'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 text-red-600" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">智能设备</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            我们不同的智能设备可让您弥合物理与数字之间的鸿沟，维持安全可靠的环境，并提升流程和能源效率。从平板电脑到视频会议，从智能打印机到物联网，我们让您更智能地工作。
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            {[
              '信息技术及周边设备',
              '视频及周边设备',
              '设备一站式托管服务',
              '可视化设备及方案'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 text-red-600" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden bg-gray-100">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop"
            alt="智能设备"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
};

export default HybridWorkplace;
