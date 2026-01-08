import React, { useState } from 'react';
import { X, ArrowRightLeft, Check, Minus } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface ProductComparatorProps {
  onClose: () => void;
}

const ProductComparator: React.FC<ProductComparatorProps> = ({ onClose }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleProduct = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedProducts = PRODUCTS.filter(p => selectedIds.includes(p.id));

  const specs = [
    { label: '打印速度', key: 'speed' },
    { label: '最高分辨率', key: 'resolution' },
    { label: '纸张容量', key: 'capacity' },
    { label: '双面打印', key: 'duplex' },
    { label: '智能操作面板', key: 'panel' },
  ];

  // Mock specs for demonstration based on product types
  const getSpecValue = (product: any, specKey: string) => {
    if (product.category === 'PRINTER') {
      switch(specKey) {
        case 'speed': return '20 - 60 ppm';
        case 'resolution': return '1200 x 1200 dpi';
        case 'capacity': return '1,200 - 4,700 sheets';
        case 'duplex': return true;
        case 'panel': return '10.1" Smart Panel';
        default: return '-';
      }
    }
    return '行业领先方案';
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-10 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-6xl h-full max-h-[90vh] rounded-[40px] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
              <ArrowRightLeft className="text-red-600" /> 产品对比 (SL04)
            </h2>
            <p className="text-gray-500 mt-1">最多选择 3 款理光产品进行详细参数对比</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Selection Column */}
            <div className="space-y-4">
              <h3 className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">待对比产品</h3>
              <div className="space-y-2">
                {PRODUCTS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => toggleProduct(p.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-3 text-left ${
                      selectedIds.includes(p.id) 
                        ? 'border-red-600 bg-red-50 shadow-sm' 
                        : 'border-gray-50 hover:border-gray-200 bg-gray-50'
                    }`}
                  >
                    <img src={p.image} className="w-10 h-10 object-contain" alt={p.name} />
                    <div>
                      <div className="text-xs font-bold text-gray-900 line-clamp-1">{p.name}</div>
                      <div className="text-[10px] text-gray-400">{p.category}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Comparison Table */}
            <div className="md:col-span-3">
              {selectedIds.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 border-2 border-dashed border-gray-100 rounded-[32px]">
                  <ArrowRightLeft size={48} className="opacity-20" />
                  <p className="font-medium">从左侧列表选择产品开始对比</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="p-4 text-left border-b border-gray-100 bg-gray-50/50 rounded-tl-2xl">参数项</th>
                        {selectedProducts.map(p => (
                          <th key={p.id} className="p-4 border-b border-gray-100 bg-gray-50/50 min-w-[200px]">
                            <div className="flex flex-col items-center gap-2">
                              <img src={p.image} className="h-20 object-contain" alt={p.name} />
                              <span className="text-sm font-black text-gray-900">{p.name}</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {specs.map((spec, idx) => (
                        <tr key={spec.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}>
                          <td className="p-6 text-sm font-bold text-gray-500 border-b border-gray-100">{spec.label}</td>
                          {selectedProducts.map(p => {
                            const val = getSpecValue(p, spec.key);
                            return (
                              <td key={p.id} className="p-6 text-center border-b border-gray-100">
                                {typeof val === 'boolean' ? (
                                  val ? <Check className="mx-auto text-green-500" size={20} /> : <Minus className="mx-auto text-gray-200" size={20} />
                                ) : (
                                  <span className="text-sm text-gray-700 font-medium">{val}</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-8 border-t border-gray-100 flex justify-end">
          <button 
            disabled={selectedIds.length < 2}
            className="px-10 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-gray-900 transition-all flex items-center gap-2 shadow-xl"
          >
            下载详细参数对比表 <X size={18} className="rotate-45" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductComparator;