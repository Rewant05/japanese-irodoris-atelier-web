import KimonoCustomizer from "@/components/KimonoCustomizer";

export const metadata = {
  title: "誂える - シミュレーター | 彩衣工房",
  description: "オンラインで着物の地色、帯、文様を自由に組み合わせ、あなたのお好みの着物をシミュレーションしていただけます。",
};

export default function CustomizePage() {
  return (
    <div className="pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-4">お誂えシミュレーター</h1>
        <p className="text-atelier-charcoal/70 font-serif max-w-2xl mx-auto leading-relaxed">
          彩衣工房では、お客様一人ひとりの個性に合わせたフルオーダーの着物制作を承っております。<br />
          まずはこのシミュレーターで、ご自身が惹かれる色や文様をお試しください。
        </p>
      </div>
      <KimonoCustomizer />
    </div>
  );
}
