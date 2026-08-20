import { useState } from 'react';
import { Search, Play, Tv, Film, Flame, Trophy, Heart, Sparkles, Check, Radio } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface ChannelExplorerProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function ChannelExplorer({ onOpenTestModal }: ChannelExplorerProps) {
  const [activeTab, setActiveTab] = useState('futebol');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<string | null>('Premiere Clubes 4K');

  const categories = [
    { id: 'futebol', name: 'Futebol Ao Vivo', icon: Trophy, count: '+120 Canais' },
    { id: 'filmes', name: 'Filmes & Séries', icon: Film, count: '+120.000 VOD' },
    { id: 'premiere', name: 'Premiere & Combate', icon: Flame, count: 'P2P 4K' },
    { id: 'hbo', name: 'HBO & Telecine', icon: Sparkles, count: 'Sem Delay' },
    { id: 'abertos', name: 'Abertos & Variedades', icon: Tv, count: 'Nacionais' },
  ];

  const channelsData: Record<string, Array<{ name: string; quality: string; tag: string; bg: string }>> = {
    futebol: [
      { name: 'Premiere Clubes 4K', quality: '2160p P2P', tag: 'BRASILEIRÃO', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'SporTV 1 4K', quality: '1080p 60fps', tag: 'AO VIVO', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
      { name: 'ESPN 1 Brasil 4K', quality: '2160p P2P', tag: 'CHAMPIONS', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'CazéTV ao Vivo', quality: '1080p 60fps', tag: 'FULL HD', bg: 'from-[#2563EB]/20 to-[#0e131f]' },
      { name: 'BandSports 4K', quality: '1080p 60fps', tag: 'F1 & TÊNIS', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Nosso Futebol +', quality: '1080p 60fps', tag: 'SÉRIE C/D', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
    ],
    filmes: [
      { name: 'Lançamentos Cinema 2026', quality: '4K HDR', tag: 'DUBLADO', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'Netflix Exclusivos', quality: '4K Ultra', tag: 'COMPLETO', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
      { name: 'Séries HBO & Max', quality: '4K Ultra', tag: 'SÉRIES', bg: 'from-[#2563EB]/20 to-[#0e131f]' },
      { name: 'Catálogo Disney+ & Marvel', quality: '4K HDR', tag: 'DISNEY', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Doramas & Animes HD', quality: '1080p', tag: 'ORIENTAL', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'Filmes 4K Remux Pure', quality: '4K Remux', tag: 'AUDIO 5.1', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
    ],
    premiere: [
      { name: 'Premiere 1 4K', quality: '2160p', tag: 'BRASILEIRÃO', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Premiere 2 4K', quality: '2160p', tag: 'SÉRIE B', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Canal Combate HD', quality: '1080p', tag: 'UFC AO VIVO', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
      { name: 'Premiere Mosaico HD', quality: '1080p', tag: 'MULTI-JOGOS', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
    ],
    hbo: [
      { name: 'HBO 1 HD', quality: '1080p', tag: 'FILMES', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'HBO 2 HD', quality: '1080p', tag: 'DUBLADO', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'Telecine Pipoca 4K', quality: '2160p', tag: 'LIDER', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Telecine Premium 4K', quality: '2160p', tag: 'CINEMA', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
    ],
    abertos: [
      { name: 'Globo SP 4K P2P', quality: '2160p', tag: 'SÃO PAULO', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'Globo RJ 4K P2P', quality: '2160p', tag: 'RIO', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
      { name: 'SBT HD Brasil', quality: '1080p', tag: 'NACIONAL', bg: 'from-[#2563EB]/20 to-[#0e131f]' },
      { name: 'Record TV HD', quality: '1080p', tag: 'NACIONAL', bg: 'from-[#8B5CF6]/20 to-[#0e131f]' },
      { name: 'Band HD Brasil', quality: '1080p', tag: 'NACIONAL', bg: 'from-[#FF1E56]/20 to-[#0e131f]' },
      { name: 'Canais Infantis HD', quality: '1080p', tag: 'DISNEY/NICK', bg: 'from-[#FF6B00]/20 to-[#0e131f]' },
    ]
  };

  const currentChannels = (channelsData[activeTab] || []).filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="canais" className="py-20 bg-[#07090e] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/30 font-mono text-xs font-bold px-3.5 py-1 rounded-full uppercase">
              GRADE OFICIAL 2026
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 font-display">
              Grade de Canais & VOD <span className="gradient-brand-text">Leandro TV</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl font-sans">
              Assista a todos os jogos do seu time sem delay e aos lançamentos dos cinemas direto da sua Smart TV ou celular.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar canal ou filme..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#0e131f] border border-white/10 focus:border-[#FF6B00] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors outline-none"
            />
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map(cat => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'btn-brand-primary text-white shadow-md'
                    : 'bg-[#0e131f] border border-white/10 text-slate-400 hover:text-white hover:border-[#FF6B00]/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${isActive ? 'bg-black/30 text-white font-bold' : 'bg-[#07090e] text-slate-400'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Channel Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentChannels.length > 0 ? (
            currentChannels.map((ch, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedChannel(ch.name)}
                className={`bg-gradient-to-br ${ch.bg} border p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all hover:scale-[1.01] ${
                  selectedChannel === ch.name
                    ? 'border-[#FF6B00] shadow-[0_0_25px_rgba(255,107,0,0.25)] bg-[#131927]'
                    : 'border-white/10 hover:border-[#FF6B00]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#07090e] border border-white/10 flex items-center justify-center text-[#FF6B00] font-bold font-mono text-xs">
                    <Play className="w-4 h-4 fill-[#FF6B00]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white font-display">{ch.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-mono bg-[#FF6B00]/20 text-[#FF6B00] px-1.5 py-0.2 rounded font-semibold">
                        {ch.quality}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{ch.tag}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-300 bg-[#07090e] px-2.5 py-1 rounded-lg border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF1E56] animate-ping" />
                    AO VIVO
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-8 text-center text-slate-400 font-mono text-sm">
              Nenhum canal encontrado para "{searchQuery}". Solicite a grade completa no WhatsApp!
            </div>
          )}
        </div>

        {/* CTA Banner inside Explorer */}
        <div className="mt-10 bg-[#0e131f] border-2 border-[#FF6B00]/40 p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center md:text-left">
            <BrandLogo variant="symbol" size="lg" />
            <div>
              <h3 className="font-black text-lg text-white font-display">Quer ver a lista completa de +180.000 canais?</h3>
              <p className="text-xs text-slate-400 mt-0.5">Receba a playlist em M3U ou Código para seu aplicativo IPTV em menos de 2 minutos.</p>
            </div>
          </div>

          <button
            onClick={() => {
              if (window.trackCtaClick) window.trackCtaClick('ChannelExplorerCTA', 'R$29,90');
              onOpenTestModal('Lista Completa 180k Canais');
            }}
            className="btn-brand-primary px-6 py-3.5 rounded-2xl text-xs md:text-sm font-black whitespace-nowrap cursor-pointer active:scale-95"
          >
            TESTAR LISTA COMPLETA GRÁTIS
          </button>
        </div>

      </div>
    </section>
  );
}
