import { useState } from 'react';
import { Tv, ShieldCheck, Zap, Menu, X, Code2, Play, Calculator, Settings2, Sparkles, Palette } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  onOpenTestModal: () => void;
  showCodeViewer: boolean;
  setShowCodeViewer: (val: boolean) => void;
  onOpenBrandGuide: () => void;
}

export default function Navbar({ onOpenTestModal, showCodeViewer, setShowCodeViewer, onOpenBrandGuide }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-[#07090e]/95 backdrop-blur-xl border-b border-white/10 sticky top-[41px] z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Logo with Pure Vector Emblem and Expanded Typography */}
        <a href="#" className="flex items-center group cursor-pointer">
          <BrandLogo variant="full" size="md" />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#demo-player" className="hover:text-[#FF6B00] transition-colors flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#FF1E56] animate-pulse" />
            <span>Player 4K</span>
          </a>
          <a href="#canais" className="hover:text-[#FF6B00] transition-colors">Canais & VOD</a>
          <a href="#calculadora-economia" className="hover:text-[#FF6B00] transition-colors flex items-center gap-1">
            <Calculator className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Economia</span>
          </a>
          <a href="#precos" className="hover:text-[#FF1E56] transition-colors flex items-center gap-1">
            <span>Planos</span>
            <span className="bg-[#FF1E56]/20 text-[#FF1E56] text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">R$29,90</span>
          </a>
          <a href="#benchmark" className="hover:text-[#8B5CF6] transition-colors">Anti-Trava</a>
          <a href="#configurador" className="hover:text-slate-100 transition-colors flex items-center gap-1">
            <Settings2 className="w-3.5 h-3.5 text-slate-400" />
            <span>Apps & DNS</span>
          </a>
          <a href="#faq" className="hover:text-slate-100 transition-colors">FAQ</a>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          
          {/* Brand Guide / SVG Assets Trigger */}
          <button
            onClick={onOpenBrandGuide}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Ver manual de identidade e exportar SVG"
          >
            <Palette className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>Manual & SVG</span>
          </button>

          {/* Next.js Code Toggle Button */}
          <button
            onClick={() => setShowCodeViewer(!showCodeViewer)}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono font-semibold transition-all cursor-pointer ${
              showCodeViewer 
                ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#8B5CF6]' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
            }`}
            title="Ver arquitetura Next.js 14 App Router"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showCodeViewer ? 'Ocultar Código' : 'Next.js 14'}</span>
          </button>

          {/* Primary Brand CTA */}
          <button
            onClick={() => {
              if (window.trackCtaClick) window.trackCtaClick('NavbarCTA', 'R$29,90');
              onOpenTestModal();
            }}
            className="btn-brand-primary px-4 py-2 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer font-bold active:scale-95"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Teste 1H Grátis</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-slate-300 hover:text-white p-2 cursor-pointer"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0e131f] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 font-medium text-sm">
          <a 
            href="#demo-player" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#FF6B00] font-bold py-1.5 flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-[#FF6B00]" />
            <span>Player Simulador 4K</span>
          </a>
          <a 
            href="#canais" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-[#FF6B00] py-1.5"
          >
            Canais & Filmes
          </a>
          <a 
            href="#calculadora-economia" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[#FF6B00] font-bold py-1.5 flex items-center justify-between"
          >
            <span>Calculadora de Economia</span>
            <span className="bg-[#FF6B00]/20 text-[#FF6B00] text-xs px-2 py-0.5 rounded font-mono">-90% OFF</span>
          </a>
          <a 
            href="#precos" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white font-bold py-1.5 flex items-center justify-between"
          >
            <span>Assinar Plano R$29,90/mês</span>
            <span className="bg-[#FF1E56] text-white text-xs px-2 py-0.5 rounded font-mono">MAIS VENDIDO</span>
          </a>
          <a 
            href="#benchmark" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white py-1.5"
          >
            Radar Anti-Trava CDN
          </a>
          <a 
            href="#configurador" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white py-1.5"
          >
            Configurador de Apps & DNS
          </a>
          <a 
            href="#faq" 
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-300 hover:text-white py-1.5"
          >
            Perguntas Frequentes
          </a>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenBrandGuide();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-[#131927] border border-white/10 text-slate-200 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center justify-center gap-2"
            >
              <Palette className="w-4 h-4 text-[#FF6B00]" />
              <span>Ver Manual de Marca & SVG</span>
            </button>
            <button
              onClick={() => {
                setShowCodeViewer(!showCodeViewer);
                setMobileMenuOpen(false);
              }}
              className="w-full bg-[#07090e] border border-white/10 text-[#8B5CF6] py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center justify-center gap-2"
            >
              <Code2 className="w-4 h-4" />
              <span>{showCodeViewer ? 'Sair do Modo Código' : 'Ver Estrutura Next.js 14'}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTestModal();
              }}
              className="w-full btn-brand-primary py-3 rounded-xl text-center font-bold"
            >
              Solicitar Teste Grátis de 1 Hora
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
