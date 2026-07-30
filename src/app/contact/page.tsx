"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-10 pb-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-atelier-indigo mb-6 text-center">お問い合わせ</h1>
        <p className="text-atelier-charcoal/70 font-serif text-center mb-12 leading-relaxed text-sm">
          商品に関するご質問、メディア掲載、その他のお問い合わせはこちらから承ります。
        </p>

        {submitted ? (
          <div className="bg-atelier-ivory p-12 text-center border border-atelier-gold/20 shadow-sm">
            <h2 className="font-serif text-2xl text-atelier-gold mb-4">お問い合わせを送信しました</h2>
            <p className="text-atelier-charcoal/80 font-serif leading-relaxed">
              内容を確認次第、担当者よりご連絡させていただきます。<br />
              今しばらくお待ちくださいませ。
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 bg-atelier-ivory p-8 shadow-sm">
            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">お名前 <span className="text-red-500">*</span></label>
              <input required type="text" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" />
            </div>
            
            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">メールアドレス <span className="text-red-500">*</span></label>
              <input required type="email" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" />
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">件名 <span className="text-red-500">*</span></label>
              <input required type="text" className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors" />
            </div>

            <div>
              <label className="block font-serif text-sm text-atelier-indigo mb-2">お問い合わせ内容 <span className="text-red-500">*</span></label>
              <textarea required className="w-full border border-gray-300 p-3 h-32 focus:outline-none focus:border-atelier-gold bg-transparent transition-colors resize-none"></textarea>
            </div>

            <div className="pt-4 text-center">
              <button type="submit" className="px-12 py-3 bg-atelier-indigo text-atelier-ivory font-serif hover:bg-atelier-gold transition-colors duration-300">
                送信する
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
