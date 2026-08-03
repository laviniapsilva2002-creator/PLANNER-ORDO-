import React from 'react';
import { QUICK_FEATURES } from '../data/ordoData';
import {
  LayoutGrid,
  Smartphone,
  CheckCircle2,
  CalendarDays,
  Sparkles,
  Wallet,
  BookOpen,
  Film,
  UtensilsCrossed,
  FileText,
  ArrowDownRight,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  LayoutGrid: <LayoutGrid className="w-6 h-6 stroke-[1.5]" />,
  Smartphone: <Smartphone className="w-6 h-6 stroke-[1.5]" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />,
  CalendarDays: <CalendarDays className="w-6 h-6 stroke-[1.5]" />,
  Sparkles: <Sparkles className="w-6 h-6 stroke-[1.5]" />,
  Wallet: <Wallet className="w-6 h-6 stroke-[1.5]" />,
  BookOpen: <BookOpen className="w-6 h-6 stroke-[1.5]" />,
  Film: <Film className="w-6 h-6 stroke-[1.5]" />,
  UtensilsCrossed: <UtensilsCrossed className="w-6 h-6 stroke-[1.5]" />,
  FileText: <FileText className="w-6 h-6 stroke-[1.5]" />,
};

export const FeaturesGrid: React.FC = () => {
  return (
    <section id="recursos" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Visão Geral dos Recursos
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            10 módulos integrados para centralizar sua rotina
          </h2>
          <p className="text-sm sm:text-base text-[#473A2F]/75 font-light">
            Cada área foi planejada para responder às necessidades reais do seu dia a dia.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {QUICK_FEATURES.map((feature) => (
            <a
              key={feature.id}
              href={`#module-${feature.id}`}
              className="group bg-white p-6 rounded-[22px] border border-[#C1B5A9]/25 shadow-xs hover:shadow-md hover:border-[#473A2F]/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {iconMap[feature.iconName] || <Sparkles className="w-5 h-5" />}
                </div>
                <h3 className="font-serif-display text-lg font-medium text-[#473A2F] mb-1.5 group-hover:text-[#473A2F] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#473A2F]/70 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#C1B5A9]/15 flex items-center justify-between text-[11px] font-medium text-[#C1B5A9] group-hover:text-[#473A2F] transition-colors">
                <span>Ver detalhes</span>
                <ArrowDownRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
