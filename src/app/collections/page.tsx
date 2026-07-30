import SeasonalCollections from "@/components/SeasonalCollections";
import Image from "next/image";

export const metadata = {
  title: "コレクション | 彩衣工房",
  description: "季節の移ろいを表現した、彩衣工房のオリジナル着物コレクション。",
};

export default function CollectionsPage() {
  return (
    <div className="pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-4">コレクション</h1>
        <p className="text-atelier-charcoal/70 font-serif max-w-2xl mx-auto leading-relaxed">
          彩衣工房が提案する、季節の美しさを纏うオリジナルコレクション。<br />
          伝統的な図案を現代の色彩で表現した、洗練された品々をご覧ください。
        </p>
      </div>

      <SeasonalCollections />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            <div className="group cursor-pointer">
              <div className="w-full aspect-[4/3] bg-atelier-indigo/5 mb-6 relative overflow-hidden flex items-center justify-center border border-atelier-indigo/10">
                <Image
                  src="/images/kimono_main.png"
                  alt="夜の装いを思わせる濃紺と紅の着物"
                  fill
                  className="object-cover object-[48%_42%] transition-transform duration-700 motion-safe:md:group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={65}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-atelier-indigo/55 to-transparent opacity-90"></div>
                <span className="absolute bottom-5 left-5 font-serif text-atelier-ivory text-xl tracking-widest">夜桜</span>
                <div className="absolute inset-0 bg-gradient-to-t from-atelier-indigo/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl text-atelier-indigo mb-2">夜桜</h3>
              <p className="text-atelier-charcoal/70 font-serif leading-relaxed">
                宵の闇に浮かび上がる桜の艶やかさを、濃紺の地に銀糸で表現した幻想的なコレクション。
                パーティーや観劇など、華やかな夜の装いにふさわしい一着です。
              </p>
            </div>

            <div className="group cursor-pointer">
              <div className="w-full aspect-[4/3] bg-atelier-washi mb-6 relative overflow-hidden flex items-center justify-center border border-atelier-gold/20">
                <Image
                  src="/images/kimono_fabric.png"
                  alt="雪明かりのように繊細な刺繍の絹地"
                  fill
                  className="object-cover transition-transform duration-700 motion-safe:md:group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={65}
                />
                <div className="absolute inset-0 bg-atelier-ivory/20"></div>
                <span className="absolute bottom-5 left-5 font-serif text-atelier-ivory text-xl tracking-widest drop-shadow">雪灯</span>
                <div className="absolute inset-0 bg-gradient-to-t from-atelier-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl text-atelier-indigo mb-2">雪灯</h3>
              <p className="text-atelier-charcoal/70 font-serif leading-relaxed">
                しんしんと降る雪に反射する柔らかな灯りをイメージ。
                白練色を基調に、金箔と白糸の刺繍だけで立体感を出した、無垢で高貴なデザイン。
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
