import React, { useState } from 'react';
import { Camera, Image as ImageIcon, Upload, X, Check } from 'lucide-react';

interface PlaceholderCardProps {
  id: string;
  label: string;
  aspectRatio?: '16:9' | '16:10' | '9:19.5' | '4:3' | '1:1';
  customUrl?: string;
  className?: string;
  onImageChange?: (id: string, url: string | undefined) => void;
  showUploadHelper?: boolean;
}

export const PlaceholderCard: React.FC<PlaceholderCardProps> = ({
  id,
  label,
  aspectRatio = '16:10',
  customUrl,
  className = '',
  onImageChange,
  showUploadHelper = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Map aspect ratio to Tailwind padding/aspect classes
  const aspectClasses: Record<string, string> = {
    '16:9': 'aspect-video',
    '16:10': 'aspect-[16/10]',
    '9:19.5': 'aspect-[9/19.5] max-w-[320px] mx-auto',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImageChange) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageChange(id, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim() && onImageChange) {
      onImageChange(id, inputUrl.trim());
      setIsEditing(false);
      setInputUrl('');
    }
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onImageChange) {
      onImageChange(id, undefined);
    }
  };

  return (
    <div
      className={`relative group rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#C1B5A9]/30 bg-[#F5F2EC] shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${
        aspectClasses[aspectRatio] || 'aspect-[16/10]'
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      aria-label={`Placeholder para ${label}`}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* If custom user image exists, display it with lazy loading & clean object cover */}
      {customUrl ? (
        <div className="relative w-full h-full">
          <img
            src={customUrl}
            alt={label}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#F5F2EC]">
              <div className="w-8 h-8 border-2 border-[#473A2F]/20 border-t-[#473A2F] rounded-full animate-spin" />
            </div>
          )}

          {/* Overlay actions when hovering on custom image */}
          {showUploadHelper && isHovered && (
            <div className="absolute inset-0 bg-[#473A2F]/60 backdrop-blur-xs flex items-center justify-center gap-3 transition-opacity duration-300">
              <span className="text-xs font-medium text-[#FAF8F5] bg-[#473A2F]/80 px-3 py-1.5 rounded-full border border-[#C1B5A9]/40 shadow-sm">
                {label}
              </span>
              <button
                onClick={handleRemoveImage}
                className="p-2 bg-white/90 hover:bg-white text-red-600 rounded-full transition-transform hover:scale-105"
                title="Remover imagem e voltar ao placeholder"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Pristine, Ultra-Minimalist Placeholder UI conforming to user specs */
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 relative selection-none">
          {/* Subtle Notion Mac OS style window header mockup */}
          <div className="flex items-center justify-between border-b border-[#C1B5A9]/20 pb-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#473A2F]/15" />
              <span className="w-3 h-3 rounded-full bg-[#473A2F]/15" />
              <span className="w-3 h-3 rounded-full bg-[#473A2F]/15" />
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/60 border border-[#C1B5A9]/20 text-[11px] font-medium text-[#473A2F]/70">
              <span className="w-2 h-2 rounded-full bg-[#C1B5A9] animate-pulse" />
              <span>Notion Workspace</span>
            </div>
          </div>

          {/* Central Placeholder Label & Icon */}
          <div className="my-auto flex flex-col items-center justify-center text-center p-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/80 border border-[#C1B5A9]/40 shadow-sm flex items-center justify-center text-[#473A2F] mb-4 group-hover:scale-105 transition-transform duration-300">
              <Camera className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.5] text-[#473A2F]" />
            </div>

            <p className="text-sm sm:text-base font-semibold text-[#473A2F] tracking-tight">
              📷 {label}
            </p>
            <p className="text-xs text-[#473A2F]/60 mt-1 max-w-xs font-light">
              Espaço reservado para captura de tela do Notion ({aspectRatio})
            </p>
          </div>

          {/* Bottom decorative Notion grid hint + optional upload action */}
          <div className="flex items-center justify-between pt-3 border-t border-[#C1B5A9]/20">
            <div className="flex items-center space-x-2 text-[11px] text-[#473A2F]/50 font-mono">
              <span>ORDO // TEMPLATE</span>
            </div>

            {showUploadHelper && onImageChange && (
              <div className="relative">
                {isEditing ? (
                  <form
                    onSubmit={handleUrlSubmit}
                    className="flex items-center space-x-2 bg-white p-1 rounded-full border border-[#C1B5A9]/40 shadow-lg z-20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="url"
                      placeholder="Cole o link da imagem..."
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      className="px-3 py-1 text-xs text-[#473A2F] focus:outline-none w-44"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="p-1 bg-[#473A2F] text-white rounded-full hover:bg-[#473A2F]/90"
                      title="Salvar URL"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="p-1 text-[#473A2F]/60 hover:text-[#473A2F]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/70 hover:bg-white text-[11px] font-medium text-[#473A2F] border border-[#C1B5A9]/30 transition-all shadow-2xs">
                      <Upload className="w-3 h-3" />
                      <span>Testar imagem</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
