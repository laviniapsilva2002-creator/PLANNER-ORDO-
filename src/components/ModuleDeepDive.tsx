import React from 'react';
import { MODULE_DEEP_DIVE, CHECKOUT_URL, PRODUCT_INFO } from '../data/ordoData';
import { PlaceholderCard } from './PlaceholderCard';
import { Check, ArrowUpRight } from 'lucide-react';

interface ModuleDeepDiveProps {
  customImages?: Record<string, string>;
  onImageChange?: (id: string, url: string | undefined) => void;
}

export const ModuleDeepDive: React.FC<ModuleDeepDiveProps> = ({
  customImages,
  onImageChange,
}) => {
  return (
    <section id="modulos" className="py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Detalhamento Completo
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            Conheça o Ordo por dentro
          </h2>
          <p className="text-base text-[#473A2F]/75 font-light">
            Navegue pelos 10 módulos do sistema e entenda como cada ambiente foi pensado para trazer clareza e paz para o seu dia a dia.
          </p>
        </div>

        {/* Alternating Modules List */}
        <div className="space-y-28">
          {MODULE_DEEP_DIVE.map((module, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={module.id}
                id={`module-${module.id}`}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Image / Placeholder Side */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="p-2 sm:p-3 rounded-[30px] bg-white border border-[#C1B5A9]/30 shadow-xl">
                    <PlaceholderCard
                      id={module.placeholderId}
                      label={module.placeholderLabel}
                      aspectRatio={module.placeholderAspect}
                      customUrl={customImages?.[module.placeholderId]}
                      onImageChange={onImageChange}
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-serif-display text-4xl font-bold text-[#C1B5A9]">
                      {module.number}
                    </span>
                    <span className="w-8 h-[1px] bg-[#C1B5A9]/40" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#473A2F]/70">
                      {module.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#473A2F] leading-tight">
                    {module.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#473A2F]/80 leading-relaxed font-light">
                    {module.description}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {module.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start space-x-3 text-xs sm:text-sm text-[#473A2F]/90">
                        <div className="w-5 h-5 rounded-full bg-[#F5F2EC] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-[#473A2F] stroke-[2.5]" />
                        </div>
                        <span className="font-light">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <a
                      href={CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-xs font-semibold text-[#473A2F] hover:text-[#352B23] border-b border-[#473A2F] pb-1 transition-colors group"
                    >
                      <span>Garantir o Ordo por {PRODUCT_INFO.priceCurrent}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
