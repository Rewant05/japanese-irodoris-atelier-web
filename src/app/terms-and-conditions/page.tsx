export const metadata = {
  title: "利用規約 | 彩衣工房",
};

export default function TermsPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-atelier-indigo mb-10 text-center border-b border-gray-200 pb-6">利用規約</h1>
        
        <div className="space-y-8 font-sans text-sm text-atelier-charcoal/80 leading-loose">
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">1. 適用範囲</h2>
            <p>本規約は、彩衣工房（以下「当工房」）が提供する商品およびサービス（お誂え、お直し、ご相談など）の利用に関する条件を定めるものです。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">2. お誂え（オーダー）の契約成立</h2>
            <p>お誂えに関するご契約は、アトリエでのご相談後、お見積りにご同意いただき、内金（総額の50%）をお支払いいただいた時点で成立するものとします。フルオーダーの特性上、契約成立後のキャンセル・仕様の大幅な変更はお受けいたしかねます。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">3. 納期について</h2>
            <p>着物の製作は手仕事による工程が多いため、天候や湿度などにより予定納期から前後する場合がございます。あらかじめご了承ください。</p>
          </section>
        </div>
      </div>
    </div>
  );
}
