import Link from "next/link";
import Image from "next/image";

export default function HeroFabricAnimation() {
  return (
    <div className="relative w-full min-h-[calc(100svh-5rem)] md:min-h-[90vh] bg-atelier-ivory flex items-center pt-8 md:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Large Image - Left Side */}
          <div className="md:col-span-6 lg:col-span-7 relative h-[56svh] sm:h-[60vh] md:h-[80vh] w-full group overflow-hidden">
            <Image
              src="/images/kimono_hero_960.webp"
              alt="紅葉の社寺を歩く振袖姿"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              unoptimized
              loading="eager"
              fetchPriority="high"
              className="object-cover object-center transition-transform duration-[12s] motion-safe:md:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-atelier-charcoal/60 to-transparent"></div>
            
            {/* Overlay Text on Image for mobile */}
            <div className="absolute bottom-6 left-6 md:hidden">
               <h2 className="text-atelier-ivory font-serif text-3xl mb-2">想いを織り、<br/>時を纏う。</h2>
            </div>
          </div>

          {/* Text Content - Right Side */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-center">
            
            <div className="hidden md:block mb-8">
              <h2 className="text-atelier-gold text-xs tracking-[0.4em] uppercase mb-4 font-sans">
                いろどり着物工房
              </h2>
              <h1 className="font-serif text-5xl lg:text-6xl text-atelier-indigo mb-6 leading-tight">
                想いを織り、<br />
                時を纏う。
              </h1>
            </div>

            <p className="text-atelier-charcoal/80 font-serif text-lg mb-10 leading-loose">
              受け継がれる伝統の技と、現代の洗練。<br />
              一針一針に願いを込めて、<br />
              あなただけのために仕立てる特別な一着。
            </p>

            {/* Secondary Image - Small offset image */}
            <div className="relative w-full h-48 md:h-56 mb-10 overflow-hidden hidden md:block">
               <Image
                src="/images/kimono_fabric.png"
                alt="桜文様の刺繍を施した絹地"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 0vw, 40vw"
                quality={65}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/collections"
                className="px-8 py-4 bg-atelier-indigo text-atelier-ivory font-serif hover:bg-atelier-gold transition-colors duration-300 w-full sm:w-auto text-center shadow-lg"
              >
                コレクション
              </Link>
              <Link
                href="/customize"
                className="px-8 py-4 border border-atelier-indigo text-atelier-indigo font-serif hover:bg-atelier-indigo hover:text-atelier-ivory transition-colors duration-300 w-full sm:w-auto text-center"
              >
                お誂えを試す
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
