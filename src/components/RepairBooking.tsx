import React, { useState } from 'react';
import { User } from '../../types';
import { ChevronRight, Clock, MapPin, CheckCircle2, Wrench, HelpCircle, Star, Settings, Phone, FileText } from 'lucide-react';

interface RepairBookingProps {
  currentUser: User;
}

const RepairBooking: React.FC<RepairBookingProps> = ({ currentUser }) => {
  const [repairStep, setRepairStep] = useState(1);
  const registration = (() => {
    try {
      const raw = localStorage.getItem('rc_registration');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })() as null | { contactPhone?: string; address?: string; companyName?: string };

  const [form, setForm] = useState({ 
    issue: '', 
    device: '', 
    contactName: currentUser.name, 
    contactPhone: registration?.contactPhone || '',
    address: registration?.address || currentUser.city,
    preferredTime: ''
  });

  const handleCreateTicket = () => {
    if (!form.issue.trim() || !form.device.trim()) return;
    // Here you would typically send the data to a server
    console.log('Creating ticket:', form);
    setRepairStep(2);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      {repairStep === 1 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">在线报修</h2>
          <p className="text-gray-500 mb-6">请详细描述您遇到的问题，我们的服务团队将尽快与您联系。</p>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-700">问题设备型号</label>
              <input
                type="text"
                value={form.device}
                onChange={(e) => setForm({ ...form, device: e.target.value })}
                className="w-full mt-1 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                placeholder="例如：IM C2000"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">故障描述</label>
              <textarea
                value={form.issue}
                onChange={(e) => setForm({ ...form, issue: e.target.value })}
                className="w-full mt-1 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                rows={4}
                placeholder="请详细描述问题，例如：开机报错 SC542，打印有黑线等"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold text-gray-700">联系人</label>
                <input
                  type="text"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className="w-full mt-1 p-3 bg-gray-100 border border-gray-300 rounded-lg"
                  readOnly
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">联系电话</label>
                <input
                  type="text"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                  className="w-full mt-1 p-3 bg-gray-100 border border-gray-300 rounded-lg"
                  readOnly
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">设备地址</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full mt-1 p-3 bg-gray-100 border border-gray-300 rounded-lg"
                readOnly
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">期望上门时间</label>
              <input
                type="datetime-local"
                value={form.preferredTime}
                onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                className="w-full mt-1 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
              />
            </div>
            <button
              onClick={handleCreateTicket}
              className="w-full bg-ricoh-red text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all"
            >
              提交报修单
            </button>
          </div>
        </div>
      )}
      {repairStep === 2 && (
        <div className="text-center py-12">
          <CheckCircle2 className="mx-auto text-green-500 w-16 h-16 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">报修已提交</h2>
          <p className="text-gray-600 mt-2">
            您的报修请求已成功提交，服务单号为 <span className="font-mono bg-gray-100 px-2 py-1 rounded">T-2026-001</span>。
          </p>
          <p className="text-gray-600 mt-1">我们的工程师会尽快与您联系，请保持电话畅通。</p>
          <button
            onClick={() => setRepairStep(1)}
            className="mt-8 bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300"
          >
            创建另一张报修单
          </button>
        </div>
      )}
    </div>
  );
};

export default RepairBooking;
