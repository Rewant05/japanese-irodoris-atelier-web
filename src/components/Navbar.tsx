"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { hint: "トップ", jp: "ホーム", path: "/" },
    { hint: "物語", jp: "工房について", path: "/about" },
    { hint: "季節の装い", jp: "コレクション", path: "/collections" },
    { hint: "お誂え体験", jp: "誂える", path: "/customize" },
    { hint: "技と工程", jp: "職人技", path: "/craft" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-atelier-ivory/90 backdrop-blur-md border-b border-atelier-indigo/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-center group">
            <span className="font-serif text-2xl tracking-widest text-atelier-indigo group-hover:text-atelier-gold transition-colors duration-300">
              彩衣工房
            </span>
            <span className="text-[0.6rem] tracking-[0.2em] text-atelier-charcoal/60 uppercase mt-1">
              いろどり着物工房
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="group flex flex-col items-center text-sm"
              >
                <span className="font-serif text-atelier-indigo group-hover:text-atelier-gold transition-colors duration-300">
                  {link.jp}
                </span>
                <span className="text-[0.65rem] text-atelier-charcoal/50 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                  {link.hint}
                </span>
              </Link>
            ))}
            <Link
              href="/fittings"
              className="ml-4 px-6 py-2 bg-atelier-indigo text-atelier-ivory text-sm font-serif hover:bg-atelier-gold transition-colors duration-300"
            >
              相談予約する
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-atelier-indigo hover:text-atelier-gold transition-colors"
              aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-atelier-ivory absolute top-20 left-0 w-full border-b border-atelier-indigo/10 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="flex justify-between items-center px-4 py-3 text-atelier-indigo hover:bg-atelier-washi transition-colors"
              >
                <span className="font-serif text-lg">{link.jp}</span>
                <span className="text-xs uppercase tracking-wider text-atelier-charcoal/50">
                  {link.hint}
                </span>
              </Link>
            ))}
            <Link
              href="/fittings"
              onClick={() => setIsOpen(false)}
              className="mt-4 mx-4 px-4 py-3 bg-atelier-indigo text-atelier-ivory text-center font-serif"
            >
              相談予約する
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
