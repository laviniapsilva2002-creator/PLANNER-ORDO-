import React from 'react';
import { Sparkles, Compass, Shield, HeartHandshake } from 'lucide-react';

export const WhyOrdo: React.FC = () => {
  return (
    <section id="por-que-o-ordo" className="py-20 bg-[#F5F2EC] relative border-y border-[#C1B5A9]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
            A Filosofia por Trás do Sistema
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-normal text-[#473A2F]">
            Não é apenas um template. <br className="hidden sm:inline" /> É o seu sistema de vida no Notion.
          </h2>
          <p className="text-base text-[#473A2F]/80 leading-relaxed font-light pt-2">
            Muitas pessoas tentam se organizar utilizando vários cadernos, notas soltas e aplicativos desconectados. O resultado é o esgotamento mental e a procrastinação. O Ordo foi desenhado para eliminar essa fragmentação.
          </p>
        </div>

        {/* 3 Core Conceptual Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-[24px] border border-[#C1B5A9]/30 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-6">
              <Compass className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif-display text-xl font-medium text-[#473A2F] mb-3">
              Intenção & Clareza
            </h3>
            <p className="text-sm text-[#473A2F]/75 font-light leading-relaxed">
              Organização não é sobre fazer mais em menos tempo, mas sobre viver com clareza intencional, priorizando o que realmente importa na sua rotina.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[24px] border border-[#C1B5A9]/30 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif-display text-xl font-medium text-[#473A2F] mb-3">
              Estética & Calma
            </h3>
            <p className="text-sm text-[#473A2F]/75 font-light leading-relaxed">
              Uma paleta em tons neutros quentes (#473A2F e #C1B5A9) sem elementos poluídos. Abrir o Notion passa a ser um momento de satisfação diária.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[24px] border border-[#C1B5A9]/30 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F2EC] text-[#473A2F] flex items-center justify-center mb-6">
              <HeartHandshake className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif-display text-xl font-medium text-[#473A2F] mb-3">
              Praticidade em 1 Clique
            </h3>
            <p className="text-sm text-[#473A2F]/75 font-light leading-relaxed">
              Sem fórmulas quebradas ou tutoriais exaustivos. O Ordo já vem pronto para você duplicar para o seu workspace e começar imediatamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
