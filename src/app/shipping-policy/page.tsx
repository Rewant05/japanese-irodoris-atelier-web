export const metadata = {
  title: "配送について | 彩衣工房",
};

export default function ShippingPolicyPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-atelier-indigo mb-10 text-center border-b border-gray-200 pb-6">配送について</h1>
        
        <div className="space-y-8 font-sans text-sm text-atelier-charcoal/80 leading-loose">
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">1. 配送方法</h2>
            <p>大切なお着物をシワにならないよう、専用のたとう紙に包み、着物専用の配送箱にてお届けいたします。配送はヤマト運輸の専用便を利用いたします。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">2. 送料について</h2>
            <p>お誂え（フルオーダー）のお客様につきましては、日本国内への配送料はすべて無料とさせていただきます。お直し等の場合は、一律 2,000円（税込）を頂戴しております。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">3. 海外への配送</h2>
            <p>海外への発送も承っております（国際郵便または国際宅配便を利用）。国や地域によって送料が異なりますので、ご相談時にお見積りさせていただきます。</p>
          </section>
        </div>
      </div>
    </div>
  );
}
