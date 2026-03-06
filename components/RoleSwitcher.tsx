import React from 'react';
import { UserRole } from '../types';

interface RoleSwitcherProps {
  currentRole: UserRole;
  onChange: (role: UserRole, options?: { registeredOverride?: boolean }) => void;
}

const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onChange }) => {
  const options: Array<{
    id: string;
    label: string;
    role: UserRole;
    registeredOverride?: boolean;
  }> = [
    {
      id: 'front-visitor',
      label: '游客',
      role: UserRole.VISITOR,
      registeredOverride: false
    },
    {
      id: 'front-registered-user',
      label: '注册用户',
      role: UserRole.CUSTOMER,
      registeredOverride: true
    },
    {
      id: 'front-nb-unverified',
      label: '未认证二级代理商',
      role: UserRole.NB,
      registeredOverride: false
    },
    {
      id: 'front-dealer-si',
      label: '一/二级代理商、SI',
      role: UserRole.DISTRIBUTOR,
      registeredOverride: true
    },
    {
      id: 'front-internal-sales',
      label: '内部销售',
      role: UserRole.SALES,
      registeredOverride: true
    }
  ];

  return (
    <div className="fixed bottom-6 left-6 z-50 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md border border-gray-200 text-xs flex flex-col gap-2">
      <div className="font-semibold text-gray-500 uppercase tracking-wider px-1">当前视角 (演示用):</div>
      <div className="flex gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChange(opt.role, { registeredOverride: opt.registeredOverride })}
            className={`px-3 py-1.5 rounded-md transition-all ${
              currentRole === opt.role
                ? 'bg-ricoh-dark text-white font-medium shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleSwitcher;
