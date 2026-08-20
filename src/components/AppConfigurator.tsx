import { useState } from 'react';
import { Settings2, Copy, Check, Tv, Smartphone, Laptop, Radio, ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function AppConfigurator({ onOpenTestModal }: { onOpenTestModal: (planName?: string) => void }) {
  const [selectedApp, setSelectedApp] = useState('smarters');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const apps = [
    {
      id: 'smarters',
      name: 'IPTV Smarters Pro',
      type: 'Xtream Codes API',
      devices: 'Samsung, LG, Android TV, Fire TV, iOS',
      serverUrl: 'http://cdn-br.leandrotv.vip:8080',
      port: '8080',
      dns1: '1.1.1.1',
      dns2: '8.8.8.8',
      description: 'O aplicativo mais popular e compatível com 99% das Smart TVs e celulares.',
      guide: [
        'Abra o IPTV Smarters e clique em "Adicionar Usuário"',
        'Selecione a opção "Login com Xtream Codes API"',
        'Insira o Servidor fornecido no seu teste de 1 hora',
        'Digite seu Usuário e Senha e clique em Adicionar Usuário'
      ]
    },
    {
      id: 'tivimate',
      name: 'TiviMate IPTV Player',
      type: 'Xtream Codes / M3U Plus',
      devices: 'Fire TV Stick, Android TV, TV Box',
      serverUrl: 'http://cdn-br.leandrotv.vip:8080',
      port: '8080',
      dns1: '1.1.1.1',
      dns2: '1.0.0.1',
      description: 'A interface mais fluida e idêntica a uma TV por assinatura tradicional com EPG dinâmico.',
      guide: [
        'Abra o TiviMate e vá em Adicionar Playlist',
        'Escolha Xtream Codes ou URL da Lista M3U',
        'Preencha os dados gerados no teste VIP',
        'Aguarde sincronizar o Guia EPG e divirta-se'
      ]
    },
    {
      id: 'xciptv',
      name: 'XCIPTV Player',
      type: 'Xtream Codes API',
      devices: 'TV Box, Celular Android, Fire TV',
      serverUrl: 'http://cdn-br.leandrotv.vip:8080',
      port: '8080',
      dns1: '8.8.8.8',
      dns2: '8.8.4.4',
      description: 'Interface moderna com player interno ExoPlayer e suporte total a legendas e áudios duplos.',
      guide: [
        'Abra o XCIPTV Player',
        'Cole a URL do Servidor no primeiro campo',
        'Insira seu Usuário e Senha do teste',
        'Clique em "Sign In" e acesse todos os canais e filmes'
      ]
    },
    {
      id: 'smartone',
      name: 'SmartOne / IBO Player',
      type: 'MAC Address / Portal M3U',
      devices: 'Smart TVs LG webOS, Samsung Tizen',
      serverUrl: 'http://cdn-br.leandrotv.vip:8080/get.php?username=...&password=...&type=m3u_plus',
      port: '8080',
      dns1: '1.1.1.1',
      dns2: '8.8.8.8',
      description: 'Ideal para Smart TVs sem Google Play Store via ativação por endereço MAC na loja oficial.',
      guide: [
        'Baixe o SmartOne ou IBO Player na loja de apps da sua TV',
        'Anote o Endereço MAC ou Device ID exibido na tela',
        'Envie para o suporte no WhatsApp para ativação direta em 30 segundos'
      ]
    },
    {
      id: 'ssiptv',
      name: 'SS IPTV / Web Video Caster',
      type: 'Código de Conexão M3U',
      devices: 'Smart TVs Antigas, Chromecast, PC',
      serverUrl: 'http://cdn-br.leandrotv.vip:8080/playlist.m3u8',
      port: '8080',
      dns1: '1.1.1.1',
      dns2: '8.8.8.8',
      description: 'Funciona perfeitamente em televisores que não possuem os players mais modernos.',
      guide: [
        'Abra o SS IPTV e vá em Configurações > Obter Código',
        'Envie o código para nós no WhatsApp',
        'Carregamos a lista completa diretamente na sua TV'
      ]
    }
  ];

  const currentApp = apps.find(a => a.id === selectedApp) || apps[0];

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="configurador" className="py-20 bg-[#07090e] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-xs font-mono text-[#FF6B00] font-bold">
            <Settings2 className="w-3.5 h-3.5" />
            <span>CENTRAL DE CONFIGURAÇÃO INSTANTÂNEA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 font-display">
            Compatível Com Qualquer <span className="gradient-brand-text">Aplicativo & Dispositivo</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Selecione seu aplicativo abaixo para visualizar o formato de conexão e o guia passo a passo.
          </p>
        </div>

        {/* App Switcher Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {apps.map(app => (
            <button
              key={app.id}
              onClick={() => setSelectedApp(app.id)}
              className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-2 active:scale-95 ${
                selectedApp === app.id
                  ? 'btn-brand-primary text-white shadow-lg scale-105'
                  : 'bg-[#0e131f] text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              <span>{app.name}</span>
            </button>
          ))}
        </div>

        {/* Configuration Details Box */}
        <div className="bg-[#0e131f] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Connection Parameters */}
            <div className="lg:col-span-6 space-y-4">
              <div className="border-b border-white/10 pb-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white font-display">{currentApp.name}</h3>
                  <span className="text-[10px] font-mono text-[#FF6B00] bg-[#FF6B00]/10 px-2 py-0.5 rounded border border-[#FF6B00]/30 font-bold">
                    {currentApp.type}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{currentApp.description}</p>
                <p className="text-[11px] font-mono text-[#FF6B00] mt-1">Compatibilidade: {currentApp.devices}</p>
              </div>

              {/* URL & Host Copy Box */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[11px] font-mono text-slate-400 uppercase font-bold block mb-1">
                    URL do Servidor / Host DNS:
                  </label>
                  <div className="flex items-center bg-[#07090e] border border-white/10 rounded-xl p-2.5">
                    <input
                      type="text"
                      readOnly
                      value={currentApp.serverUrl}
                      className="bg-transparent text-xs font-mono text-[#FF6B00] flex-1 outline-none select-all"
                    />
                    <button
                      onClick={() => copyToClipboard(currentApp.serverUrl, 'serverUrl')}
                      className="p-1.5 rounded-lg bg-[#131927] hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Copiar URL"
                    >
                      {copiedField === 'serverUrl' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Porta:
                    </label>
                    <div className="bg-[#07090e] border border-white/10 rounded-xl p-2.5 text-xs font-mono text-white flex justify-between items-center">
                      <span>{currentApp.port}</span>
                      <span className="text-[10px] text-[#FF6B00]">Padrão P2P</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      DNS Recomendado:
                    </label>
                    <div className="bg-[#07090e] border border-white/10 rounded-xl p-2.5 text-xs font-mono text-white flex justify-between items-center">
                      <span>{currentApp.dns1}</span>
                      <span className="text-[10px] text-[#8B5CF6]">Cloudflare</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#07090e] border border-[#FF6B00]/20 rounded-xl p-3 flex items-start gap-2.5 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <p className="text-[11px]">
                    Seu usuário e senha individuais são gerados instantaneamente ao solicitar o teste de 1 hora sem custo.
                  </p>
                </div>

              </div>

            </div>

            {/* Right: Step-by-Step Guide */}
            <div className="lg:col-span-6 bg-[#07090e] border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                <Zap className="w-4 h-4 text-[#FF6B00]" />
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Passo a Passo de Instalação Rápida
                </h4>
              </div>

              <div className="space-y-3">
                {currentApp.guide.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#131927] border border-[#FF6B00]/40 text-[#FF6B00] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenTestModal(`Configuração ${currentApp.name}`)}
                  className="w-full btn-brand-primary font-extrabold py-3.5 rounded-xl text-xs transition-all cursor-pointer shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>GERAR TESTE 1H PARA {currentApp.name.toUpperCase()}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
