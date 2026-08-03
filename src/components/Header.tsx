import React, { useState, useEffect } from 'react';
import { CHECKOUT_URL, PRODUCT_INFO } from '../data/ordoData';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Ordo', href: '#por-que-o-ordo' },
    { name: 'Recursos', href: '#recursos' },
    { name: 'Módulos', href: '#modulos' },
    { name: 'Benefícios', href: '#beneficios' },
    { name: 'Para Quem É', href: '#para-quem-e' },
    { name: 'Criado por', href: '#criado-por' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#C1B5A9]/30 py-3 shadow-xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-2.5 group focus:outline-none focus:ring-2 focus:ring-[#473A2F]/20 rounded-lg p-1"
          >
            <div className="w-8 h-8 rounded-lg bg-[#473A2F] text-[#FAF8F5] flex items-center justify-center font-serif-display font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              O
            </div>
            <div className="flex flex-col">
              <span className="font-serif-display font-semibold text-lg text-[#473A2F] tracking-tight group-hover:opacity-90 transition-opacity">
                {PRODUCT_INFO.name}
              </span>
              <span className="text-[10px] text-[#C1B5A9] font-medium tracking-wider uppercase -mt-1">
                No Notion
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-medium text-[#473A2F]/80">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#473A2F] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#473A2F] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#473A2F] text-[#FAF8F5] text-xs font-semibold hover:bg-[#352B23] transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
            >
              <span>Garantir o Ordo por {PRODUCT_INFO.priceCurrent}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center space-x-2">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#473A2F] text-[#FAF8F5] text-[11px] font-semibold"
            >
              R$ 49,90
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#473A2F] hover:bg-[#C1B5A9]/20 rounded-lg transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-4 pb-6 px-4 bg-[#FAF8F5] border border-[#C1B5A9]/30 rounded-2xl shadow-xl flex flex-col space-y-3 animate-in fade-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[#473A2F] hover:text-[#C1B5A9] py-2 border-b border-[#C1B5A9]/10"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-5 py-3 rounded-xl bg-[#473A2F] text-[#FAF8F5] text-sm font-semibold shadow-md"
              >
                <span>Garantir o Ordo por {PRODUCT_INFO.priceCurrent}</span>
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
