"use client";

import { useState } from "react";
import Link from "next/link";

const baseColors = [
  { id: "indigo", name: "藍染", jp: "藍染", hex: "#1a2b4c" },
  { id: "sakura", name: "桜", jp: "桜", hex: "#f3e6e8" },
  { id: "sumi", name: "墨", jp: "墨", hex: "#2c2c2c" },
  { id: "ivory", name: "白練", jp: "白練", hex: "#Fdfbf7" },
  { id: "fukamidori", name: "深緑", jp: "深緑", hex: "#173b2b" },
];

const obiColors = [
  { id: "gold", name: "金", jp: "金", hex: "#d4af37" },
  { id: "beni", name: "紅", jp: "紅", hex: "#8b3a3a" },
  { id: "fuji", name: "藤", jp: "藤", hex: "#9b8cb8" },
  { id: "black", name: "黒", jp: "黒", hex: "#111" },
  { id: "silver", name: "銀", jp: "銀", hex: "#e2e4e8" },
];

const patterns = [
  { id: "sakura", name: "桜文様", icon: "🌸" },
  { id: "nami", name: "波文様", icon: "🌊" },
  { id: "tsuru", name: "鶴文様", icon: "🕊️" },
  { id: "take", name: "竹文様", icon: "🎋" },
  { id: "tsukiyo", name: "月夜文様", icon: "🌙" },
];

const occasions = [
  { id: "seijin", name: "成人式" },
  { id: "wedding", name: "結婚式" },
  { id: "tea", name: "茶会" },
  { id: "theater", name: "観劇" },
  { id: "daily", name: "日常着" },
];

