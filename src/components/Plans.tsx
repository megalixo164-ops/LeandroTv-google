import { Check, Zap, Shield, Sparkles, ArrowRight, Star } from 'lucide-react';
import { PlanItem } from '../types';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG } from '../lib/constants';

interface PlansProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function Plans({ onOpenTestModal }: PlansProps) {
  const plans: PlanItem[] = [
    {
      id: 'mensal',
      name: 'Plano Mensal VIP',
      period: 'Assinatura Mensal',
      price: 'R$ 29,90',
      monthlyEquivalent: 'R$ 29,90 / mês',
      popular: true,
      savingsBadge: 'MAIS VENDIDO • POPULAR',
      features: [
        'Acesso a +180.000 Canais, Filmes e Séries',
        'Qualidade 4K Ultra HD & Full HD P2P',
        'Futebol Ao Vivo sem Delay (Premiere/SporTV/ESPN)',
        'Canais Adultos VIP (Com senha de bloqueio)',
        'Guia de Programação EPG Atualizado',
        '1 Tela Simultânea (Opção de +Telas)',
        'Suporte Técnico 24/7 no WhatsApp',
        'Zero Fidelidade — Cancele quando quiser'
      ],
      ctaText: 'ASSINAR AGORA — R$29,90',
      whatsappMessage: 'Olá! Quero assinar o Plano Mensal VIP por R$ 29,90/mês.'
    },
    {
      id: 'trimestral',
      name: 'Plano Trimestral',
      period: 'Válido por 3 Meses',
      price: 'R$ 79,90',
      monthlyEquivalent: 'Equivale a R$ 26,63 / mês',
      popular: false,
      savingsBadge: 'ECONOMIZE 11%',
      features: [
        'Todas as vantagens do Plano Mensal VIP',
        'Prioridade na fila do Servidor P2P CDN',
        'Suporte técnico prioritário no WhatsApp',
        '2 Telas Simultâneas Liberadas',
        'Canais 4K e Full HD 60fps sem travas',
        'Sem taxa de renovação ou adesão'
      ],
      ctaText: 'ASSINAR TRIMESTRAL',
      whatsappMessage: 'Olá! Quero assinar o Plano Trimestral por R$ 79,90.'
    },
    {
      id: 'anual',
      name: 'Plano Anual Supremo',
      period: 'Válido por 12 Meses',
      price: 'R$ 249,90',
      monthlyEquivalent: 'Equivale a apenas R$ 20,82 / mês',
      popular: false,
      savingsBadge: 'MELHOR VALOR • 30% OFF',
      features: [
        'Maior Economia do Ano (Apenas R$20/mês)',
        '2 Telas Simultâneas + Backup de Linha',
        'Acesso VIP a Servidor de Altíssima Velocidade',
        'Atendimento VIP dedicado com Técnico Próprio',
        'Instalação assistida passo a passo',
        'Garantia de Uptime de 99.9%'
      ],
      ctaText: 'ASSINAR ANUAL (30% OFF)',
      whatsappMessage: 'Olá! Quero assinar o Plano Anual por R$ 249,90.'
    }
  ];

  const handleCheckout = (plan: PlanItem) => {
    if (window.trackCtaClick) window.trackCtaClick(`PlanCard_${plan.id}`, plan.price);
    const msg = encodeURIComponent(`${plan.whatsappMessage}\nNome:\nDispositivo:`);
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <section id="precos" className="py-20 bg-[#07090e] border-b border-white/10 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-[#FF6B00]/10 via-[#FF1E56]/10 to-[#8B5CF6]/10 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/30 font-mono text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
            TABELA DE PLANOS OFICIAIS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 font-display">
            Planos sem Fidelidade por <span className="gradient-brand-text">R$ 29,90/mês</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Escolha o período ideal. Liberação imediata no seu aplicativo logo após o envio do comprovante.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-[#0e131f] rounded-3xl p-6 lg:p-8 flex flex-col justify-between relative transition-all border ${
                plan.popular
                  ? 'border-2 border-[#FF6B00] shadow-[0_0_40px_rgba(255,107,0,0.25)] md:-translate-y-3'
                  : 'border-white/10 hover:border-[#FF6B00]/40'
              }`}
            >
              {plan.savingsBadge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-mono font-black uppercase tracking-wider ${
                  plan.popular 
                    ? 'btn-brand-primary text-white shadow-md' 
                    : 'bg-[#131927] text-[#FF6B00] border border-[#FF6B00]/40'
                }`}>
                  {plan.savingsBadge}
                </div>
              )}

              <div>
                <div className="text-center pb-6 border-b border-white/10">
                  <h3 className="text-xl font-black text-white font-display">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">{plan.period}</p>
                  
                  <div className="mt-4 flex items-baseline justify-center gap-1">
                    <span className="text-3xl lg:text-4xl font-black text-white font-mono tracking-tight">
                      {plan.price}
                    </span>
                  </div>
                  {plan.monthlyEquivalent && (
                    <p className="text-xs text-[#FF6B00] font-bold mt-1 font-mono">
                      {plan.monthlyEquivalent}
                    </p>
                  )}
                </div>

                {/* Features list */}
                <ul className="py-6 space-y-3 text-xs sm:text-sm text-slate-300">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-slate-200">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Actions */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => handleCheckout(plan)}
                  className={`w-full font-black py-3.5 rounded-2xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                    plan.popular
                      ? 'btn-brand-primary'
                      : 'bg-[#131927] border border-white/10 hover:border-[#FF6B00]/60 text-white hover:bg-white/5'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onOpenTestModal(plan.name)}
                  className="w-full text-center text-xs text-slate-400 hover:text-[#FF6B00] transition-colors py-1 cursor-pointer font-mono"
                >
                  Ou solicitar teste de 1 hora primeiro →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Methods & Guarantee */}
        <div className="mt-12 bg-[#0e131f] border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#FF6B00] shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Pagamento Seguro via PIX ou Cartão</p>
              <p>Liberação automática e suporte direto no WhatsApp.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span className="px-3 py-1 bg-[#07090e] rounded-xl border border-white/10 text-white">⚡ PIX Instantâneo</span>
            <span className="px-3 py-1 bg-[#07090e] rounded-xl border border-white/10 text-white">💳 Cartão de Crédito</span>
            <span className="px-3 py-1 bg-[#07090e] rounded-xl border border-white/10 text-white">🔒 Sem Fidelidade</span>
          </div>
        </div>

      </div>
    </section>
  );
}
