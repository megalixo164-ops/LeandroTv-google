import React, { useState } from 'react';
import { ShieldCheck, Zap, Play, CheckCircle2, Tv, Sparkles, Smartphone, ArrowRight, Activity, Radio } from 'lucide-react';
import { LeadFormData } from '../types';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG, getWhatsAppUrl } from '../lib/constants';

interface HeroProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function Hero({ onOpenTestModal }: HeroProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    whatsapp: '',
    email: '',
    device: 'Smart TV',
    plan: 'Teste Grátis 1H',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneMask = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value})`;
    }
    setFormData(prev => ({ ...prev, whatsapp: value }));
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) return;

    setLoading(true);
    if (window.trackCtaClick) window.trackCtaClick('HeroInlineForm', 'TesteGrátis');

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      }).catch(() => {
        console.log('[API Lead Mock] Lead registrado:', formData);
      });

      setLoading(false);
      setSubmitted(true);

      const msg = encodeURIComponent(
        `Olá Leandro TV! Solicito o Teste IPTV Grátis de 1 hora.\n` +
        `👤 Nome: ${formData.name}\n` +
        `📱 Dispositivo: ${formData.device}\n` +
        `📧 E-mail: ${formData.email || 'Não informado'}`
      );
      
      setTimeout(() => {
        window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
      }, 1000);

    } catch (err) {
      setLoading(false);
      console.log('Lead registrado:', formData);
    }
  };

  return (
    <section className="relative overflow-hidden bg-radial-brand pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10">
      {/* Background Decorative Neon Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF6B00]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-[450px] h-[300px] bg-[#FF1E56]/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[250px] bg-[#8B5CF6]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Pure Brand Tag with Emblem */}
        <div className="flex justify-center lg:justify-start mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#131927]/90 border border-[#FF6B00]/40 text-xs font-mono text-slate-200 shadow-[0_2px_15px_rgba(255,107,0,0.15)]">
            <BrandLogo variant="symbol" size="sm" customSize={18} />
            <span className="font-bold text-[#FF6B00]">P2P CDN BRASIL</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Latência 0.02s Ultra Low Delay</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Main SEO Heading & Subcopy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.08] font-display">
              Streaming & TV 4K <br className="hidden sm:inline" />
              <span className="gradient-brand-text">Fluido e Sem Travas</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Solicite seu <strong className="text-white font-bold underline decoration-[#FF6B00] decoration-2">teste grátis de 1 hora</strong> imediato. Tenha acesso a mais de <span className="text-white font-bold">180.000 conteúdos</span> em 4K HDR, todos os canais de futebol ao vivo, Premiere, Max, Combate e lançamentos por apenas <span className="gradient-play-text font-black text-2xl font-mono">R$ 29,90/mês</span>.
            </p>

            {/* Feature Cards Grid */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-200 font-medium max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2.5 bg-[#131927]/80 p-3 rounded-2xl border border-white/10 hover:border-[#FF6B00]/40 transition-colors">
                <div className="w-5 h-5 rounded-full bg-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00] shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs">P2P Anti-Trava</span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#131927]/80 p-3 rounded-2xl border border-white/10 hover:border-[#FF1E56]/40 transition-colors">
                <div className="w-5 h-5 rounded-full bg-[#FF1E56]/20 flex items-center justify-center text-[#FF1E56] shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs">Todas as Smart TVs</span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#131927]/80 p-3 rounded-2xl border border-white/10 hover:border-[#8B5CF6]/40 transition-colors">
                <div className="w-5 h-5 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center text-[#8B5CF6] shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-xs">Sem Fidelidade</span>
              </div>
            </div>

            {/* Metric Strip */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF1E56] animate-ping" />
                <span className="text-slate-400">Uptime:</span>
                <span className="text-[#FF6B00] font-bold">99.98% Ativo</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[#FF1E56]" />
                <span className="text-slate-400">Ping SP:</span>
                <span className="text-white font-bold">12ms</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span className="text-slate-400">Servidor:</span>
                <span className="text-white font-bold">VIP Dedicado</span>
              </div>
            </div>

          </div>

          {/* Lead Capture Card with Pure Brand Finish */}
          <div className="lg:col-span-5">
            <div className="bg-[#0e131f]/95 border-2 border-[#FF6B00]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(255,107,0,0.2)] relative backdrop-blur-xl">
              
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 btn-brand-primary px-4 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-white" />
                <span>LIBERAÇÃO EM 2 MINUTOS</span>
              </div>

              <div className="text-center pt-2 mb-6">
                <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                  Solicite Seu Teste VIP 1H
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Receba seu usuário e senha no WhatsApp sem pagar nada.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#131927] border border-[#FF6B00] p-6 rounded-2xl text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-lg text-white">Solicitação Concluída!</h3>
                  <p className="text-xs text-slate-300">
                    Estamos conectando você ao suporte no WhatsApp para envio imediato dos dados do teste.
                  </p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Quero meu teste IPTV grátis de 1 hora!')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand-primary w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 block"
                  >
                    <span>Abrir WhatsApp Agora</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmitLead} className="space-y-4">
                  <div>
                    <label htmlFor="hero-name" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                      Seu Nome *
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      required
                      placeholder="Ex: Carlos Silva"
                      value={formData.name}
                      onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="hero-whatsapp" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                      WhatsApp com DDD *
                    </label>
                    <input
                      id="hero-whatsapp"
                      type="tel"
                      required
                      placeholder="(47) 99273-3349"
                      value={formData.whatsapp}
                      onChange={handlePhoneMask}
                      className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 transition-all outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="hero-device" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                      Aparelho Onde Vai Assistir
                    </label>
                    <select
                      id="hero-device"
                      value={formData.device}
                      onChange={e => setFormData(prev => ({ ...prev, device: e.target.value }))}
                      className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-4 py-3 text-sm text-white transition-all outline-none"
                    >
                      <option value="Smart TV Samsung / LG">Smart TV Samsung / LG</option>
                      <option value="TV Box / Android TV">TV Box / Android TV</option>
                      <option value="Fire TV Stick">Fire TV Stick</option>
                      <option value="Smartphone (Android / iPhone)">Smartphone (Android / iPhone)</option>
                      <option value="PC / Computador">PC / Notebook</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-brand-primary w-full py-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    {loading ? (
                      <span className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-white" />
                        <span>RECEBER TESTE 1H GRÁTIS</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-center text-slate-400 font-mono">
                    🔒 Sem cartão de crédito • Acesso expira automaticamente em 1 hora
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
