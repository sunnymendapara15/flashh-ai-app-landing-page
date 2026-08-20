import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { InteractivePlayground } from './components/InteractivePlayground';
import { BentoFeatures } from './components/BentoFeatures';
import { DualAudience } from './components/DualAudience';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

function App() {
  const [audience, setAudience] = useState('nonTech'); // 'nonTech' | 'tech'

  return (
    <div className="min-h-screen bg-[#07080D] text-slate-100 selection:bg-indigo-500 selection:text-white">
      <Navbar audience={audience} setAudience={setAudience} />
      <main>
        <Hero />
        <SocialProof />
        <InteractivePlayground />
        <BentoFeatures />
        <DualAudience audience={audience} setAudience={setAudience} />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
