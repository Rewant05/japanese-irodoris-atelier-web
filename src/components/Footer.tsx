import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-atelier-indigo text-atelier-ivory mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex flex-col group inline-block">
              <span className="font-serif text-3xl tracking-widest text-atelier-gold mb-1">
                彩衣工房
              </span>
              <span className="text-[0.65rem] tracking-[0.2em] uppercase text-atelier-washi/70">
                いろどり着物工房
              </span>
            </Link>
            <p className="mt-6 text-sm text-atelier-washi/80 font-serif leading-relaxed">
              日本の美を、あなただけのひとときに。<br />
              伝統と現代が交差する、特別な日のための一着を。
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-lg text-atelier-gold">工房について</h3>
            <Link href="/about" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">工房の物語</Link>
            <Link href="/atelier" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">アトリエのご案内</Link>
            <Link href="/craft" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">職人技</Link>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-lg text-atelier-gold">ご案内</h3>
            <Link href="/collections" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">コレクション</Link>
            <Link href="/customize" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">お誂えシミュレーター</Link>
            <Link href="/fittings" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">相談予約</Link>
          </div>

          {/* Links 3 - Legal */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-lg text-atelier-gold">お知らせ</h3>
            <Link href="/faq" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">よくあるご質問</Link>
            <Link href="/contact" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">お問い合わせ</Link>
            <Link href="/shipping-policy" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">配送について</Link>
            <Link href="/returns-policy" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">返品について</Link>
            <Link href="/terms-and-conditions" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">利用規約</Link>
            <Link href="/privacy-policy" className="text-sm text-atelier-washi/80 hover:text-atelier-gold transition-colors">プライバシーポリシー</Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-atelier-ivory/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-atelier-washi/60">
            &copy; {currentYear} 彩衣工房。無断転載を禁じます。
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm">
            <a href="#" className="text-atelier-washi/80 hover:text-atelier-gold transition-colors">写真便り</a>
            <a href="#" className="text-atelier-washi/80 hover:text-atelier-gold transition-colors">お知らせ便り</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
