export const metadata = {
  title: "返品について | 彩衣工房",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-atelier-indigo mb-10 text-center border-b border-gray-200 pb-6">返品について</h1>
        
        <div className="space-y-8 font-sans text-sm text-atelier-charcoal/80 leading-loose">
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">1. お誂え（フルオーダー）商品について</h2>
            <p>お客様のサイズに合わせてお仕立てするフルオーダー着物につきましては、商品の性質上、製作開始後および完成後の返品・交換はお受けいたしかねます。仕立て上がり時の寸法の微調整につきましては、納品後30日以内に限り無償にて対応させていただきます。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">2. 不良品について</h2>
            <p>万が一、お届けした商品に染めムラ、汚れ、仕立て不良などがございましたら、商品到着後7日以内にご連絡ください。当工房の費用負担にて、お直しまたは再製作をさせていただきます。</p>
          </section>
        </div>
      </div>
    </div>
  );
}
