import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

interface FAQProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function FAQ({ onOpenTestModal }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      category: 'Geral',
      question: 'Como funciona o teste grátis de IPTV de 1 hora na Leandro TV?',
      answer: 'O teste grátis tem duração de 1 hora para você testar a qualidade dos canais em 4K, filmes e séries sem compromisso. Você não precisa cadastrar cartão de crédito. Basta solicitar o teste no WhatsApp e receber o login de imediato.'
    },
    {
      category: 'Planos',
      question: 'Por que assinar o plano IPTV por apenas R$ 29,90/mês?',
      answer: 'Nosso plano mensal VIP oferece acesso completo a +180.000 conteúdos (Premiere, SporTV, ESPN, Combate, HBO, Telecine, Netflix, Globoplay e canais abertos) por apenas R$ 29,90 mensais sem contrato de fidelidade e sem taxas escondidas.'
    },
    {
      category: 'Desempenho',
      question: 'O servidor P2P trava durante jogos de futebol ao vivo?',
      answer: 'Não! A Leandro TV conta com servidores P2P de alta tecnologia e CDN própria distribuída no Brasil. Isso elimina o buffering e o congelamento de imagem em horários de pico, mantendo latência baixíssima (~0,02s).'
    },
    {
      category: 'Instalação',
      question: 'Como instalar na Smart TV Samsung, LG ou TV Box?',
      answer: 'A instalação é extremamente simples e leva menos de 3 minutos. Você pode usar aplicativos populares como IPTV Smarters Pro, XCIPTV, SmartOne ou SS IPTV. Nossa equipe no WhatsApp envia o tutorial em vídeo passo a passo.'
    },
    {
      category: 'Requisitos',
      question: 'Qual a velocidade de internet recomendada para canais 4K?',
      answer: 'Recomendamos uma internet a partir de 15 Mbps para transmissões em HD e 30 Mbps para conteúdo em 4K Ultra HD. Como usamos compressão eficiente, a estabilidade é garantida no Wi-Fi ou cabo de rede.'
    },
    {
      category: 'Pagamento',
      question: 'Quais são as formas de pagamento aceitas?',
      answer: 'Aceitamos PIX com liberação instantânea e cartão de crédito. Assim que o pagamento é confirmado pelo sistema, sua assinatura é renovada sem perda de configurações.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-[#0d131c] border-b border-[#1e293b]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <span className="bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase">
            PERGUNTAS FREQUENTES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f5f9] mt-3 font-display">
            Tire Suas Dúvidas Sobre <span className="gradient-text-neon">IPTV Grátis & Assinatura</span>
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2">
            Respostas claras para você assinar com total segurança e confiança.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#111827] border border-[#1e293b] rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#0a0e14]/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-[#f1f5f9] font-display flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#06d6a0]/20 text-[#06d6a0] font-mono text-xs flex items-center justify-center shrink-0">
                      ?
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#06d6a0] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-[#94a3b8] leading-relaxed border-t border-[#1e293b]/60 pt-4 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Box */}
        <div className="mt-12 bg-[#111827] border border-[#06d6a0]/30 p-6 rounded-2xl text-center space-y-3">
          <h3 className="font-bold text-base text-[#f1f5f9]">Ainda tem alguma dúvida?</h3>
          <p className="text-xs text-[#94a3b8]">Nossa equipe técnica está online agora no WhatsApp para responder qualquer pergunta.</p>
          <button
            onClick={() => onOpenTestModal('Dúvida via FAQ')}
            className="inline-flex items-center gap-2 bg-[#06d6a0] hover:bg-[#00f2fe] text-[#0a0e14] font-extrabold px-6 py-2.5 rounded-xl text-xs transition-all cursor-pointer shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-[#0a0e14]" />
            <span>FALAR COM SUPORTE TÉCNICO NO WHATSAPP</span>
          </button>
        </div>

      </div>
    </section>
  );
}
