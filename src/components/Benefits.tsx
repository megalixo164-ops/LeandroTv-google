import { Zap, ShieldCheck, Tv2, Clock, Headphones, CreditCard, Sparkles, Cpu, Radio } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Benefits() {
  const benefitsList = [
    {
      icon: Cpu,
      title: 'Tecnologia P2P Anti-Trava',
      description: 'Nossa arquitetura de servidores utiliza rede P2P CDN proprietária no Brasil. Aumente a estabilidade mesmo em conexões de 10 Mega.',
      accent: 'from-[#FF6B00] to-[#FF1E56]',
      badge: 'LATÊNCIA 0.02s',
      color: '#FF6B00'
    },
    {
      icon: Tv2,
      title: 'Canais em 4K & Full HD Real',
      description: 'Transmissão sem compressão com áudio 5.1 Dolby. Assista a Premiere, Libertadores e Champions League sem delay ou travamento.',
      accent: 'from-[#FF1E56] to-[#8B5CF6]',
      badge: 'QUALIDADE 2160p',
      color: '#FF1E56'
    },
    {
      icon: Radio,
      title: '+180.000 Conteúdos & EPG',
      description: 'Canais abertos e fechados, além de um catálogo VOD gigante com lançamentos de cinema, Netflix, HBO, Disney+ e Globoplay.',
      accent: 'from-[#8B5CF6] to-[#2563EB]',
      badge: 'ATUALIZAÇÃO DIÁRIA',
      color: '#8B5CF6'
    },
    {
      icon: Clock,
      title: 'Instalação Rápida em 3 Minutos',
      description: 'Compatível com Smart TV Samsung, LG, Android TV, TV Box, Fire Stick, iPhone e Computadores. Processo simples e guiado.',
      accent: 'from-[#FF6B00] to-[#8B5CF6]',
      badge: 'PLUG & PLAY',
      color: '#FF6B00'
    },
    {
      icon: Headphones,
      title: 'Suporte VIP 24 Horas no WhatsApp',
      description: 'Equipe técnica disponível 7 dias por semana para tirar dúvidas, configurar aplicativos e resolver problemas na hora.',
      accent: 'from-[#FF1E56] to-[#2563EB]',
      badge: 'ATENDIMENTO HUMANO',
      color: '#FF1E56'
    },
    {
      icon: CreditCard,
      title: 'Plano R$ 29,90 sem Fidelidade',
      description: 'Assine com preço justo e transparente. Sem contrato preso, sem taxas de adesão e sem surpresas na fatura.',
      accent: 'from-[#FF6B00] to-[#FF1E56]',
      badge: 'SEM CONTRATO',
      color: '#FF6B00'
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-[#07090e] relative border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/30 font-mono text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
            POR QUE ESCOLHER A LEANDRO TV?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 font-display">
            A Melhor Experiência para <span className="gradient-brand-text">Assistir Streaming & TV 4K</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans">
            Combinamos infraestrutura CDN de altíssima fidelidade com facilidade de uso para você assistir onde quiser.
          </p>
        </div>

        {/* 3D Benefit Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefitsList.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#0e131f] border border-white/10 p-6 sm:p-7 rounded-3xl relative overflow-hidden group hover:border-[#FF6B00]/50 transition-all shadow-md hover:shadow-[0_10px_30px_rgba(255,107,0,0.15)]"
              >
                {/* Brand Line at top */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent} opacity-70 group-hover:opacity-100 transition-opacity`} />

                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} p-0.5 shadow-md`}>
                    <div className="w-full h-full bg-[#0e131f] rounded-[14px] flex items-center justify-center text-white">
                      <IconComponent className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-slate-300 bg-[#07090e] px-2.5 py-1 rounded-lg border border-white/10">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FF6B00] transition-colors font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
