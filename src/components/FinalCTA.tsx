import React from 'react';
import { CHECKOUT_URL, PRODUCT_INFO } from '../data/ordoData';
import { PlaceholderCard } from './PlaceholderCard';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  customImages?: Record<string, string>;
  onImageChange?: (id: string, url: string | undefined) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  customImages,
  onImageChange,
}) => {
  return (
    <section className="py-24 bg-[#473A2F] text-[#FAF8F5] relative overflow-hidden">
      {/* Background subtle light radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-[#C1B5A9]/10 pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-[#C1B5A9] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#C1B5A9]" />
            <span>Transforme sua rotina hoje mesmo</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-white">
            A sua vida em perfeita ordem.
          </h2>

          <p className="text-base sm:text-lg text-[#C1B5A9] font-light italic max-w-2xl mx-auto">
            "Organização não é sobre fazer mais, mas sobre viver com mais intenção."
          </p>

          {/* Screenshot Placeholder for CTA Final */}
          <div className="max-w-3xl mx-auto my-8 p-2 rounded-[28px] bg-white/10 border border-white/20 shadow-2xl backdrop-blur-xs">
            <PlaceholderCard
              id="cta_final"
              label="CTA Final — Visão Panorâmica do Ordo"
              aspectRatio="16:9"
              customUrl={customImages?.['cta_final']}
              onImageChange={onImageChange}
            />
          </div>

          {/* Pricing Box */}
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 bg-white/10 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/20">
            <div className="text-left sm:text-right">
              <span className="text-xs text-[#C1B5A9] line-through block">
                De {PRODUCT_INFO.priceOriginal}
              </span>
              <span className="text-xs text-white/80">por apenas</span>
            </div>
            <div className="font-serif-display text-4xl font-bold text-white">
              {PRODUCT_INFO.priceCurrent}
            </div>
          </div>

          {/* Buy Button */}
          <div>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-[#FAF8F5] text-[#473A2F] text-base font-bold hover:bg-white transition-all duration-300 shadow-2xl hover:scale-105 transform"
            >
              <span>Garantir o Ordo Agora</span>
              <ArrowRight className="w-5 h-5 ml-3 stroke-[2.5]" />
            </a>
          </div>

          <p className="text-xs text-[#C1B5A9]/80 flex items-center justify-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C1B5A9]" />
            <span>{PRODUCT_INFO.paymentMethodText}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
