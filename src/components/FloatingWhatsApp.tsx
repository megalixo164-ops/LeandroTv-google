import { useState } from 'react';
import { MessageSquare, X, Send, Zap, CheckCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG } from '../lib/constants';

interface FloatingWhatsAppProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function FloatingWhatsApp({ onOpenTestModal }: FloatingWhatsAppProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const quickMessages = [
    'Quero meu teste grátis de 1 hora',
    'Como configurar na Smart TV?',
    'Quero assinar o plano de R$ 29,90/mês'
  ];

  const handleSendToWhatsApp = (message: string) => {
    const text = message || userMsg || 'Olá! Gostaria de mais informações sobre a Leandro TV.';
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setChatOpen(false);
  };

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 flex flex-col items-end">
      
      {/* Mini Chat Popup Window */}
      {chatOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm bg-[#0e131f] border-2 border-[#FF6B00]/40 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-white">
          
          {/* Header */}
          <div className="bg-[#131927] p-3.5 sm:p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <BrandLogo variant="symbol" size="sm" customSize={24} />
                <span className="w-2.5 h-2.5 rounded-full bg-[#06d6a0] border-2 border-[#0e131f] absolute -bottom-0.5 -right-0.5" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white font-display">Atendimento VIP Leandro TV</h4>
                <p className="text-[10px] text-[#06d6a0] font-mono font-semibold">Online • Responde em 1 min</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Fechar chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-3.5 sm:p-4 space-y-3 text-xs bg-[#07090e] max-h-[50vh] overflow-y-auto">
            <div className="bg-[#131927] border border-white/10 p-3 rounded-2xl rounded-tl-sm max-w-[90%] space-y-1">
              <p className="text-slate-200">
                Olá! 👋 Seja bem-vindo à <strong>Leandro TV</strong>.
              </p>
              <p className="text-slate-400 text-[11px]">
                Como podemos te ajudar agora? Escolha uma opção rápida ou digite abaixo:
              </p>
              <div className="flex items-center justify-end gap-1 text-[9px] text-slate-500 font-mono pt-1">
                <span>Agora</span>
                <CheckCheck className="w-3 h-3 text-[#06d6a0]" />
              </div>
            </div>

            {/* Quick Answer Buttons */}
            <div className="space-y-1.5 pt-1">
              {quickMessages.map((msg, i) => (
                <button
                  key={i}
                  onClick={() => handleSendToWhatsApp(msg)}
                  className="w-full text-left p-2.5 rounded-xl bg-[#0e131f] border border-white/10 hover:border-[#FF6B00] text-slate-200 hover:text-white transition-all text-xs font-mono flex items-center justify-between cursor-pointer group active:scale-98"
                >
                  <span className="truncate pr-2">{msg}</span>
                  <Zap className="w-3.5 h-3.5 text-[#FF6B00] opacity-75 group-hover:opacity-100 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendToWhatsApp(userMsg);
            }}
            className="p-3 bg-[#131927] border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Digite sua dúvida..."
              value={userMsg}
              onChange={e => setUserMsg(e.target.value)}
              className="flex-1 bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-3 py-2 text-base sm:text-xs text-white placeholder-slate-500 outline-none"
            />
            <button
              type="submit"
              className="btn-brand-primary p-2.5 rounded-xl text-white cursor-pointer active:scale-95"
              aria-label="Enviar mensagem WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Trigger Bubble */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="relative group flex items-center gap-2.5 p-3 sm:px-4 sm:py-3 rounded-full bg-[#131927] border-2 border-[#FF6B00] shadow-[0_0_30px_rgba(255,107,0,0.4)] hover:scale-105 transition-transform cursor-pointer text-white"
        aria-label="Suporte WhatsApp"
      >
        <span className="w-3 h-3 rounded-full bg-[#06d6a0] animate-ping absolute -top-1 -right-1" />
        <BrandLogo variant="symbol" size="sm" customSize={24} />
        <span className="hidden sm:inline font-bold text-xs font-display">
          Atendimento WhatsApp
        </span>
      </button>

    </div>
  );
}
