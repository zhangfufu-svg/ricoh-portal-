import React, { useState } from 'react';
import { DEALERS_DATA } from '../constants';
import { MapPin, Phone, Globe, Search, Navigation } from 'lucide-react';

const DealerLocator: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDealers = DEALERS_DATA.filter(dealer => 
    dealer.name.includes(searchTerm) || dealer.address.includes(searchTerm)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">经销商查找</h1>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="输入城市或经销商名称..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
        {/* Dealer List */}
        <div className="lg:col-span-1 overflow-y-auto pr-2 space-y-4">
          {filteredDealers.map(dealer => (
            <div key={dealer.id} className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-red-200 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold px-2 py-1 bg-red-50 text-red-600 rounded">
                  {dealer.level}
                </span>
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <Navigation size={12} /> {dealer.distance}
                </span>
              </div>
              <h3 className="font-bold group-hover:text-red-600 mb-2">{dealer.name}</h3>
              <p className="text-sm text-gray-500 mb-4 flex items-start gap-1">
                <MapPin size={14} className="mt-0.5 shrink-0" /> {dealer.address}
              </p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                  预约咨询
                </button>
                <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:text-red-600 hover:border-red-200">
                  <Phone size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="lg:col-span-2 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
          <div className="p-4 bg-white rounded-full shadow-lg mb-4">
            <MapPin size={48} className="text-red-600" />
          </div>
          <p className="text-lg font-medium">地图服务集成中</p>
          <p className="text-sm italic">模拟显示周边 {filteredDealers.length} 家理光授权服务点</p>
        </div>
      </div>
    </div>
  );
};

export default DealerLocator;
