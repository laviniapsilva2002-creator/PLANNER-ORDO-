import React from 'react';
import { LIFE_BENEFITS } from '../data/ordoData';
import {
  Layout,
  Target,
  Compass,
  Activity,
  Clock,
  Layers,
  Feather,
  Zap,
} from 'lucide-react';

const benefitIcons: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6 stroke-[1.5]" />,
  Target: <Target className="w-6 h-6 stroke-[1.5]" />,
  Compass: <Compass className="w-6 h-6 stroke-[1.5]" />,
  Activity: <Activity className="w-6 h-6 stroke-[1.5]" />,
  Clock: <Clock className="w-6 h-6 stroke-[1.5]" />,
  Layers: <Layers className="w-6 h-6 stroke-[1.5]" />,
  Feather: <Feather className="w-6 h-6 stroke-[1.5]" />,
  Zap: <Zap className="w-6 h-6 stroke-[1.5]" />,
};

export const Benefits: React.FC = () => {
  return (
    <section id="beneficios" className="py-24 bg-[#F5F2EC] border-y border-[#C1B5A9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Transformação Diária
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            O que você ganha com o Ordo
          </h2>
          <p className="text-sm sm:text-base text-[#473A2F]/75 font-light">
            Mais do que organizar páginas, o Ordo devolve paz de espírito e foco no que importa.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LIFE_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white p-7 rounded-[24px] border border-[#C1B5A9]/30 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-5">
                {benefitIcons[benefit.iconName] || <Zap className="w-6 h-6 stroke-[1.5]" />}
              </div>
              <h3 className="font-serif-display text-lg font-medium text-[#473A2F] mb-2">
                {benefit.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#473A2F]/70 font-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
