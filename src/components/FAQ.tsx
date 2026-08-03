import React, { useState } from 'react';
import { FAQ_ITEMS, CHECKOUT_URL, PRODUCT_INFO } from '../data/ordoData';
import { ChevronDown, HelpCircle, ArrowUpRight } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('celular');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Dúvidas Frequentes
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#473A2F]">
            Perguntas e Respostas
          </h2>
          <p className="text-sm text-[#473A2F]/75 font-light">
            Tudo o que você precisa saber antes de adquirir o Ordo | Planner Digital.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-[20px] border border-[#C1B5A9]/30 overflow-hidden shadow-2xs transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-display text-base sm:text-lg font-medium text-[#473A2F]">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#F5F2EC] flex items-center justify-center text-[#473A2F] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#473A2F] text-[#FAF8F5]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#473A2F]/80 font-light leading-relaxed border-t border-[#C1B5A9]/15 animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-8 rounded-[24px] bg-[#F5F2EC] border border-[#C1B5A9]/30 space-y-3">
          <p className="text-sm font-medium text-[#473A2F]">
            Pronto para colocar sua rotina em perfeita ordem?
          </p>
          <div>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#473A2F] text-[#FAF8F5] text-xs font-semibold hover:bg-[#352B23] transition-all shadow-sm"
            >
              <span>Garantir o Ordo por {PRODUCT_INFO.priceCurrent}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
