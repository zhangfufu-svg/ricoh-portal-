import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister }) => {
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetStep, setResetStep] = useState<1 | 2 | 3>(1);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetDone, setResetDone] = useState(false);
  const [maskedContact, setMaskedContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 800);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetDone) return;
    if (resetStep === 1) {
      if (!username.trim()) {
        setResetError('请输入需要重置的账号或邮箱');
        return;
      }
      setLoading(true);
      setResetError('');
      setTimeout(() => {
        setLoading(false);
        setResetSent(true);
        setMaskedContact('示例邮箱 demo***@example.com / 手机号 138****0000');
        setResetStep(2);
      }, 800);
      return;
    }
    if (resetStep === 2) {
      if (!resetCode.trim()) {
        setResetError('请输入短信或邮件中的验证码');
        return;
      }
      if (resetCode !== '123456') {
        setResetError('验证码不正确（演示验证码为 123456）');
        return;
      }
      setResetError('');
      setResetStep(3);
      return;
    }
    if (resetStep === 3) {
      if (!newPassword || !confirmPassword) {
        setResetError('请填写新密码并再次确认');
        return;
      }
      if (newPassword.length < 8) {
        setResetError('新密码长度至少需 8 位');
        return;
      }
      const hasLetter = /[A-Za-z]/.test(newPassword);
      const hasDigit = /\d/.test(newPassword);
      if (!hasLetter || !hasDigit) {
        setResetError('新密码需同时包含字母和数字');
        return;
      }
      if (newPassword !== confirmPassword) {
        setResetError('两次输入的新密码不一致');
        return;
      }
      setLoading(true);
      setResetError('');
      setTimeout(() => {
        setLoading(false);
        setResetDone(true);
        setResetSent(false);
      }, 800);
    }
  };

  const handleResendCode = () => {
    if (loading || resetStep !== 2) return;
    setLoading(true);
    setResetError('');
    setTimeout(() => {
      setLoading(false);
      setResetSent(true);
    }, 800);
  };

  const handleBackToLogin = () => {
    setMode('login');
    setResetSent(false);
    setResetStep(1);
    setResetCode('');
    setNewPassword('');
    setConfirmPassword('');
    setResetError('');
    setResetDone(false);
  };

  const resetSubtitle = () => {
    if (resetDone) {
      return '新密码已设置成功，请使用新密码重新登录理光客户门户。';
    }
    if (resetStep === 1) {
      return '请输入您的账号或邮箱，我们将验证账号并发送重置验证码。';
    }
    if (resetStep === 2) {
      return '请输入短信或邮件中的 6 位验证码，以完成身份验证。';
    }
    return '请设置新的登录密码，用于后续登录理光客户门户。';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50 flex items-center justify-center px-4 md:px-8 text-slate-900">
      <div className="w-full max-w-md md:max-w-lg">
        <div className="rounded-[32px] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] px-8 py-9 md:px-12 md:py-12">
          <div className="mb-7 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
              {mode === 'login' ? '欢迎回来' : '重置密码'}
            </h2>
            <p className="mt-2 text-xs md:text-sm text-slate-500">
              {mode === 'login'
                ? '登录理光客户门户'
                : resetSubtitle()}
            </p>
          </div>
          {mode === 'login' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  账号 / 邮箱
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500"
                  placeholder="请输入您的账号或邮箱"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  密码
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-transparent bg-sky-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500"
                  placeholder="请输入密码"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset');
                    setResetSent(false);
                  }}
                  className="text-red-600 font-semibold hover:text-red-700"
                >
                  忘记密码？重置密码
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-full bg-red-600 text-white text-sm font-semibold tracking-wide hover:bg-red-700 transition-colors disabled:opacity-70 flex items-center justify-center"
              >
                {loading ? '登录中…' : '立即登录'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div className="flex items-center justify-center mb-1 text-[11px] text-slate-500">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${resetStep === 1 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                    1
                  </div>
                  <span>验证账号</span>
                  <span className="h-px w-6 bg-slate-300" />
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${resetStep === 2 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                    2
                  </div>
                  <span>验证身份</span>
                  <span className="h-px w-6 bg-slate-300" />
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${resetStep === 3 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                    3
                  </div>
                  <span>设置新密码</span>
                </div>
              </div>
              {resetError && (
                <div className="text-[11px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {resetError}
                </div>
              )}
              {!resetDone && resetStep === 1 && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    账号 / 邮箱
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500"
                    placeholder="请输入需要重置的账号或邮箱"
                  />
                </div>
              )}
              {!resetDone && resetStep === 2 && (
                <div className="space-y-3">
                  <div className="text-[11px] text-slate-500">
                    {resetSent
                      ? `验证码已发送至：${maskedContact}（演示验证码为 123456）`
                      : '验证码将发送至您预留的手机号或邮箱。'}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      验证码
                    </label>
                    <input
                      type="text"
                      value={resetCode}
                      onChange={e => setResetCode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500 tracking-[0.3em]"
                      placeholder="请输入 6 位验证码"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={loading}
                    className="text-[11px] text-red-600 hover:text-red-700"
                  >
                    没有收到验证码？重新发送
                  </button>
                </div>
              )}
              {!resetDone && resetStep === 3 && (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      新密码
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500"
                      placeholder="至少 8 位，需包含字母和数字"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      再次输入新密码
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500/80 focus:border-red-500"
                      placeholder="请再次输入新密码"
                    />
                  </div>
                  <div className="text-[11px] text-slate-500">
                    为保障账号安全，建议避免与其他网站共用密码。本演示环境不会真实保存密码，仅用于流程展示。
                  </div>
                </div>
              )}
              {resetDone && (
                <div className="text-[11px] text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                  新密码已设置成功。演示环境不会校验实际密码，但您可以视为已完成重置，并返回登录页继续体验后续流程。
                </div>
              )}
              <div className="space-y-2">
                {!resetDone && (
                  <button
                    type="submit"
                    disabled={loading || (resetStep === 1 && !username.trim())}
                    className="w-full py-2.5 rounded-full bg-red-600 text-white text-sm font-semibold tracking-wide hover:bg-red-700 transition-colors disabled:opacity-70 flex items-center justify-center"
                  >
                    {loading
                      ? '处理中…'
                      : resetStep === 1
                        ? '下一步：发送验证码'
                        : resetStep === 2
                          ? '下一步：验证并设置新密码'
                          : '提交新密码'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetDone ? handleBackToLogin : handleBackToLogin}
                  className="w-full py-2 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                >
                  {resetDone ? '返回登录并使用新密码登录' : '返回登录'}
                </button>
              </div>
            </form>
          )}
          <div className="mt-5 text-center text-[11px] text-slate-500">
            <div>还没有账号？</div>
            <button
              onClick={onSwitchToRegister}
              className="mt-1 text-red-600 font-semibold hover:text-red-700"
            >
              注册新账号
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
