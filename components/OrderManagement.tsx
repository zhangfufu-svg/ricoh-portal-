import React, { useState } from 'react';
import { ORDERS } from '../data/orders';
import { FileText, Truck, CreditCard, Download, FileCheck, X } from 'lucide-react';

const OrderManagement: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState<{ type: 'contract' | 'invoice' | 'logistics' | null; id?: string }>({ type: null });

  const filteredOrders = filter === 'All' ? ORDERS : ORDERS.filter(o => o.status === filter);

  const handleAction = (action: string, id: string) => {
    if (action.includes('合同')) setModal({ type: 'contract', id });
    else if (action.includes('发票')) setModal({ type: 'invoice', id });
    else if (action.includes('物流')) setModal({ type: 'logistics', id });
    else alert(`${action} 演示成功 (订单号: ${id})`);
  };

  const ModalView = () => {
    if (!modal.type) return null;
    const order = ORDERS.find(o => o.id === modal.id);
    const close = () => setModal({ type: null });
    const download = () => {
      const content = `${modal.type.toUpperCase()} - ${modal.id}\n${order ? order.items.join(', ') : ''}`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${modal.type}-${modal.id}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    };
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <div className="flex items-center gap-2">
              {modal.type === 'contract' && <FileCheck className="text-ricoh-red" />}
              {modal.type === 'invoice' && <FileText className="text-ricoh-red" />}
              {modal.type === 'logistics' && <Truck className="text-ricoh-red" />}
              <h3 className="text-xl font-bold text-gray-900">
                {modal.type === 'contract' ? '电子合同预览' : modal.type === 'invoice' ? '电子发票申请' : '物流追踪'}
              </h3>
            </div>
            <button onClick={close} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 space-y-4">
            {modal.type === 'contract' && (
              <div className="space-y-3">
                <div className="text-sm text-gray-600">订单号: {modal.id}</div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="text-center font-bold text-gray-900 mb-2">理光电子合同模板</div>
                  <div className="text-xs text-gray-500">甲方: 理光（中国）投资有限公司</div>
                  <div className="text-xs text-gray-500">乙方: 客户</div>
                  <div className="text-xs text-gray-500">条款摘要: 设备交付与服务约定</div>
                </div>
              </div>
            )}
            {modal.type === 'invoice' && (
              <div className="space-y-3">
                <div className="text-sm text-gray-600">订单号: {modal.id}</div>
                <div className="grid grid-cols-2 gap-4">
                  <input className="px-3 py-2 border border-gray-300 rounded text-sm" placeholder="发票抬头" />
                  <input className="px-3 py-2 border border-gray-300 rounded text-sm" placeholder="纳税人识别号" />
                  <input className="px-3 py-2 border border-gray-300 rounded text-sm col-span-2" placeholder="注册地址与电话" />
                </div>
              </div>
            )}
            {modal.type === 'logistics' && (
              <div className="space-y-3">
                <div className="text-sm text-gray-600">订单号: {modal.id}</div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="text-sm font-bold text-gray-800 mb-2">物流轨迹</div>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>已发货 • 上海仓库</li>
                    <li>干线运输 • 前往目的地</li>
                    <li>派送中 • 预计次日送达</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button onClick={download} className="px-6 py-2 bg-ricoh-red text-white rounded-lg font-bold hover:bg-red-700">
              下载
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">订单管理 (F-MP-03)</h2>
        <div className="flex gap-2">
          {['All', 'Pending', 'Shipped', 'Completed'].map(s => (
            <button 
              key={s} 
              onClick={() => setFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-bold ${filter === s ? 'bg-ricoh-red text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              {s === 'All' ? '全部' : s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map(order => (
          <div key={order.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 pb-4 border-b border-gray-100">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-900">{order.id}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                    order.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-1">{order.date} • ¥{order.amount.toLocaleString()}</div>
              </div>
              <div className="mt-4 md:mt-0 flex gap-2">
                {/* F-ES-03: e-Contract */}
                <button onClick={() => handleAction('查看合同', order.id)} className="flex items-center gap-1 text-xs bg-gray-50 px-3 py-2 rounded hover:bg-gray-100 text-gray-700" title="电子合同">
                   <FileCheck size={14}/> 合同
                </button>
                {/* F-ES-04: e-Invoice */}
                <button onClick={() => handleAction('申请开票', order.id)} className="flex items-center gap-1 text-xs bg-gray-50 px-3 py-2 rounded hover:bg-gray-100 text-gray-700" title="电子发票">
                   <FileText size={14}/> 发票
                </button>
                {/* F-ES-05: Logistics */}
                {order.status === 'Shipped' && (
                  <button onClick={() => handleAction('查看物流', order.id)} className="flex items-center gap-1 text-xs bg-blue-50 px-3 py-2 rounded hover:bg-blue-100 text-blue-700" title="物流追踪">
                    <Truck size={14}/> 物流
                  </button>
                )}
                {/* F-ES-06: Payment Record */}
                 <button onClick={() => handleAction('下载对账单', order.id)} className="flex items-center gap-1 text-xs bg-gray-50 px-3 py-2 rounded hover:bg-gray-100 text-gray-700" title="对账单">
                   <Download size={14}/> 对账
                </button>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-bold mr-2">包含商品:</span> {order.items.join(', ')}
            </div>
          </div>
        ))}
      </div>
      <ModalView />
    </div>
  );
};

export default OrderManagement;
