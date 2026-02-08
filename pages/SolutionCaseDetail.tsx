import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Briefcase } from 'lucide-react';

interface SolutionCaseDetailConfig {
  id: string;
  title: string;
  industry: string;
  date: string;
  heroImage: string;
  intro: string;
  sections: {
    title: string;
    description: string;
    bullets: string[];
    image: string;
    imageFirst?: boolean;
  }[];
}

const CASE_DETAILS: SolutionCaseDetailConfig[] = [
  {
    id: 'CASE_MFG_01',
    title: '华东制造集团智慧工厂文印集中管控',
    industry: '制造业',
    date: '2025-12-18',
    heroImage:
      'https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1600&auto=format&fit=crop',
    intro:
      '某华东制造集团在多个工厂部署了大量 MFP 设备，但文印使用分散，成本不可视、报表下发依赖人工，且缺乏统一的安全策略。通过引入理光企业打印管理解决方案，实现了工厂间文印集中管控与生产报表自动分发。',
    sections: [
      {
        title: '内容及业务流程',
        description:
          '围绕生产报表、质检记录和工艺文件等关键文档，构建数字化工作流，确保现场操作人员和管理者可以在正确的时间获取到正确版本的文档。',
        bullets: ['智能模板打印生产报表', '质检记录自动归档', '关键工艺文件版本管控', '移动端查看生产日报'],
        image:
          'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
        imageFirst: true
      },
      {
        title: '办公空间管理',
        description:
          '在工厂办公区域统一规划打印点与设备布局，结合身份认证与配额管控，降低非必要输出，同时改善员工使用体验。',
        bullets: ['统一规划车间与办公区输出点', '刷卡认证与打印配额管理', '部门级别成本分摊报表', '设备状态与耗材余量可视化'],
        image:
          'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'CASE_FIN_01',
    title: '大型银行合规影像归档与电子凭证中心',
    industry: '金融业',
    date: '2025-11-02',
    heroImage:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1600&auto=format&fit=crop',
    intro:
      '某大型银行希望在全国网点统一管理开户资料、合同及凭证影像，以满足监管合规要求并提升柜面与后台处理效率。通过部署集中影像平台与安全打印方案，实现了从采集、审核到长期归档的一体化流程。',
    sections: [
      {
        title: '内容及业务流程',
        description:
          '围绕账户开户、授信审批等关键业务节点，对影像采集、质检、流转及归档进行统一编排与监控。',
        bullets: ['网点一线影像统一采集', '集中质检与缺页补扫', '电子凭证与核心系统对接', '长期归档与合规保留策略'],
        image:
          'https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1600&auto=format&fit=crop',
        imageFirst: true
      },
      {
        title: '办公空间管理',
        description:
          '对总行与运营中心的打印与影像设备进行统一管理，减少低效、多余的输出，并通过审计提高安全性。',
        bullets: ['柜面与后台输出策略统一', '敏感资料输出留痕与追溯', '针对合规审计的报表与导出', '减少手工归档与调阅时间'],
        image:
          'https://images.unsplash.com/photo-1523287562758-66c7fc58967a?q=80&w=1600&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'CASE_EDU_01',
    title: '华南高校自助云打印与考试资料管控',
    industry: '教育行业',
    date: '2025-09-10',
    heroImage:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop',
    intro:
      '某高校希望为学生提供自助云打印服务，同时保障考试资料与教务文件在输出环节的安全可控。通过云打印平台与考试专用输出流程，实现了便捷自助服务与敏感资料加密输出。',
    sections: [
      {
        title: '内容及业务流程',
        description:
          '为日常学习资料、自助打印与考试资料建立差异化流程，既保证便利性，又兼顾安全性。',
        bullets: ['学生自助云打印与线上支付', '考试资料加密队列与身份授权', '教务部门集中配置打印策略', '打印行为日志与异常监控'],
        image:
          'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1600&auto=format&fit=crop',
        imageFirst: true
      },
      {
        title: '校园空间管理',
        description:
          '按照宿舍、教学楼与图书馆等区域的不同需求配置终端，提升设备利用率并缓解高峰时段排队。',
        bullets: ['多区域自助终端布局优化', '高峰期队列与用量统计', '设备与耗材告警通知', '适配校园卡与统一认证平台'],
        image:
          'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1600&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'CASE_GENERAL_01',
    title: '专业服务机构混合办公打印与合同流转优化',
    industry: '通用行业',
    date: '2025-07-28',
    heroImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
    intro:
      '一家全国多分支的专业服务机构在合同评审、签署与归档环节存在大量纸质往返与等待时间。通过引入混合办公与数字化文档流程，显著缩短了合同周转周期并提升了远程协同效率。',
    sections: [
      {
        title: '内容及业务流程',
        description:
          '围绕合同从起草、评审到签署与归档的全生命周期，构建线上线下一体化的文档流转方案。',
        bullets: ['合同模板与版本管理', '线上会签与审批流程', '电子签名与纸质备份结合', '合同归档与快速检索'],
        image:
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
        imageFirst: true
      },
      {
        title: '混合式办公空间',
        description:
          '结合会议室、灵活办公位与远程协作工具，让顾问与项目团队能够随时随地访问合同与项目资料。',
        bullets: ['视频会议与统一通信平台', '会议室预订与空间利用率分析', '项目资料统一存储与权限控制', '支持移动端与远程办公场景'],
        image:
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop'
      }
    ]
  }
];

const SolutionCaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const detail = CASE_DETAILS.find(
    (c) => c.id.toLowerCase() === String(id || '').toLowerCase()
  );

  if (!detail) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 mb-6"
        >
          <ArrowLeft size={16} />
          返回上一页
        </button>
        <h1 className="text-2xl font-black text-gray-900 mb-4">案例不存在或已下线</h1>
        <p className="text-sm text-gray-500">
          您访问的成功案例不存在或链接有误。可以返回成功案例库重新选择。
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-red-600"
      >
        <ArrowLeft size={14} />
        返回
      </button>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="relative">
          <img
            src={detail.heroImage}
            alt={detail.title}
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-6 md:px-10 py-6 text-white">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600">
                <Briefcase size={12} />
                {detail.industry}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40">
                <Calendar size={12} />
                {detail.date}
              </span>
            </div>
            <h1 className="mt-3 text-xl md:text-2xl lg:text-3xl font-black">
              {detail.title}
            </h1>
          </div>
        </div>

        <div className="px-6 md:px-10 py-8 space-y-10">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            {detail.intro}
          </p>

          {detail.sections.map((section) => {
            const image = (
              <div className="w-full md:w-1/2">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-64 md:h-72 object-cover rounded-2xl"
                />
              </div>
            );

            const text = (
              <div className="w-full md:w-1/2 space-y-3">
                <h2 className="text-lg md:text-xl font-bold text-gray-900">
                  {section.title}
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {section.description}
                </p>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

            return (
              <div
                key={section.title}
                className="flex flex-col md:flex-row gap-6 md:gap-10 items-stretch"
              >
                {section.imageFirst ? (
                  <>
                    {image}
                    {text}
                  </>
                ) : (
                  <>
                    {text}
                    {image}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SolutionCaseDetail;

