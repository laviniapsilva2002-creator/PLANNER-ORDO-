import React from 'react';
import { COMPARISON_ROWS, CHECKOUT_URL, PRODUCT_INFO } from '../data/ordoData';
import { X, Check, ArrowUpRight } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Diferenciais Exclusivos
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            Planner comum vs. Ordo | Planner Digital
          </h2>
          <p className="text-sm sm:text-base text-[#473A2F]/75 font-light">
            Entenda por que o Ordo se destaca de templates comuns do mercado.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto overflow-hidden rounded-[28px] border border-[#C1B5A9]/30 bg-white shadow-lg">
          <div className="grid grid-cols-12 bg-[#F5F2EC] p-5 sm:p-6 border-b border-[#C1B5A9]/30 text-xs sm:text-sm font-semibold text-[#473A2F]">
            <div className="col-span-4 sm:col-span-4 font-serif-display">Aspecto</div>
            <div className="col-span-4 sm:col-span-4 text-center text-[#473A2F]/60">
              Planner Comum
            </div>
            <div className="col-span-4 sm:col-span-4 text-center text-[#473A2F] font-bold">
              Ordo | Planner Digital
            </div>
          </div>

          <div className="divide-y divide-[#C1B5A9]/20 text-xs sm:text-sm">
            {COMPARISON_ROWS.map((row, index) => (
              <div key={index} className="grid grid-cols-12 p-5 sm:p-6 items-center hover:bg-[#FBF9F6] transition-colors">
                <div className="col-span-4 font-medium text-[#473A2F] pr-2">
                  {row.feature}
                </div>

                <div className="col-span-4 text-center text-[#473A2F]/60 font-light px-2 flex flex-col sm:flex-row items-center justify-center gap-1">
                  <X className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs">{row.commonPlanner}</span>
                </div>

                <div className="col-span-4 text-center font-medium text-[#473A2F] px-2 flex flex-col sm:flex-row items-center justify-center gap-1 bg-[#F5F2EC]/40 py-2 rounded-xl">
                  <Check className="w-4 h-4 text-[#473A2F] stroke-[2.5] shrink-0" />
                  <span className="text-[11px] sm:text-xs">{row.ordoPlanner}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#473A2F] text-[#FAF8F5] text-sm font-semibold hover:bg-[#352B23] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <span>Escolher o Ordo por apenas {PRODUCT_INFO.priceCurrent}</span>
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};
