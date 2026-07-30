export const metadata = {
  title: "アトリエ | 彩衣工房",
  description: "京都に佇む彩衣工房のアトリエ空間とご案内",
};

export default function AtelierPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-12 text-center">アトリエのご案内</h1>
        
        <div className="bg-white p-8 md:p-12 shadow-sm border border-atelier-gold/20">
          <h2 className="font-serif text-2xl text-atelier-gold mb-6 text-center">特別な空間で、心ゆくまで</h2>
          <p className="text-atelier-charcoal/80 font-serif leading-loose mb-8 text-center">
            彩衣工房のアトリエは、古い町屋を改装した静かな空間です。<br />
            色とりどりの絹糸や、染め上がったばかりの反物に囲まれながら、<br />
            お客様の理想の一着についてゆっくりと語り合いましょう。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 pt-12 border-t border-gray-100">
            <div>
              <h3 className="font-serif text-lg text-atelier-indigo mb-4">営業時間</h3>
              <p className="text-atelier-charcoal/80 font-serif leading-relaxed text-sm">
                10:00 - 18:00<br />
                定休日：火曜日・水曜日<br />
                ※完全予約制となっております。
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg text-atelier-indigo mb-4">アクセス</h3>
              <p className="text-atelier-charcoal/80 font-serif leading-relaxed text-sm">
                〒604-0000<br />
                京都府京都市中京区〇〇町123<br />
                京都市営地下鉄「烏丸御池」駅より徒歩5分
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
