"use client";

import { useState } from "react";

export default function FittingsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-10 pb-24 bg-atelier-ivory">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-6 text-center">ご相談・お見立て予約</h1>
        <p className="text-atelier-charcoal/70 font-serif text-center mb-12 leading-relaxed">
          アトリエでのご相談、お見立て（フィッティング）のご予約を承っております。<br />
          お誂えのご相談はもちろん、お手持ちの着物のお直しなどもお気軽にご相談ください。
        </p>

        {submitted ? (
          <div className="bg-white p-12 text-center border border-atelier-gold/20 shadow-sm">
            <h2 className="font-serif text-2xl text-atelier-gold mb-4">ご予約リクエストを承りました</h2>
            <p className="text-atelier-charcoal/80 font-serif leading-relaxed">
              担当者より、2営業日以内に日程確認のメールをお送りいたします。<br />
              今しばらくお待ちくださいませ。
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 border border-atelier-charcoal/10 shadow-sm space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block font-serif text-sm text-atelier-indigo mb-2">お名前 <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" placeholder="彩衣 花子" />
              </div>
              <div>
                <label className="block font-serif text-sm text-atelier-indigo mb-2">フリガナ <span className="text-red-500">*</span></label>
                <input required type="text" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" placeholder="イロドリ ハナコ" />
              </div>
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">メールアドレス <span className="text-red-500">*</span></label>
              <input required type="email" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" placeholder="メールアドレスを入力" />
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">電話番号</label>
              <input type="tel" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" placeholder="090-0000-0000" />
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">ご相談内容（複数選択可） <span className="text-red-500">*</span></label>
              <div className="space-y-3 mt-4">
                <label className="flex items-center space-x-3">
                  <input type="checkbox" className="w-4 h-4 text-atelier-gold border-gray-300 focus:ring-atelier-gold accent-atelier-gold" />
                  <span className="font-serif text-sm text-atelier-charcoal/80">新作のお誂え（フルオーダー）</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="checkbox" className="w-4 h-4 text-atelier-gold border-gray-300 focus:ring-atelier-gold accent-atelier-gold" />
                  <span className="font-serif text-sm text-atelier-charcoal/80">コレクションの試着・相談</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="checkbox" className="w-4 h-4 text-atelier-gold border-gray-300 focus:ring-atelier-gold accent-atelier-gold" />
                  <span className="font-serif text-sm text-atelier-charcoal/80">お手持ちの着物のお直し・染め替え</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">ご希望の日程</label>
              <textarea className="w-full border border-gray-300 p-3 h-24 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors resize-none" placeholder="第一希望：〇月〇日 午後&#10;第二希望：〇月〇日 午前"></textarea>
            </div>

            <div className="pt-4 text-center">
              <button type="submit" className="px-12 py-4 bg-atelier-indigo text-atelier-ivory font-serif hover:bg-atelier-gold transition-colors duration-300 w-full md:w-auto">
                予約をリクエストする
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
