import Link from "next/link";
import { Scissors, Palmtree, UserCheck } from "lucide-react";

export default function AtelierServices() {
  const services = [
    {
      title: "お誂え",
      desc: "生地選びから染め、お仕立てまで、すべてをあなたのためだけに。世界に一つだけの着物をお作りします。",
      icon: <Scissors className="w-8 h-8 text-atelier-gold mb-4" strokeWidth={1} />,
    },
    {
      title: "お直し・染め替え",
      desc: "母から娘へ。受け継がれた着物の寸法直しや、今の年齢に合わせた染め替えを承ります。",
      icon: <Palmtree className="w-8 h-8 text-atelier-gold mb-4" strokeWidth={1} />,
    },
    {
      title: "着付け・ご相談",
      desc: "帯の合わせ方から、場面に合わせたコーディネートのご提案、着付けまでトータルでサポートします。",
      icon: <UserCheck className="w-8 h-8 text-atelier-gold mb-4" strokeWidth={1} />,
    },
  ];

  return (
    <section className="py-24 bg-atelier-indigo text-atelier-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-atelier-gold mb-4">
            アトリエの仕事
          </h2>
          <p className="text-atelier-washi/60 tracking-widest text-sm">
            承っていること
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 border border-atelier-ivory/10 hover:border-atelier-gold/50 transition-colors duration-500 bg-white/5">
              {service.icon}
              <h3 className="font-serif text-xl mb-4">{service.title}</h3>
              <p className="text-atelier-washi/80 font-serif leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/atelier"
            className="inline-block px-8 py-3 border border-atelier-gold text-atelier-gold font-serif hover:bg-atelier-gold hover:text-atelier-indigo transition-all duration-300"
          >
            アトリエについて詳しく
          </Link>
        </div>
      </div>
    </section>
  );
}
