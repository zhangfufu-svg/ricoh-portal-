import React, { useState } from 'react';
import { ArrowRightLeft, X, Plus, Check, Minus } from 'lucide-react';
import { PRODUCTS, CatalogueProduct, BW_MFP_PRODUCTS } from '../constants';

const ProductComparePage: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);

  // Combine all products for selection
  const allProducts = [...PRODUCTS, ...BW_MFP_PRODUCTS];
  
  // Get selected product objects
  const selectedProducts = selectedIds.map(id => allProducts.find(p => p.id === id)).filter(Boolean) as any[];

  // Determine current category constraint
  const currentCategory = selectedProducts.length > 0 ? selectedProducts[0].category : null;

  // Filter available products based on category constraint
  const availableProducts = allProducts.filter(p => {
    // Exclude already selected
    if (selectedIds.includes(p.id)) return false;
    // If category is set, only allow matching category
    if (currentCategory && p.category !== currentCategory) return false;
    return true;
  });

  const handleAddProduct = (index: number) => {
    setActiveSlotIndex(index);
    setIsSelectorOpen(true);
  };

  const handleSelectProduct = (product: any) => {
    const newSelectedIds = [...selectedIds];
    if (activeSlotIndex !== null) {
      // Insert at specific index if needed, or just append
      // For simplicity, we just append to the list in this implementation
      // and let the UI render them in order
      if (!selectedIds.includes(product.id)) {
        setSelectedIds([...selectedIds, product.id]);
      }
    }
    setIsSelectorOpen(false);
    setActiveSlotIndex(null);
  };

  const handleRemoveProduct = (id: string) => {
    setSelectedIds(selectedIds.filter(pid => pid !== id));
  };

  // Define specs to compare
  const specs = [
    { label: '打印速度', key: 'speed' },
    { label: '最高分辨率', key: 'resolution' },
    { label: '纸张容量', key: 'capacity' },
    { label: '双面打印', key: 'duplex' },
    { label: '智能操作面板', key: 'panel' },
    { label: '功能', key: 'functions' },
  ];

  const getSpecValue = (product: any, specKey: string) => {
    if (product.specs && product.specs[specKey]) return product.specs[specKey];
    
    // Fallback logic for different product structures
    if (specKey === 'functions' && product.functions) {
      return product.functions.join(' / ');
    }
    
    // Mock data if specs are missing (for demo purposes)
    if (product.category === 'PRINTER' || product.category === 'A3_BW_MFP') {
      switch(specKey) {
        case 'speed': return '20 - 60 ppm';
        case 'resolution': return '1200 x 1200 dpi';
        case 'capacity': return '1,200 - 4,700 sheets';
        case 'duplex': return true;
        case 'panel': return '10.1" Smart Panel';
        default: return '-';
      }
    }
    return '-';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black text-gray-900 flex items-center justify-center gap-3">
            <ArrowRightLeft className="text-ricoh-red" /> 产品对比工具
          </h1>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            选择多款理光产品进行详细参数横向对比，助您快速做出采购决策。
            {currentCategory && (
              <span className="block mt-2 text-sm font-bold text-ricoh-red bg-red-50 py-1 px-3 rounded-full inline-block">
                当前对比类别: {currentCategory}
              </span>
            )}
          </p>
        </div>

        {/* Product Selection Slots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[0, 1, 2].map((index) => {
            const product = selectedProducts[index];
            return (
              <div key={index} className="relative group">
                {product ? (
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full flex flex-col items-center text-center transition-all hover:shadow-md">
                    <button 
                      onClick={() => handleRemoveProduct(product.id)}
                      className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-600 transition-colors"
                    >
                      <X size={20} />
                    </button>
                    <div className="w-40 h-40 mb-6 flex items-center justify-center">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{product.subtitle || product.category}</p>
                    <div className="mt-auto pt-4 border-t border-gray-100 w-full">
                      <button className="text-sm font-bold text-ricoh-red hover:underline">
                        查看详情
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleAddProduct(index)}
                    className="w-full h-full min-h-[300px] bg-white rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-4 text-gray-400 hover:border-ricoh-red hover:text-ricoh-red hover:bg-red-50/10 transition-all group"
                  >
                    <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                      <Plus size={32} />
                    </div>
                    <span className="font-bold">添加产品</span>
                    {currentCategory && (
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-500">
                        限 {currentCategory} 类别
                      </span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {selectedProducts.length > 0 && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="p-6 text-left text-sm font-bold text-gray-500 w-1/4">参数项目</th>
                    {selectedProducts.map(p => (
                      <th key={p.id} className="p-6 text-center w-1/4">
                        <span className="text-sm font-bold text-gray-900">{p.name}</span>
                      </th>
                    ))}
                    {/* Fill empty columns */}
                    {[...Array(3 - selectedProducts.length)].map((_, i) => (
                      <th key={i} className="p-6 w-1/4"></th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {specs.map((spec) => (
                    <tr key={spec.key} className="hover:bg-gray-50/30 transition-colors">
                      <td className="p-6 text-sm font-bold text-gray-600">{spec.label}</td>
                      {selectedProducts.map(p => {
                        const val = getSpecValue(p, spec.key);
                        return (
                          <td key={p.id} className="p-6 text-center">
                            {typeof val === 'boolean' ? (
                              val ? <Check className="mx-auto text-green-500" size={20} /> : <Minus className="mx-auto text-gray-300" size={20} />
                            ) : (
                              <span className="text-sm text-gray-700 font-medium">{val}</span>
                            )}
                          </td>
                        );
                      })}
                      {[...Array(3 - selectedProducts.length)].map((_, i) => (
                        <td key={i} className="p-6"></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Selector Modal */}
      {isSelectorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div>
                <h3 className="text-lg font-bold text-gray-900">选择产品</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {currentCategory 
                    ? `只能选择 ${currentCategory} 类别下的产品` 
                    : '选择第一款产品将决定后续对比类别'}
                </p>
              </div>
              <button 
                onClick={() => setIsSelectorOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {availableProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <p>没有符合条件的可选产品</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableProducts.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectProduct(p)}
                      className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-ricoh-red hover:bg-red-50/30 transition-all text-left group"
                    >
                      <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center p-2">
                        <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 group-hover:text-ricoh-red transition-colors line-clamp-1">
                          {p.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{p.category}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductComparePage;
