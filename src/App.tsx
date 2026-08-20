/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import StickyBar from './components/StickyBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LivePlayerPreview from './components/LivePlayerPreview';
import Benefits from './components/Benefits';
import ChannelExplorer from './components/ChannelExplorer';
import SavingsCalculator from './components/SavingsCalculator';
import Plans from './components/Plans';
import SpeedBenchmark from './components/SpeedBenchmark';
import AppConfigurator from './components/AppConfigurator';
import DeviceGuide from './components/DeviceGuide';
import SocialProof from './components/SocialProof';
import FAQ from './components/FAQ';
import StickyFooter from './components/StickyFooter';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';
import LiveActivityToast from './components/LiveActivityToast';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import NextJsCodeViewer from './components/NextJsCodeViewer';
import BrandGuideModal from './components/BrandGuideModal';

export default function App() {
  const [testModalOpen, setTestModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState<string | undefined>();
  const [showCodeViewer, setShowCodeViewer] = useState(false);
  const [showBrandGuide, setShowBrandGuide] = useState(false);

  const handleOpenTestModal = (planName?: string) => {
    setSelectedPlanName(planName);
    setTestModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc] font-sans antialiased selection:bg-[#FF6B00] selection:text-white relative">
      
      {/* Fixed Top Alert Bar */}
      <StickyBar onOpenTestModal={handleOpenTestModal} />

      {/* Main Glass Navbar with Brand Logo */}
      <Navbar 
        onOpenTestModal={() => handleOpenTestModal()} 
        showCodeViewer={showCodeViewer}
        setShowCodeViewer={setShowCodeViewer}
        onOpenBrandGuide={() => setShowBrandGuide(true)}
      />

      {/* Main Content Flow */}
      <main>
        {/* 1. Hero Section with H1 SEO and Inline Lead Form */}
        <Hero onOpenTestModal={handleOpenTestModal} />

        {/* 2. Interactive Smart TV Live 4K Player Simulator with Brand Play button */}
        <LivePlayerPreview onOpenTestModal={handleOpenTestModal} />

        {/* 3. 3D Architectural Benefits */}
        <Benefits />

        {/* 4. Channel & VOD Explorer with Search and Filter */}
        <ChannelExplorer onOpenTestModal={handleOpenTestModal} />

        {/* 5. Interactive ROI and Annual Savings Calculator */}
        <SavingsCalculator onOpenTestModal={handleOpenTestModal} />

        {/* 6. Pricing Tables featuring R$ 29,90/mês & PIX */}
        <Plans onOpenTestModal={handleOpenTestModal} />

        {/* 7. Live Speed & CDN Radar Latency Benchmark */}
        <SpeedBenchmark />

        {/* 8. Xtream Codes & DNS App Configurator Tool */}
        <AppConfigurator onOpenTestModal={handleOpenTestModal} />

        {/* 9. Device Step by Step Installation Guide */}
        <DeviceGuide onOpenTestModal={handleOpenTestModal} />

        {/* 10. Auto-scrolling Wall of Reviews & Social Proof */}
        <SocialProof />

        {/* 11. FAQ with Schema Sync */}
        <FAQ onOpenTestModal={handleOpenTestModal} />
      </main>

      {/* Sticky Mobile & Desktop Conversion Bar */}
      <StickyFooter onOpenTestModal={handleOpenTestModal} />

      {/* Complete Footer with SEO keywords cloud & Brand guidelines trigger */}
      <Footer onOpenBrandGuide={() => setShowBrandGuide(true)} />

      {/* Interactive Conversion Modal */}
      <LeadModal
        isOpen={testModalOpen}
        onClose={() => setTestModalOpen(false)}
        selectedPlanName={selectedPlanName}
      />

      {/* Real-time Sales Activity Toast Notification */}
      <LiveActivityToast />

      {/* Floating VIP WhatsApp Support Bubble with Brand symbol */}
      <FloatingWhatsApp onOpenTestModal={handleOpenTestModal} />

      {/* Brand Identity & Guidelines Modal (SVG & Color tokens export) */}
      <BrandGuideModal
        isOpen={showBrandGuide}
        onClose={() => setShowBrandGuide(false)}
      />

      {/* Next.js 14 Code Architecture Viewer Modal */}
      {showCodeViewer && (
        <NextJsCodeViewer onClose={() => setShowCodeViewer(false)} />
      )}
    </div>
  );
}
