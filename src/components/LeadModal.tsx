import React, { useState } from 'react';
import { X, CheckCircle2, Zap, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { LeadFormData } from '../types';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG } from '../lib/constants';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlanName?: string;
}

export default function LeadModal({ isOpen, onClose, selectedPlanName }: LeadModalProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    whatsapp: '',
    email: '',
    device: 'Smart TV Samsung / LG',
    plan: selectedPlanName || 'Teste Grátis 1H',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) return;

    setLoading(true);
    if (window.trackCtaClick) window.trackCtaClick('LeadModalForm', formData.plan);

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      }).catch(() => {});

      setLoading(false);
      setSubmitted(true);

      const msg = encodeURIComponent(
        `Olá Leandro TV! Solicito a liberação do plano/teste.\n` +
        `👤 Nome: ${formData.name}\n` +
        `📱 WhatsApp: ${formData.whatsapp}\n` +
        `📺 Aparelho: ${formData.device}\n` +
        `📦 Plano Escolhido: ${formData.plan || 'Teste Grátis 1H'}`
      );

      setTimeout(() => {
        window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
      }, 1000);

    } catch (err) {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0e131f] border-2 border-[#FF6B00]/40 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-[0_0_60px_rgba(255,107,0,0.2)] relative text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Brand Icon */}
        <div className="flex items-center gap-3 mb-6">
          <BrandLogo variant="symbol" size="md" />
          <div>
            <h3 className="font-extrabold text-lg text-white font-display">
              {selectedPlanName ? `Assinar: ${selectedPlanName}` : 'Solicitar Teste VIP 1 Hora'}
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              ⚡ Liberação automática em menos de 2 minutos
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="bg-[#131927] border border-[#FF6B00] p-6 rounded-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-lg text-white font-display">Solicitação Recebida com Sucesso!</h4>
            <p className="text-xs text-slate-300">
              Estamos redirecionando você para o WhatsApp oficial para enviar o login e senha de acesso 4K.
            </p>
            <button
              onClick={() => {
                onClose();
                window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}`, '_blank');
              }}
              className="btn-brand-primary w-full py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Abrir WhatsApp Imediatamente</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                Seu Nome Completo *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                placeholder="Ex: Roberto Mendes"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-all outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-whatsapp" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                WhatsApp com DDD (Para envio do acesso) *
              </label>
              <input
                id="modal-whatsapp"
                type="tel"
                required
                placeholder="(47) 99273-3349"
                value={formData.whatsapp}
                onChange={handlePhoneMask}
                className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-all outline-none font-mono"
              />
            </div>

            <div>
              <label htmlFor="modal-device" className="block text-xs font-semibold text-slate-300 mb-1 font-mono">
                Aparelho Onde Deseja Assistir
              </label>
              <select
                id="modal-device"
                value={formData.device}
                onChange={e => setFormData(prev => ({ ...prev, device: e.target.value }))}
                className="w-full bg-[#07090e] border border-white/10 focus:border-[#FF6B00] rounded-xl px-3.5 py-2.5 text-sm text-white transition-all outline-none"
              >
                <option value="Smart TV Samsung / LG">Smart TV Samsung / LG</option>
                <option value="TV Box / Android TV">TV Box / Android TV</option>
                <option value="Fire TV Stick">Fire TV Stick</option>
                <option value="Celular Android / iPhone">Celular Android / iPhone</option>
                <option value="Computador / Web Player">Computador / Notebook</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-brand-primary w-full py-3.5 rounded-xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-2 active:scale-95"
            >
              {loading ? (
                <span className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-white" />
                  <span>GERAR ACESSO NO WHATSAPP</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono pt-1">
              <Shield className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Seus dados estão protegidos • Sem fidelidade ou cobranças</span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
