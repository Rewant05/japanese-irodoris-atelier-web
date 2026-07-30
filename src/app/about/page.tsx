import Image from "next/image";

export const metadata = {
  title: "工房について | 彩衣工房",
  description: "彩衣工房の歴史と、私たちが大切にしている想いについて。",
};

export default function AboutPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-12 text-center">工房の物語</h1>
        
        <div className="space-y-16">
          <section className="prose prose-lg max-w-none text-atelier-charcoal/80 font-serif leading-loose">
            <h2 className="text-2xl text-atelier-gold mb-6 border-l-4 border-atelier-gold pl-4">時を越えて、美を紡ぐ</h2>
            <p>
              京都の静かな路地裏に佇む彩衣工房（いろどりこうぼう）は、
              創業以来、日本の伝統的な染織技術を守りながら、現代の美意識に寄り添う着物を創り続けてきました。
            </p>
            <p>
              私たちの着物づくりは、お客様との対話から始まります。
              どのような情景で、どのような想いを胸にその一着をまとわれるのか。
              一つひとつのご要望に耳を傾け、糸を選び、色を染め、文様を描き出します。
            </p>
          </section>

          <div className="aspect-video bg-atelier-washi relative overflow-hidden border border-atelier-gold/20">
            <Image
              src="/images/kimono_fabric.png"
              alt="桜文様の刺繍と絹地の質感"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              quality={65}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-atelier-charcoal/45 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-serif text-atelier-ivory text-xl tracking-widest">手仕事の情景</span>
          </div>

          <section className="prose prose-lg max-w-none text-atelier-charcoal/80 font-serif leading-loose">
            <h2 className="text-2xl text-atelier-gold mb-6 border-l-4 border-atelier-gold pl-4">手仕事へのこだわり</h2>
            <p>
              機械化が進む現代にあっても、私たちは「手仕事」にこだわります。
              職人の手のひらから伝わる温度、長年の経験が導き出す絶妙な色の配合、
              そして一針一針に込められる祈り。それらは決して機械には真似できない、
              着物に「魂」を宿す大切な工程です。
            </p>
            <p>
              正絹の滑らかな手触り、光の加減で表情を変える刺繍の煌めき。
              彩衣工房の着物は、袖を通した瞬間に、その違いを感じていただけるはずです。
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
