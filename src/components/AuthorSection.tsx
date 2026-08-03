import React from 'react';
import { AUTHOR_INFO, INSTAGRAM_URL } from '../data/ordoData';
import { PlaceholderCard } from './PlaceholderCard';
import { Instagram, Heart } from 'lucide-react';

interface AuthorSectionProps {
  customImages?: Record<string, string>;
  onImageChange?: (id: string, url: string | undefined) => void;
}

export const AuthorSection: React.FC<AuthorSectionProps> = ({
  customImages,
  onImageChange,
}) => {
  return (
    <section id="criado-por" className="py-24 bg-[#F5F2EC] border-y border-[#C1B5A9]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-[32px] p-8 sm:p-12 border border-[#C1B5A9]/30 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Author Photo Placeholder / Avatar */}
            <div className="md:col-span-5">
              <div className="relative p-2 rounded-[28px] bg-[#FAF8F5] border border-[#C1B5A9]/30 shadow-md">
                <PlaceholderCard
                  id="autor_foto"
                  label="Foto de Lavínia Perin"
                  aspectRatio="1:1"
                  customUrl={customImages?.['autor_foto']}
                  onImageChange={onImageChange}
                />
              </div>
            </div>

            {/* Author Bio Copy (EXACT TEXT) */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C1B5A9]">
                  Criado por
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#473A2F]">
                  {AUTHOR_INFO.name}
                </h2>
                <p className="text-xs text-[#473A2F]/60 font-medium">
                  {AUTHOR_INFO.role}
                </p>
              </div>

              {/* Exact Text Content */}
              <div className="space-y-4 text-sm sm:text-base text-[#473A2F]/85 font-light leading-relaxed border-t border-[#C1B5A9]/20 pt-4">
                {AUTHOR_INFO.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Instagram CTA */}
              <div className="pt-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#473A2F] text-[#FAF8F5] text-xs font-semibold hover:bg-[#352B23] transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <Instagram className="w-4 h-4 text-[#C1B5A9]" />
                  <span>Seguir no Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
