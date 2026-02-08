import React from 'react';
import { useParams } from 'react-router-dom';
import { BW_MFP_PRODUCTS } from '../constants';

const CustomerWikiProductDetail: React.FC = () => {
  const params = useParams();
  const id = params.id || '';
  const product = BW_MFP_PRODUCTS.find((p) => p.id === id) || BW_MFP_PRODUCTS[0];

  if (!product) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl">
              <div className="aspect-[4/3] rounded-3xl bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-100">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain" />
                ) : (
                  <span className="text-[11px] text-gray-400 font-semibold">
                    打印机产品图片占位（示意）
                  </span>
                )}
              </div>
              <p className="mt-2 text-[10px] text-gray-400 text-center">
                * 图片中的配置仅用于产品示意
              </p>
            </div>
          </div>
          <div className="space-y-3 md:space-y-4">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-gray-900">{product.name}</div>
              <div className="mt-1 text-sm md:text-base text-gray-600">{product.subtitle}</div>
            </div>
            <ul className="text-sm md:text-base text-gray-800 space-y-1.5 leading-relaxed">
              {product.bullets.map((line) => (
                <li key={line} className="list-disc list-inside">
                  {line}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <button className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-900 text-white text-xs md:text-sm font-semibold hover:bg-ricoh-red transition-colors">
                彩页下载
              </button>
              <button className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 text-gray-800 text-xs md:text-sm font-semibold hover:bg-gray-200 transition-colors">
                驱动下载
              </button>
              <button className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 text-gray-800 text-xs md:text-sm font-semibold hover:bg-gray-200 transition-colors">
                手册下载
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerWikiProductDetail;
