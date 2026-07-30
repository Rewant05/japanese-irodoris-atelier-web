import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    id: "harugasumi",
    name: "春霞",
    desc: "桜色と淡い藤色が交じり合う、春の訪れを祝う柔らかなコレクション",
    image: "/images/kimono_fabric.png",
    alt: "桜文様の刺繍を施した春霞の絹地",
    color: "bg-atelier-sakura-dark",
    position: "object-center",
  },
  {
    id: "tsukishiro",
    name: "月白",
    desc: "静寂な月夜を思わせる、銀糸と白練を基調とした気品ある意匠",
    image: "/images/kimono_main.png",
    alt: "白練と銀糸を思わせる月白の着物姿",
    color: "bg-[#e2e4e8]",
    position: "object-[55%_42%]",
  },
  {
    id: "momiji",
    name: "紅葉綴",
    desc: "深みのある琥珀と紅色が織りなす、秋の情景を映した華やかな装い",
    image: "/images/kimono_main.png",
    alt: "紅葉の庭に映える紅葉綴の着物姿",
    color: "bg-[#8b3a3a]",
    position: "object-[48%_44%]",
  },
];

export default function SeasonalCollections() {
  return (
    <section className="py-24 bg-atelier-washi">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-atelier-indigo mb-4">
            四季の彩り
          </h2>
          <p className="text-atelier-charcoal/60 tracking-widest text-sm">
            季節のきもの
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group cursor-pointer flex flex-col items-center"
            >
              <div className="w-full aspect-[3/4] relative overflow-hidden bg-atelier-ivory mb-6">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  className={`object-cover ${collection.position} transition-transform duration-700 motion-safe:md:group-hover:scale-105`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={65}
                />
                <div className={`absolute inset-0 ${collection.color} mix-blend-multiply opacity-10`} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-atelier-charcoal/55 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 border border-atelier-ivory/40 px-4 py-3 text-atelier-ivory">
                  <span className="font-serif text-lg tracking-widest">{collection.name}</span>
                </div>
              </div>
              <h3 className="font-serif text-xl text-atelier-indigo mb-2">
                {collection.name}
              </h3>
              <p className="text-atelier-charcoal/70 text-sm text-center font-serif leading-relaxed px-4">
                {collection.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/collections"
            className="inline-block border-b border-atelier-indigo text-atelier-indigo pb-1 font-serif hover:text-atelier-gold hover:border-atelier-gold transition-colors duration-300"
          >
            すべてのコレクションを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
