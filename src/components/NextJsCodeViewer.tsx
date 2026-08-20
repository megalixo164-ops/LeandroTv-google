import { useState } from 'react';
import { Folder, FileCode, Copy, Check, Terminal, X, Layout, Layers } from 'lucide-react';

export default function NextJsCodeViewer({ onClose }: { onClose: () => void }) {
  const [activeFile, setActiveFile] = useState('/app/page.tsx');
  const [copied, setCopied] = useState(false);

  const codeFiles: Record<string, string> = {
    '/app/layout.tsx': `import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { generateProductSchema, generateFaqSchema } from '@/lib/schema';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'IPTV Grátis e Assinar IPTV Barato — Leandro TV | R$29,90/mês',
  description: 'Assine o melhor servidor de IPTV barato do Brasil por apenas R$ 29,90/mês. Teste grátis de 1 hora sem compromisso. Canais em 4K, Filmes, Séries e Futebol ao vivo.',
  keywords: ['IPTV grátis', 'assinar IPTV barato', 'teste IPTV grátis', 'servidor IPTV 4K', 'Leandro TV'],
  alternates: {
    canonical: 'https://leandrotv.com.br/',
  },
  openGraph: {
    title: 'IPTV Barato e Sem Travamentos — Leandro TV R$ 29,90/mês',
    description: 'Libere +180.000 conteúdos em Full HD e 4K. Solicite seu teste grátis no WhatsApp!',
    url: 'https://leandrotv.com.br/',
    siteName: 'Leandro TV',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" class="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateProductSchema()),
          }}
        />
      </head>
      <body className={\`\${spaceGrotesk.variable} \${jetbrainsMono.variable} bg-[#0a0e14] text-[#f1f5f9] antialiased\`}>
        {children}
      </body>
    </html>
  );
}`,

    '/app/page.tsx': `import StickyBar from '@/components/StickyBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import ChannelExplorer from '@/components/ChannelExplorer';
import Plans from '@/components/Plans';
import SpeedBenchmark from '@/components/SpeedBenchmark';
import DeviceGuide from '@/components/DeviceGuide';
import SocialProof from '@/components/SocialProof';
import FAQ from '@/components/FAQ';
import StickyFooter from '@/components/StickyFooter';
import Footer from '@/components/Footer';

export const revalidate = 3600; // ISR - Incremental Static Regeneration a cada 1h

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0e14] text-[#f1f5f9]">
      <StickyBar />
      <Navbar />
      <Hero />
      <Benefits />
      <ChannelExplorer />
      <Plans />
      <SpeedBenchmark />
      <DeviceGuide />
      <SocialProof />
      <FAQ />
      <StickyFooter />
      <Footer />
    </main>
  );
}`,

    '/app/precos/page.tsx': `import Plans from '@/components/Plans';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Planos de IPTV Barato R$ 29,90/mês — Leandro TV',
  description: 'Confira nossos planos de IPTV com teste grátis de 1 hora sem fidelidade.',
  alternates: {
    canonical: 'https://leandrotv.com.br/precos',
  },
};

export default function PrecosPage() {
  return (
    <main className="min-h-screen bg-[#0a0e14] pt-12">
      <Plans />
      <FAQ />
      <Footer />
    </main>
  );
}`,

    '/app/globals.css': `@import "tailwindcss";

@layer base {
  :root {
    --bg-canvas: #0a0e14;
    --bg-surface: #111827;
    --text-main: #f1f5f9;
    --text-muted: #94a3b8;
    --accent-mint: #06d6a0;
    --accent-cyan: #00f2fe;
    --accent-purple: #a855f7;
    --border-subtle: #1e293b;
  }

  body {
    background-color: var(--bg-canvas);
    color: var(--text-main);
  }
}

.gradient-text-neon {
  background: linear-gradient(135deg, #00f2fe 0%, #06d6a0 50%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`,

    '/lib/schema.ts': `export const generateProductSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Plano Mensal VIP Leandro TV",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "BRL",
    "price": "29.90",
    "availability": "https://schema.org/InStock"
  }
});`,

    '/app/api/lead/route.ts': `import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('[Next.js 14 API Route /api/lead] Novo lead recebido:', body);
    
    // Processamento de Lead e envio de Webhook / WhatsApp CRM
    return NextResponse.json({ 
      success: true, 
      message: 'Lead registrado com sucesso! Teste de 1 hora liberado.',
      timestamp: new Date().toISOString()
    }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: 'Erro ao processar lead' }, { status: 500 });
  }
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeFiles[activeFile] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0e14]/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-[#111827] border border-[#a855f7]/50 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.25)]">
        
        {/* Header */}
        <div className="bg-[#0a0e14] border-b border-[#1e293b] px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="font-mono text-xs text-[#a855f7] font-bold flex items-center gap-1.5 ml-2">
              <Terminal className="w-4 h-4" />
              Arquitetura Next.js 14 (App Router) — Leandro TV
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-[#94a3b8] hover:text-[#f1f5f9] p-1 rounded-lg bg-[#111827] border border-[#1e293b] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Split */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* File Tree Sidebar */}
          <div className="w-64 bg-[#0d131c] border-r border-[#1e293b] p-4 font-mono text-xs space-y-3 overflow-y-auto shrink-0">
            <div className="text-[#94a3b8] font-bold text-[11px] uppercase tracking-wider mb-2">Estrutura de Arquivos</div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[#06d6a0] font-bold">
                <Folder className="w-4 h-4" />
                <span>/app</span>
              </div>

              <div className="pl-4 space-y-1">
                {['/app/layout.tsx', '/app/page.tsx', '/app/globals.css', '/app/precos/page.tsx', '/app/api/lead/route.ts'].map(filePath => (
                  <button
                    key={filePath}
                    onClick={() => setActiveFile(filePath)}
                    className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 cursor-pointer transition-colors ${
                      activeFile === filePath
                        ? 'bg-[#a855f7]/20 text-[#a855f7] font-bold border border-[#a855f7]/40'
                        : 'text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#111827]'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{filePath.replace('/app', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#1e293b]">
              <div className="flex items-center gap-1.5 text-[#00f2fe] font-bold mb-1">
                <Folder className="w-4 h-4" />
                <span>/lib</span>
              </div>
              <button
                onClick={() => setActiveFile('/lib/schema.ts')}
                className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 cursor-pointer ${
                  activeFile === '/lib/schema.ts'
                    ? 'bg-[#00f2fe]/20 text-[#00f2fe] font-bold'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
              >
                <FileCode className="w-3.5 h-3.5 shrink-0" />
                <span>/lib/schema.ts</span>
              </button>
            </div>
          </div>

          {/* Code View Area */}
          <div className="flex-1 flex flex-col bg-[#0a0e14] overflow-hidden">
            <div className="bg-[#111827] border-b border-[#1e293b] px-4 py-2 flex items-center justify-between font-mono text-xs">
              <span className="text-[#06d6a0] font-bold">{activeFile}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#0a0e14] border border-[#1e293b] text-[#94a3b8] hover:text-[#f1f5f9] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#06d6a0]" />
                    <span className="text-[#06d6a0]">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Código</span>
                  </>
                )}
              </button>
            </div>

            <pre className="flex-1 p-5 overflow-auto font-mono text-xs text-[#f1f5f9] leading-relaxed selection:bg-[#a855f7]/30">
              <code>{codeFiles[activeFile]}</code>
            </pre>
          </div>

        </div>

      </div>
    </div>
  );
}
