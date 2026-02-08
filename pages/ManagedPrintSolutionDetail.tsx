import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MANAGED_PRINT_SOLUTIONS, IMG_FALLBACK } from '../constants';
import { ArrowLeft, Tag, ChevronRight } from 'lucide-react';

const ManagedPrintSolutionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const solution = MANAGED_PRINT_SOLUTIONS.find(
    (s) => s.id.toLowerCase() === String(id || '').toLowerCase()
  );

  if (!solution) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 mb-6"
        >
          <ArrowLeft size={16} />
          返回上一页
        </button>
        <h1 className="text-2xl font-black text-gray-900 mb-4">解决方案不存在或已下线</h1>
        <p className="text-sm text-gray-500 mb-8">
          您访问的企业打印管理解决方案不存在或链接有误。可以返回行业解决方案页面重新选择。
        </p>
        <Link
          to="/solutions/industry#managed-print-solutions"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
        >
          返回企业打印管理解决方案
        </Link>
      </div>
    );
  }

  const detailContent: Record<
    string,
    {
      intro: string;
      bullets: string[];
    }
  > = {
    'streamline-nx-security': {
      intro:
        '文件处理过程可能导致信息遗失及泄露。通过为 RICOH Streamline NX V3 添加安全打印选项，可在整个处理链路中加密与管控打印任务，仅授权用户可以释放输出，从而减少无人认领作业并降低纸张成本。',
      bullets: [
        '刷卡或账号身份验证后方可释放打印作业',
        '打印任务保留在服务器队列中，可按策略自动删除',
        '支持从移动设备安全提交与释放打印任务',
        '传输与存储全程加密，提升数据安全性',
        '通过安全打印规则减少敏感文件误打与遗留'
      ]
    },
    'streamline-nx-device': {
      intro:
        '过去您需要整合多种软件来管理打印设备。借助 RICOH Streamline NX V3，可从统一平台远程监控企业内所有设备，执行配置、升级与读数采集，并生成丰富报表以优化资产与成本管理。',
      bullets: [
        '集中查看设备状态与耗材余量，减少停机时间',
        '远程执行配置下发与固件升级',
        '支持用户身份验证与输出审计，提升合规性',
        '提供多种仪表板与报表，帮助分析用量与成本',
        '支持移动端访问，随时掌握设备运行情况'
      ]
    },
    'kofax-equitrac': {
      intro:
        'Kofax Equitrac 通过精细化的计费与规则控制，帮助企业追踪打印成本并引导输出至更合适的设备。用户可以在网络中任意授权设备安全释放打印作业，提升灵活性的同时兼顾成本管控。',
      bullets: [
        '按部门、项目或用户级别精确追踪打印成本',
        '通过打印规则引导作业到最具成本效益的设备',
        '支持 Secure Document Release，保护机密文件',
        '集中监控打印队列状态并生成分析报告',
        '支持多站点与分布式部署，提升可靠性'
      ]
    },
    'doctraker-is-v3': {
      intro:
        'DocTraker IS V3 针对基于理光 MFP 的文档安全管理场景，提供全操作影像留底、敏感词识别与追溯等能力，帮助高合规要求行业在输出环节建立可审计的安全防线。',
      bullets: [
        '对打印、复印、扫描、传真作业进行全程影像留底',
        '支持敏感字侦测与实时预警，降低泄密风险',
        '提供影像备存、敏感字统计等多种安全报表',
        '支持全文检索，快速追溯潜在泄密源',
        '双密与水印机制满足更高等级文档安全要求'
      ]
    },
    'local-secure-print': {
      intro:
        '本地安全打印解决方案结合中国客户的本地化需求，提供认证打印、漫游输出、计费配额与内容留底等能力，并支持国产化软硬件环境，为大规模分布式部署场景提供可靠支持。',
      bullets: [
        '设备状态与耗材余量的实时监控与告警',
        '刷卡、人脸或 App 认证后在任意授权设备输出作业',
        '按部门/个人/项目统计费用并设置配额',
        '对打印/复印/扫描任务内容留底并支持全文检索',
        '支持多服务器分布式部署与国产化软硬件环境'
      ]
    },
    'ez-charger-suite': {
      intro:
        'RICOH EZ Charger Suite 为中小企业提供轻量级、无服务器的打印管理与成本核算能力，支持监控打印、复印、扫描与传真等操作，并通过配额与计费规则帮助降低总体输出成本。',
      bullets: [
        '无需额外服务器即可监控多种输出功能',
        '为用户设置配额并支持自动账户余额充值',
        '支持移动端提交打印作业，提升便利性',
        '用户可在网络内任意支持设备释放打印队列',
        '支持多种身份验证方式并可自定义登录界面'
      ]
    }
  };

  const content = detailContent[solution.id] || {
    intro: solution.description,
    bullets: []
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-red-600"
      >
        <ArrowLeft size={14} />
        返回
      </button>

      <div className="rounded-3xl border border-gray-100 bg-white overflow-hidden shadow-sm">
        <div className="relative bg-gray-50">
          <img
            src={solution.image || IMG_FALLBACK}
            alt={solution.name}
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="px-6 md:px-8 py-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black">
                <Tag size={12} />
                企业打印管理解决方案
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-[11px] text-gray-700 font-semibold">
                {solution.type}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900">
              {solution.name}
            </h1>
            <p className="text-sm text-gray-600">{solution.description}</p>
          </div>

          <p className="text-sm leading-relaxed text-gray-700">{content.intro}</p>

          {content.bullets.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm font-semibold text-gray-900">主要功能与优势</div>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {content.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              onClick={() => navigate('/contact/product')}
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              联系我们获取售前咨询
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagedPrintSolutionDetail;
