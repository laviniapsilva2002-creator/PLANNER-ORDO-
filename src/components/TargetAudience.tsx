import React from 'react';
import { TARGET_AUDIENCE } from '../data/ordoData';
import {
  Sun,
  Repeat,
  Calendar,
  TrendingUp,
  Book,
  Tv,
  Edit3,
  Maximize2,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sun: <Sun className="w-5 h-5 stroke-[1.5]" />,
  Repeat: <Repeat className="w-5 h-5 stroke-[1.5]" />,
  Calendar: <Calendar className="w-5 h-5 stroke-[1.5]" />,
  TrendingUp: <TrendingUp className="w-5 h-5 stroke-[1.5]" />,
  Book: <Book className="w-5 h-5 stroke-[1.5]" />,
  Tv: <Tv className="w-5 h-5 stroke-[1.5]" />,
  Edit3: <Edit3 className="w-5 h-5 stroke-[1.5]" />,
  Maximize2: <Maximize2 className="w-5 h-5 stroke-[1.5]" />,
};

export const TargetAudienceSection: React.FC = () => {
  return (
    <section id="para-quem-e" className="py-24 bg-[#F5F2EC] border-y border-[#C1B5A9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            Para Quem Foi Feito
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            O Ordo é ideal para você se...
          </h2>
          <p className="text-sm sm:text-base text-[#473A2F]/75 font-light">
            Desenvolvido para pessoas que valorizam simplicidade, estética e rotinas funcionais.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TARGET_AUDIENCE.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-[22px] border border-[#C1B5A9]/30 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-4">
                  {iconMap[item.iconName] || <Sun className="w-5 h-5" />}
                </div>
                <h3 className="font-serif-display text-base font-medium text-[#473A2F] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#473A2F]/70 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
