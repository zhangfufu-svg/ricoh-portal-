import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

type Dealer = {
  id: number;
  name: string;
  productGroup: string;
  province: string;
  principal: string;
  address: string;
  postalCode: string;
  phone: string;
  email: string;
};

const PRODUCT_GROUPS = [
  '数字复合机',
  '打印机',
  '数码印刷机',
  '耗材',
  '互动电子液晶显示器',
  '单张纸生产型数字印刷系统'
];

const PROVINCES = [
  '上海',
  '北京',
  '广东',
  '浙江',
  '江苏',
  '山东',
  '四川',
  '湖北'
];

const DEALERS: Dealer[] = [
  {
    id: 1,
    name: '广州巨友智能设备有限公司',
    productGroup: '数字复合机',
    province: '广东',
    principal: '王江涛',
    address: '广州市天河区天河北一路二号庆方201号',
    postalCode: '-',
    phone: '189 9817 0208',
    email: 'wangjb@cysmoa.com'
  },
  {
    id: 2,
    name: '上海理光办公设备有限公司',
    productGroup: '数字复合机',
    province: '上海',
    principal: '陆一鸣',
    address: '上海市徐汇区虹桥路168号庆远大厦9层',
    postalCode: '200030',
    phone: '021-52380222',
    email: 'zcnc_CS-Center@cn.ricoh.com'
  },
  {
    id: 3,
    name: '杭州理光授权服务中心',
    productGroup: '打印机',
    province: '浙江',
    principal: '陈晓宁',
    address: '杭州市西湖区文三路252号伟星大厦17层',
    postalCode: '310012',
    phone: '0571-88990088',
    email: 'service-hz@ricoh-partner.com'
  }
];

const DealerLocator: React.FC = () => {
  const [productKeyword, setProductKeyword] = useState('');
  const [provinceKeyword, setProvinceKeyword] = useState('');
  const [selectedProductGroup, setSelectedProductGroup] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [openPanel, setOpenPanel] = useState<'product' | 'province' | null>(null);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [searchedProductGroup, setSearchedProductGroup] = useState('');
  const [searchedProvince, setSearchedProvince] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpenPanel(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const visibleProductGroups = useMemo(
    () => PRODUCT_GROUPS.filter((item) => item.includes(productKeyword)),
    [productKeyword]
  );
  const visibleProvinces = useMemo(
    () => PROVINCES.filter((item) => item.includes(provinceKeyword)),
    [provinceKeyword]
  );
  const filteredDealers = useMemo(() => {
    return DEALERS.filter((dealer) => {
      const groupMatched = !searchedProductGroup || dealer.productGroup === searchedProductGroup;
      const provinceMatched = !searchedProvince || dealer.province.includes(searchedProvince);
      return groupMatched && provinceMatched;
    });
  }, [searchedProductGroup, searchedProvince]);

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="p-6 md:p-8 border-b border-gray-100">
        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
          <span className="w-2 h-4 rounded-full bg-red-600"></span>
          渠道销售 / 售后服务网
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-800">相关产品组</label>
            <div className="relative z-20">
              <input
                value={productKeyword}
                onFocus={() => setOpenPanel('product')}
                onChange={(e) => {
                  setProductKeyword(e.target.value);
                  setOpenPanel('product');
                }}
                placeholder="请搜索相关产品组"
                className="w-full px-4 py-3 pr-11 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-red-600"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              {openPanel === 'product' && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden max-h-80 overflow-y-auto">
                  <div className="px-4 py-3 text-sm font-bold text-gray-900 flex items-center justify-between bg-gray-50">
                    <span>请选择相关产品组</span>
                    <ChevronDown size={14} className="text-red-600" />
                  </div>
                  <div className="py-1">
                    {visibleProductGroups.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setSelectedProductGroup(item);
                          setProductKeyword(item);
                          setOpenPanel(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-[15px] text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <span>{item}</span>
                        {selectedProductGroup === item && <Check size={14} className="text-red-600" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-800">所在省份</label>
            <div className="relative z-10">
              <input
                value={provinceKeyword}
                onFocus={() => setOpenPanel('province')}
                onChange={(e) => {
                  setProvinceKeyword(e.target.value);
                  setOpenPanel('province');
                }}
                placeholder="搜索所在省份"
                className="w-full px-4 py-3 pr-11 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-red-600"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              {openPanel === 'province' && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden max-h-80 overflow-y-auto">
                  <div className="px-4 py-3 text-sm font-bold text-gray-900 flex items-center justify-between bg-gray-50">
                    <span>搜索所在省份</span>
                    <ChevronDown size={14} className="text-red-600" />
                  </div>
                  <div className="py-1">
                    {visibleProvinces.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setSelectedProvince(item);
                          setProvinceKeyword(item);
                          setOpenPanel(null);
                        }}
                        className="w-full px-4 py-2.5 text-left text-[15px] text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-between"
                      >
                        <span>{item}</span>
                        {selectedProvince === item && <Check size={14} className="text-red-600" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            const groupToSearch = selectedProductGroup || productKeyword.trim();
            const provinceToSearch = selectedProvince || provinceKeyword.trim();
            setSearchedProductGroup(groupToSearch);
            setSearchedProvince(provinceToSearch);
            setSearchTriggered(true);
          }}
          className="mt-6 w-44 h-12 rounded bg-red-700 text-white text-base font-bold hover:bg-red-800 transition-colors block mx-auto"
        >
          查询
        </button>
      </div>

      <div className="p-6 md:p-8 bg-white">
        {!searchTriggered ? (
          <div className="text-sm text-gray-400">请选择相关产品组与所在省份后点击“查询”。</div>
        ) : (
          <div className="space-y-5">
            {filteredDealers.map((dealer) => (
              <article key={dealer.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 text-base font-bold text-gray-900">{dealer.name}</div>
                <div className="px-4 py-3 text-sm border-t border-gray-100 grid grid-cols-[96px_1fr]">
                  <span className="text-gray-400">负责人</span>
                  <span className="text-gray-800">{dealer.principal}</span>
                </div>
                <div className="px-4 py-3 text-sm border-t border-gray-100 grid grid-cols-[96px_1fr]">
                  <span className="text-gray-400">地址</span>
                  <span className="text-gray-800">{dealer.address}</span>
                </div>
                <div className="px-4 py-3 text-sm border-t border-gray-100 grid grid-cols-[96px_1fr]">
                  <span className="text-gray-400">邮编</span>
                  <span className="text-gray-800">{dealer.postalCode}</span>
                </div>
                <div className="px-4 py-3 text-sm border-t border-gray-100 grid grid-cols-[96px_1fr]">
                  <span className="text-gray-400">电话</span>
                  <span className="text-gray-800">{dealer.phone}</span>
                </div>
                <div className="px-4 py-3 text-sm border-t border-gray-100 grid grid-cols-[96px_1fr]">
                  <span className="text-gray-400">邮箱</span>
                  <span className="text-gray-800">{dealer.email}</span>
                </div>
              </article>
            ))}
            {filteredDealers.length === 0 && (
              <div className="text-sm text-gray-400">暂无匹配结果，请调整筛选条件。</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DealerLocator;
