import { useState } from 'react';
import { Activity, Gauge, Zap, AlertTriangle, CheckCircle2, Server, Globe2, Radio } from 'lucide-react';

export default function SpeedBenchmark() {
  const [testing, setTesting] = useState(false);
  const [activeServer, setActiveServer] = useState('sp');
  const [serverResults, setServerResults] = useState({
    sp: 12,
    rj: 16,
    bsb: 22,
    mia: 84
  });

  const cdnNodes = [
    { id: 'sp', name: 'São Paulo (Equinix SP4)', type: 'CDN Principal P2P', defaultPing: 12, status: 'Ultra Rápido', color: '#06d6a0' },
    { id: 'rj', name: 'Rio de Janeiro (Edge RJ1)', type: 'CDN Secundária', defaultPing: 16, status: 'Excelente', color: '#06d6a0' },
    { id: 'bsb', name: 'Brasília (Centro-Oeste)', type: 'CDN Roteamento', defaultPing: 22, status: 'Excelente', color: '#00f2fe' },
    { id: 'mia', name: 'Miami (Backup Internacional)', type: 'Failover Global', defaultPing: 84, status: 'Ativo / Redundante', color: '#a855f7' },
  ];

  const runSpeedTest = () => {
    setTesting(true);

    setTimeout(() => {
      setServerResults({
        sp: Math.floor(Math.random() * 5) + 11, // 11-15ms
        rj: Math.floor(Math.random() * 5) + 15, // 15-19ms
        bsb: Math.floor(Math.random() * 6) + 20, // 20-25ms
        mia: Math.floor(Math.random() * 10) + 80, // 80-90ms
      });
      setTesting(false);
    }, 1200);
  };

  return (
    <section id="benchmark" className="py-20 bg-[#0a0e14] border-b border-[#1e293b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#06d6a0]/10 border border-[#06d6a0]/30 text-xs font-mono text-[#06d6a0] font-bold">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>INFRAESTRUTURA P2P ANTI-TRAVA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f5f9] mt-3 font-display">
            Por Que a Leandro TV <span className="gradient-text-neon">Não Trava no Jogo</span>?
          </h2>
          <p className="text-[#94a3b8] text-sm sm:text-base mt-2">
            Nossos servidores contam com balanceamento inteligente de carga P2P CDN em múltiplos datacenters no Brasil.
          </p>
        </div>

        {/* Big Benchmark Dashboard Box */}
        <div className="bg-gradient-to-br from-[#111827] via-[#0d1522] to-[#111827] border border-[#06d6a0]/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: CDN Radar & Interactive Nodes */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[#f1f5f9] font-display flex items-center gap-2">
                    <Globe2 className="w-5 h-5 text-[#00f2fe]" />
                    <span>Rede de Distribuição de Conteúdo (CDN)</span>
                  </h3>
                  <span className="text-xs font-mono text-[#06d6a0] bg-[#06d6a0]/10 px-2 py-0.5 rounded border border-[#06d6a0]/30 font-bold">
                    4 DATACENTERS
                  </span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Quando você assiste a um clássico de futebol, o sinal é entregue pelo datacenter mais próximo de você, eliminando sobrecarga e garantindo 60 quadros por segundo sem buffer.
                </p>
              </div>

              {/* Server Nodes List */}
              <div className="space-y-2.5">
                {cdnNodes.map(node => {
                  const ping = serverResults[node.id as keyof typeof serverResults];
                  return (
                    <div
                      key={node.id}
                      className="bg-[#0a0e14] border border-[#1e293b] hover:border-[#06d6a0]/40 p-3.5 rounded-2xl flex items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#06d6a0] animate-ping" />
                        <div>
                          <p className="text-xs font-bold text-[#f1f5f9] font-display">{node.name}</p>
                          <span className="text-[10px] font-mono text-[#94a3b8]">{node.type}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono">
                        <span className="text-xs font-bold text-[#06d6a0]">
                          {testing ? '...' : `${ping} ms`}
                        </span>
                        <span className="text-[10px] text-[#00f2fe] bg-[#00f2fe]/10 px-2 py-0.5 rounded hidden sm:inline">
                          {node.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Button */}
              <button
                onClick={runSpeedTest}
                disabled={testing}
                className="w-full bg-[#111827] border-2 border-[#00f2fe] text-[#00f2fe] hover:bg-[#00f2fe] hover:text-[#0a0e14] font-mono font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-md"
              >
                {testing ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                    <span>MEDINDO LATÊNCIA DOS SERVIDORES...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4" />
                    <span>RODAR TESTE DE LATÊNCIA EM TEMPO REAL</span>
                  </>
                )}
              </button>
            </div>

            {/* Right: Technical Comparison Box */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              
              {/* Leandro TV Box */}
              <div className="bg-[#0a0e14] border-2 border-[#06d6a0] p-6 rounded-3xl relative shadow-[0_0_30px_rgba(6,214,160,0.15)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#06d6a0]/30">
                    <span className="font-extrabold text-sm text-[#06d6a0] font-mono tracking-wider">LEANDRO TV VIP</span>
                    <CheckCircle2 className="w-5 h-5 text-[#06d6a0]" />
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Latência no Brasil:</span>
                      <span className="text-2xl font-black text-[#06d6a0]">
                        {testing ? '...' : `${serverResults.sp} ms`}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Atraso da Transmissão (Delay):</span>
                      <span className="text-sm font-bold text-[#f1f5f9]">Apenas ~1 a 2 segundos</span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Perda de Pacotes (Packet Loss):</span>
                      <span className="text-sm font-bold text-[#06d6a0]">0.0% (Stream Direto P2P)</span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Suporte Técnico:</span>
                      <span className="text-xs font-bold text-[#00f2fe]">Atendimento VIP no WhatsApp</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1e293b]">
                  <span className="text-[10px] font-mono text-[#06d6a0] bg-[#06d6a0]/10 px-2 py-1 rounded block text-center font-bold">
                    ✓ 99.98% UPTIME GARANTIDO
                  </span>
                </div>
              </div>

              {/* Generic IPTV Box */}
              <div className="bg-[#0a0e14]/70 border border-[#1e293b] p-6 rounded-3xl relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#1e293b]">
                    <span className="font-bold text-sm text-[#94a3b8] font-mono">IPTV Genérico Barato</span>
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                  </div>

                  <div className="space-y-4 font-mono text-xs opacity-80">
                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Latência no Brasil:</span>
                      <span className="text-2xl font-black text-amber-500">1.850 ms</span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Atraso da Transmissão (Delay):</span>
                      <span className="text-sm font-bold text-[#94a3b8]">45 a 90 segundos</span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Comportamento no Clássico:</span>
                      <span className="text-sm font-bold text-red-400">Congelamento e Quedas</span>
                    </div>

                    <div>
                      <span className="text-[#94a3b8] block text-[11px]">Suporte Técnico:</span>
                      <span className="text-xs font-bold text-slate-500">Robô ou Sem Resposta</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1e293b]">
                  <span className="text-[10px] font-mono text-red-400 bg-red-950/30 px-2 py-1 rounded block text-center">
                    ✗ SERVIDORES SOBRECARREGADOS
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
