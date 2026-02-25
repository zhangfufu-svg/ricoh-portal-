import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { PRODUCTS, SOLUTIONS_DATA } from '../constants';

const useQuery = () => new URLSearchParams(useLocation().search);

const Search: React.FC = () => {
  const query = useQuery();
  const q = query.get('q')?.trim().toLowerCase() || '';
  const type = (query.get('type') || 'NAV').toUpperCase();
  const IMG_FALLBACK = 'data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f3f4f6%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22system-ui,sans-serif%22 font-weight=%22bold%22 font-size=%2224%22 fill=%22%239ca3af%22%3ERICOH%3C/text%3E%3C/svg%3E';

  const productMatches = PRODUCTS.filter(p =>
    [p.name, p.description, ...p.tags].some(t => t.toLowerCase().includes(q))
  );
  const solutionMatches = SOLUTIONS_DATA.filter(s =>
    [s.title, s.category].some(t => t.toLowerCase().includes(q))
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-end justify-between mb-2 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">搜索结果</h1>
        <div className="text-sm text-gray-500">关键词：<span className="font-semibold">{q || '（未输入）'}</span></div>
      </div>

      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">产品</h2>
        {productMatches.length === 0 ? (
          <div className="text-sm text-gray-500">无匹配产品</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productMatches.map(p => (
              <div key={p.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="h-40 w-full object-cover" 
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                  }}
                />
                <div className="p-4">
                  <div className="text-[10px] text-gray-500 mb-1">{p.category === 'PRINTER' ? '数码复合机' : p.category === 'SOFTWARE' ? '软件' : '耗材'}</div>
                  <div className="font-bold text-gray-900">{p.name}</div>
                  <div className="text-xs text-gray-600 mt-1 line-clamp-2">{p.description}</div>
                  <div className="mt-3 flex gap-3">
                    <Link to="/eshop#products-grid" className="text-ricoh-red text-xs font-semibold">在商城查看</Link>
                    <button className="text-xs px-2 py-1 bg-gray-900 text-white rounded hover:bg-ricoh-red" onClick={() => { (window as any).__addToCart?.(p); }}>加入购物车</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-4">解决方案</h2>
        {solutionMatches.length === 0 ? (
          <div className="text-sm text-gray-500">无匹配解决方案</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {solutionMatches.map((s, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="h-40 w-full object-cover" 
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                  }}
                />
                <div className="p-4">
                  <div className="text-[10px] text-gray-500 mb-1">{s.category}</div>
                  <div className="font-bold text-gray-900">{s.title}</div>
                  <Link to="/solutions#industry-solutions" className="text-ricoh-red text-xs font-semibold mt-3 inline-block">在解决方案查看</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Search;
