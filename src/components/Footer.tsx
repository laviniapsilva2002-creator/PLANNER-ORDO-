import React from 'react';
import { PRODUCT_INFO, INSTAGRAM_URL, AUTHOR_INFO, CHECKOUT_URL } from '../data/ordoData';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#3A3027] text-[#FAF8F5] pt-16 pb-12 border-t border-[#473A2F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#C1B5A9]/20">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] text-[#473A2F] flex items-center justify-center font-serif-display font-bold text-lg">
                O
              </div>
              <span className="font-serif-display font-semibold text-xl text-white">
                {PRODUCT_INFO.name}
              </span>
            </div>
            <p className="text-xs text-[#C1B5A9] font-light max-w-sm leading-relaxed">
              O sistema definitivo no Notion desenvolvido por {AUTHOR_INFO.name} para reunir toda a sua organização em um único lugar estético e funcional.
            </p>
            <div className="pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs text-[#C1B5A9] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@laviperin</span>
              </a>
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C1B5A9]">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF8F5]/80 font-light">
              <li>
                <a href="#por-que-o-ordo" className="hover:text-white transition-colors">
                  Por que o Ordo
                </a>
              </li>
              <li>
                <a href="#recursos" className="hover:text-white transition-colors">
                  Recursos
                </a>
              </li>
              <li>
                <a href="#modulos" className="hover:text-white transition-colors">
                  Módulos
                </a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#para-quem-e" className="hover:text-white transition-colors">
                  Para Quem É
                </a>
              </li>
              <li>
                <a href="#criado-por" className="hover:text-white transition-colors">
                  Criado por
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Checkout & Legal Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C1B5A9]">
              Adquira o Seu
            </h4>
            <p className="text-xs text-[#C1B5A9] font-light">
              Pagamento único de R$ 49,90 com acesso vitalício imediato via Hotmart.
            </p>
            <div>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#FAF8F5] text-[#473A2F] text-xs font-semibold hover:bg-white transition-all shadow-sm"
              >
                <span>Garantir o Ordo por R$ 49,90</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Notion disclaimer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#C1B5A9]/70 font-light">
          <p>
            © {new Date().getFullYear()} Ordo | Planner Digital. Todos os direitos reservados. Criado por {AUTHOR_INFO.name}.
          </p>
          <p className="text-center sm:text-right max-w-md">
            Notion® é marca registrada da Notion Labs, Inc. O Ordo é um template e sistema independente criado para ser utilizado na plataforma Notion.
          </p>
        </div>
      </div>
    </footer>
  );
};
