import React, { useEffect, useMemo, useState } from 'react';
import { Activity, UserRole } from '../../types';
import { useNavigate } from 'react-router-dom';
import { X, Calendar, MapPin, Users, CheckCircle2 } from 'lucide-react';

interface ActivityModalProps {
  activity: Activity | null;
  onClose: () => void;
  onRegister: (id: string) => void;
  isRegistered: boolean;
  userRole: UserRole;
  allowRegister?: boolean;
}

const ActivityModal: React.FC<ActivityModalProps> = ({
  activity,
  onClose,
  onRegister,
  isRegistered,
  userRole,
  allowRegister = true
}) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [mobile, setMobile] = useState('');
  const [contactPreference, setContactPreference] = useState<'PHONE' | 'EMAIL' | 'WECHAT'>('PHONE');

  const reservationNo = useMemo(() => {
    if (!activity) return 'RC-2026-001';
    const base = activity.id.replace(/[^0-9]/g, '').slice(-3) || '001';
    return `RC-2026-${base.padStart(3, '0')}`;
  }, [activity]);

  if (!activity) return null;

  const handleRegister = () => {
    if (userRole === UserRole.VISITOR) {
      setShowLoginPrompt(true);
      setShowLoginDialog(true);
      return;
    }
    if (!contactName || !mobile) {
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      onRegister(activity.id);
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-colors z-10"
        >
          <X size={20} className="text-gray-500" />
        </button>

        {!showSuccess ? (
          <>
            <div className="h-48 bg-gradient-to-r from-red-600 to-red-800 relative">
              <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
              <div className="absolute bottom-6 left-8 text-white">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 inline-block ${
                  activity.scope === 'HQ' ? 'bg-white text-red-600' : 'bg-blue-500 text-white'
                }`}>
                  {activity.scope === 'HQ' ? '总部直办' : '区域联动 · ' + (activity.city || '本地')}
                </span>
                <h2 className="text-3xl font-black tracking-tight">{activity.title}</h2>
              </div>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-6 mb-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="text-red-600" size={18} />
                  <span className="font-medium">{activity.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="text-red-600" size={18} />
                  <span className="font-medium">{activity.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="text-red-600" size={18} />
                  <span className="font-medium">限额 50 人</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-bold text-gray-900">活动详情</h3>
                <p className="text-gray-600 leading-relaxed">
                  本次活动聚焦企业数字化办公与文印管理升级。
                  {activity.scope === 'HQ' 
                    ? '作为理光总部的重点市场活动，将邀请行业专家分享前沿洞察，并现场演示最新的智能办公解决方案。'
                    : `这是专为 ${activity.city || '本地'} 客户设计的区域联动活动，将结合当地场景分享成功案例与使用体验。`}
                </p>
                <ul className="space-y-2 text-gray-600 list-disc pl-5">
                  <li>理光最新数字化解决方案演示</li>
                  <li>企业降本增效实战案例分享</li>
                  <li>现场问答与互动交流环节</li>
                </ul>
              </div>

              {allowRegister ? (
                <>
                  <div className="space-y-4 mb-8">
                    <h3 className="text-lg font-bold text-gray-900">报名信息</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-700">联系人姓名 *</div>
                        <input
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-red-500"
                          placeholder="请输入您的姓名"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-700">公司名称</div>
                        <input
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-red-500"
                          placeholder="请输入公司名称（选填）"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-700">联系电话 *</div>
                        <input
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-red-500"
                          placeholder="请输入手机号，便于活动前通知"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-700">后续联系方式偏好</div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setContactPreference('PHONE')}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                              contactPreference === 'PHONE'
                                ? 'bg-red-600 text-white border-red-600'
                                : 'bg-gray-50 text-gray-600 border-gray-200'
                            }`}
                          >
                            电话/短信
                          </button>
                          <button
                            type="button"
                            onClick={() => setContactPreference('EMAIL')}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                              contactPreference === 'EMAIL'
                                ? 'bg-red-600 text-white border-red-600'
                                : 'bg-gray-50 text-gray-600 border-gray-200'
                            }`}
                          >
                            邮件
                          </button>
                          <button
                            type="button"
                            onClick={() => setContactPreference('WECHAT')}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                              contactPreference === 'WECHAT'
                                ? 'bg-red-600 text-white border-red-600'
                                : 'bg-gray-50 text-gray-600 border-gray-200'
                            }`}
                          >
                            微信/公众号
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div className="text-xs text-gray-400">
                      报名信息仅用于本次活动通知与后续经销商/理光联系，不会用于其他商业用途。
                    </div>
                    
                    {isRegistered ? (
                      <button
                        onClick={() => setShowSuccess(true)}
                        className="px-8 py-3 bg-green-50 text-green-700 rounded-xl font-bold flex items-center gap-2"
                      >
                        <CheckCircle2 size={18} />
                        已报名成功，查看签到指引
                      </button>
                    ) : (
                      <div className="flex flex-col items-end gap-2">
                        <button 
                          onClick={handleRegister}
                          disabled={isSubmitting || activity.status === '已截止'}
                          className={`px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg hover:shadow-xl active:scale-95 ${
                            activity.status === '已截止' 
                              ? 'bg-gray-300 cursor-not-allowed' 
                              : 'bg-red-600 hover:bg-red-700'
                          }`}
                        >
                          {isSubmitting ? '正在提交...' : (activity.status === '已截止' ? '报名已截止' : '立即报名参加')}
                        </button>
                        {showLoginPrompt && userRole === UserRole.VISITOR && (
                          <div className="text-[11px] text-red-500">
                            当前为访客身份，请登录后再报名活动。
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="text-xs text-gray-400">
                    该活动为通知发布，仅供查看详情，不开放报名。
                  </div>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 rounded-xl bg-gray-100 text-gray-600 text-sm font-bold hover:bg-gray-200"
                  >
                    关闭
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="grid md:grid-cols-2 gap-10 p-10 bg-gray-50">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-green-600 text-xs font-bold tracking-[0.2em] uppercase">
                <CheckCircle2 size={20} />
                <span>STEP 2 · 预约成功提交</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                预约已成功提交
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                您已成功预约「{activity.title}」。后续的到店提醒与日程变更，将通过官方渠道按城市进行推送，同时短信也会同步发送至预留手机号。
              </p>
              <div className="mt-4 space-y-4">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.3em]">
                  到店签到与参观路径
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                      1
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-gray-900">关注公众号并接收通知</div>
                      <div className="text-xs text-gray-500">
                        扫码关注后，将收到预约确认与到店提醒消息。
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-gray-900">按时抵达活动现场</div>
                      <div className="text-xs text-gray-500">
                        建议提前 10 分钟抵达 {activity.location}，现场将有工作人员指引签到。
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-gray-900">出示预约编号完成签到</div>
                      <div className="text-xs text-gray-500">
                        向工作人员出示预约编号或公众号预约消息，即可完成签到并进入活动区域。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.24em] mb-2">
                  WECHAT OFFICIAL ACCOUNT
                </div>
                <div className="text-xs text-gray-500 mb-4">
                  扫码关注公众号获取预约通知和到店提醒。
                </div>
                <div className="w-full aspect-[4/3] rounded-2xl bg-gray-100 flex items-center justify-center">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fwww.ricoh.com.cn"
                    alt="微信公众号二维码"
                    className="w-40 h-40 rounded-lg shadow-sm"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.24em]">
                  RESERVATION NO.
                </div>
                <div className="text-2xl font-black text-red-600">
                  {reservationNo}
                </div>
                <div className="text-xs text-gray-500">
                  到店时出示此预约编号或公众号预约消息，即可完成签到。
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-gray-900 text-white text-sm font-bold hover:bg-black transition-colors"
              >
                我已了解，关闭窗口
              </button>
            </div>
          </div>
        )}
        {showLoginDialog && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">请先登录</h3>
              <p className="text-sm text-gray-600 mb-6">
                当前为访客身份，登录后即可报名活动并查看报名记录。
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

export default ActivityModal;
