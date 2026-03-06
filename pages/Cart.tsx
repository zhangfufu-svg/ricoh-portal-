import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { IMG_FALLBACK, PRODUCTS } from '../constants';
import { 
  Trash2, 
  ChevronLeft, 
  Minus, 
  Plus, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Info,
  ArrowRight,
  ShoppingCart,
  Zap,
  Ticket,
  CheckCircle2,
  Clock,
  MapPin,
  ClipboardList
} from 'lucide-react';

interface CartItem { product: Product; qty: number; }

interface CartProps {
  items: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onUpdateQty: (id: string, qty: number) => void;
  onAddToCart: (p: Product) => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove, onClear, onUpdateQty, onAddToCart }) => {
  const navigate = useNavigate();
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);
  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingDetail, setShippingDetail] = useState('');
  const [shippingError, setShippingError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'offline'>('online');

  type ShippingAddress = {
    id: string;
    consignee: string;
    phone: string;
    detail: string;
    isDefault?: boolean;
  };

  const STORAGE_KEY = 'rc_shipping_addresses';

  const loadAddresses = (): ShippingAddress[] => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const saveAddresses = (list: ShippingAddress[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
    }
  };

  useEffect(() => {
    const list = loadAddresses();
    if (list.length) {
      const def = list.find(a => a.isDefault) || list[0];
      setShippingName(def.consignee);
      setShippingPhone(def.phone);
      setShippingDetail(def.detail);
    }
  }, []);

  const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
  const discount = selectedCoupon ? 2000 : 0;
  const tax = (subtotal - discount) * 0.13; // 13% VAT
  const total = subtotal - discount + tax;

  const recommendations = PRODUCTS.filter(p => !items.find(item => item.product.id === p.id)).slice(0, 4);

  const handleCheckout = () => {
    if (checkoutStep === 1) {
      setCheckoutStep(2);
      return;
    }
    if (checkoutStep === 2) {
      const missing: string[] = [];
      if (!shippingName.trim()) missing.push('收货人');
      if (!shippingPhone.trim()) missing.push('联系电话');
      if (!shippingDetail.trim()) missing.push('收货地址');
      if (missing.length) {
        setShippingError(`请完整填写：${missing.join('、')}`);
        return;
      }
      setShippingError('');
      const list = loadAddresses();
      const newAddress: ShippingAddress = {
        id: `addr-${Date.now()}`,
        consignee: shippingName.trim(),
        phone: shippingPhone.trim(),
        detail: shippingDetail.trim(),
        isDefault: true
      };
      const updated = [newAddress, ...list.map(a => ({ ...a, isDefault: false }))];
      saveAddresses(updated);
      setCheckoutStep(3);
      return;
    }
    if (checkoutStep === 3) {
      alert(`订单已提交（演示）。\n支付方式：${paymentMethod === 'online' ? '在线支付' : '线下对公转账'}\n您可以在“交易中心”查看订单、电子合同与电子发票。`);
      navigate('/eshop?view=management&tab=orders');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* 结账进度指示器 */}
      <div className="flex items-center justify-center mb-16">
        <div className="flex items-center gap-4">
          {[
            { step: 1, label: '确认商品', icon: <ShoppingCart size={16} /> },
            { step: 2, label: '填写资料', icon: <ClipboardList size={16} /> },
            { step: 3, label: '提交订单', icon: <CheckCircle2 size={16} /> },
          ].map((s, i) => (
            <React.Fragment key={s.step}>
              <div className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                  checkoutStep >= s.step ? 'bg-ricoh-red text-white shadow-lg shadow-ricoh-red/20' : 'bg-gray-100 text-gray-400'
                }`}>
                  {s.icon}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  checkoutStep >= s.step ? 'text-gray-900' : 'text-gray-400'
                }`}>{s.label}</span>
              </div>
              {i < 2 && (
                <div className={`w-20 h-0.5 rounded-full mb-6 ${
                  checkoutStep > s.step ? 'bg-ricoh-red' : 'bg-gray-100'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 顶部导航 */}
      <div className="flex items-center justify-between mb-10">
        <button 
          onClick={() => navigate('/eshop#products-grid')}
          className="flex items-center gap-2 text-gray-500 hover:text-ricoh-red transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-ricoh-red group-hover:text-white transition-all">
            <ChevronLeft size={18} />
          </div>
          <span className="text-sm font-bold">返回商城</span>
        </button>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">我的购物车</h1>
        <div className="w-24"></div> {/* Spacer */}
      </div>

      {items.length === 0 ? (
        <div className="space-y-20">
          <div className="bg-white rounded-[3rem] border border-gray-100 p-20 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
              <ShoppingCart size={48} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-4">购物车空空如也</h2>
            <p className="text-gray-400 font-medium mb-10">去商城挑选一些理光精选产品吧</p>
            <Link 
              to="/eshop#products-grid" 
              className="inline-flex items-center gap-2 px-10 py-4 bg-ricoh-red text-white rounded-2xl text-sm font-black hover:bg-red-700 transition-all shadow-xl shadow-red-200"
            >
              去商城逛逛
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* 为你推荐 */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">为您推荐</h2>
              <button onClick={() => navigate('/eshop#products-grid')} className="text-sm font-black text-ricoh-red hover:underline">查看更多产品 →</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.map(product => (
                <div key={product.id} className="bg-white rounded-[2rem] border border-gray-100 p-6 hover:shadow-xl transition-all group">
                  <div className="aspect-square bg-gray-50 rounded-2xl p-6 mb-4 flex items-center justify-center group-hover:bg-white transition-colors">
                    <img src={product.image} alt="" className="max-w-full max-h-full object-contain" />
                  </div>
                  <h3 className="font-black text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-xl font-black text-gray-900 mb-6">¥{product.price.toLocaleString()}</p>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="w-full py-3 bg-gray-900 text-white rounded-xl text-xs font-black hover:bg-ricoh-red transition-all flex items-center justify-center gap-2"
                  >
                    <Plus size={14} /> 加入购物车
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* 商品列表 */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between px-4">
              <span className="text-sm font-black text-gray-400 uppercase tracking-widest">已选商品 ({items.length})</span>
              <button 
                onClick={onClear}
                className="text-xs font-bold text-gray-400 hover:text-ricoh-red transition-colors flex items-center gap-1"
              >
                <Trash2 size={14} />
                清空购物车
              </button>
            </div>

            {items.map(({ product, qty }) => (
              <div key={product.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all group flex gap-8 items-center">
                <div className="w-32 h-32 bg-gray-50 rounded-2xl p-4 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain" 
                    onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                      const target = e.target as HTMLImageElement;
                      if (target.src !== IMG_FALLBACK) target.src = IMG_FALLBACK;
                    }}
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-black text-gray-900 mb-1">{product.name}</h3>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{product.category}</p>
                    </div>
                    <button 
                      onClick={() => onRemove(product.id)}
                      className="text-gray-300 hover:text-ricoh-red transition-colors p-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex items-end justify-between">
                    <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                      <button 
                        onClick={() => onUpdateQty(product.id, Math.max(0, qty - 1))}
                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-ricoh-red transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center text-sm font-black text-gray-900">{qty}</span>
                      <button 
                        onClick={() => onUpdateQty(product.id, qty + 1)}
                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-ricoh-red transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">小计</p>
                      <p className="text-2xl font-black text-gray-900">¥{(product.price * qty).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* 服务保证卡片 */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-ricoh-red mb-3">
                  <Truck size={20} />
                </div>
                <p className="text-xs font-black text-gray-900 mb-1">极速配送</p>
                <p className="text-[10px] text-gray-400 font-medium">顺丰直发 24小时出库</p>
              </div>
              <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-ricoh-red mb-3">
                  <ShieldCheck size={20} />
                </div>
                <p className="text-xs font-black text-gray-900 mb-1">原厂维保</p>
                <p className="text-[10px] text-gray-400 font-medium">理光专业技术支持</p>
              </div>
              <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-ricoh-red mb-3">
                  <CreditCard size={20} />
                </div>
                <p className="text-xs font-black text-gray-900 mb-1">安全支付</p>
                <p className="text-[10px] text-gray-400 font-medium">支持多种企业对公转账</p>
              </div>
            </div>
          </div>

          {/* 结算卡片 */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl sticky top-24">
              <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <CreditCard size={24} className="text-ricoh-red" />
                订单摘要
              </h3>

              {/* 优惠券选择 (模拟) */}
              <div className="mb-8 p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Ticket size={16} className="text-ricoh-red" />
                    <span className="text-xs font-black text-gray-900 uppercase">可用优惠券</span>
                  </div>
                  <span className="text-[10px] bg-ricoh-red text-white px-2 py-0.5 rounded-full font-black">2张可用</span>
                </div>
                <div className="space-y-3">
                  {[
                    { id: 'C1', name: '新春采购特惠券', amount: 2000, condition: '满20000可用' },
                    { id: 'C2', name: '已签约客户专属折减', amount: 500, condition: '无门槛' },
                  ].map(coupon => (
                    <button 
                      key={coupon.id}
                      onClick={() => setSelectedCoupon(selectedCoupon === coupon.id ? null : coupon.id)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center justify-between group ${
                        selectedCoupon === coupon.id 
                          ? 'border-ricoh-red bg-white shadow-md' 
                          : 'border-transparent bg-white/50 hover:border-gray-200'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-black text-gray-900">{coupon.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold">{coupon.condition}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-black ${selectedCoupon === coupon.id ? 'text-ricoh-red' : 'text-gray-900'}`}>-¥{coupon.amount}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-bold">商品原价</span>
                  <span className="text-gray-900 font-black">¥{subtotal.toLocaleString()}</span>
                </div>
                {selectedCoupon && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ricoh-red font-bold">优惠券减免</span>
                    <span className="text-ricoh-red font-black">-¥{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-bold">增值税 (13%)</span>
                  <span className="text-gray-900 font-black">¥{tax.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-bold">运费</span>
                  <span className="text-green-600 font-black uppercase">免运费</span>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 mb-10">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">订单总计</p>
                    <p className="text-4xl font-black text-gray-900 tracking-tight">¥{total.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {(checkoutStep === 2 || checkoutStep === 3) && (
                <div className="mb-8 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-ricoh-red" />
                      <span className="text-xs font-black text-gray-900 uppercase tracking-widest">收货信息</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/profile#shipping-address')}
                      className="text-[11px] font-bold text-ricoh-red hover:underline"
                    >
                      从个人中心管理收货地址
                    </button>
                  </div>
                  {shippingError && (
                    <div className="text-[11px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                      {shippingError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs font-semibold text-gray-700 mb-1">收货人</div>
                        <input
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                          value={shippingName}
                          onChange={e => setShippingName(e.target.value)}
                          placeholder="例如 陈大卫"
                          disabled={checkoutStep === 3}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-700 mb-1">联系电话</div>
                        <input
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red"
                          value={shippingPhone}
                          onChange={e => setShippingPhone(e.target.value)}
                          placeholder="用于接收物流通知"
                          disabled={checkoutStep === 3}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-1">收货地址</div>
                      <textarea
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-ricoh-red focus:border-ricoh-red min-h-[72px]"
                        value={shippingDetail}
                        onChange={e => setShippingDetail(e.target.value)}
                        placeholder="省市区 + 街道 + 楼宇/门牌号，例如：上海市黄浦区中山东一路18号 外滩中心 25楼"
                        disabled={checkoutStep === 3}
                      />
                    </div>
                  </div>
                  {checkoutStep === 2 && (
                    <p className="text-[10px] text-gray-400">
                      该收货信息仅用于本次演示订单，真实环境中将同步到您的“收货地址管理”中供下次复用。
                    </p>
                  )}
                </div>
              )}

              {checkoutStep === 3 && (
                <div className="mb-8 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard size={18} className="text-ricoh-red" />
                    <span className="text-xs font-black text-gray-900 uppercase tracking-widest">支付方式</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => setPaymentMethod('online')}
                      className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                        paymentMethod === 'online'
                          ? 'border-ricoh-red bg-white shadow-md'
                          : 'border-transparent bg-white/50 hover:bg-white hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-gray-900 text-sm">在线支付</span>
                        {paymentMethod === 'online' && <CheckCircle2 size={16} className="text-ricoh-red" />}
                      </div>
                      <p className="text-[10px] text-gray-500">支持微信支付、支付宝、银联快捷支付</p>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('offline')}
                      className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                        paymentMethod === 'offline'
                          ? 'border-ricoh-red bg-white shadow-md'
                          : 'border-transparent bg-white/50 hover:bg-white hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-gray-900 text-sm">线下对公转账</span>
                        {paymentMethod === 'offline' && <CheckCircle2 size={16} className="text-ricoh-red" />}
                      </div>
                      <p className="text-[10px] text-gray-500">上传银行转账凭证，财务审核后发货</p>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <button 
                  onClick={handleCheckout}
                  className="w-full py-5 bg-ricoh-red text-white rounded-2xl text-sm font-black hover:bg-red-700 transition-all shadow-xl shadow-red-200 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  {checkoutStep === 1 ? '确认并继续' : checkoutStep === 2 ? '确认收货信息' : '提交订单并前往交易中心'}
                  <ArrowRight size={20} />
                </button>
                <p className="text-[10px] text-center text-gray-400 font-medium">
                  点击结算即表示您已阅读并同意理光商城<br/>
                  <span className="text-gray-900 underline">《服务协议》</span> 与 <span className="text-gray-900 underline">《隐私政策》</span>
                </p>
              </div>

              {/* 额外说明 */}
              <div className="mt-10 p-6 bg-gray-50 rounded-2xl flex gap-4">
                <Info size={20} className="text-gray-400 shrink-0" />
                <p className="text-xs text-gray-500 leading-relaxed">
                  已签约客户专享：如需批量采购或定制化方案，请联系您的专属客户经理，或拨打 400-888-XXXX。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
