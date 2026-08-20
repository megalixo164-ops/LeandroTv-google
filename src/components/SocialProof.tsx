import { Star, ShieldCheck, CheckCircle2, MessageSquareQuote } from 'lucide-react';
import { Testimonial } from '../types';

export default function SocialProof() {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Ricardo Mendes',
      city: 'São Paulo',
      state: 'SP',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      date: 'Há 2 horas',
      comment: 'Top demais! Peguei o teste grátis de 1h antes e funcionou sem travar nada no jogo do Palmeiras. Assinei o plano de R$ 29,90 na hora!',
      device: 'Smart TV Samsung',
      verified: true
    },
    {
      id: '2',
      name: 'Fernanda Oliveira',
      city: 'Belo Horizonte',
      state: 'MG',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      date: 'Há 5 horas',
      comment: 'Super recomendo a Leandro TV. O suporte me ajudou a configurar o app no Fire TV Stick em 2 minutos. Canais em 4K de verdade!',
      device: 'Fire Stick Amazon',
      verified: true
    },
    {
      id: '3',
      name: 'Marcos Vinicius',
      city: 'Curitiba',
      state: 'PR',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      date: 'Ontem',
      comment: 'Já passei por vários servidores IPTV que travavam em dia de domingo. A Leandro TV é a única que segura Premiere e SporTV com qualidade!',
      device: 'TV Box Android',
      verified: true
    },
    {
      id: '4',
      name: 'Juliana Costa',
      city: 'Rio de Janeiro',
      state: 'RJ',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      date: 'Ontem',
      comment: 'Ótimo custo-benefício. Pago R$29,90 por mês e minha família assiste séries da Netflix e HBO sem precisar assinar tudo separado.',
      device: 'Smart TV LG',
      verified: true
    },
    {
      id: '5',
      name: 'Eduardo Santos',
      city: 'Salvador',
      state: 'BA',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      date: 'Há 2 dias',
      comment: 'Atendimento do Leandro no WhatsApp nota 1000. Liberaram o teste na hora e não teve burocracia nenhuma. Vale cada centavo.',
      device: 'Celular iPhone',
      verified: true
    }
  ];

  // Duplicate for seamless infinite marquee loop
  const tickerItems = [...testimonials, ...testimonials];

  return (
    <section className="py-16 bg-[#0a0e14] border-b border-[#1e293b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-2 bg-[#06d6a0]/10 border border-[#06d6a0]/30 text-[#06d6a0] px-3.5 py-1 rounded-full text-xs font-mono font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>MAIS DE 14.800 CLIENTES SATISFEITOS NO BRASIL</span>
        </div>
        <h2 className="text-3xl font-extrabold text-[#f1f5f9] mt-3 font-display">
          O que dizem os clientes da <span className="gradient-text-neon">Leandro TV</span>
        </h2>
      </div>

      {/* Ticker marquee container */}
      <div className="relative w-full">
        <div className="animate-ticker space-x-4">
          {tickerItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[320px] sm:w-[360px] bg-[#111827] border border-[#1e293b] p-5 rounded-2xl shrink-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#06d6a0]"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-[#f1f5f9] font-display flex items-center gap-1">
                        <span>{item.name}</span>
                        {item.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#06d6a0] fill-[#06d6a0]/20" />
                        )}
                      </h4>
                      <p className="text-[11px] text-[#94a3b8] font-mono">
                        {item.city}, {item.state}
                      </p>
                    </div>
                  </div>

                  <div className="flex text-[#ffd700]">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#ffd700]" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#94a3b8] italic leading-relaxed mb-4">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#1e293b] flex items-center justify-between text-[11px] text-[#94a3b8] font-mono">
                <span className="text-[#00f2fe] bg-[#0a0e14] px-2 py-0.5 rounded border border-[#1e293b]">
                  {item.device}
                </span>
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
