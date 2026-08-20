import { useState } from 'react';
import { Tv, Smartphone, Monitor, HardDrive, Flame, Check, HelpCircle } from 'lucide-react';

interface DeviceGuideProps {
  onOpenTestModal: (planName?: string) => void;
}

export default function DeviceGuide({ onOpenTestModal }: DeviceGuideProps) {
  const [selectedDevice, setSelectedDevice] = useState('smart-tv');

  const devices = [
    {
      id: 'smart-tv',
      name: 'Smart TV (Samsung/LG)',
      icon: Tv,
      apps: ['IPTV Smarters Pro', 'SS IPTV', 'SmartOne IPTV', 'BOB Player', 'IBO Player'],
      steps: [
        'Abra a loja de aplicativos da sua Smart TV (Samsung Apps ou LG Content Store).',
        'Busque pelo aplicativo "IPTV Smarters Pro" ou "SmartOne IPTV".',
        'Abra o aplicativo e escolha a opção "Entrar com API Xtream Codes".',
        'Insira o usuário, senha e URL do servidor enviados no seu teste grátis.'
      ]
    },
    {
      id: 'tv-box',
      name: 'TV Box / Android TV',
      icon: HardDrive,
      apps: ['XCIPTV Player', 'IPTV Smarters Pro', 'TiviMate', 'TV Express'],
      steps: [
        'Abra a Google Play Store na sua TV Box ou Android TV.',
        'Pesquise e instale o aplicativo "XCIPTV Player" ou "TiviMate".',
        'Digite os dados de acesso fornecidos no suporte WhatsApp.',
        'Pronto! A lista de canais, filmes e séries será carregada em segundos.'
      ]
    },
    {
      id: 'firestick',
      name: 'Fire TV Stick Amazon',
      icon: Flame,
      apps: ['Downloader App', 'XCIPTV', 'IPTV Smarters Pro'],
      steps: [
        'Baixe o aplicativo "Downloader" na loja da Amazon.',
        'Abra o Downloader e insira o código direto ou link de download enviado pela nossa equipe.',
        'Instale o aplicativo da Leandro TV e insira seu usuário e senha.',
        'Aproveite transmissões em 4K no seu Fire Stick sem congelamento.'
      ]
    },
    {
      id: 'celular',
      name: 'Celular (Android / iPhone)',
      icon: Smartphone,
      apps: ['GSE Smart IPTV', 'IPTV Smarters Lite', 'XCIPTV Mobile'],
      steps: [
        'Acesse a Google Play Store ou Apple App Store no celular.',
        'Instale o app "IPTV Smarters Lite" ou "GSE Smart IPTV".',
        'Configure seus dados de acesso Xtream Codes ou M3U.',
        'Assista ao futebol ao vivo onde estiver pelo 4G ou Wi-Fi.'
      ]
    },
    {
      id: 'pc',
      name: 'PC / Notebook (Windows/Mac)',
      icon: Monitor,
      apps: ['IPTV Smarters Web', 'VLC Media Player', 'IPTVSmarters Windows'],
      steps: [
        'Você pode assistir direto no seu navegador via Web Player sem instalar nada.',
        'Ou baixe o software IPTV Smarters para Windows / Mac.',
        'Insira os dados do seu teste grátis de 1 hora.',
        'Navegue entre os canais de esportes e catálogo de cinema.'
      ]
    }
  ];

  const current = devices.find(d => d.id === selectedDevice) || devices[0];

  return (
    <section id="dispositivos" className="py-20 bg-[#0d131c] border-b border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="bg-[#06d6a0]/10 text-[#06d6a0] border border-[#06d6a0]/30 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase">
            PASSO A PASSO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f5f9] mt-3 font-display">
            Como Instalar o IPTV na <span className="gradient-text-neon">Sua Smart TV</span>
          </h2>
          <p className="text-[#94a3b8] text-sm mt-2">
            Selecione seu aparelho abaixo e veja como é fácil começar em menos de 3 minutos.
          </p>
        </div>

        {/* Device Selector Tabs */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {devices.map(dev => {
            const Icon = dev.icon;
            const isSelected = selectedDevice === dev.id;
            return (
              <button
                key={dev.id}
                onClick={() => setSelectedDevice(dev.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#06d6a0] text-[#0a0e14] font-bold shadow-lg shadow-[#06d6a0]/20'
                    : 'bg-[#111827] border border-[#1e293b] text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#0a0e14]' : 'text-[#06d6a0]'}`} />
                <span>{dev.name}</span>
              </button>
            );
          })}
        </div>

        {/* Step by step container */}
        <div className="bg-[#111827] border border-[#1e293b] rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#1e293b] pb-6 mb-6 gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#f1f5f9] font-display flex items-center gap-2">
                <span>Guia para {current.name}</span>
              </h3>
              <p className="text-xs text-[#94a3b8] mt-1">
                Aplicativos recomendados: <strong className="text-[#06d6a0]">{current.apps.join(', ')}</strong>
              </p>
            </div>

            <button
              onClick={() => onOpenTestModal(`Instalação em ${current.name}`)}
              className="bg-[#0a0e14] border border-[#06d6a0] text-[#06d6a0] font-bold px-4 py-2 rounded-xl text-xs hover:bg-[#06d6a0]/10 transition-all cursor-pointer whitespace-nowrap"
            >
              Precisa de ajuda? Falar com Técnico no WhatsApp
            </button>
          </div>

          <div className="space-y-4">
            {current.steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-[#0a0e14] p-4 rounded-xl border border-[#1e293b]">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#06d6a0] to-[#00f2fe] text-[#0a0e14] font-mono font-extrabold flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-[#f1f5f9] pt-1 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
