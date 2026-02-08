import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { KEY_PRODUCT_PROMOS, IMG_FALLBACK } from '../constants';
import { ArrowLeft, Tag } from 'lucide-react';

const EshopProductPromoDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const promo = KEY_PRODUCT_PROMOS.find(
    (p) => p.id.toLowerCase() === String(id || '').toLowerCase()
  );

  if (!promo) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 mb-6"
        >
          <ArrowLeft size={16} />
          返回上一页
        </button>
        <h1 className="text-2xl font-black text-gray-900 mb-4">产品促销不存在或已下线</h1>
        <p className="text-sm text-gray-500 mb-8">
          您访问的重点产品促销已下线或链接有误。可以前往在线商城查看当前在售的重点产品。
        </p>
        <Link
          to="/eshop#products-grid"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
        >
          前往在线商城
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
        <div className="relative bg-gray-50">
          <img
            src={promo.image || IMG_FALLBACK}
            alt={promo.title}
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="px-6 md:px-8 py-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-black">
                <Tag size={12} />
                重点产品促销
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-[11px] text-gray-700 font-semibold">
                {promo.tag}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900">
              {promo.title}
            </h1>
            <p className="text-sm text-gray-600">{promo.subtitle}</p>
          </div>

          <p className="text-sm leading-relaxed text-gray-700">{promo.description}</p>

          <div className="border-t border-gray-100 pt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {promo.relatedProductsLink && (
                <Link
                  to={promo.relatedProductsLink.href}
                  className="text-center px-4 py-3 rounded-full bg-orange-50 text-xs font-semibold text-gray-800 hover:bg-orange-100"
                >
                  {promo.relatedProductsLink.label}
                </Link>
              )}
              {promo.relatedArticlesLink && (
                <Link
                  to={promo.relatedArticlesLink.href}
                  className="text-center px-4 py-3 rounded-full bg-orange-50 text-xs font-semibold text-gray-800 hover:bg-orange-100"
                >
                  {promo.relatedArticlesLink.label}
                </Link>
              )}
              {promo.relatedResourcesLink && (
                <Link
                  to={promo.relatedResourcesLink.href}
                  className="text-center px-4 py-3 rounded-full bg-orange-50 text-xs font-semibold text-gray-800 hover:bg-orange-100"
                >
                  {promo.relatedResourcesLink.label}
                </Link>
              )}
            </div>

            <div className="pt-3">
              <Link
                to={promo.cta.href}
                className="block w-full text-center px-6 py-3 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
              >
                {promo.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EshopProductPromoDetail;

