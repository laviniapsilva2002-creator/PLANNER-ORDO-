import React, { useState } from 'react';
import { Image, Upload, Trash2, X, Sliders, Check, Info } from 'lucide-react';

interface ScreenshotManagerDrawerProps {
  customImages: Record<string, string>;
  onImageChange: (id: string, url: string | undefined) => void;
  onResetAll: () => void;
}

const placeholdersList = [
  { id: 'hero_principal', label: '📷 Hero Principal' },
  { id: 'dashboard_principal', label: '📷 Dashboard Principal' },
  { id: 'uso_pelo_celular', label: '📷 Uso pelo Celular' },
  { id: 'habitos', label: '📷 Hábitos' },
  { id: 'planejamento_mensal', label: '📷 Planejamento Mensal' },
  { id: 'planejamento_anual', label: '📷 Planejamento Anual' },
  { id: 'financas', label: '📷 Finanças' },
  { id: 'livros', label: '📷 Livros' },
  { id: 'midias', label: '📷 Mídias' },
  { id: 'anotacoes', label: '📷 Anotações' },
  { id: 'receitas', label: '📷 Receitas' },
  { id: 'cta_final', label: '📷 CTA Final' },
  { id: 'autor_foto', label: '📷 Foto de Lavínia Perin' },
];

export const ScreenshotManagerDrawer: React.FC<ScreenshotManagerDrawerProps> = ({
  customImages,
  onImageChange,
  onResetAll,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeCount = Object.keys(customImages).filter((k) => customImages[k]).length;

  const handleFileUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageChange(id, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Floating Trigger Button in bottom right */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#473A2F] text-[#FAF8F5] px-4 py-3 rounded-full shadow-2xl border border-[#C1B5A9]/40 flex items-center space-x-2.5 hover:bg-[#352B23] transition-all duration-300 hover:scale-105"
        title="Gerenciador de Capturas do Notion"
      >
        <Sliders className="w-4 h-4 text-[#C1B5A9]" />
        <span className="text-xs font-semibold">Testar Capturas do Notion</span>
        {activeCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-[#C1B5A9] text-[#473A2F] text-[10px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col justify-between border-l border-[#C1B5A9]/30">
            {/* Header */}
            <div className="p-6 border-b border-[#C1B5A9]/20 flex items-center justify-between bg-white">
              <div className="flex items-center space-x-2">
                <Image className="w-5 h-5 text-[#473A2F]" />
                <h3 className="font-serif-display font-semibold text-lg text-[#473A2F]">
                  Gerenciador de Capturas
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#473A2F]/60 hover:text-[#473A2F] rounded-full hover:bg-[#F5F2EC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="bg-white p-4 rounded-xl border border-[#C1B5A9]/25 text-xs text-[#473A2F]/80 space-y-2">
                <div className="flex items-center space-x-2 text-[#473A2F] font-semibold">
                  <Info className="w-4 h-4 text-[#C1B5A9]" />
                  <span>Substituição em tempo real</span>
                </div>
                <p className="font-light">
                  Faça o upload das suas capturas reais do Notion para visualizar a Landing Page com suas imagens prontas. Se nada for carregado, os placeholders minimalistas continuam ativos.
                </p>
              </div>

              <div className="space-y-3">
                {placeholdersList.map((item) => {
                  const hasImage = Boolean(customImages[item.id]);

                  return (
                    <div
                      key={item.id}
                      className="bg-white p-3.5 rounded-xl border border-[#C1B5A9]/20 flex items-center justify-between shadow-2xs"
                    >
                      <div className="flex items-center space-x-3 overflow-hidden">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                            hasImage
                              ? 'bg-green-100 text-green-800'
                              : 'bg-[#F5F2EC] text-[#473A2F]/60'
                          }`}
                        >
                          {hasImage ? <Check className="w-4 h-4" /> : <Image className="w-4 h-4" />}
                        </div>
                        <span className="text-xs font-medium text-[#473A2F] truncate">
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {hasImage && (
                          <button
                            onClick={() => onImageChange(item.id, undefined)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remover e usar placeholder"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <label className="cursor-pointer p-1.5 bg-[#473A2F] text-white hover:bg-[#352B23] rounded-lg transition-colors inline-flex items-center space-x-1">
                          <Upload className="w-3.5 h-3.5" />
                          <span className="text-[11px] font-medium pr-1">
                            {hasImage ? 'Trocar' : 'Enviar'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(item.id, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-[#C1B5A9]/20 bg-white flex items-center justify-between">
              <button
                onClick={onResetAll}
                className="text-xs text-red-600 hover:text-red-700 font-medium hover:underline flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Restaurar todos os placeholders</span>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 bg-[#473A2F] text-white text-xs font-semibold rounded-full hover:bg-[#352B23]"
              >
                Concluído
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
