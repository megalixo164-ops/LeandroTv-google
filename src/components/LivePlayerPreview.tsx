import { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Tv, Sparkles, Activity, ShieldCheck, Zap, Radio, Film, Trophy, Check } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface LivePlayerPreviewProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function LivePlayerPreview({ onOpenTestModal }: LivePlayerPreviewProps) {
  const [activeChannelId, setActiveChannelId] = useState('premiere');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [buffering, setBuffering] = useState(false);
  const [liveLatency, setLiveLatency] = useState(0.02);

  const demoChannels = [
    {
      id: 'premiere',
      name: 'Premiere Clubes 4K UHD',
      category: 'Futebol Ao Vivo',
      program: 'Brasileirão Série A: Flamengo vs Palmeiras',
      icon: Trophy,
      quality: '4K 60FPS P2P',
      bitrate: '19.4 Mbps',
      audio: 'Dolby Digital 5.1',
      bgGradient: 'from-[#FF6B00]/40 via-[#FF1E56]/30 to-black',
      matchScore: 'FLA 2 x 1 PAL (82\')',
      liveBadge: 'P2P ULTRA LOW LATENCY',
      accentColor: '#FF6B00',
    },
    {
      id: 'espn',
      name: 'ESPN 1 4K Brasil',
      category: 'Champions League',
      program: 'UEFA Champions League: Real Madrid vs Man. City',
      icon: Trophy,
      quality: '4K Ultra HD',
      bitrate: '17.8 Mbps',
      audio: 'Dolby Atmos',
      bgGradient: 'from-[#FF1E56]/40 via-[#8B5CF6]/30 to-black',
      matchScore: 'RMA 3 x 3 MCI (89\')',
      liveBadge: 'ZERO DELAY',
      accentColor: '#FF1E56',
    },
    {
      id: 'hbo',
      name: 'Max / HBO Platinum 4K',
      category: 'Filmes & Séries',
      program: 'House of the Dragon — Temporada 2 (4K HDR)',
      icon: Film,
      quality: '4K HDR10+',
      bitrate: '22.8 Mbps',
      audio: 'Dolby 5.1 Surround',
      bgGradient: 'from-[#8B5CF6]/40 via-[#2563EB]/30 to-black',
      matchScore: 'Episódio 8 (Dublado/Legendado)',
      liveBadge: 'CINEMA HDR',
      accentColor: '#8B5CF6',
    },
    {
      id: 'telecine',
      name: 'Telecine Pipoca 4K',
      category: 'Lançamentos',
      program: 'Lançamentos dos Cinemas 2026',
      icon: Sparkles,
      quality: '4K Remux Pure',
      bitrate: '19.2 Mbps',
      audio: '5.1 Surround',
      bgGradient: 'from-[#FF6B00]/40 via-[#8B5CF6]/30 to-black',
      matchScore: 'Em Alta no Brasil',
      liveBadge: 'CATÁLOGO VOD',
      accentColor: '#FF6B00',
    },
    {
      id: 'caze',
      name: 'CazéTV ao Vivo 4K',
      category: 'Esportes Web',
      program: 'Transmissão Oficial ao Vivo em Full HD 60fps',
      icon: Radio,
      quality: '1080p60 Pro',
      bitrate: '14.2 Mbps',
      audio: 'Stereo Hi-Fi',
      bgGradient: 'from-[#2563EB]/40 via-[#FF1E56]/30 to-black',
      matchScore: 'Ao Vivo com Reações',
      liveBadge: 'TRANSMISSÃO DIRETA',
      accentColor: '#2563EB',
    }
  ];

  const currentChannel = demoChannels.find(c => c.id === activeChannelId) || demoChannels[0];

  const handleChannelSelect = (channelId: string) => {
    if (channelId === activeChannelId) return;
    setBuffering(true);
    setActiveChannelId(channelId);
    setLiveLatency(Number((Math.random() * 0.02 + 0.01).toFixed(3)));
    setTimeout(() => {
      setBuffering(false);
    }, 280);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLatency(Number((Math.random() * 0.01 + 0.015).toFixed(3)));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="demo-player" className="py-20 bg-[#07090e] border-b border-white/10 relative overflow-hidden">
      {/* Background glow matching the brand spectrum */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-gradient-to-r from-[#FF6B00]/10 via-[#FF1E56]/10 to-[#8B5CF6]/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-xs font-mono text-[#FF6B00] font-bold">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>PLAYER SIMULADOR INTERATIVO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-3 font-display">
            Sinta a Experiência <span className="gradient-brand-text">4K Real Anti-Trava</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Troque de canal e experimente a velocidade instantânea do sinal entregue pelos nossos servidores P2P.
          </p>
        </div>

        {/* Player TV Frame */}
        <div className="bg-[#0e131f] border border-white/10 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_0_50px_rgba(255,107,0,0.15)] relative">
          
          {/* Top Bar of TV UI */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10 font-mono text-xs">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF1E56]" />
                <span className="w-3 h-3 rounded-full bg-[#FF6B00]" />
                <span className="w-3 h-3 rounded-full bg-[#2563EB]" />
              </div>
              <div className="flex items-center gap-2">
                <BrandLogo variant="symbol" size="sm" customSize={20} />
                <span className="text-white font-bold tracking-wider">LEANDRO TV SMART PLAYER V6.0</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="flex items-center gap-1.5 text-[#FF6B00]">
                <Activity className="w-3.5 h-3.5 animate-pulse text-[#FF1E56]" />
                <span>Latência: {liveLatency}s (Zero Delay)</span>
              </div>
              <span className="hidden sm:inline bg-[#07090e] px-2.5 py-0.5 rounded border border-white/10 text-white">
                Bitrate: {currentChannel.bitrate}
              </span>
              <span className="btn-brand-play px-2.5 py-0.5 rounded text-[10px] font-bold">
                P2P CDN ATIVO
              </span>
            </div>
          </div>

          {/* Player Screen & Channel List Grid */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Main Interactive Screen Canvas */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-black rounded-2xl overflow-hidden border border-white/10 relative min-h-[360px] sm:min-h-[440px] shadow-2xl">
              
              {/* Dynamic Animated Video Simulation Canvas */}
              <div className={`absolute inset-0 bg-gradient-to-br ${currentChannel.bgGradient} opacity-95 transition-all duration-700 flex items-center justify-center`}>
                
                {/* Background grid scanlines */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                
                {buffering ? (
                  <div className="text-center space-y-3 z-10">
                    <div className="w-14 h-14 rounded-full border-3 border-[#FF6B00] border-t-transparent animate-spin mx-auto" />
                    <p className="text-xs font-mono text-[#FF6B00] font-bold tracking-wider">CONECTANDO AO FLUXO P2P ULTRA HD...</p>
                  </div>
                ) : (
                  <div className="text-center p-6 space-y-4 z-10 max-w-md">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/70 border border-white/20 backdrop-blur-md text-xs font-mono text-white">
                      <span className="w-2 h-2 rounded-full bg-[#FF1E56] animate-ping" />
                      <span className="font-bold text-[#FF6B00]">{currentChannel.liveBadge}</span>
                      <span>•</span>
                      <span>{currentChannel.matchScore}</span>
                    </div>

                    <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight font-display drop-shadow-lg">
                      {currentChannel.program}
                    </h3>

                    <p className="text-xs text-slate-300 font-mono">
                      {currentChannel.quality} • Áudio {currentChannel.audio} • 60 FPS Sem Trava
                    </p>

                    <div className="pt-2 flex items-center justify-center gap-3">
                      <button
                        onClick={() => onOpenTestModal(currentChannel.name)}
                        className="btn-brand-primary px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                      >
                        <Zap className="w-4 h-4 fill-white" />
                        <span>ASSISTIR NA MINHA TV</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Watermark & Channel Logo Overlay */}
              <div className="relative z-10 p-4 flex items-center justify-between">
                <div className="bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg">
                  <BrandLogo variant="symbol" size="sm" customSize={22} />
                  <span className="font-bold text-xs text-white font-display">{currentChannel.name}</span>
                </div>

                <div className="bg-[#FF1E56] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md shadow flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  AO VIVO
                </div>
              </div>

              {/* Player Controls Bar */}
              <div className="relative z-10 p-4 bg-gradient-to-t from-black/95 via-black/60 to-transparent">
                
                {/* Fluid Brand Gradient Scrubber */}
                <div className="w-full bg-white/20 h-1.5 rounded-full mb-3 overflow-hidden cursor-pointer">
                  <div className="brand-progress-bar h-full w-[78%]" />
                </div>

                <div className="flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-white"
                      title={isPlaying ? 'Pausar' : 'Reproduzir'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    </button>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-white"
                      title={isMuted ? 'Desmutar' : 'Mutar'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#FF6B00]" />}
                    </button>

                    <span className="font-mono text-[11px] text-slate-300 hidden sm:inline">
                      82:14 / 90:00 (Sinal Direto P2P)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="bg-[#FF6B00]/20 text-[#FF6B00] px-2.5 py-0.5 rounded border border-[#FF6B00]/40 font-bold">
                      {currentChannel.quality}
                    </span>
                    <button
                      onClick={() => onOpenTestModal('Teste 1H Simulador Full')}
                      className="text-slate-300 hover:text-white p-2 rounded-xl hover:bg-white/10 cursor-pointer"
                      title="Tela cheia"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Channel Switcher List */}
            <div className="lg:col-span-4 flex flex-col justify-between bg-[#07090e] border border-white/10 rounded-2xl p-4 space-y-3">
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    Grade de Destaques
                  </span>
                  <span className="text-[10px] font-mono text-[#FF6B00] bg-[#FF6B00]/10 px-2 py-0.5 rounded font-bold">
                    +180k Canais & Filmes
                  </span>
                </div>

                <div className="space-y-2">
                  {demoChannels.map(channel => {
                    const isSelected = channel.id === activeChannelId;
                    const Icon = channel.icon;
                    return (
                      <button
                        key={channel.id}
                        onClick={() => handleChannelSelect(channel.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-[#131927] border-[#FF6B00] shadow-[0_0_20px_rgba(255,107,0,0.25)]'
                            : 'bg-[#0e131f] border-white/5 hover:border-white/20 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs ${
                            isSelected ? 'btn-brand-primary text-white font-bold' : 'bg-[#131927] text-slate-400'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className={`font-bold text-xs font-display ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                              {channel.name}
                            </p>
                            <p className="text-[10px] text-slate-400 font-mono truncate max-w-[150px]">
                              {channel.category}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            isSelected ? 'bg-[#FF6B00]/20 text-[#FF6B00]' : 'text-slate-500'
                          }`}>
                            {isSelected ? 'Sintonizado' : 'Trocar'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Card CTA */}
              <div className="pt-3 border-t border-white/10 bg-[#131927] p-4 rounded-xl text-center space-y-2.5">
                <p className="text-xs text-white font-bold">
                  Quer assistir todos os canais liberados?
                </p>
                <button
                  onClick={() => onOpenTestModal('Teste Player Demo')}
                  className="w-full btn-brand-primary py-3 rounded-xl text-xs font-black cursor-pointer active:scale-95 block"
                >
                  SOLICITAR LOGIN DE TESTE 1H
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
