import React from 'react';

const JING_FORM_URL =
  'https://app.jingsocial.com/microFrontend/forms/jsf-forms/details/VpeNwe4URK9c9yZAkpVpjk?lead_source_value=VpeNwe4URK9c9yZAkpVpjk&promotion_value=hxQKH7FDUckK5U5YpSTdTU&appId=wx2f44eeacdadb3198&promotion_code=survey_qrcode';

const ContactProductInquiry: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">产品咨询申请表</h1>
        <p className="text-sm text-gray-600">
          您即将打开官方在线表单页面进行产品与解决方案咨询提交，表单由第三方平台托管。
        </p>
      </div>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <iframe
          title="理光产品咨询申请表"
          src={JING_FORM_URL}
          className="w-full h-[720px]"
        />
      </div>
    </div>
  );
};

export default ContactProductInquiry;
