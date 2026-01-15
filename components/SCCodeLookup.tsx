import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, AlertTriangle, CheckCircle, ArrowRight, Wrench } from 'lucide-react';

interface SCCodeData {
  code: string;
  description: string;
  cause: string;
  solution: string[];
}

const SC_CODES: SCCodeData[] = [
  {
    code: 'SC100',
    description: '曝光灯错误 (Exposure Lamp Error)',
    cause: '曝光灯未在规定时间内打开，或在规定时间内未检测到峰值电压。',
    solution: [
      '检查曝光灯连接是否松动。',
      '清洁扫描仪镜片和反射镜。',
      '如果问题持续，可能需要更换曝光灯或电源板。'
    ]
  },
  {
    code: 'SC202',
    description: '多边形电机同步错误 (Polygon Motor Synchronization Error)',
    cause: '多边形电机在启动后未能达到目标转速，或在运转中信号丢失。',
    solution: [
      '关闭并重新开启机器主电源。',
      '检查多边形电机线束是否连接良好。',
      '更换多边形镜电机。'
    ]
  },
  {
    code: 'SC300',
    description: '充电辊输出错误 (Charge Corona Output Error)',
    cause: '充电高压输出异常，可能由漏电或连接不良引起。',
    solution: [
      '清洁充电辊及其接触点。',
      '检查高压电源板连接。',
      '更换充电辊单元。'
    ]
  },
  {
    code: 'SC440',
    description: '转印带主电机错误 (Image Transfer Belt Motor Error)',
    cause: '主电机过载或编码器信号异常。',
    solution: [
      '检查转印带是否有异物卡阻。',
      '手动旋转转印带检查阻力。',
      '检查电机驱动板。'
    ]
  },
  {
    code: 'SC541',
    description: '定影热敏电阻开路 (Fusing Thermistor Open)',
    cause: '定影中心热敏电阻检测到异常低温，可能断路。',
    solution: [
      '检查热敏电阻是否积碳或脏污。',
      '重置定影错误代码（需维修模式）。',
      '更换定影热敏电阻。'
    ]
  }
];

const SCCodeLookup: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SCCodeData | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    const normalizedQuery = query.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const found = SC_CODES.find(item => item.code === normalizedQuery || ('SC' + item.code === normalizedQuery));
    setResult(found || null);
    setSearched(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Wrench className="text-ricoh-red" />
            故障自诊 (SC Code Lookup)
          </h2>
          <p className="text-gray-500 mb-6">
            遇到机器报错？输入屏幕上显示的 SC 代码（例如 SC541），获取详细排障指南。
          </p>
          
          <div className="relative max-w-lg">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearched(false);
              }}
              onKeyDown={handleKeyDown}
              placeholder="输入错误代码，例如: SC541"
              className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ricoh-red font-mono text-lg"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-ricoh-dark text-white rounded-md hover:bg-gray-800 transition-colors"
            >
              <Search size={20} />
            </button>
          </div>

          {searched && !result && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100 flex items-start gap-3">
              <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-gray-900">未找到代码 "{query}"</h4>
                <p className="text-sm text-gray-600 mt-1">
                  可能是较新的机型代码或非常规错误。建议您直接新建报修工单，由工程师上门诊断。
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Result Panel */}
        {result && (
          <div className="flex-1 w-full bg-blue-50 rounded-xl p-6 border border-blue-100 animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-ricoh-red text-white font-bold px-3 py-1 rounded text-lg">
                {result.code}
              </span>
              <h3 className="text-xl font-bold text-gray-900">{result.description}</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">可能原因</span>
                <p className="text-gray-800 mt-1">{result.cause}</p>
              </div>
              
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">建议排障步骤</span>
                <ul className="mt-2 space-y-2">
                  {result.solution.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle size={16} className="text-green-600 mt-1 shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-4 border-t border-blue-200">
                <button
                  className="text-sm font-semibold text-ricoh-red flex items-center gap-1 hover:gap-2 transition-all"
                  onClick={() => navigate('/service/repair#repair-center')}
                >
                  问题未解决？发起报修 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder image for visual balance when no result */}
        {!result && (
          <div className="hidden md:flex flex-1 items-center justify-center opacity-30">
            <Wrench size={120} className="text-gray-300" />
          </div>
        )}
      </div>
    </div>
  );
};

export default SCCodeLookup;
