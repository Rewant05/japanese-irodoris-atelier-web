import HeroFabricAnimation from "@/components/HeroFabricAnimation";
import SeasonalCollections from "@/components/SeasonalCollections";
import CraftTimeline from "@/components/CraftTimeline";
import AtelierServices from "@/components/AtelierServices";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroFabricAnimation />
      
      {/* Intro section */}
      <section className="py-24 bg-atelier-ivory">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-atelier-indigo mb-8 leading-relaxed">
            装うことは、<br className="md:hidden" />心を表現すること。
          </h2>
          <p className="text-atelier-charcoal/80 font-serif leading-loose text-sm md:text-base">
            彩衣工房は、日本の伝統的な染織技術と現代の美意識を融合させ、
            あなただけの物語を紡ぐ着物アトリエです。
            最高品質の正絹（シルク）を用い、熟練の職人が一針一針に願いを込めて仕立てます。
            特別な日も、何気ない日常も、着物をまとう喜びを。
          </p>
          <div className="mt-10">
            <Link href="/about" className="text-atelier-gold hover:text-atelier-indigo font-serif border-b border-atelier-gold hover:border-atelier-indigo transition-colors pb-1">
              工房の物語を読む
            </Link>
          </div>
        </div>
      </section>

      <SeasonalCollections />
      
      <CraftTimeline />

      {/* Featured Customizer Teaser */}
      <section className="py-32 bg-atelier-washi relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-atelier-sakura-dark/10 rounded-l-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl md:text-5xl text-atelier-indigo mb-6 leading-tight">
              私だけの色。<br />
              私だけの文様。
            </h2>
            <p className="text-atelier-charcoal/70 font-serif leading-relaxed mb-8">
              オンライン上で、地色、帯、文様を自由に組み合わせ、
              あなたのお好みの着物をシミュレーションしていただけます。
              イメージを形にして、アトリエでのご相談へ。
            </p>
            <Link
              href="/customize"
              className="inline-block px-8 py-4 bg-atelier-indigo text-atelier-ivory font-serif hover:bg-atelier-gold transition-colors duration-300 shadow-md"
            >
              シミュレーターを試す
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center">
             <div className="w-64 h-80 border-2 border-atelier-gold p-4 relative group">
                <div className="absolute inset-0 bg-atelier-indigo translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500"></div>
                <div className="w-full h-full bg-atelier-ivory relative overflow-hidden">
                  <Image
                    src="/images/kimono_fabric.png"
                    alt="お誂えの色柄を想起させる桜文様の絹地"
                    fill
                    className="object-cover transition-transform duration-700 motion-safe:md:group-hover:scale-105"
                    sizes="(max-width: 768px) 256px, 320px"
                    quality={65}
                  />
                </div>
             </div>
          </div>
        </div>
      </section>

      <AtelierServices />
    </>
  );
}
