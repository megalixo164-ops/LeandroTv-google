import { useState, useEffect } from 'react';
import { Zap, Clock, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface StickyBarProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function StickyBar({ onOpenTestModal }: StickyBarProps) {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 14, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div 
      id="top-sticky-announcement"
      className="bg-[#0e131f] border-b border-[#FF6B00]/30 py-2.5 px-4 text-xs md:text-sm text-slate-200 sticky top-0 z-50 shadow-lg backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 font-medium">
          <BrandLogo variant="symbol" size="sm" customSize={16} />
          <span className="bg-[#FF6B00]/20 text-[#FF6B00] px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-wider border border-[#FF6B00]/30">
            PROMOÇÃO VIP
          </span>
          <span className="hidden sm:inline">⚡ Teste IPTV 4K Grátis de 1 Hora sem Fidelidade!</span>
          <span className="sm:hidden">⚡ Teste Grátis 1H!</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 font-mono text-white bg-[#07090e] px-2.5 py-1 rounded-lg border border-white/10 text-xs">
            <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>
              {formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}
            </span>
          </div>

          <button
            onClick={() => {
              if (window.trackCtaClick) window.trackCtaClick('StickyHeader', 'R$29,90');
              onOpenTestModal('Plano Mensal VIP R$29,90');
            }}
            className="btn-brand-primary px-3.5 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
          >
            <span>R$29,90/mês — Ativar</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
