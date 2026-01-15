import React, { useState, useEffect } from 'react';
import { X, MapPin, Calendar, Phone, ChevronRight, MessageSquare, Check } from 'lucide-react';
import { User, UserRole } from '../types';
import { useNavigate } from 'react-router-dom';

interface ShowroomBookingProps {
  currentUser: User;
  isOpen: boolean;
  onClose: () => void;
}

const ShowroomBooking: React.FC<ShowroomBookingProps> = ({ currentUser, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [bookingStep, setBookingStep] = useState<'form' | 'success' | 'guide'>('form');
  const [showSmsTip, setShowSmsTip] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    city: currentUser.city || '上海',
    date: '',
    phone: '',
  });
  const isVisitor = !currentUser.role || currentUser.role === UserRole.VISITOR;

  const showroomCities = [
    { city: '上海', address: '静安区陕西北路', type: '旗舰展厅' },
    { city: '北京', address: '朝阳区建国门外大街', type: '创新中心' },
    { city: '广州', address: '天河区珠江新城', type: '数字化中心' },
  ];

  useEffect(() => {
    if (!isOpen) {
      // Reset state when closing
      setBookingStep('form');
      setShowSmsTip(false);
      setShowLoginPrompt(false);
      setShowLoginDialog(false);
      setBookingForm({
        city: currentUser.city || '上海',
        date: '',
        phone: '',
      });
    }
  }, [isOpen, currentUser.city]);

  useEffect(() => {
    if (!showSmsTip) return;
    const timer = setTimeout(() => setShowSmsTip(false), 6000);
    return () => clearTimeout(timer);
  }, [showSmsTip]);

  const handleBookingSubmit = () => {
    if (isVisitor) {
      setShowLoginPrompt(true);
      setShowLoginDialog(true);
      return;
    }
    console.log('Booking submitted:', bookingForm);
    setBookingStep('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
          <X size={24} />
        </button>

        {bookingStep === 'form' && (
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">预约参观理光展厅</h3>
            <p className="text-gray-500 mb-6">请选择您希望参观的城市并留下联系方式。</p>
            {isVisitor && (
              <p className="text-sm text-red-600 mb-4">
                当前为访客身份，请登录后再预约展厅参观。
              </p>
            )}
            {showLoginPrompt && isVisitor && (
              <p className="text-xs text-red-500 mb-4">
                请通过页面右上角登录入口登录后，再返回完成预约。
              </p>
            )}
            <form onSubmit={(e) => { e.preventDefault(); handleBookingSubmit(); }}>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><MapPin size={16} /> 参观城市</label>
                  <select
                    value={bookingForm.city}
                    onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                  >
                    {showroomCities.map(c => <option key={c.city} value={c.city}>{c.city} ({c.type})</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Calendar size={16} /> 期望日期</label>
                  <input
                    type="date"
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Phone size={16} /> 联系电话</label>
                  <input
                    type="tel"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red"
                    placeholder="用于接收预约确认信息"
                    required
                  />
                </div>
              </div>
              <div className="mt-8 flex justify-end gap-4">
                <button type="button" onClick={onClose} className="px-6 py-2 text-gray-600 font-semibold">取消</button>
                <button type="submit" className="bg-ricoh-red text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-all flex items-center gap-2">
                  确认预约
                </button>
              </div>
            </form>
          </div>
        )}

        {bookingStep === 'success' && (
          <div className="p-10 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <Check size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mt-6">预约提交成功！</h3>
            <p className="text-gray-600 mt-2">
              我们的展厅专员将会在 24 小时内通过电话 <span className="font-bold text-gray-800">{bookingForm.phone}</span> 与您确认具体参观事宜。
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                onClick={() => {
                  setShowSmsTip(true);
                  setBookingStep('guide');
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                查看短信模板 <ChevronRight size={18} />
              </button>
              <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-800">关闭窗口</button>
            </div>
          </div>
        )}

        {bookingStep === 'guide' && (
          <div className="p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">短信通知模板</h3>
            <div className="bg-gray-100 rounded-lg p-4 space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-500 text-white p-2 rounded-full mt-1">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800">理光预约中心</p>
                  <div className="mt-2 bg-white p-3 rounded-lg text-sm text-gray-700 shadow-sm">
                    【理光中国】尊敬的客户，您已成功预约参观理光{bookingForm.city}展厅，日期：{bookingForm.date || '待定'}。稍后展厅专员将与您致电确认，请保持电话畅通。
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-800">完成</button>
            </div>
          </div>
        )}
        {showLoginDialog && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">请先登录</h3>
              <p className="text-sm text-gray-600 mb-6">
                当前为访客身份，登录后即可预约展厅参观并收到确认信息。
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowLoginDialog(false)}
                  className="px-4 py-2 text-sm font-semibold text-gray-600"
                >
                  以后再说
                </button>
                <button
                  onClick={() => {
                    setShowLoginDialog(false);
                    onClose();
                    navigate('/profile');
                  }}
                  className="px-5 py-2 text-sm font-bold text-white bg-ricoh-red rounded-lg hover:bg-red-700"
                >
                  去登录
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowroomBooking;