export default function KimonoCustomizer() {
  const [baseColor, setBaseColor] = useState(baseColors[0]);
  const [obiColor, setObiColor] = useState(obiColors[0]);
  const [pattern, setPattern] = useState(patterns[0]);
  const [occasion, setOccasion] = useState(occasions[0]);

  return (
    <div className="py-12 bg-atelier-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left: Preview Area */}
          <div className="w-full lg:w-1/2 sticky top-24">
            <div className="aspect-[3/4] w-full max-w-md mx-auto bg-white shadow-xl rounded-sm p-8 relative flex flex-col items-center justify-center overflow-hidden border border-atelier-charcoal/10 transition-all duration-500">
              {/* SVG Kimono Shape */}
              <div className="relative w-full h-full flex items-center justify-center">
                <svg viewBox="0 0 200 300" className="w-full max-w-[250px] h-auto drop-shadow-md transition-all duration-700">
                  {/* Kimono Body */}
                  <path
                    d="M 50,20 L 150,20 L 190,100 L 160,100 L 160,280 L 40,280 L 40,100 L 10,100 Z"
                    fill={baseColor.hex}
                    className="transition-colors duration-500"
                  />
                  {/* Collar */}
                  <path
                    d="M 85,20 L 100,50 L 115,20 Z"
                    fill="#Fdfbf7"
                  />
                  <path
                    d="M 100,50 L 80,90 L 120,90 Z"
                    fill={baseColor.hex}
                    className="brightness-90 transition-colors duration-500"
                  />
                  {/* Obi */}
                  <rect
                    x="60"
                    y="110"
                    width="80"
                    height="35"
                    fill={obiColor.hex}
                    className="transition-colors duration-500"
                  />
                  {/* Obi-jime */}
                  <rect
                    x="60"
                    y="125"
                    width="80"
                    height="3"
                    fill="#Fdfbf7"
                    opacity="0.8"
                  />
                  {/* Pattern Overlay (Using SVG pattern or just simple icon for abstract representation) */}
                  <text x="100" y="220" fontSize="30" textAnchor="middle" opacity="0.4">
                    {pattern.icon}
                  </text>
                  <text x="130" y="180" fontSize="20" textAnchor="middle" opacity="0.3">
                    {pattern.icon}
                  </text>
                  <text x="70" y="250" fontSize="24" textAnchor="middle" opacity="0.3">
                    {pattern.icon}
                  </text>
                </svg>
              </div>

              {/* Occasion Label in preview */}
              <div className="absolute top-4 left-4 font-serif text-xs tracking-widest text-atelier-charcoal/40 vertical-rl">
                {occasion.name}
              </div>
            </div>
          </div>

          {/* Right: Controls & Summary */}
          <div className="w-full lg:w-1/2 space-y-10">
            <div>
              <h2 className="font-serif text-3xl text-atelier-indigo mb-2">誂える</h2>
              <p className="text-sm text-atelier-charcoal/60 tracking-widest mb-8">色と文様を選ぶ</p>
            </div>

            {/* Base Color Selector */}
            <div>
              <h3 className="font-serif text-lg mb-4 flex justify-between items-end">
                <span>1. 地色 <span className="text-xs text-atelier-charcoal/50 ml-2">着物の色</span></span>
                <span className="text-sm text-atelier-indigo">{baseColor.jp}</span>
              </h3>
              <div className="flex flex-wrap gap-4">
                {baseColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setBaseColor(color)}
                    className={`w-12 h-12 rounded-full transition-all duration-300 ${baseColor.id === color.id ? 'ring-2 ring-offset-2 ring-atelier-gold scale-110' : 'hover:scale-105 border border-gray-200'}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`地色に${color.name}を選択`}
                  />
                ))}
              </div>
            </div>

            {/* Obi Color Selector */}
            <div>
              <h3 className="font-serif text-lg mb-4 flex justify-between items-end">
                <span>2. 帯色 <span className="text-xs text-atelier-charcoal/50 ml-2">帯の色</span></span>
                <span className="text-sm text-atelier-indigo">{obiColor.jp}</span>
              </h3>
              <div className="flex flex-wrap gap-4">
                {obiColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setObiColor(color)}
                    className={`w-12 h-12 rounded-none transition-all duration-300 ${obiColor.id === color.id ? 'ring-2 ring-offset-2 ring-atelier-gold scale-110' : 'hover:scale-105 border border-gray-300'}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`帯色に${color.name}を選択`}
                  />
                ))}
              </div>
            </div>

            {/* Pattern Selector */}
            <div>
              <h3 className="font-serif text-lg mb-4">3. 文様 <span className="text-xs text-atelier-charcoal/50 ml-2">柄を選ぶ</span></h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {patterns.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPattern(p)}
                    className={`px-4 py-3 border font-serif text-sm transition-colors duration-300 flex items-center justify-center gap-2 ${pattern.id === p.id ? 'border-atelier-gold bg-atelier-gold/5 text-atelier-indigo' : 'border-gray-200 hover:border-atelier-gold/50 text-atelier-charcoal/70'}`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion Selector */}
            <div>
              <h3 className="font-serif text-lg mb-4">4. ご着用場面 <span className="text-xs text-atelier-charcoal/50 ml-2">まといたい日</span></h3>
              <div className="flex flex-wrap gap-2">
                {occasions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setOccasion(o)}
                    className={`px-4 py-2 rounded-full border text-xs transition-colors duration-300 ${occasion.id === o.id ? 'bg-atelier-indigo text-atelier-ivory border-atelier-indigo' : 'bg-transparent border-gray-300 text-atelier-charcoal/70 hover:border-atelier-indigo'}`}
                  >
                    {o.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary Card */}
            <div className="mt-12 p-6 bg-white border border-atelier-gold/20 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-atelier-gold/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-700"></div>
              <h3 className="font-serif text-xl mb-4 text-atelier-indigo border-b border-atelier-gold/20 pb-2">
                お誂え内容 <span className="text-sm text-atelier-charcoal/50 ml-2 font-sans">選んだ内容</span>
              </h3>
              <ul className="space-y-3 font-serif text-sm mb-8 text-atelier-charcoal/80">
                <li className="flex justify-between">
                  <span>地色：</span>
                  <span className="font-medium text-atelier-indigo">{baseColor.name}</span>
                </li>
                <li className="flex justify-between">
                  <span>帯色：</span>
                  <span className="font-medium text-atelier-indigo">{obiColor.name}</span>
                </li>
                <li className="flex justify-between">
                  <span>文様：</span>
                  <span className="font-medium text-atelier-indigo">{pattern.name}</span>
                </li>
                <li className="flex justify-between">
                  <span>場面：</span>
                  <span className="font-medium text-atelier-indigo">{occasion.name}</span>
                </li>
              </ul>
              
              <Link
                href="/fittings"
                className="block w-full py-4 text-center bg-atelier-indigo text-atelier-ivory font-serif hover:bg-atelier-gold transition-colors duration-300"
              >
                この内容で相談予約する
              </Link>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
