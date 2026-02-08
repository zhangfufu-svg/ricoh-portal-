import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MARKETING_CAMPAIGNS, IMG_FALLBACK } from '../constants';
import { ArrowLeft, Tag } from 'lucide-react';

const EshopMarketingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const campaign = MARKETING_CAMPAIGNS.find(
    (c) => c.id.toLowerCase() === String(id || '').toLowerCase()
  );

  if (!campaign) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 mb-6"
        >
          <ArrowLeft size={16} />
          返回上一页
        </button>
        <h1 className="text-2xl font-black text-gray-900 mb-4">活动不存在或已下线</h1>
        <p className="text-sm text-gray-500 mb-8">
          您访问的营销活动已下线或链接有误。可以前往在线商城查看当前正在进行的促销活动。
        </p>
        <Link
          to="/eshop#member-packages"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
        >
          前往在线商城促销活动
        </Link>
      </div>
    );
  }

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
        <div className="relative bg-gray-100">
          <img
            src={campaign.image || IMG_FALLBACK}
            alt={campaign.title}
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="px-6 md:px-8 py-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black">
                <Tag size={12} />
                营销活动
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-[11px] text-gray-700 font-semibold">
                {campaign.tag}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900">
              {campaign.title}
            </h1>
            <p className="text-sm text-gray-600">{campaign.subtitle}</p>
          </div>

          {campaign.period || campaign.audience || campaign.channel ? (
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
              {campaign.channel && (
                <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-100">
                  参与方式：{campaign.channel}
                </span>
              )}
            </div>
          ) : null}

          <p className="text-sm leading-relaxed text-gray-700">{campaign.description}</p>

          <div className="border-t border-gray-100 pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {campaign.relatedProductsLink && (
                <Link
                  to={campaign.relatedProductsLink.href}
                  className="flex-1 text-center px-4 py-3 rounded-full bg-orange-50 text-xs font-semibold text-gray-800 hover:bg-orange-100"
                >
                  {campaign.relatedProductsLink.label}
                </Link>
              )}
              <Link
                to={campaign.relatedArticlesLink?.href || '/home/news#market-activities'}
                className="flex-1 text-center px-4 py-3 rounded-full bg-orange-50 text-xs font-semibold text-gray-800 hover:bg-orange-100"
              >
                {campaign.relatedArticlesLink?.label || '查看其他市场活动'}
              </Link>
            </div>

            <Link
              to={campaign.cta.href}
              className="block w-full text-center px-6 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
            >
              {campaign.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EshopMarketingDetail;
