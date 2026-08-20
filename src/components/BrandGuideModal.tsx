import { useState } from 'react';
import { X, Copy, Check, Download, Layers, Palette, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface BrandGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BrandGuideModal({ isOpen, onClose }: BrandGuideModalProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const colorPalette = [
    { name: 'Solar Orange (Topo)', hex: '#FF6B00', role: 'Início da curva, calor e energia', rgb: '255, 107, 0' },
    { name: 'Crimson Red (Transição)', hex: '#FF1E56', role: 'Ação, gatilho de mídia & play', rgb: '255, 30, 86' },
    { name: 'Electric Violet (Profundidade)', hex: '#8B5CF6', role: 'Sofisticação e tecnologia streaming', rgb: '139, 92, 246' },
    { name: 'Royal Deep Blue (Base)', hex: '#2563EB', role: 'Estabilidade, foco e contraste', rgb: '37, 99, 235' },
  ];

  const svgCode = `<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ltv-circle" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#FF6B00" />
      <stop offset="34%" stopColor="#FF1E56" />
      <stop offset="68%" stopColor="#8B5CF6" />
      <stop offset="100%" stopColor="#2563EB" />
    </linearGradient>
    <linearGradient id="ltv-play" x1="42" y1="50" x2="74" y2="50" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#FF6B00" />
      <stop offset="100%" stopColor="#FF1E56" />
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#ltv-circle)" />
  <!-- Botão Play deslocado opticamente para a direita -->
  <path d="M44 32.2C44 30.5 45.9 29.4 47.4 30.3L72.2 48.1C73.6 49.0 73.6 51.0 72.2 51.9L47.4 69.7C45.9 70.6 44 69.5 44 67.8V32.2Z" fill="#FFFFFF" />
  <path d="M46 35.5C46 34.4 47.2 33.7 48.2 34.3L68.8 49.0C69.7 49.6 69.7 50.4 68.8 51.0L48.2 65.7C47.2 66.3 46 65.6 46 64.5V35.5Z" fill="url(#ltv-play)" />
</svg>`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const downloadSvg = () => {
    const blob = new Blob([svgCode], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leandro-tv-symbol.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#0e131f] border border-[#FF6B00]/40 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-[0_0_60px_rgba(255,107,0,0.2)] text-white animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <BrandLogo variant="symbol" size="md" />
            <div>
              <h2 className="text-xl font-black font-display text-white">Manual de Identidade Visual</h2>
              <p className="text-xs font-mono text-slate-400">Diretrizes de Marca, Curva de Gradiente & Vetores</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-6 space-y-8">
          
          {/* Section 1: Logo Variations & Applications */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-[#FF6B00]" />
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-200">
                1. Versões Oficiais do Logotipo
              </h3>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {/* Variation A: Light Container */}
              <div className="bg-white p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 shadow-md">
                <BrandLogo variant="full" size="lg" className="[&_span]:!text-slate-900" />
                <span className="text-[11px] font-mono text-slate-600 font-bold">
                  Aplicação em Fundo Claro (Puro)
                </span>
              </div>

              {/* Variation B: Dark Luxury Canvas */}
              <div className="bg-[#07090e] border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
                <BrandLogo variant="full" size="lg" />
                <span className="text-[11px] font-mono text-slate-400 font-bold">
                  Aplicação Padrão (Dark Mode)
                </span>
              </div>

              {/* Variation C: Monochromatic & Badge */}
              <div className="bg-[#131927] border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
                <div className="flex items-center gap-3">
                  <BrandLogo variant="mono" size="md" className="text-[#FF6B00]" />
                  <BrandLogo variant="badge" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 font-bold">
                  Selo Monocromático & Favicon
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Color Palette Tokens */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-4 h-4 text-[#FF1E56]" />
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-200">
                2. Paleta Cromática da Curva do Gradiente
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {colorPalette.map(color => (
                <div
                  key={color.hex}
                  className="bg-[#131927] border border-white/10 rounded-2xl p-3.5 space-y-2 cursor-pointer hover:border-[#FF6B00]/50 transition-all"
                  onClick={() => copyToClipboard(color.hex, color.hex)}
                >
                  <div
                    className="w-full h-14 rounded-xl shadow-inner border border-white/20"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-white">{color.hex}</span>
                      {copiedCode === color.hex ? (
                        <Check className="w-3.5 h-3.5 text-[#06d6a0]" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400 opacity-60" />
                      )}
                    </div>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">{color.name}</p>
                    <p className="text-[9px] text-slate-500 font-mono mt-1">{color.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Design Rules & Protection */}
          <div className="bg-[#131927] border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                3. Regras de Uso & Preservação do Símbolo
              </h4>
            </div>

            <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside font-sans">
              <li>
                <strong className="text-white">Deslocamento Óptico do Play:</strong> O botão de play dentro do círculo é ligeiramente deslocado para a direita (+4% no eixo X) para perfeito equilíbrio visual.
              </li>
              <li>
                <strong className="text-white">Gradiente Contínuo:</strong> Não inverta nem altere a sequência da curva (Laranja no topo, Vermelho e Roxo no centro, Azul na base).
              </li>
              <li>
                <strong className="text-white">Área de Respiro:</strong> Mantenha margem de segurança mínima equivalente a 25% do diâmetro do círculo ao redor do símbolo.
              </li>
              <li>
                <strong className="text-white">Sem Distorção:</strong> Redimensionar mantendo proporção restrita de 1:1. Proibido esticar, aplicar sombras excessivas ou rotacionar o símbolo.
              </li>
            </ul>
          </div>

          {/* Section 4: Export Assets */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <button
              onClick={() => copyToClipboard(svgCode, 'svgCode')}
              className="bg-[#1e293b] hover:bg-[#334155] text-white font-mono text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              {copiedCode === 'svgCode' ? <Check className="w-4 h-4 text-[#06d6a0]" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode === 'svgCode' ? 'SVG Copiado!' : 'Copiar Código SVG'}</span>
            </button>

            <button
              onClick={downloadSvg}
              className="btn-brand-primary px-5 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Baixar Arquivo SVG Oficial</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
