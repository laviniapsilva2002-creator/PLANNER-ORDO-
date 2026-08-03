import React from 'react';
import { CHECKOUT_URL, PRODUCT_INFO, QUICK_INDICATORS } from '../data/ordoData';
import { PlaceholderCard } from './PlaceholderCard';
import { Check, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroProps {
  customImages?: Record<string, string>;
  onImageChange?: (id: string, url: string | undefined) => void;
}

export const Hero: React.FC<HeroProps> = ({ customImages, onImageChange }) => {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-[#FAF8F5]">
      {/* Decorative background subtle ambient gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#F5F2EC]/80 via-[#F5F2EC]/30 to-transparent pointer-events-none rounded-b-full blur-3xl opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Tag / Announcement Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C1B5A9]/40 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#473A2F]" />
            <span className="text-xs font-semibold text-[#473A2F] tracking-wide">
              Planner Digital para Notion
            </span>
            <span className="text-[#C1B5A9]">•</span>
            <span className="text-xs text-[#473A2F]/70 font-medium">Por Lavínia Perin</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal text-[#473A2F] leading-[1.15] tracking-tight">
            Centralize toda a sua vida em um único lugar.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#473A2F]/80 leading-relaxed font-light max-w-2xl mx-auto">
            {PRODUCT_INFO.description}
          </p>

          {/* Indicators Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-medium text-[#473A2F]/90">
            {QUICK_INDICATORS.map((indicator, i) => (
              <div key={i} className="flex items-center space-x-1.5 bg-white/60 px-3 py-1 rounded-full border border-[#C1B5A9]/20 shadow-2xs">
                <Check className="w-4 h-4 text-[#473A2F] stroke-[2.5]" />
                <span>{indicator}</span>
              </div>
            ))}
          </div>

          {/* Price & CTA Block */}
          <div className="pt-4 flex flex-col items-center justify-center space-y-4">
            <div className="flex items-baseline space-x-3 bg-white/90 border border-[#C1B5A9]/30 px-6 py-2.5 rounded-2xl shadow-xs">
              <span className="text-xs sm:text-sm text-[#473A2F]/60 line-through">
                De {PRODUCT_INFO.priceOriginal}
              </span>
              <span className="text-xs sm:text-sm text-[#473A2F]/80">por apenas</span>
              <span className="text-2xl sm:text-3xl font-serif-display font-bold text-[#473A2F]">
                {PRODUCT_INFO.priceCurrent}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#473A2F] text-[#FAF8F5] text-sm sm:text-base font-semibold hover:bg-[#352B23] transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span>Garantir o Ordo Agora</span>
                <ArrowRight className="w-4 h-4 ml-2.5 stroke-[2.5]" />
              </a>

              <a
                href="#modulos"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full bg-white text-[#473A2F] text-sm sm:text-base font-medium border border-[#C1B5A9]/40 hover:bg-[#F5F2EC] transition-all duration-300"
              >
                <span>Ver Recursos</span>
              </a>
            </div>

            <p className="text-[11px] text-[#473A2F]/60 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C1B5A9]" />
              <span>{PRODUCT_INFO.paymentMethodText}</span>
            </p>
          </div>
        </div>

        {/* Hero Main Screenshot Placeholder */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto">
          <div className="relative p-2 sm:p-4 rounded-[32px] bg-white/80 border border-[#C1B5A9]/30 shadow-2xl backdrop-blur-xs">
            <PlaceholderCard
              id="hero_principal"
              label="Hero Principal — Dashboard do Notion"
              aspectRatio="16:9"
              customUrl={customImages?.['hero_principal']}
              onImageChange={onImageChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
