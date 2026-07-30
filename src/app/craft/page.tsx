import CraftTimeline from "@/components/CraftTimeline";

export const metadata = {
  title: "職人技 | 彩衣工房",
  description: "着物が仕立て上がるまでの工程と職人の技。",
};

export default function CraftPage() {
  return (
    <div className="pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-4">職人技</h1>
        <p className="text-atelier-charcoal/70 font-serif max-w-2xl mx-auto leading-relaxed">
          反物から一着の着物が仕立て上がるまでには、数多くの職人の手を経ています。<br />
          妥協なき手仕事が紡ぐ、彩衣工房の仕立ての歩みをご紹介します。
        </p>
      </div>
      
      <CraftTimeline />
      
    </div>
  );
}
