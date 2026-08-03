import React from 'react';
import { TIMELINE_STEPS } from '../data/ordoData';
import { ShoppingBag, Mail, Copy, Check } from 'lucide-react';

const stepIcons: Record<string, React.ReactNode> = {
  ShoppingBag: <ShoppingBag className="w-5 h-5 stroke-[1.5]" />,
  Mail: <Mail className="w-5 h-5 stroke-[1.5]" />,
  Copy: <Copy className="w-5 h-5 stroke-[1.5]" />,
  Check: <Check className="w-5 h-5 stroke-[1.5]" />,
};

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Passo a Passo Simples
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            Como funciona a duplicação
          </h2>
          <p className="text-sm sm:text-base text-[#473A2F]/75 font-light">
            Em menos de 2 minutos você terá todo o sistema Ordo funcionando na sua conta do Notion.
          </p>
        </div>

        {/* Timeline Desktop & Mobile */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {TIMELINE_STEPS.map((stepItem, index) => (
            <div
              key={stepItem.step}
              className="relative bg-white p-7 rounded-[24px] border border-[#C1B5A9]/30 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif-display text-3xl font-bold text-[#C1B5A9]">
                    {stepItem.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center">
                    {stepIcons[stepItem.iconName]}
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-[#C1B5A9] uppercase tracking-wider block mb-1">
                  {stepItem.subtitle}
                </span>
                <h3 className="font-serif-display text-xl font-medium text-[#473A2F] mb-2">
                  {stepItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#473A2F]/70 font-light leading-relaxed">
                  {stepItem.description}
                </p>
              </div>

              {index < TIMELINE_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 z-10 text-[#C1B5A9]">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
