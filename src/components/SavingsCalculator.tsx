import { useState } from 'react';
import { Calculator, Check, Zap, TrendingUp, DollarSign, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface SavingsCalculatorProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function SavingsCalculator({ onOpenTestModal }: SavingsCalculatorProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'tv_cabo',
    'premiere',
    'netflix',
    'max',
    'disney'
  ]);

  const servicesList = [
    { id: 'tv_cabo', name: 'TV por Assinatura (Claro / Sky / Vivo)', price: 159.90, category: 'TV Cabo' },
    { id: 'premiere', name: 'Premiere Futebol Clube (PPV)', price: 59.90, category: 'Esportes' },
    { id: 'combate', name: 'Canal Combate (UFC / Lutas)', price: 39.90, category: 'Esportes' },
    { id: 'netflix', name: 'Netflix Premium 4K UHD', price: 55.90, category: 'Streaming' },
    { id: 'max', name: 'Max (HBO) Platinum 4K', price: 39.90, category: 'Streaming' },
    { id: 'disney', name: 'Disney+ / Star+ Premium', price: 43.90, category: 'Streaming' },
    { id: 'prime', name: 'Amazon Prime Video + Canais', price: 29.90, category: 'Streaming' },
    { id: 'telecine', name: 'Telecine Play', price: 29.90, category: 'Filmes' },
    { id: 'globoplay', name: 'Globoplay + Canais ao Vivo', price: 49.90, category: 'Nacional' },
  ];

  const leandroMonthlyPrice = 29.90;

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length === 1) return; // keep at least one
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const currentMonthlyTotal = servicesList
    .filter(s => selectedServices.includes(s.id))
    .reduce((acc, curr) => acc + curr.price, 0);

  const monthlySavings = currentMonthlyTotal - leandroMonthlyPrice;
  const annualSavings = monthlySavings * 12;
  const percentSaved = Math.round((monthlySavings / currentMonthlyTotal) * 100);

  return (
    <section id="calculadora-economia" className="py-20 bg-[#07090e] border-b border-white/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6B00]/5 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FF1E56]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-xs font-mono text-[#FF6B00] font-bold">
            <Calculator className="w-3.5 h-3.5" />
            <span>CALCULADORA DE ECONOMIA REAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 font-display">
            Quanto Você Vai Economizar com a <span className="gradient-brand-text">Leandro TV</span>?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Selecione as assinaturas que você paga separadamente e veja a economia gerada ao centralizar tudo em 4K.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Interactive Checklist */}
          <div className="lg:col-span-7 bg-[#0e131f] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="font-mono text-xs text-slate-300 uppercase font-bold tracking-wider">
                Assinaturas atuais:
              </span>
              <button
                onClick={() => setSelectedServices(servicesList.map(s => s.id))}
                className="text-xs text-[#FF6B00] hover:underline font-mono cursor-pointer font-bold"
              >
                Marcar Todos
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {servicesList.map(item => {
                const isSelected = selectedServices.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleService(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#131927] border-[#FF6B00]/60 shadow-[0_0_15px_rgba(255,107,0,0.15)] text-white'
                        : 'bg-[#07090e]/60 border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'btn-brand-primary border-transparent text-white'
                          : 'border-slate-700 bg-[#0e131f]'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <p className="font-bold text-xs font-display">{item.name}</p>
                        <span className="text-[10px] font-mono text-slate-400">{item.category}</span>
                      </div>
                    </div>
                    <span className={`font-mono text-xs font-bold ${isSelected ? 'text-[#FF6B00]' : 'text-slate-500'}`}>
                      R$ {item.price.toFixed(2).replace('.', ',')}
                    </span>
                  </button>
                );
              })}
            </div>
            
            <p className="text-[11px] text-slate-400 font-mono text-center pt-2">
              💡 Na Leandro TV você tem todos esses canais, filmes e pay-per-views em um único aplicativo centralizado.
            </p>
          </div>

          {/* Right: Results Comparison Dashboard */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0e131f] to-[#07090e] border-2 border-[#FF6B00] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(255,107,0,0.2)] relative overflow-hidden">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#FF6B00]" />
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    Balanço Comparativo
                  </span>
                </div>
                <span className="bg-[#FF6B00]/20 text-[#FF6B00] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#FF6B00]/40">
                  -{percentSaved}% MENOS
                </span>
              </div>

              {/* Monthly Breakdown Comparison */}
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-[#07090e] p-3.5 rounded-2xl border border-white/10">
                  <div>
                    <p className="text-xs text-slate-400">Você paga hoje separado:</p>
                    <p className="text-lg font-black text-red-400 font-mono line-through">
                      R$ {currentMonthlyTotal.toFixed(2).replace('.', ',')}<span className="text-xs">/mês</span>
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-red-400/80 bg-red-950/30 px-2.5 py-1 rounded-lg">
                    Várias Faturas
                  </span>
                </div>

                <div className="flex justify-between items-center bg-[#131927] p-3.5 rounded-2xl border border-[#FF6B00]/50 shadow-md">
                  <div>
                    <p className="text-xs text-[#FF6B00] font-bold">Com Leandro TV Completo:</p>
                    <p className="text-2xl font-black text-white font-mono">
                      R$ {leandroMonthlyPrice.toFixed(2).replace('.', ',')}<span className="text-xs text-[#FF6B00]">/mês</span>
                    </p>
                  </div>
                  <span className="btn-brand-primary text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg">
                    Tudo Incluso
                  </span>
                </div>
              </div>

              {/* Big Annual Savings Callout */}
              <div className="bg-gradient-to-r from-[#FF6B00]/20 via-[#FF1E56]/20 to-[#8B5CF6]/15 border border-[#FF6B00]/50 rounded-2xl p-5 text-center space-y-1 shadow-lg">
                <p className="text-xs font-mono text-slate-300 uppercase tracking-wider font-bold">
                  Sua Economia Anual Estimada:
                </p>
                <p className="text-3xl sm:text-4xl font-black text-[#FF6B00] font-mono drop-shadow-[0_0_15px_rgba(255,107,0,0.4)]">
                  R$ {annualSavings.toFixed(2).replace('.', ',')}
                </p>
                <p className="text-[11px] text-slate-300">
                  Dinheiro que sobra no seu bolso todo ano para viajar ou investir.
                </p>
              </div>

            </div>

            {/* Action CTA */}
            <div className="pt-6 space-y-3">
              <button
                onClick={() => onOpenTestModal('Economia Calculada')}
                className="btn-brand-primary w-full py-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>COMEÇAR A ECONOMIZAR AGORA</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
              
              <p className="text-[10px] text-center text-slate-500 font-mono">
                🔒 Sem contrato de fidelidade • Cancele quando quiser • Teste grátis de 1 hora
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
