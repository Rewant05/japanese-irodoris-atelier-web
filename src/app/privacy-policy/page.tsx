export const metadata = {
  title: "プライバシーポリシー | 彩衣工房",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-10 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-atelier-indigo mb-10 text-center border-b border-gray-200 pb-6">プライバシーポリシー</h1>
        
        <div className="space-y-8 font-sans text-sm text-atelier-charcoal/80 leading-loose">
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">1. 個人情報の収集について</h2>
            <p>彩衣工房（以下「当工房」）は、お客様がお誂えのご相談、ご予約、お問い合わせをご利用される際に、お名前、ご住所、電話番号、メールアドレスなどの個人情報をお預かりいたします。</p>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">2. 個人情報の利用目的</h2>
            <p>お預かりした個人情報は、以下の目的で利用いたします。</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>ご注文いただいた着物のお誂えに関するご連絡・ご案内</li>
              <li>商品のお届け</li>
              <li>ご相談・お問い合わせへの回答</li>
              <li>新作や展示会などのご案内（ご希望の方のみ）</li>
            </ul>
          </section>
          <section>
            <h2 className="font-serif text-xl text-atelier-indigo mb-4">3. 個人情報の第三者提供について</h2>
            <p>当工房は、お客様よりお預かりした個人情報を適切に管理し、次のいずれかに該当する場合を除き、個人情報を第三者に開示いたしません。</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>お客様の同意がある場合</li>
              <li>お客様が希望されるサービスを行なうために当工房が業務を委託する業者に対して開示する場合</li>
              <li>法令に基づき開示することが必要である場合</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
