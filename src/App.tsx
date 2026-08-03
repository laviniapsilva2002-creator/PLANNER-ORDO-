import React, { useState, useEffect } from 'react';
import { SeoHead } from './components/SeoHead';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyOrdo } from './components/WhyOrdo';
import { FeaturesGrid } from './components/FeaturesGrid';
import { ModuleDeepDive } from './components/ModuleDeepDive';
import { Benefits } from './components/Benefits';
import { HowItWorks } from './components/HowItWorks';
import { TargetAudienceSection } from './components/TargetAudience';
import { Comparison } from './components/Comparison';
import { AuthorSection } from './components/AuthorSection';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ScreenshotManagerDrawer } from './components/ScreenshotManagerDrawer';

export default function App() {
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ordo_custom_screenshots');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleImageChange = (id: string, url: string | undefined) => {
    setCustomImages((prev) => {
      const updated = { ...prev };
      if (url) {
        updated[id] = url;
      } else {
        delete updated[id];
      }
      try {
        localStorage.setItem('ordo_custom_screenshots', JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save custom image to localStorage', e);
      }
      return updated;
    });
  };

  const handleResetAll = () => {
    setCustomImages({});
    try {
      localStorage.removeItem('ordo_custom_screenshots');
    } catch (e) {
      console.warn('Could not remove item from localStorage', e);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#473A2F] selection:bg-[#C1B5A9]/30 selection:text-[#473A2F]">
      <SeoHead />
      <Header />
      <main>
        <Hero customImages={customImages} onImageChange={handleImageChange} />
        <WhyOrdo />
        <FeaturesGrid />
        <ModuleDeepDive customImages={customImages} onImageChange={handleImageChange} />
        <Benefits />
        <HowItWorks />
        <TargetAudienceSection />
        <Comparison />
        <AuthorSection customImages={customImages} onImageChange={handleImageChange} />
        <FAQ />
        <FinalCTA customImages={customImages} onImageChange={handleImageChange} />
      </main>
      <Footer />
      <ScreenshotManagerDrawer
        customImages={customImages}
        onImageChange={handleImageChange}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
