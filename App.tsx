
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WorkforceGrid from './components/WorkforceGrid';
import CreditDashboard from './components/CreditDashboard';
import InnovationShowcase from './components/InnovationShowcase';
import TransparencySection from './components/TransparencySection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#001a1c] text-slate-200 selection:bg-[#00FFC2] selection:text-[#001a1c]">
      <Header scrolled={scrolled} />
      
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section id="hero" aria-label="Hero Introduction">
          <Hero />
        </section>

        <section id="workforce" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="workforce-heading">
          <div className="text-center mb-16">
            <h2 id="workforce-heading" className="text-4xl font-bold text-white mb-4">Tri-Nodal Workforce Model</h2>
            <p className="text-[#00FFC2] font-medium tracking-widest uppercase text-sm">Empowering Local Ecosystems</p>
          </div>
          <WorkforceGrid />
        </section>

        <section id="dashboard" className="py-24 bg-gradient-to-b from-[#001a1c] to-[#002b2e]" aria-labelledby="dashboard-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 id="dashboard-heading" className="text-4xl font-bold text-white mb-6">The Blue Credit Dashboard</h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  Gamifying sustainability to provide financial inclusion. Our unique scoring system measures 
                  verified biomass yields, scientific accuracy, and community impact to unlock low-interest micro-loans.
                </p>
                <ul className="space-y-4" aria-label="Dashboard Features">
                  {[
                    "Verified Yield tracking with GPS stubs",
                    "Immediate MFS payouts via bKash",
                    "Automated credit score calculation",
                    "Tiered micro-loan access"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-5 h-5 rounded-full bg-[#00FFC2] flex items-center justify-center text-[#001a1c] font-bold text-xs" aria-hidden="true">✓</div>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <CreditDashboard />
            </div>
          </div>
        </section>

        <section id="innovations" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="innovations-heading">
          <InnovationShowcase />
        </section>

        <section id="transparency" className="py-24 bg-[#001a1c]" aria-labelledby="transparency-heading">
          <TransparencySection />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
