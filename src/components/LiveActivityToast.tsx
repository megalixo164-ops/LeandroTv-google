import { useState, useEffect } from 'react';
import { Zap, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function LiveActivityToast() {
  const [visible, setVisible] = useState(false);
  const [currentEvent, setCurrentEvent] = useState({
    name: 'Carlos M.',
    city: 'São Paulo, SP',
    action: 'ativou um teste grátis de 1 hora',
    time: 'Há 1 minuto',
    plan: '1H Grátis'
  });

  const sampleEvents = [
    { name: 'Ricardo S.', city: 'Rio de Janeiro, RJ', action: 'ativou o teste grátis de 1 hora', time: 'Há 2 minutos', plan: 'Teste 1H' },
    { name: 'Mariana F.', city: 'Belo Horizonte, MG', action: 'assinou o Plano Trimestral VIP', time: 'Há 4 minutos', plan: 'Trimestral' },
    { name: 'Lucas A.', city: 'Curitiba, PR', action: 'conectou na Smart TV Samsung', time: 'Há 1 minuto', plan: 'Smart TV' },
    { name: 'Fernanda P.', city: 'Porto Alegre, RS', action: 'ativou o Plano Anual VIP (+3 telas)', time: 'Há 6 minutos', plan: 'Anual VIP' },
    { name: 'Gabriel T.', city: 'Brasília, DF', action: 'ativou o teste grátis de 1 hora', time: 'Há 30 segundos', plan: 'Teste 1H' },
    { name: 'Juliana C.', city: 'Fortaleza, CE', action: 'renovou o plano mensal sem travas', time: 'Há 5 minutos', plan: 'Mensal' },
    { name: 'Matheus B.', city: 'Campinas, SP', action: 'sintonizou Premiere 4K no TiviMate', time: 'Há 1 minuto', plan: 'TiviMate' },
  ];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const triggerNotification = () => {
      const randomEvent = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
      setCurrentEvent(randomEvent);
      setVisible(true);

      // Hide after 5 seconds
      timeout = setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    // Initial trigger after 3.5 seconds
    const initialTimer = setTimeout(() => {
      triggerNotification();
      const interval = setInterval(triggerNotification, 16000);
      return () => clearInterval(interval);
    }, 3500);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(timeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-24 left-3 sm:left-6 z-40 max-w-[280px] sm:max-w-sm animate-in fade-in slide-in-from-bottom-3 duration-300 pointer-events-auto">
      <div className="bg-[#0e131f]/95 backdrop-blur-xl border border-[#FF6B00]/40 rounded-2xl p-3 shadow-[0_8px_30px_rgba(0,0,0,0.8)] flex items-start gap-2.5 relative">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6B00]/20 to-[#FF1E56]/20 border border-[#FF6B00]/40 flex items-center justify-center shrink-0 text-[#FF6B00]">
          <Zap className="w-4 h-4 fill-[#FF6B00]" />
        </div>

        <div className="flex-1 pr-2 min-w-0">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-bold text-xs text-white font-display truncate">{currentEvent.name}</span>
            <span className="text-[10px] text-slate-400 font-mono shrink-0">({currentEvent.city})</span>
          </div>
          <p className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5 leading-tight truncate">
            {currentEvent.action}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="text-[9px] font-mono text-[#FF6B00] bg-[#FF6B00]/10 px-1.5 py-0.2 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
              {currentEvent.time}
            </span>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-500/20">
              CDN SP Ativo
            </span>
          </div>
        </div>

        <button
          onClick={() => setVisible(false)}
          className="text-slate-500 hover:text-white p-1 cursor-pointer transition-colors shrink-0"
          title="Fechar"
          aria-label="Fechar notificação"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
