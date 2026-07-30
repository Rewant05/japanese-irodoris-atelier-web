export const metadata = {
  title: "よくあるご質問 | 彩衣工房",
  description: "着物のお誂えやご相談に関するよくあるご質問",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "お誂え（フルオーダー）の完成まで、どのくらいの日数がかかりますか？",
      a: "デザインや技法にもよりますが、通常3ヶ月から6ヶ月ほどのお時間をいただいております。着用予定日が決まっている場合は、初回の相談時にお知らせください。"
    },
    {
      q: "遠方に住んでいても注文は可能ですか？",
      a: "はい、可能です。オンラインでのシミュレーターや、オンライン通話でのご相談も承っております。ただし、正確な採寸や生地の色味確認のため、一度はアトリエにお越しいただくことをお勧めしております。"
    },
    {
      q: "手持ちの着物の染め替えやサイズ直しは可能ですか？",
      a: "承っております。着物の状態によってはご希望に添えない場合もございますので、まずは状態を拝見させていただきます。"
    }
  ];

  return (
    <div className="pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-12 text-center">よくあるご質問</h1>
        
        <div className="space-y-8">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="font-serif text-lg text-atelier-indigo mb-4 flex items-start">
                <span className="text-atelier-gold mr-3">問</span>
                {faq.q}
              </h2>
              <div className="text-atelier-charcoal/80 font-serif leading-relaxed text-sm flex items-start">
                <span className="text-gray-400 mr-3">答</span>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
