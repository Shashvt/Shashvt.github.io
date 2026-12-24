import React, { useState } from 'react';
import { Navbar } from './components/Navbar/Navbar';
import { HeroStage } from './components/Hero/HeroStage';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { GitHubActivity } from './components/GitHub/GitHubActivity';
import { LeetCodeSection } from './components/LeetCode/LeetCodeSection';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

export function App() {
  const [stageMode, setStageMode] = useState<'hero' | 'case'>('hero');

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero') {
      setStageMode('hero');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'projects') {
      setStageMode('case');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#4a0d18] text-white">
      <Navbar onNavigate={handleNavigate} />
      <main>
        <HeroStage mode={stageMode} onModeChange={setStageMode} />
        <About />
        <Skills />
        <GitHubActivity />
        <LeetCodeSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
