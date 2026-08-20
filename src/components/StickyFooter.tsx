import { Zap, ShieldCheck, Play, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface StickyFooterProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function StickyFooter({ onOpenTestModal }: StickyFooterProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0e131f]/95 backdrop-blur-xl border-t border-white/10 px-3 sm:px-4 py-2.5 sm:py-3 shadow-[0_-4px_25px_rgba(0,0,0,0.6)] pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left Status */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <BrandLogo variant="symbol" size="sm" customSize={24} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-sm text-white truncate">
              <span className="truncate">Leandro TV 4K</span>
              <span className="bg-[#FF6B00]/20 text-[#FF6B00] text-[8px] sm:text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border border-[#FF6B00]/30 shrink-0">
                P2P ATIVO
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-slate-400 font-mono hidden sm:block truncate">
              +180.000 conteúdos • Zero travamentos
            </p>
          </div>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              if (window.trackCtaClick) window.trackCtaClick('StickyBottom_Trial', 'Free');
              onOpenTestModal('Teste Grátis 1H Barra Fixa');
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold text-slate-200 transition-all cursor-pointer min-h-[40px]"
          >
            <span>Teste Grátis 1H</span>
          </button>

          <button
            onClick={() => {
              if (window.trackCtaClick) window.trackCtaClick('StickyBottom_Buy', 'R$29,90');
              onOpenTestModal('Plano Mensal VIP R$29,90');
            }}
            className="btn-brand-primary px-3 sm:px-4 py-2 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95 min-h-[40px]"
          >
            <Zap className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-white" />
            <span>Assinar R$ 29,90</span>
            <ArrowRight className="w-3.5 h-3.5 hidden md:inline" />
          </button>
        </div>

      </div>
    </div>
  );
}
