import React, { useState } from 'react';
import { MapPin, Phone, Star, Search } from 'lucide-react';

// Mock Dealer Data
const DEALERS = [
  { id: 1, name: '上海理光核心代理商 (徐汇店)', address: '上海市徐汇区虹桥路1号', type: 'Gold', phone: '021-12345678', lat: 31.19, lng: 121.43 },
  { id: 2, name: '北京理光授权服务中心', address: '北京市朝阳区建国路88号', type: 'Silver', phone: '010-87654321', lat: 39.90, lng: 116.40 },
  { id: 3, name: '广州理光金牌经销', address: '广州市天河区天河路200号', type: 'Gold', phone: '020-11223344', lat: 23.12, lng: 113.26 },
  { id: 4, name: '深圳理光方案体验店', address: '深圳市福田区深南大道100号', type: 'Core', phone: '0755-22334455', lat: 22.54, lng: 114.05 },
];

const DealerLocator: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedDealer, setSelectedDealer] = useState<number | null>(null);

  const filteredDealers = DEALERS.filter(d => 
    d.name.includes(query) || d.address.includes(query)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">查找经销商</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="输入城市或经销商名称..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-ricoh-red"
          />
        </div>
      </div>
      
      <div className="p-4 bg-gray-50">
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredDealers.map(dealer => (
            <div 
              key={dealer.id} 
              onClick={() => setSelectedDealer(dealer.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedDealer === dealer.id 
                  ? 'bg-white border-ricoh-red shadow-md' 
                  : 'bg-white border-gray-200 hover:border-ricoh-red'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900 text-sm md:text-base">{dealer.name}</h3>
                {dealer.type === 'Gold' && (
                  <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <Star size={10} fill="currentColor" /> 金牌
                  </span>
                )}
                {dealer.type === 'Core' && (
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">核心</span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 mb-1">
                <MapPin size={14} /> {dealer.address}
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                <Phone size={14} /> {dealer.phone}
              </div>
            </div>
          ))}
          {filteredDealers.length === 0 && (
            <div className="text-center text-gray-400 py-10">未找到相关经销商</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DealerLocator;
