import React from 'react';

const JING_FORM_URL =
  'https://app.jingsocial.com/microFrontend/forms/jsf-forms/details/duqA36tnBeQpVU7dQBzWXL?lead_source_type=survey&lead_source_value=duqA36tnBeQpVU7dQBzWXL&promotion_code=survey_qrcode&promotion_value=ucqDK2xkLM5kCBaj7sy8Tk&promotion_channel_id=FHXwWDonZYKqgwpqjn67Tk&global_promotion_channel_id=oWLLBhQhaJ65o4UfNQPSXD&global_promotion_sub_channel_id=Sgk9gZ8jniTcginmggAaRY&appId=wx2f44eeacdadb3198';

const ContactDealerApplication: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900">联系理光</h1>
      </div>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <iframe
          title="联系理光表单"
          src={JING_FORM_URL}
          className="w-full h-[780px]"
        />
      </div>
    </div>
  );
};

export default ContactDealerApplication;
