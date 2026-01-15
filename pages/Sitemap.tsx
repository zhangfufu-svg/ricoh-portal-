import React from 'react';
import { Link } from 'react-router-dom';

const Sitemap: React.FC = () => (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold text-gray-900">网站地图（演示）</h1>
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div className="space-y-2">
        <Link to="/">首页</Link>
        <Link to="/solutions#industry-entry">解决方案</Link>
        <Link to="/eshop#products-grid">在线商城</Link>
        <Link to="/service#device-warranty">服务支持</Link>
      </div>
      <div className="space-y-2">
        <Link to="/partner">经销商/合作伙伴专区</Link>
        <Link to="/profile">个人中心</Link>
        <Link to="/privacy">隐私政策</Link>
        <Link to="/terms">使用条款</Link>
      </div>
    </div>
  </div>
);

export default Sitemap;
