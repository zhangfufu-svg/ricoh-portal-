import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ShowroomBooking from '../components/ShowroomBooking';
import RepairBooking from '../src/components/RepairBooking';
import { User } from '../types';

interface BookingProps {
  currentUser: User;
}

const Booking: React.FC<BookingProps> = ({ currentUser }) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'showroom' | 'repair'>('showroom');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'repair' || tab === 'showroom') {
      setActiveTab(tab);
    }
  }, [location.search]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">统一预约中心</h1>
      <p className="text-gray-600 mt-2">在这里，您可以选择并完成所有类型的服务预约。</p>

      <div className="mt-8 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('showroom')}
            className={`${
              activeTab === 'showroom'
                ? 'border-ricoh-red text-ricoh-red'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            展厅预约
          </button>
          <button
            onClick={() => setActiveTab('repair')}
            className={`${
              activeTab === 'repair'
                ? 'border-ricoh-red text-ricoh-red'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            维修服务
          </button>
        </nav>
      </div>

      <div className="mt-8">
        {activeTab === 'showroom' && (
          <ShowroomBooking currentUser={currentUser} isOpen={true} onClose={() => {}} />
        )}
        {activeTab === 'repair' && (
          <RepairBooking currentUser={currentUser} />
        )}
      </div>
    </div>
  );
};

export default Booking;
