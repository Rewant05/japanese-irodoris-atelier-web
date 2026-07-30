export default function CraftTimeline() {
  const steps = [
    {
      title: "意匠設計",
      desc: "お客様の想いや着用される情景を伺い、図案を描き起こします。",
    },
    {
      title: "染め",
      desc: "伝統的な手描友禅や藍染めなど、職人の手で幾重にも色を重ねます。",
    },
    {
      title: "金彩・刺繍",
      desc: "金箔や絹糸を用いた精緻な刺繍で、着物に立体感と輝きを授けます。",
    },
    {
      title: "仕立て",
      desc: "お一人おひとりの体型に合わせ、一針一針手作業で縫い上げます。",
    },
    {
      title: "お見立て",
      desc: "完成した着物をまとい、帯や小物の最終的な調和を確認します。",
    },
  ];

  return (
    <section className="py-24 bg-atelier-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-atelier-indigo mb-4">
            仕立ての歩み
          </h2>
          <p className="text-atelier-charcoal/60 tracking-widest text-sm">
            制作の流れ
          </p>
        </div>

        <div className="relative border-l border-atelier-gold/30 ml-4 md:ml-8 space-y-12 py-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              {/* Timeline marker */}
              <div className="absolute -left-2 top-1.5 w-4 h-4 rounded-full bg-atelier-ivory border-2 border-atelier-gold group-hover:bg-atelier-gold transition-colors duration-300"></div>
              
              <div className="animate-[fadeInUp_0.8s_ease-out_forwards]" style={{ animationDelay: `${idx * 0.2}s` }}>
                <h3 className="font-serif text-xl text-atelier-indigo mb-2">
                  <span className="text-atelier-gold/50 text-sm mr-2">{`0${idx + 1}`}</span>
                  {step.title}
                </h3>
                <p className="text-atelier-charcoal/80 font-serif leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
