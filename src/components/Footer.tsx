import { useState } from 'react';
import { ShieldCheck, Heart, Sparkles, Palette } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG } from '../lib/constants';

interface FooterProps {
  onOpenBrandGuide?: () => void;
}

export default function Footer({ onOpenBrandGuide }: FooterProps) {
  const [modalType, setModalType] = useState<'termos' | 'privacidade' | null>(null);

  return (
    <footer className="bg-[#05070a] text-slate-400 pt-16 pb-28 border-t border-white/10 text-xs relative overflow-hidden">
      
      {/* Background brand glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[#FF6B00]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            
            <BrandLogo variant="full" size="lg" />

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-sans">
              Plataforma de alta performance com arquitetura P2P sem congelamento para Smart TVs, TV Box e dispositivos móveis. A melhor experiência em streaming 4K no Brasil por apenas R$ 29,90/mês.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#FF6B00] bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-[#FF6B00]/30 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Servidor CDN Brasil Uptime 99.98%</span>
              </div>

              {onOpenBrandGuide && (
                <button
                  onClick={onOpenBrandGuide}
                  className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1 rounded-full border border-white/10 transition-colors cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>Manual de Identidade Visual</span>
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3 font-display">Navegação Rápida</h4>
            <ul className="space-y-2 font-sans text-slate-400">
              <li><a href="#beneficios" className="hover:text-[#FF6B00] transition-colors">Por que a Leandro TV?</a></li>
              <li><a href="#canais" className="hover:text-[#FF6B00] transition-colors">Grade de Canais e VOD</a></li>
              <li><a href="#calculadora-economia" className="hover:text-[#FF6B00] transition-colors">Calculadora de Economia</a></li>
              <li><a href="#precos" className="hover:text-[#FF6B00] transition-colors">Plano Mensal R$ 29,90</a></li>
              <li><a href="#benchmark" className="hover:text-[#FF6B00] transition-colors">Radar de Latência P2P</a></li>
              <li><a href="#configurador" className="hover:text-[#FF6B00] transition-colors">Apps & Servidores DNS</a></li>
              <li><a href="#faq" className="hover:text-[#FF6B00] transition-colors">Perguntas Frequentes</a></li>
            </ul>
          </div>

          {/* Compatible Apps */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3 font-display">Aplicativos Suportados</h4>
            <ul className="space-y-2 font-mono text-[11px] text-slate-400">
              <li>IPTV Smarters Pro</li>
              <li>XCIPTV Player</li>
              <li>TiviMate Premium 4K</li>
              <li>SmartOne IPTV</li>
              <li>SS IPTV / GSE Smart</li>
              <li>BOB Player & IBO Player</li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3 font-display">Legal & Suporte</h4>
            <ul className="space-y-2 font-sans text-slate-400">
              <li>
                <button onClick={() => setModalType('termos')} className="hover:text-[#FF6B00] transition-colors cursor-pointer">
                  Termos de Uso
                </button>
              </li>
              <li>
                <button onClick={() => setModalType('privacidade')} className="hover:text-[#FF6B00] transition-colors cursor-pointer">
                  Política de Privacidade
                </button>
              </li>
              <li><a href="#faq" className="hover:text-[#FF6B00] transition-colors">Central de Ajuda</a></li>
              <li><a href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">WhatsApp Suporte {SITE_CONFIG.whatsappDisplay}</a></li>
            </ul>
          </div>

        </div>

        {/* SEO Tag Cloud for Indexing Depth */}
        <div className="py-8 border-b border-white/10">
          <h5 className="font-mono text-[11px] font-bold text-slate-200 uppercase mb-3">Pesquisas Populares:</h5>
          <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">IPTV grátis 1 hora</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">assinar IPTV barato</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">IPTV R$ 29,90 por mês</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">servidor IPTV P2P sem trava</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">IPTV na Smart TV Samsung</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">IPTV na Smart TV LG</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">IPTV no Fire TV Stick</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">lista IPTV M3U 4K</span>
            <span className="bg-[#0e131f] px-2.5 py-1 rounded-lg border border-white/10">futebol ao vivo sem atraso</span>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 Leandro TV. Todos os direitos reservados. Identidade visual e marca registrada.</p>
          <p className="flex items-center gap-1 font-mono text-slate-400">
            <span>Powered by Next.js 14 App Router & Ultra Low Latency CDN</span>
          </p>
        </div>

      </div>

      {/* Modal Termos / Privacidade */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0e131f] border border-white/10 p-6 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto space-y-4 text-xs text-slate-300">
            <h3 className="text-base font-bold text-white font-display">
              {modalType === 'termos' ? 'Termos de Uso Leandro TV' : 'Política de Privacidade'}
            </h3>
            <p>
              A Leandro TV disponibiliza este site exclusivamente para fins informativos e de gerenciamento de assinaturas de serviço de streaming.
            </p>
            <p>
              Garantimos a total privacidade dos dados informados no formulário de contato e não compartilhamos números de WhatsApp com terceiros.
            </p>
            <button
              onClick={() => setModalType(null)}
              className="w-full btn-brand-primary py-2.5 rounded-xl text-xs font-bold cursor-pointer mt-4"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
